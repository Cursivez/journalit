import {
  App,
  TFile,
  TFolder,
  normalizePath,
  type FrontMatterCache,
} from 'obsidian';
import type JournalitPlugin from '../../main';
import {
  CustomDataService,
  CustomDataServiceConfig,
  type CachedQueryDependency,
} from '../base/CustomDataService';
import { TradeService } from '../trade/TradeService';
import { eventBus } from '../events/EventBus';
import {
  OptionType,
  type PreviousTagAssignments,
} from '../options/CustomOptionsService';
import {
  forceMetadataCacheRefresh,
  readFrontmatterFromDisk,
} from '../../utils/dataRefresh';
import {
  readFileContentForMutation,
  replaceFileContent,
} from '../../utils/fileMutation';
import { normalizeLabelColor, type LabelColor } from '../../types/labelColor';
import { deduplicateOptions } from '../../utils/stringNormalization';
import { getTradingDayString } from '../../utils/tradingDayUtils';
import { normalizeEntityKey } from '../noteEntity/entityKey';
import {
  ensureWarningAfterTitle,
  extractTitle,
  getNoteTimestamps,
  getSectionContent,
  mergeFrontmatter,
  mergeKeyValueList,
  parseFrontmatterMapping,
  parseKeyValueList,
  parseWikiLinks,
  replaceSection,
  replaceTitle,
  serializeWikiLinkLines,
  stripFrontmatter,
} from '../noteEntity/markdownNote';
import {
  discoverMarkedNotes,
  ensureFolder,
  getRenamedNotePath,
  getUniqueNotePath,
  isMarkedNoteFile,
  isPathInFolder,
  pathsIntersect,
  resolveJournalFolderPath,
} from '../noteEntity/noteEntityFiles';
import {
  addStringOrArrayLabels,
  collectLabelsFromRecord,
} from '../noteEntity/labels';
import { MutationQueue, whenQueuesSettled } from '../noteEntity/mutationQueue';
import { NoteEntityChangeFeed } from '../noteEntity/NoteEntityChangeFeed';
import { getSetupHistoryDateRange } from '../setup/setupHistoryRange';
import {
  MISTAKE_FRONTMATTER_KEY,
  MISTAKE_SECTION_DETAILS,
  MISTAKE_SECTION_LINKED_NOTES,
  MISTAKE_NOTES_BOUNDS,
  MISTAKE_SECTION_NOTES,
  MISTAKE_SECTION_PLAN,
  MISTAKE_WARNING,
  MISTAKE_WARNING_DETECT,
  MISTAKES_FOLDER_NAME,
} from './constants';
import {
  computeMistakeOverview,
  filterMistakeTrades,
  hasMistakeTradeFilters,
  narrowMistakeOverviewToTags,
  DEFAULT_MISTAKE_OVERVIEW_PERIOD,
  type MistakeOverview,
  type MistakeOverviewPeriod,
  type MistakeTradeFilters,
} from './mistakeOverview';
import { readMistakeOccurrences } from './mistakeOccurrences';
import type {
  Mistake,
  MistakeData,
  MistakeFilter,
  MistakePlanItem,
  MistakeRefResolution,
  MistakeStatus,
  MistakeSessionRecord,
  MistakeTradeRecord,
} from './types';
import {
  isMistakeStatus,
  validateMistakeData,
  validateMistakeId,
} from './validation';

interface MistakeFileRecord {
  file: TFile;
  mistake: Mistake;
}

export type MistakeCatalogNoteChange =
  | { kind: 'create'; names: readonly string[] }
  | { kind: 'rename'; source: string; target: string }
  | { kind: 'delete'; source: string };

export interface MistakeAnalytics {
  today: string;
  overview: MistakeOverview;
  trades: MistakeTradeRecord[];
  sessions: MistakeSessionRecord[];
}

function missedSessions(
  missed: readonly MistakeTradeRecord[]
): MistakeSessionRecord[] {
  return missed.flatMap((trade) =>
    trade.mistakes.length > 0
      ? [
          {
            source: 'missed' as const,
            tradingDay: trade.tradingDay,
            mistakes: trade.mistakes,
          },
        ]
      : []
  );
}

const PLAN_ITEM_PATTERN = /^\s*-\s*\[([ xX])\]\s*(.+?)\s*$/;

export class MistakeService extends CustomDataService {
  private materializePromise: Promise<void> | null = null;
  private mutationQueue = new MutationQueue();
  private mistakeRecordsGeneration = 0;
  private noteChangeFeed: NoteEntityChangeFeed | null = null;

