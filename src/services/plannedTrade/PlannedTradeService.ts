import { normalizePath, stringifyYaml, TFile, type App } from 'obsidian';
import { processFrontmatter } from '../../utils/frontmatterWrite';
import type JournalitPlugin from '../../main';
import { eventBus } from '../events/EventBus';
import type { Unsubscribe } from '../events/types';
import {
  forceMetadataCacheRefresh,
  parseFrontmatterFromContentOrThrow,
} from '../../utils/dataRefresh';
import { generateTradeId } from '../../utils/tradeIdentity';
import {
  getQuarterForMonth,
  getWeekFolderName,
  parseLocalDateSafe,
} from '../../utils/dateUtils';
import { getTradingDayString } from '../../utils/tradingDayUtils';
import { Mutex } from '../../utils/mutex';
import {
  applyImageListChange,
  journalStringList,
} from '../trade/core/TradeJournalFields';
import {
  cleanupRelocatedManagedTradeMediaDirectories,
  rekeyRelocatedManagedTradeMediaAnnotations,
  type RelocatedManagedTradeMedia,
} from '../trade/core/TradeMediaRelocation';
import { splitTradeMediaTargetSuffix } from '../trade/core/TradeMediaOwnership';
import {
  PLANNED_TRADE_NOTE_TYPE,
  parsePlannedTrade,
  planFieldsToFrontmatter,
  planShowsInRange,
  type PlanOutcome,
  type PlanStatus,
  type PlannedTrade,
  type PlannedTradeFields,
} from './plannedTradeModel';
import { isTradesFolderNotePath } from './planNotePath';

export function planNoteMoves(
  before: Pick<PlannedTradeFields, 'instrument' | 'date'>,
  next: Pick<PlannedTradeFields, 'instrument' | 'date'>
): boolean {
  return (
    sanitizeTicker(before.instrument) !== sanitizeTicker(next.instrument) ||
    before.date !== next.date
  );
}

export const TRADE_PLAN_LINK_KEY = 'plan';

export class PlanMoveIncompleteError extends Error {
  constructor() {
    super('The plan could not be moved, and not all of the move was undone.');
    this.name = 'PlanMoveIncompleteError';
  }
}

export class PlanRevisionConflictError extends Error {
  constructor() {
    super('The plan changed since it was read.');
    this.name = 'PlanRevisionConflictError';
  }
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(value)
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

export interface PlanUpdateResult {
  path: string;
  unlinkedTrades: string[];
}

export interface PlanLinkedTrade {
  path: string;
  basename: string;
  kind: 'regular' | 'missed';
  pnl?: number;
  rMultiple?: number;
  currency?: string;
  fxRate?: number;
  fxRateBaseCurrency?: string;
  brokerBaseCurrencyPnl?: number;
  brokerBaseCurrency?: string;
}

const textOrUndefined = (value: unknown): string | undefined =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;

const finiteOrUndefined = (value: unknown): number | undefined => {
  const parsed = typeof value === 'string' ? Number(value) : value;
  return typeof parsed === 'number' && Number.isFinite(parsed)
    ? parsed
    : undefined;
};

interface FolderPaths {
  isJournalPath(path: string): boolean;
  getDatePathForQuarterSync(
    year: string,
    quarterNum: number,
    month: string,
    week: string,
    ...additionalSegments: string[]
  ): string;
}

function fingerprint(plan: PlannedTrade | null): string {
  return plan ? JSON.stringify(plan) : '';
}

function sanitizeTicker(ticker: string): string {
  const sanitized = ticker
    .trim()
    .toUpperCase()
    .replace(/[\\/:*?"<>|+]/g, '')
    .replace(/[\s.[\](){}#%&=;]/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 20);
  return sanitized || 'UNKNOWN';
}

function formatDateForFilename(date: Date, format: string): string {
  const year = String(date.getFullYear()).slice(2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  switch (format) {
    case 'MMDDYY':
      return `${month}${day}${year}`;
    case 'YYMMDD':
      return `${year}${month}${day}`;
    default:
      return `${day}${month}${year}`;
  }
}

export class PlannedTradeService {
  private index: Map<string, PlannedTrade> | null = null;
  private linkIndex: Map<string, PlanLinkedTrade[]> | null = null;
  private readonly unsubscribers: Array<() => void> = [];
  private readonly creationMutex = new Mutex();
  private readonly mutationMutex = new Mutex();
  private unsubscribeFolderPath?: Unsubscribe;

  constructor(
    private readonly app: App,
    private readonly plugin: JournalitPlugin,
    private readonly folderPaths: FolderPaths
  ) {
    const { metadataCache, vault } = app;
    const changedRef = metadataCache.on('changed', (file) => {
      if (isTradesFolderNotePath(file.path)) this.refreshPaths([file.path]);
    });
    const deleteRef = vault.on('delete', (file) => {
      if (isTradesFolderNotePath(file.path)) this.refreshPaths([file.path]);
    });
    const renameRef = vault.on('rename', (file, oldPath) => {
      if (
        isTradesFolderNotePath(file.path) ||
        isTradesFolderNotePath(oldPath)
      ) {
        this.refreshPaths([oldPath, file.path]);
      }
    });
    this.unsubscribers.push(
      () => metadataCache.offref(changedRef),
      () => vault.offref(deleteRef),
      () => vault.offref(renameRef)
    );
    const dropLinks = () => {
      this.linkIndex = null;
    };
    this.unsubscribers.push(
      eventBus.subscribe('trade-data:changed', dropLinks),
      eventBus.subscribe('missed-trade-data:changed', dropLinks),
      eventBus.subscribe('planned-trade-data:changed', dropLinks)
    );
    this.unsubscribeFolderPath = eventBus.subscribe(
      'folder-path:changed',
      () => {
        this.index = null;
        eventBus.publish('planned-trade-data:changed', { filePaths: 'all' });
      }
    );
  }

  public cleanup(): void {
    for (const unsubscribe of this.unsubscribers.splice(0)) unsubscribe();
    this.unsubscribeFolderPath?.();
    this.index = null;
  }

  private ensureIndex(): Map<string, PlannedTrade> {
    if (this.index) return this.index;
    const index = new Map<string, PlannedTrade>();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const plan = this.readPlan(file);
      if (plan) index.set(file.path, plan);
    }
    this.index = index;
    return index;
  }

  private readPlan(file: TFile): PlannedTrade | null {
    if (
      !isTradesFolderNotePath(file.path) ||
      !this.folderPaths.isJournalPath(file.path)
    ) {
      return null;
    }
    return parsePlannedTrade(
      file.path,
      this.app.metadataCache.getFileCache(file)?.frontmatter
    );
  }

  private refreshPaths(paths: readonly string[]): void {
    if (!this.index) return;
    const changed: string[] = [];
    for (const path of new Set(paths)) {
      const file = this.app.vault.getAbstractFileByPath(path);
      const next = file instanceof TFile ? this.readPlan(file) : null;
      const previous = this.index.get(path) ?? null;
      if (fingerprint(previous) === fingerprint(next)) continue;
      if (next) this.index.set(path, next);
      else this.index.delete(path);
      changed.push(path);
    }
    if (changed.length) {
      eventBus.publish('planned-trade-data:changed', { filePaths: changed });
    }
  }

  public getPlans(): PlannedTrade[] {
    return [...this.ensureIndex().values()].sort(comparePlans);
  }

  public getPlan(path: string): PlannedTrade | null {
    return this.ensureIndex().get(path) ?? null;
  }

  public getPlansInRange(start: string, end: string): PlannedTrade[] {
    return this.getPlans().filter((plan) => planShowsInRange(plan, start, end));
  }

  public getAgentPlans(): Map<string, PlannedTrade> {
    const byId = new Map<string, PlannedTrade>();
    const shared = new Set<string>();
    for (const plan of this.ensureIndex().values()) {
      if (!plan.tradeId) continue;
      if (byId.has(plan.tradeId)) shared.add(plan.tradeId);
      byId.set(plan.tradeId, plan);
    }
    for (const id of shared) byId.delete(id);
    return byId;
  }

  public getPlanFile(path: string): TFile | null {
    const file = this.app.vault.getAbstractFileByPath(path);
    return file instanceof TFile && this.getPlan(path) ? file : null;
  }

  private planLinkTarget(link: unknown): string | null {
    if (typeof link !== 'string') return null;
    const match = /^\s*\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]\s*$/.exec(link);
    return (match?.[1] ?? link).trim() || null;
  }

  public resolvePlanLink(
    link: unknown,
    sourcePath: string
  ): PlannedTrade | null {
    const target = this.planLinkTarget(link);
    if (!target) return null;
    const file = this.app.metadataCache.getFirstLinkpathDest(
      target,
      sourcePath
    );
    return file ? this.getPlan(file.path) : null;
  }

  public hasPlanLink(tradePath: string): boolean {
    const file = this.app.vault.getAbstractFileByPath(tradePath);
    if (!(file instanceof TFile)) return false;
    const frontmatter = this.app.metadataCache.getFileCache(file)?.frontmatter;
    return frontmatter?.[TRADE_PLAN_LINK_KEY] !== undefined;
  }

  public async readPlanRevision(path: string): Promise<string | null> {
    const file = this.getPlanFile(path);
    return file ? sha256Hex(await this.app.vault.read(file)) : null;
  }

  public async readPlanSnapshot(
    path: string
  ): Promise<{ plan: PlannedTrade; revision: string } | null> {
    const file = this.getPlanFile(path);
    return file ? this.readSnapshot(file) : null;
  }

  public getLinkedPlan(tradePath: string): PlannedTrade | null {
    const file = this.app.vault.getAbstractFileByPath(tradePath);
    if (!(file instanceof TFile)) return null;
    const link: unknown =
      this.app.metadataCache.getFileCache(file)?.frontmatter?.[
        TRADE_PLAN_LINK_KEY
      ];
    return this.resolvePlanLink(link, tradePath);
  }

  public getLinkedPlanTarget(tradePath: string): string | null {
    const file = this.app.vault.getAbstractFileByPath(tradePath);
    if (!(file instanceof TFile)) return null;
    const link: unknown =
      this.app.metadataCache.getFileCache(file)?.frontmatter?.[
        TRADE_PLAN_LINK_KEY
      ];
    return (
      this.resolvePlanLink(link, tradePath)?.path ?? this.planLinkTarget(link)
    );
  }

  public getLinkedTrades(planPath: string): PlanLinkedTrade[] {
    if (!this.linkIndex) this.linkIndex = this.buildLinkIndex();
    return this.linkIndex.get(planPath) ?? [];
  }

  private buildLinkIndex(): Map<string, PlanLinkedTrade[]> {
    const index = new Map<string, PlanLinkedTrade[]>();
    const plans = this.ensureIndex();
    if (plans.size === 0) return index;
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (
        !/\/trades\//.test(file.path) ||
        !this.folderPaths.isJournalPath(file.path)
      ) {
        continue;
      }
      const frontmatter =
        this.app.metadataCache.getFileCache(file)?.frontmatter;
      const link: unknown = frontmatter?.[TRADE_PLAN_LINK_KEY];
      if (!frontmatter || typeof link !== 'string') continue;
      const plan = this.resolvePlanLink(link, file.path);
      if (!plan) continue;
      const missed =
        frontmatter.type === 'missed-trade' ||
        frontmatter.isMissedTrade === true;
      const linked: PlanLinkedTrade = {
        path: file.path,
        basename: file.basename,
        kind: missed ? 'missed' : 'regular',
      };
      const pnl = finiteOrUndefined(frontmatter.pnl);
      const rMultiple = finiteOrUndefined(frontmatter.rMultiple);
      if (pnl !== undefined) linked.pnl = pnl;
      if (rMultiple !== undefined) linked.rMultiple = rMultiple;
      const currency = textOrUndefined(frontmatter.currency);
      const fxRate = finiteOrUndefined(frontmatter.fxRate);
      const fxRateBaseCurrency = textOrUndefined(
        frontmatter.fxRateBaseCurrency
      );
      const brokerBaseCurrencyPnl = finiteOrUndefined(
        frontmatter.brokerBaseCurrencyPnl
      );
      const brokerBaseCurrency = textOrUndefined(
        frontmatter.brokerBaseCurrency
      );
      if (currency !== undefined) linked.currency = currency;
      if (fxRate !== undefined) linked.fxRate = fxRate;
      if (fxRateBaseCurrency !== undefined) {
        linked.fxRateBaseCurrency = fxRateBaseCurrency;
      }
      if (brokerBaseCurrencyPnl !== undefined) {
        linked.brokerBaseCurrencyPnl = brokerBaseCurrencyPnl;
      }
      if (brokerBaseCurrency !== undefined) {
        linked.brokerBaseCurrency = brokerBaseCurrency;
      }
      const list = index.get(plan.path) ?? [];
      list.push(linked);
      index.set(plan.path, list);
    }
    for (const list of index.values()) {
      list.sort((a, b) =>
        a.basename.localeCompare(b.basename, undefined, { numeric: true })
      );
    }
    return index;
  }

  public today(): string {
    return getTradingDayString(new Date(), this.plugin);
  }

  public async createPlan(
    fields: PlannedTradeFields,
    options: { open?: boolean } = {}
  ): Promise<string> {
    const path = await this.creationMutex.withLock(async () => {
      const nextPath = this.nextPlanPath(fields);
      await this.ensureFolder(nextPath.slice(0, nextPath.lastIndexOf('/')));
      const frontmatter = {
        type: PLANNED_TRADE_NOTE_TYPE,
        tradeId: generateTradeId(),
        tradeRevision: 1,
        planStatus: 'open' satisfies PlanStatus,
        ...withoutUndefined(planFieldsToFrontmatter(fields)),
      };
      const content = `---\n${stringifyYaml(frontmatter)}---\n\n`;
      const file = await this.app.vault.create(nextPath, content);
      await forceMetadataCacheRefresh(this.app, file, 500);
      return nextPath;
    });
    this.refreshPaths([path]);
    if (options.open) {
      await this.plugin.app.workspace.openLinkText(path, '', true);
    }
    return path;
  }

  public async updatePlan(
    path: string,
    fields: PlannedTradeFields,
    expectedRevision?: string
  ): Promise<PlanUpdateResult> {
    return this.mutationMutex.withLock(async () => {
      const file = this.requirePlanFile(path);
      const stored = await this.readSnapshot(file);
      if (!stored) throw new Error('Plan not found.');
      if (
        expectedRevision !== undefined &&
        stored.revision !== expectedRevision
      ) {
        throw new PlanRevisionConflictError();
      }
      if (planNoteMoves(stored.plan, fields)) {
        return this.movePlan(file, stored.plan, fields);
      }
      await this.writeFrontmatter(file, fieldsWrite(fields, []));
      return { path, unlinkedTrades: [] };
    });
  }

  private movePlan(
    file: TFile,
    before: PlannedTrade,
    fields: PlannedTradeFields
  ): Promise<PlanUpdateResult> {
    const path = file.path;
    return this.creationMutex.withLock(async () => {
      const nextPath = this.nextPlanPath(fields);
      const fromMedia = normalizePath(this.mediaFolderAt(before, path).folder);
      const toMedia = normalizePath(
        this.mediaFolderAt(fields, nextPath).folder
      );
      const links = this.getLinkedTrades(path).flatMap((trade) => {
        const tradeFile = this.app.vault.getAbstractFileByPath(trade.path);
        const link: unknown =
          tradeFile instanceof TFile
            ? this.app.metadataCache.getFileCache(tradeFile)?.frontmatter?.[
                TRADE_PLAN_LINK_KEY
              ]
            : undefined;
        return tradeFile instanceof TFile && typeof link === 'string'
          ? [{ file: tradeFile, link }]
          : [];
      });
      const original = await this.app.vault.read(file);
      const undo: Array<() => Promise<void>> = [];
      const moved: RelocatedManagedTradeMedia[] = [];
      let write: ((note: Record<string, unknown>) => void) | null = null;
      try {
        await this.ensureFolder(nextPath.slice(0, nextPath.lastIndexOf('/')));
        await this.app.vault.rename(file, nextPath);
        undo.push(() => this.app.vault.rename(file, path));
        for (const image of toMedia === fromMedia ? [] : fields.images) {
          const source = splitTradeMediaTargetSuffix(image).path;
          const media = this.app.vault.getAbstractFileByPath(source);
          if (
            !(media instanceof TFile) ||
            !normalizePath(source).startsWith(`${fromMedia}/`)
          ) {
            continue;
          }
          const destination = normalizePath(`${toMedia}/${media.name}`);
          await this.ensureFolder(toMedia);
          await this.app.vault.rename(media, destination);
          undo.push(() => this.app.vault.rename(media, source));
          moved.push({ sourcePath: source, destinationPath: destination });
        }
        if ((await this.app.vault.read(file)) !== original) {
          throw new PlanRevisionConflictError();
        }
        write = fieldsWrite(fields, moved);
        await this.persistFrontmatter(file, write);
      } catch (error) {
        const steps = undo.reverse();
        const attempted = write;
        if (attempted) {
          steps.push(() => this.revertFields(file, original, attempted));
        }
        let undone = true;
        for (const step of steps) {
          try {
            await step();
          } catch (undoError) {
            undone = false;
            console.error(
              '[PlannedTradeService] Could not undo a plan move:',
              undoError
            );
          }
        }
        this.refreshPaths([path, nextPath]);
        if (undone) throw error;
        console.error('[PlannedTradeService] The plan move failed:', error);
        throw new PlanMoveIncompleteError();
      }
      await forceMetadataCacheRefresh(this.app, file, 500);
      if (moved.length > 0) {
        await cleanupRelocatedManagedTradeMediaDirectories(this.app, moved);
      }
      const link = `[[${file.basename}]]`;
      const results = await Promise.allSettled(
        links.map((trade) =>
          this.plugin.tradeService.runSerializedNoteWrite(trade.file.path, () =>
            processFrontmatter(
              this.app,
              trade.file,
              (frontmatter: Record<string, unknown>) => {
                if (frontmatter[TRADE_PLAN_LINK_KEY] === trade.link) {
                  frontmatter[TRADE_PLAN_LINK_KEY] = link;
                }
              }
            )
          )
        )
      );
      this.linkIndex = null;
      this.refreshPaths([path, nextPath]);
      const unlinkedTrades = results.flatMap((result, index) => {
        if (result.status === 'fulfilled') return [];
        console.error(
          '[PlannedTradeService] Could not relink a trade to a moved plan:',
          result.reason
        );
        return [links[index].file.path];
      });
      return { path: nextPath, unlinkedTrades };
    });
  }

  public async setOutcome(
    path: string,
    outcome: PlanOutcome | 'open',
    expectedRevision?: string
  ): Promise<void> {
    await this.mutationMutex.withLock(() =>
      this.writeChecked(
        path,
        (note) => {
          note.planStatus = outcome;
        },
        expectedRevision
      )
    );
  }

  public async linkTrade(
    tradePath: string,
    planPath: string | null,
    expected: {
      planRevision?: string;
      trade?: { tradeRevision: number; contentRevision: string };
    } = {}
  ): Promise<void> {
    const tradeFile = this.app.vault.getAbstractFileByPath(tradePath);
    if (!(tradeFile instanceof TFile) || !/\/trades\//.test(tradePath)) {
      throw new Error('Trade not found.');
    }
    await this.mutationMutex.withLock(async () => {
      const planFile =
        planPath === null ? null : this.requirePlanFile(planPath);
      const stored = planFile ? await this.readSnapshot(planFile) : null;
      if (planFile && !stored) throw new Error('Plan not found.');
      if (
        expected.planRevision !== undefined &&
        stored?.revision !== expected.planRevision
      ) {
        throw new PlanRevisionConflictError();
      }
      const plan = stored?.plan ?? null;
      let missed = false;
      await this.plugin.tradeService.runSerializedNoteWrite(
        tradePath,
        async () => {
          if (expected.trade) {
            const now =
              await this.plugin.tradeService.getCurrentTradeMutationRevision(
                tradePath
              );
            if (
              now.tradeRevision !== expected.trade.tradeRevision ||
              now.contentRevision !== expected.trade.contentRevision
            ) {
              throw new PlanRevisionConflictError();
            }
          }
          await processFrontmatter(
            this.app,
            tradeFile,
            (frontmatter: Record<string, unknown>) => {
              if (frontmatter.type === 'backtest-trade') {
                throw new Error('Backtest trades cannot carry out a plan.');
              }
              if (frontmatter.type === PLANNED_TRADE_NOTE_TYPE) {
                throw new Error('A plan cannot carry out a plan.');
              }
              missed =
                frontmatter.type === 'missed-trade' ||
                frontmatter.isMissedTrade === true;
              if (plan) {
                frontmatter[TRADE_PLAN_LINK_KEY] = `[[${plan.basename}]]`;
              } else delete frontmatter[TRADE_PLAN_LINK_KEY];
            }
          );
        }
      );
      this.linkIndex = null;
      if (
        planFile &&
        (await this.readSnapshot(planFile))?.plan.status === 'open'
      ) {
        await this.writeFrontmatter(planFile, (note) => {
          note.planStatus = missed ? 'missed' : 'taken';
        });
      }
    });
  }

  public async changeImages(
    path: string,
    change: { add?: readonly string[]; remove?: readonly string[] },
    expectedRevision?: string
  ): Promise<void> {
    await this.mutationMutex.withLock(() =>
      this.writeChecked(
        path,
        (note) => applyImageListChange(note, change),
        expectedRevision
      )
    );
  }

  public runSerializedWrite<T>(write: () => Promise<T>): Promise<T> {
    return this.mutationMutex.withLock(write);
  }

  public async deletePlan(
    path: string,
    expectedRevision?: string
  ): Promise<void> {
    await this.mutationMutex.withLock(async () => {
      const file = this.requirePlanFile(path);
      if (expectedRevision !== undefined) {
        await this.assertRevision(path, expectedRevision);
      }
      await this.app.fileManager.trashFile(file);
      this.refreshPaths([path]);
    });
  }

  private async readSnapshot(
    file: TFile
  ): Promise<{ plan: PlannedTrade; revision: string } | null> {
    const content = await this.app.vault.read(file);
    let frontmatter: Record<string, unknown>;
    try {
      frontmatter = parseFrontmatterFromContentOrThrow(content);
    } catch {
      return null;
    }
    const plan = parsePlannedTrade(file.path, frontmatter);
    return plan ? { plan, revision: await sha256Hex(content) } : null;
  }

  private async assertRevision(path: string, expected: string): Promise<void> {
    if ((await this.readPlanRevision(path)) !== expected) {
      throw new PlanRevisionConflictError();
    }
  }

  private requirePlanFile(path: string): TFile {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile) || !this.getPlan(path)) {
      throw new Error('Plan not found.');
    }
    return file;
  }

  private async writeChecked(
    path: string,
    mutate: (frontmatter: Record<string, unknown>) => void,
    expectedRevision: string | undefined
  ): Promise<void> {
    const file = this.requirePlanFile(path);
    if (expectedRevision !== undefined) {
      await this.assertRevision(path, expectedRevision);
    }
    await this.writeFrontmatter(file, mutate);
  }

  private async writeFrontmatter(
    file: TFile,
    mutate: (frontmatter: Record<string, unknown>) => void
  ): Promise<void> {
    await this.persistFrontmatter(file, mutate);
    await forceMetadataCacheRefresh(this.app, file, 500);
    this.refreshPaths([file.path]);
  }

  private async revertFields(
    file: TFile,
    original: string,
    write: (note: Record<string, unknown>) => void
  ): Promise<void> {
    if ((await this.app.vault.read(file)) === original) return;
    const before = parseFrontmatterFromContentOrThrow(original);
    const written = structuredClone(before);
    write(written);
    await this.persistFrontmatter(file, (note) => {
      for (const key of new Set([
        ...Object.keys(before),
        ...Object.keys(written),
      ])) {
        const ours = JSON.stringify(written[key]);
        if (
          ours === JSON.stringify(before[key]) ||
          JSON.stringify(note[key]) !== ours
        ) {
          continue;
        }
        if (before[key] === undefined) delete note[key];
        else note[key] = before[key];
      }
    });
  }

  private async persistFrontmatter(
    file: TFile,
    mutate: (frontmatter: Record<string, unknown>) => void
  ): Promise<void> {
    await processFrontmatter(
      this.app,
      file,
      (frontmatter: Record<string, unknown>) => {
        const before = JSON.stringify(frontmatter);
        mutate(frontmatter);
        if (JSON.stringify(frontmatter) === before) return;
        const revision = Number(frontmatter.tradeRevision);
        frontmatter.tradeRevision =
          Number.isSafeInteger(revision) && revision > 0 ? revision + 1 : 1;
      }
    );
  }

  public mediaFolderFor(
    fields: Pick<PlannedTradeFields, 'instrument' | 'date'>,
    existingPath?: string
  ): { folder: string; fileNamePrefix: string } {
    const existing = existingPath ? this.getPlan(existingPath) : null;
    return existing
      ? this.mediaFolderAt(existing, existing.path)
      : this.mediaFolderAt(fields, this.nextPlanPath(fields));
  }

  private mediaFolderAt(
    fields: Pick<PlannedTradeFields, 'instrument' | 'date'>,
    planPath: string
  ): { folder: string; fileNamePrefix: string } {
    const basename = planPath
      .slice(planPath.lastIndexOf('/') + 1)
      .replace(/\.md$/, '');
    const date = parseLocalDateSafe(fields.date) ?? new Date();
    const year = date.getFullYear();
    const monthNum = date.getMonth() + 1;
    const folder = this.folderPaths.getDatePathForQuarterSync(
      String(year),
      getQuarterForMonth(monthNum),
      String(monthNum).padStart(2, '0'),
      getWeekFolderName(date, year),
      'media',
      basename
    );
    const number = /-(P\d+)$/.exec(basename)?.[1] ?? 'P1';
    return {
      folder,
      fileNamePrefix: `${sanitizeTicker(fields.instrument)}-${number}`,
    };
  }

  public ownsMedia(planPath: string, mediaPath: string): boolean {
    const plan = this.getPlan(planPath);
    if (!plan) return false;
    const { folder } = this.mediaFolderFor(plan, planPath);
    return normalizePath(mediaPath).startsWith(`${normalizePath(folder)}/`);
  }

  private nextPlanPath(
    fields: Pick<PlannedTradeFields, 'instrument' | 'date'>
  ): string {
    const date = parseLocalDateSafe(fields.date);
    if (!date) throw new Error(`Invalid plan date: ${fields.date}`);
    const year = date.getFullYear();
    const monthNum = date.getMonth() + 1;
    const month = String(monthNum).padStart(2, '0');
    const folder = this.folderPaths.getDatePathForQuarterSync(
      String(year),
      getQuarterForMonth(monthNum),
      month,
      getWeekFolderName(date, year),
      'trades'
    );
    const ticker = sanitizeTicker(fields.instrument);
    const stamp = formatDateForFilename(
      date,
      this.plugin.settings.trade.dateFormat || 'DDMMYY'
    );
    const prefix = `${ticker}-${stamp}-P`;
    let number = 1;
    while (
      this.app.vault.getAbstractFileByPath(
        normalizePath(`${folder}/${prefix}${number}.md`)
      )
    ) {
      number += 1;
    }
    return normalizePath(`${folder}/${prefix}${number}.md`);
  }

  private async ensureFolder(folder: string): Promise<void> {
    if (this.app.vault.getAbstractFileByPath(folder)) return;
    try {
      await this.app.vault.createFolder(folder);
    } catch (error) {
      if (!this.app.vault.getAbstractFileByPath(folder)) throw error;
    }
  }
}

function fieldsWrite(
  fields: PlannedTradeFields,
  moved: readonly RelocatedManagedTradeMedia[]
): (note: Record<string, unknown>) => void {
  const frontmatter = planFieldsToFrontmatter(fields);
  const destinations = new Map(
    moved.map(({ sourcePath, destinationPath }) => [
      sourcePath,
      destinationPath,
    ])
  );
  return (note) => {
    for (const [key, value] of Object.entries(frontmatter)) {
      if (value === undefined) delete note[key];
      else note[key] = value;
    }
    if (destinations.size === 0) return;
    note.images = journalStringList(note.images).map((entry) => {
      const { path, suffix } = splitTradeMediaTargetSuffix(entry);
      const destination = destinations.get(path);
      return destination ? `${destination}${suffix}` : entry;
    });
    rekeyRelocatedManagedTradeMediaAnnotations(note, [...moved]);
  };
}

function withoutUndefined(
  record: Record<string, unknown>
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined)
  );
}

function comparePlans(a: PlannedTrade, b: PlannedTrade): number {
  return (
    a.date.localeCompare(b.date) ||
    a.basename.localeCompare(b.basename, undefined, { numeric: true })
  );
}