  constructor(
    app: App,
    private tradeService: TradeService,
    config: CustomDataServiceConfig = {}
  ) {
    super(app, {
      folder: undefined,
      extension: '.md',
      cacheTTL: 5 * 60 * 1000,
      persistCache: false,
      namespace: config.namespace || 'mistake',
    });
  }

  public override setPlugin(plugin: JournalitPlugin): void {
    super.setPlugin(plugin);
    const invalidateIfMistakePath = (...paths: string[]) => {
      const folderPath = this.getMistakesFolderPath();
      if (!paths.some((path) => pathsIntersect(path, folderPath))) return;
      this.mistakeRecordsGeneration += 1;
      void this.clearCache();
    };
    plugin.registerEvent(
      this.app.vault.on('create', (file) => invalidateIfMistakePath(file.path))
    );
    plugin.registerEvent(
      this.app.vault.on('modify', (file) => invalidateIfMistakePath(file.path))
    );
    plugin.registerEvent(
      this.app.vault.on('delete', (file) => invalidateIfMistakePath(file.path))
    );
    plugin.registerEvent(
      this.app.vault.on('rename', (file, oldPath) =>
        invalidateIfMistakePath(file.path, oldPath)
      )
    );
    this.noteChangeFeed?.stop();
    const feed = new NoteEntityChangeFeed(this.app, {
      event: 'mistake:changed',
      isEntityNotePath: (path) =>
        path.endsWith('.md') &&
        isPathInFolder(path, this.getMistakesFolderPath()),
      whenWritesSettled: () => {
        const options = this.plugin?.optionsService;
        return whenQueuesSettled(() => [
          this.mutationQueue.queued(),
          options?.queuedMutations(),
        ]);
      },
    });
    this.noteChangeFeed = feed;
    feed.start();
    plugin.register(() => feed.stop());
  }

  public override async cleanup(): Promise<void> {
    this.noteChangeFeed?.stop();
    this.noteChangeFeed = null;
    await super.cleanup();
  }

  protected override cachedQueriesDependingOn(
    path: string,
    _frontmatter: FrontMatterCache | undefined
  ): CachedQueryDependency {
    return isPathInFolder(path, this.getMistakesFolderPath()) ? 'all' : null;
  }

  public async listMistakes(filter?: MistakeFilter): Promise<Mistake[]> {
    await this.materializeMistakeLabels();
    const { records, errors } = await this.discoverMistakeFileRecords();
    if (errors.length > 0) {
      throw new Error(
        `Failed to load mistake files: ${errors
          .map(({ filePath, message }) => `${filePath}: ${message}`)
          .join('; ')}`
      );
    }
    return this.filterMistakes(
      records.map((record) => record.mistake),
      filter
    );
  }

  public async listExistingMistakes(
    filter?: MistakeFilter
  ): Promise<Mistake[]> {
    const records = await this.listMistakeFileRecords();
    return this.filterMistakes(
      records.map((record) => record.mistake),
      filter
    );
  }

  public async getMistakeById(id: string): Promise<Mistake | null> {
    validateMistakeId(id);
    await this.materializeMistakeLabels();
    const normalized = normalizeEntityKey(id);
    const records = await this.listMistakeFileRecords();
    return (
      records.find(
        ({ mistake }) =>
          mistake.id === id || normalizeEntityKey(mistake.id) === normalized
      )?.mistake ?? null
    );
  }

  public async getMistakeByFilePath(path: string): Promise<Mistake | null> {
    const file = this.app.vault.getAbstractFileByPath(normalizePath(path));
    if (!(file instanceof TFile) || !(await this.isMistakeFile(file)))
      return null;
    return this.parseMistakeFile(file);
  }

  public isMistakeFile(file: TFile): Promise<boolean> {
    return isMarkedNoteFile(this.app, file, MISTAKE_FRONTMATTER_KEY);
  }

  public getMistakesFolderPath(): string {
    return resolveJournalFolderPath(this.plugin, MISTAKES_FOLDER_NAME);
  }

  public async resolveMistakeRef(raw: string): Promise<MistakeRefResolution> {
    const mistakes = await this.listMistakes();
    const trimmed = raw.trim();
    const key = normalizeEntityKey(trimmed);
    const candidates = mistakes.filter(
      (mistake) =>
        mistake.name === trimmed || normalizeEntityKey(mistake.name) === key
    );
    if (candidates.length === 1)
      return { kind: 'resolved', raw, mistake: candidates[0] };
    if (candidates.length > 1)
      return { kind: 'ambiguous', raw, mistakes: candidates };
    return { kind: 'unmanaged', raw };
  }

  public async getMistakeLabelColors(): Promise<Record<string, LabelColor>> {
    const records = await this.listMistakeFileRecords();
    const colors: Record<string, LabelColor> = {};
    for (const { mistake } of records) {
      if (mistake.color)
        colors[normalizeEntityKey(mistake.name)] = mistake.color;
    }
    return colors;
  }

  public async getMistakeTrades(now: Date = new Date()): Promise<{
    trades: MistakeTradeRecord[];
    missed: MistakeTradeRecord[];
    sessions: MistakeSessionRecord[];
    today: string;
  }> {
    const [tradeData, missedTradeData] = await Promise.all([
      this.tradeService.getTradeData({ fresh: false }),
      this.getMissedTradeData(),
    ]);
    const { trades, missed, reviews } = readMistakeOccurrences(
      {
        trades: [...tradeData, ...missedTradeData],
        reviewMistakesByTradingDay:
          this.plugin?.reviewDataCache?.getSessionMistakesByTradingDay() ?? {},
        plugin: this.plugin,
      },
      { sources: ['trade', 'missed', 'review'] }
    );
    return {
      trades,
      missed,
      sessions: [...reviews, ...missedSessions(missed)],
      today: getTradingDayString(now, this.plugin),
    };
  }

  public async getMistakeAnalytics(options?: {
    mistakes?: Mistake[];
    overviewPeriod?: MistakeOverviewPeriod;
    tags?: readonly string[];
    tradeFilters?: MistakeTradeFilters;
    today?: Date;
  }): Promise<MistakeAnalytics> {
    const mistakes = options?.mistakes ?? (await this.listMistakes());
    const { trades, missed, sessions, today } = await this.getMistakeTrades(
      options?.today
    );
    const tradeFilters = options?.tradeFilters;
    const filtersTrades =
      tradeFilters !== undefined && hasMistakeTradeFilters(tradeFilters);
    const narrowed = narrowMistakeOverviewToTags(
      filtersTrades ? filterMistakeTrades(trades, tradeFilters) : trades,
      mistakes,
      options?.tags ?? [],
      filtersTrades
        ? missedSessions(filterMistakeTrades(missed, tradeFilters))
        : sessions
    );
    return {
      today,
      overview: computeMistakeOverview({
        trades: narrowed.trades,
        sessions: narrowed.sessions,
        mistakes: narrowed.mistakes.filter(
          (mistake) => mistake.status === 'active'
        ),
        period: options?.overviewPeriod ?? DEFAULT_MISTAKE_OVERVIEW_PERIOD,
        today,
      }),
      trades,
      sessions,
    };
  }

  public createMistake(data: MistakeData): Promise<Mistake> {
    return this.mutationQueue.run(() => this.createMistakeNow(data));
  }

  private async createMistakeNow(data: MistakeData): Promise<Mistake> {
    this.assertValid(data);
    const name = data.name.trim();
    const existing = (await this.discoverMistakeFileRecords()).records;
    if (this.findByName(existing, name)) {
      throw new Error(`Mistake already exists: ${name}`);
    }

    const folder = await this.ensureMistakeFolder();
    const filePath = getUniqueNotePath(this.app, folder.path, name, 'Mistake');
    const file = await this.runWithTagAssignments(data.tags ?? [], async () => {
      await this.app.vault.create(filePath, this.serializeNewMistake(data));
      const created = this.app.vault.getAbstractFileByPath(filePath);
      if (!(created instanceof TFile)) {
        throw new Error(`Failed to create mistake file: ${filePath}`);
      }
      return created;
    });
    await Promise.all([
      forceMetadataCacheRefresh(this.app, file),
      this.clearCache(),
      this.plugin?.optionsService?.addOption?.(OptionType.MISTAKE, name),
    ]);
    const mistake = await this.parseMistakeFile(file);
    this.publishChanged('created', mistake);
    return mistake;
  }

  public updateMistake(
    id: string,
    data: Partial<MistakeData>,
    options?: { expect?: (current: Mistake) => Promise<void> | void }
  ): Promise<Mistake> {
    return this.mutationQueue.run(() =>
      this.updateMistakeNow(id, data, options?.expect)
    );
  }

  private async updateMistakeNow(
    id: string,
    data: Partial<MistakeData>,
    expect?: (current: Mistake) => Promise<void> | void
  ): Promise<Mistake> {
    validateMistakeId(id);
    const record = await this.requireMistakeFileRecord(id);
    const existing = expect
      ? await this.parseMistakeFile(record.file)
      : record.mistake;
    await expect?.(existing);
    if (Object.keys(data).length > 0) {
      this.assertValid({ ...data, name: data.name ?? existing.name });
    }

    const nextName = data.name?.trim() || existing.name;
    if (nextName !== existing.name) {
      const duplicate = (await this.listMistakeFileRecords()).find(
        ({ file, mistake }) =>
          file.path !== record.file.path &&
          normalizeEntityKey(mistake.name) === normalizeEntityKey(nextName)
      );
      if (duplicate) throw new Error(`Mistake already exists: ${nextName}`);
    }

    const targetFile = await this.runWithTagAssignments(
      data.tags ?? existing.tags,
      async () => {
        const currentContent = await readFileContentForMutation(
          this.app,
          record.file
        );
        const nextContent = this.updateMistakeMarkdown(currentContent, {
          ...data,
          name: nextName,
        });
        await replaceFileContent(this.app, record.file, nextContent);

        if (nextName === existing.name) return record.file;
        const newPath = getRenamedNotePath(
          this.app,
          record.file.path,
          nextName
        );
        if (newPath === record.file.path) return record.file;
        await this.app.fileManager.renameFile(record.file, newPath);
        const renamed = this.app.vault.getAbstractFileByPath(newPath);
        return renamed instanceof TFile ? renamed : record.file;
      },
      async () =>
        this.normalizeTags(
          (await readFrontmatterFromDisk(this.app, record.file)).tags
        )
    );
    if (nextName !== existing.name) {
      await this.propagateRename(existing.name, nextName);
    }

    await Promise.all([
      forceMetadataCacheRefresh(this.app, targetFile),
      this.clearCache(),
    ]);
    const updated = await this.parseMistakeFile(targetFile);
    this.publishChanged('updated', updated);
    return updated;
  }

  public setPlanItemDone(
    id: string,
    itemId: string,
    done: boolean
  ): Promise<Mistake> {
    return this.mutationQueue.run(async () => {
      const record = await this.requireMistakeFileRecord(id);
      const planItems = record.mistake.planItems.map((item) =>
        item.id === itemId ? { ...item, done } : item
      );
      if (!planItems.some((item) => item.id === itemId)) {
        throw new Error(`Plan item not found: ${itemId}`);
      }
      return this.updateMistakeNow(id, { planItems });
    });
  }

  public async archiveMistake(id: string): Promise<Mistake> {
    const mistake = await this.updateMistake(id, { status: 'archived' });
    eventBus.publish('mistake:changed', {
      action: 'archived',
      mistakeId: mistake.id,
      timestamp: Date.now(),
    });
    return mistake;
  }

  public deleteMistake(id: string): Promise<void> {
    return this.mutationQueue.run(() => this.deleteMistakeNow(id));
  }

  private async deleteMistakeNow(id: string): Promise<void> {
    validateMistakeId(id);
    const record = await this.requireMistakeFileRecord(id);
    const name = record.mistake.name;
    const optionsService = this.plugin?.optionsService;

    if (optionsService) {
      const updatedNotes = await optionsService.removeOptionValueFromNotes(
        OptionType.MISTAKE,
        name
      );
      const removedOption = await optionsService.removeOption(
        OptionType.MISTAKE,
        name
      );
      if (!removedOption) optionsService.notifyOptionsChanged();
      if (updatedNotes > 0) await this.clearTradeCaches();
    }
    await this.rewriteSessionMistakes(name, null);

    await this.app.fileManager.trashFile(record.file);
    await this.clearCache();
    this.publishChanged('deleted', record.mistake);
  }

  public syncCatalogNotes(change: MistakeCatalogNoteChange): Promise<void> {
    return this.mutationQueue.run(async () => {
      if (change.kind === 'create') {
        await this.createMissingNotes(change.names);
        return;
      }
      const records = (await this.discoverMistakeFileRecords()).records;
      const source = this.findByName(records, change.source);
      if (change.kind === 'delete') {
        if (source) await this.trashMistakeRecord(source);
        return;
      }
      if (!source) {
        await this.createMissingNotes([change.target]);
        return;
      }
      const target = this.findByName(records, change.target);
      if (target && target.file.path !== source.file.path) {
        await this.trashMistakeRecord(source);
        return;
      }
      await this.renameMistakeRecord(source, change.target);
    });
  }

  private async createMissingNotes(names: readonly string[]): Promise<void> {
    const records = (await this.discoverMistakeFileRecords()).records;
    const missing = names.flatMap((name) => {
      const trimmed = name.trim();
      return trimmed && !this.findByName(records, trimmed) ? [trimmed] : [];
    });
    if (missing.length === 0) return;
    const folder = await this.ensureMistakeFolder();
    const files: TFile[] = [];
    for (const name of missing) {
      const filePath = getUniqueNotePath(
        this.app,
        folder.path,
        name,
        'Mistake'
      );
      await this.app.vault.create(filePath, this.serializeNewMistake({ name }));
      const created = this.app.vault.getAbstractFileByPath(filePath);
      if (!(created instanceof TFile)) {
        throw new Error(`Failed to create mistake file: ${filePath}`);
      }
      files.push(created);
    }
    await Promise.all(
      files.map((file) => forceMetadataCacheRefresh(this.app, file))
    );
    await this.clearCache();
    for (const file of files) {
      this.publishChanged('created', await this.parseMistakeFile(file));
    }
  }

  private async renameMistakeRecord(
    record: MistakeFileRecord,
    name: string
  ): Promise<void> {
    const content = await readFileContentForMutation(this.app, record.file);
    await replaceFileContent(
      this.app,
      record.file,
      this.updateMistakeMarkdown(content, { name })
    );
    const newPath = getRenamedNotePath(this.app, record.file.path, name);
    let file = record.file;
    if (newPath !== record.file.path) {
      await this.app.fileManager.renameFile(record.file, newPath);
      const renamed = this.app.vault.getAbstractFileByPath(newPath);
      if (renamed instanceof TFile) file = renamed;
    }
    await Promise.all([
      forceMetadataCacheRefresh(this.app, file),
      this.clearCache(),
    ]);
    this.publishChanged('updated', await this.parseMistakeFile(file));
  }

  private async trashMistakeRecord(record: MistakeFileRecord): Promise<void> {
    await this.app.fileManager.trashFile(record.file);
    await this.clearCache();
    this.publishChanged('deleted', record.mistake);
  }

  private materializeMistakeLabels(): Promise<void> {
    if (this.materializePromise) return this.materializePromise;
    this.materializePromise = this.mutationQueue
      .run(() => this.materializeMistakeLabelsNow())
      .finally(() => {
        this.materializePromise = null;
      });
    return this.materializePromise;
  }

  private async materializeMistakeLabelsNow(): Promise<void> {
    const [labels, discovery] = await Promise.all([
      this.collectMistakeLabels(),
      this.discoverMistakeFileRecords(),
    ]);
    const existing = discovery.records;
    const existingKeys = new Set(
      [
        ...existing.map((record) => record.mistake.name),
        ...discovery.rejectedNames,
      ].map(normalizeEntityKey)
    );

    const namesToCreate: string[] = [];
    for (const label of labels) {
      const name = label.trim();
      const key = normalizeEntityKey(name);
      if (!name || !key || existingKeys.has(key)) continue;
      existingKeys.add(key);
      namesToCreate.push(name);
    }
    namesToCreate.sort((a, b) => a.localeCompare(b));

    if (namesToCreate.length > 0) {
      const folder = await this.ensureMistakeFolder();
      const createdPaths = await Promise.all(
        namesToCreate.map(async (name) => {
          const filePath = getUniqueNotePath(
            this.app,
            folder.path,
            name,
            'Mistake'
          );
          await this.app.vault.create(
            filePath,
            this.serializeNewMistake({ name })
          );
          return filePath;
        })
      );
      await Promise.all(
        createdPaths.map(async (filePath) => {
          const file = this.app.vault.getAbstractFileByPath(filePath);
          if (file instanceof TFile)
            await forceMetadataCacheRefresh(this.app, file);
        })
      );
      await this.clearCache();
    }

    const optionsService = this.plugin?.optionsService;
    if (optionsService) {
      const names = [
        ...existing.map((record) => record.mistake.name),
        ...namesToCreate,
      ];
      const addedCount = await optionsService.addOptions(
        OptionType.MISTAKE,
        names
      );
      if (addedCount > 0) optionsService.notifyOptionsChanged();
    }
  }

  private async collectMistakeLabels(): Promise<string[]> {
    const labels = new Set<string>();
    const [tradeData, missedTradeData, backtestTradeData] = await Promise.all([
      this.tradeService.getTradeData({ fresh: false }),
      this.getMissedTradeData(),
      this.getBacktestTradeData(),
    ]);
    for (const collection of [tradeData, missedTradeData, backtestTradeData]) {
      collection.forEach((trade) =>
        collectLabelsFromRecord(trade, 'mistake', labels)
      );
    }
    const sessionMistakes =
      this.plugin?.reviewDataCache?.getSessionMistakesByTradingDay() ?? {};
    Object.values(sessionMistakes).forEach((dayLabels) =>
      addStringOrArrayLabels(dayLabels, labels)
    );
    return Array.from(labels);
  }

  private async getMissedTradeData(): Promise<unknown[]> {
    if (!this.plugin) return [];
    const missedTradeService =
      await this.plugin.serviceManager.getMissedTradeService();
    const { startDate, endDate } = getSetupHistoryDateRange();
    const files = await missedTradeService.getMissedTrades(startDate, endDate);
    return Promise.all(
      files.map(async (file) => ({
        ...(await this.tradeService.readFrontmatter(file)),
        path: file.path,
      }))
    );
  }

  private async getBacktestTradeData(): Promise<unknown[]> {
    if (!this.plugin) return [];
    const backtestTradeService =
      await this.plugin.serviceManager.getBacktestTradeService();
    const { startDate, endDate } = getSetupHistoryDateRange();
    return backtestTradeService.getBacktestTrades(startDate, endDate);
  }

  private async propagateRename(
    oldName: string,
    newName: string
  ): Promise<void> {
    const optionsService = this.plugin?.optionsService;
    if (optionsService) {
      const hasLinkedTrades = await this.hasTradesWithLabel(oldName);
      const hasOption = optionsService
        .getOptions(OptionType.MISTAKE)
        .some((option) => option.toLowerCase() === oldName.toLowerCase());
      let renamed = false;
      if (hasOption) {
        const result = await optionsService.updateOption(
          OptionType.MISTAKE,
          oldName,
          newName,
          hasLinkedTrades
        );
        renamed = result.success;
      }
      if (!renamed) {
        await Promise.all([
          ...(hasLinkedTrades
            ? [
                optionsService.updateNotesForOptionValue(
                  OptionType.MISTAKE,
                  oldName,
                  newName
                ),
              ]
            : []),
          optionsService.addOption(OptionType.MISTAKE, newName),
        ]);
      }
      if (hasLinkedTrades) await this.clearTradeCaches();
    }
    await this.rewriteSessionMistakes(oldName, newName);
  }

  private async hasTradesWithLabel(name: string): Promise<boolean> {
    const key = normalizeEntityKey(name);
    const [tradeData, missedTradeData, backtestTradeData] = await Promise.all([
      this.tradeService.getTradeData({ fresh: false }),
      this.getMissedTradeData(),
      this.getBacktestTradeData(),
    ]);
    const labels = new Set<string>();
    for (const collection of [tradeData, missedTradeData, backtestTradeData]) {
      collection.forEach((trade) =>
        collectLabelsFromRecord(trade, 'mistake', labels)
      );
    }
    return [...labels].some((label) => normalizeEntityKey(label) === key);
  }

  private clearTradeCaches(): Promise<void> {
    return this.tradeService.clearCacheWithPrefix('trade:');
  }

  private async rewriteSessionMistakes(
    oldName: string,
    newName: string | null
  ): Promise<void> {
    const drcService = this.plugin?.drcService;
    const reviewDataCache = this.plugin?.reviewDataCache;
    if (!drcService || !reviewDataCache) return;
    const oldKey = normalizeEntityKey(oldName);

    const mistakesByFile = reviewDataCache.getSessionMistakesByFile();
    for (const [filePath, labels] of Object.entries(mistakesByFile)) {
      if (!labels.some((label) => normalizeEntityKey(label) === oldKey)) {
        continue;
      }
      const next = deduplicateOptions(
        labels.flatMap((label) =>
          normalizeEntityKey(label) === oldKey
            ? newName
              ? [newName]
              : []
            : [label]
        )
      );
      await drcService.updateDRCFrontmatter(
        filePath,
        { sessionMistakes: next },
        'mistake-service'
      );
    }
  }

  private async listMistakeFileRecords(): Promise<MistakeFileRecord[]> {
    return this.query(
      async () => (await this.discoverMistakeFileRecords()).records,
      `mistakes:records:${this.getMistakesFolderPath()}:${this.mistakeRecordsGeneration}`,
      { offlineCapable: true }
    );
  }

  private async discoverMistakeFileRecords(): Promise<{
    records: MistakeFileRecord[];
    errors: Array<{ filePath: string; message: string }>;
    rejectedNames: string[];
  }> {
    const discovery = await discoverMarkedNotes(this.app, {
      folderPath: this.getMistakesFolderPath(),
      markerKey: MISTAKE_FRONTMATTER_KEY,
      entityLabel: 'mistake',
      parseFile: (file) => this.parseMistakeFile(file),
    });
    const seenKeys = new Map<string, string>();
    const records: MistakeFileRecord[] = [];
    for (const record of discovery.records
      .map(({ file, entity }) => ({ file, mistake: entity }))
      .sort(
        (a, b) =>
          a.mistake.name.localeCompare(b.mistake.name) ||
          a.file.path.localeCompare(b.file.path)
      )) {
      const key = normalizeEntityKey(record.mistake.name);
      const keptPath = seenKeys.get(key);
      if (keptPath !== undefined) {
        console.warn(
          `Ignoring mistake note ${record.file.path}: same mistake as ${keptPath}`
        );
        continue;
      }
      seenKeys.set(key, record.file.path);
      records.push(record);
    }
    return {
      records,
      errors: discovery.errors,
      rejectedNames: discovery.rejectedNames,
    };
  }

  private async requireMistakeFileRecord(
    id: string
  ): Promise<MistakeFileRecord> {
    const records = await this.listMistakeFileRecords();
    const normalized = normalizeEntityKey(id);
    const record = records.find(
      ({ mistake }) =>
        mistake.id === id || normalizeEntityKey(mistake.name) === normalized
    );
    if (!record) throw new Error(`Mistake not found: ${id}`);
    return record;
  }

  private findByName(
    records: MistakeFileRecord[],
    name: string
  ): MistakeFileRecord | undefined {
    const key = normalizeEntityKey(name);
    return records.find(
      ({ mistake }) => normalizeEntityKey(mistake.name) === key
    );
  }

  private ensureMistakeFolder(): Promise<TFolder> {
    return ensureFolder(this.app, this.getMistakesFolderPath(), 'mistake');
  }

  private filterMistakes(
    mistakes: Mistake[],
    filter?: MistakeFilter
  ): Mistake[] {
    if (!filter) return mistakes;
    const search = filter.search?.toLowerCase();
    return mistakes.filter((mistake) => {
      if (filter.status && mistake.status !== filter.status) return false;
      if (!search) return true;
      return [
        mistake.name,
        mistake.notesMarkdown,
        ...mistake.tags,
        ...mistake.planItems.map((item) => item.label),
      ].some((value) => value.toLowerCase().includes(search));
    });
  }

  private runWithTagAssignments<T>(
    tags: readonly string[],
    operation: () => Promise<T>,
    previousTags: PreviousTagAssignments = []
  ): Promise<T> {
    return this.plugin?.optionsService
      ? this.plugin.optionsService.runWithTagAssignments(
          tags,
          operation,
          previousTags
        )
      : operation();
  }

  private assertValid(data: MistakeData): void {
    const errors = validateMistakeData(data);
    if (errors.length) {
      throw new Error(
        `Invalid mistake data: ${errors.map((e) => e.message).join(', ')}`
      );
    }
  }

  private async parseMistakeFile(file: TFile): Promise<Mistake> {
    const content = await this.app.vault.cachedRead(file);
    const body = stripFrontmatter(content);
    const frontmatter = parseFrontmatterMapping(content, 'mistake');
    const title = extractTitle(body) || file.basename;
    const details = parseKeyValueList(
      getSectionContent(body, MISTAKE_SECTION_DETAILS)
    );
    const timestamps = getNoteTimestamps(file);

    return {
      id: title,
      name: title,
      filePath: file.path,
      status: this.parseStatus(details.status),
      color: normalizeLabelColor(details.color?.toLowerCase()),
      tags: this.normalizeTags(frontmatter.tags),
      planItems: this.parsePlanSection(
        getSectionContent(body, MISTAKE_SECTION_PLAN)
      ),
      notesMarkdown: getSectionContent(
        body,
        MISTAKE_SECTION_NOTES,
        MISTAKE_NOTES_BOUNDS
      ),
      linkedNotes: parseWikiLinks(
        getSectionContent(body, MISTAKE_SECTION_LINKED_NOTES)
      ),
      createdAt: timestamps.createdAt,
      updatedAt: timestamps.updatedAt,
    };
  }

  private serializeNewMistake(data: MistakeData): string {
    const name = data.name.trim();
    const tags = this.normalizeTags(data.tags);
    const section = (heading: string, content: string): string[] => [
      `## ${heading}`,
      '',
      ...(content ? [content, ''] : []),
    ];
    return [
      '---',
      `${MISTAKE_FRONTMATTER_KEY}: true`,
      `tags: ${JSON.stringify(tags)}`,
      '---',
      '',
      `# ${name}`,
      '',
      MISTAKE_WARNING,
      '',
      ...section(
        MISTAKE_SECTION_DETAILS,
        this.serializeDetails({
          status: data.status ?? 'active',
          color: data.color ?? undefined,
        })
      ),
      ...section(
        MISTAKE_SECTION_LINKED_NOTES,
        serializeWikiLinkLines(data.linkedNotes ?? []).join('\n')
      ),
      ...section(
        MISTAKE_SECTION_PLAN,
        this.serializePlan(data.planItems ?? [])
      ),
      ...section(MISTAKE_SECTION_NOTES, data.notesMarkdown?.trim() ?? ''),
    ].join('\n');
  }

  private updateMistakeMarkdown(
    content: string,
    data: Partial<MistakeData> & { name: string }
  ): string {
    let body = stripFrontmatter(content);
    body = ensureWarningAfterTitle(
      body,
      MISTAKE_WARNING,
      MISTAKE_WARNING_DETECT
    );
    body = replaceTitle(body, data.name);

    const detailUpdates: Array<{ key: string; value?: string }> = [];
    if (data.status !== undefined) {
      detailUpdates.push({
        key: 'Status',
        value: this.formatStatus(data.status),
      });
    }
    if ('color' in data) {
      detailUpdates.push({ key: 'Color', value: data.color ?? undefined });
    }
    if (detailUpdates.length > 0) {
      body = replaceSection(
        body,
        MISTAKE_SECTION_DETAILS,
        mergeKeyValueList(
          getSectionContent(body, MISTAKE_SECTION_DETAILS),
          detailUpdates
        )
      );
    }
    if (data.linkedNotes !== undefined) {
      body = replaceSection(
        body,
        MISTAKE_SECTION_LINKED_NOTES,
        serializeWikiLinkLines(data.linkedNotes).join('\n')
      );
    }
    if (data.planItems !== undefined) {
      body = replaceSection(
        body,
        MISTAKE_SECTION_PLAN,
        this.mergePlanSection(
          getSectionContent(body, MISTAKE_SECTION_PLAN),
          data.planItems
        )
      );
    }
    if (data.notesMarkdown !== undefined) {
      body = replaceSection(
        body,
        MISTAKE_SECTION_NOTES,
        data.notesMarkdown.trim(),
        MISTAKE_NOTES_BOUNDS
      );
    }

    return mergeFrontmatter(content, body, {
      markerKey: MISTAKE_FRONTMATTER_KEY,
      tags: data.tags === undefined ? undefined : this.normalizeTags(data.tags),
    });
  }

  private serializeDetails(details: {
    status: MistakeStatus;
    color?: LabelColor;
  }): string {
    return [
      ['Status', this.formatStatus(details.status)],
      ['Color', details.color ?? ''],
    ]
      .flatMap(([key, value]) => (value ? [`- ${key}: ${value}`] : []))
      .join('\n');
  }

  private serializePlan(items: readonly MistakePlanItem[]): string {
    return [...items]
      .sort((a, b) => a.order - b.order)
      .map((item) => `- [${item.done ? 'x' : ' '}] ${item.label.trim()}`)
      .join('\n');
  }

  private mergePlanSection(
    existing: string,
    items: readonly MistakePlanItem[]
  ): string {
    const ordered = [...items].sort((a, b) => a.order - b.order);
    if (!existing.trim()) return this.serializePlan(ordered);
    const lines: string[] = [];
    let index = 0;
    for (const line of existing.split(/\r?\n/)) {
      const match = line.match(PLAN_ITEM_PATTERN);
      if (!match) {
        lines.push(line);
        continue;
      }
      const item = ordered[index];
      index += 1;
      if (!item) continue;
      const indent = line.match(/^\s*/)?.[0] ?? '';
      lines.push(`${indent}- [${item.done ? 'x' : ' '}] ${item.label.trim()}`);
    }
    for (const item of ordered.slice(index)) {
      lines.push(`- [${item.done ? 'x' : ' '}] ${item.label.trim()}`);
    }
    return lines.join('\n').trim();
  }

  private parsePlanSection(section: string): MistakePlanItem[] {
    const items: MistakePlanItem[] = [];
    for (const line of section.split(/\r?\n/)) {
      const match = line.match(PLAN_ITEM_PATTERN);
      if (!match) continue;
      items.push({
        id: `plan_${items.length}`,
        label: match[2],
        done: match[1] !== ' ',
        order: items.length,
      });
    }
    return items;
  }

  private parseStatus(value: unknown): MistakeStatus {
    const normalized =
      typeof value === 'string' ? value.trim().toLowerCase() : '';
    return isMistakeStatus(normalized) ? normalized : 'active';
  }

  private formatStatus(status: MistakeStatus): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  private normalizeTags(value: unknown): string[] {
    if (value === undefined) return [];
    if (!Array.isArray(value)) {
      throw new Error('Invalid mistake tags: expected an array of strings');
    }
    const values: string[] = [];
    for (const item of value) {
      if (typeof item !== 'string') {
        throw new Error('Invalid mistake tags: expected an array of strings');
      }
      values.push(item);
    }
    return deduplicateOptions(values);
  }

  private publishChanged(
    action: 'created' | 'updated' | 'deleted',
    mistake: Mistake
  ): void {
    eventBus.publish('mistake:changed', {
      action,
      mistakeId: mistake.id,
      filePath: mistake.filePath,
      timestamp: Date.now(),
    });
  }
}
