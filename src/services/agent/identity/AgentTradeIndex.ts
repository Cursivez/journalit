import { TFile, TFolder, type App, type EventRef } from 'obsidian';
import {
  parseFrontmatterFromContent,
  readCurrentFrontmatter,
  readFileContentFromDisk,
} from '../../../utils/dataRefresh';
import { createTimeSlicer } from '../../../utils/mainThreadYield';
import { getTradeIdentityNoteType } from '../../../utils/tradeIdentity';
import { PLANNED_TRADE_NOTE_TYPE } from '../../plannedTrade/plannedTradeModel';
import {
  isPlanNoteFileName,
  isTradesFolderNotePath,
} from '../../plannedTrade/planNotePath';
import { isMetadataCacheCurrent } from '../../base/metadataCacheReadiness';
import type { FolderPathService } from '../../core/FolderPathService';
import { eventBus } from '../../events/EventBus';
import type { Unsubscribe } from '../../events/types';
import {
  isManagedMissedTradeNote,
  isTradeIndexEligible,
} from '../../trade/TradeIndexEligibility';
import type { FrontmatterProblem } from '../../../utils/frontmatterProblems';
import {
  findUnreadableTradeNote,
  findUnreadableTradeNoteInContent,
} from './unreadableTradeNotes';

export interface AgentTradeIndexEntry {
  readonly file: TFile;
  readonly frontmatter: Readonly<Record<string, unknown>>;
  readonly core: 'regular' | 'backtest' | null;
  readonly missed: boolean;
  readonly plan: boolean;
  readonly tradeData: boolean;
  readonly problem: FrontmatterProblem | null;
}

export interface AgentTradeIndexDependencies {
  app: App;
  folderPathService: Pick<FolderPathService, 'isJournalPath'>;
  whenVaultReady: () => Promise<void>;
  readTradeDataRow: (
    file: TFile,
    frontmatter: Readonly<Record<string, unknown>>
  ) => Promise<Record<string, unknown>>;
}

const BULK_CHANGE_MIN_NOTES = 500;
const BULK_RESCAN_DELAY_MS = 1000;
const DIRTY_READ_CONCURRENCY = 32;

export class AgentTradeIndex {
  private readonly entries = new Map<string, AgentTradeIndexEntry>();
  private readonly rows = new WeakMap<
    AgentTradeIndexEntry,
    Promise<Record<string, unknown>>
  >();
  private readonly dirty = new Set<string>();
  private readonly versions = new Map<string, number>();
  private readonly applied = new Map<string, number>();
  private readonly reading = new Map<
    string,
    { version: number; done: Promise<void> }
  >();
  private readonly eventRefs: Array<{
    source: { offref(ref: EventRef): void };
    ref: EventRef;
  }> = [];
  private readonly listeners = new Set<() => void>();
  private unsubscribeFolderPath: Unsubscribe | null = null;
  private started = false;
  private disposed = false;

  private scan: Promise<void> = Promise.resolve();
  private scanGeneration = 0;
  private scanApplied = false;
  private scanFailed = false;
  private rescanDelay: { timer: number; release: () => void } | null = null;

  constructor(private readonly deps: AgentTradeIndexDependencies) {}

  start(): void {
    if (this.started || this.disposed) return;
    this.started = true;
    const { vault, metadataCache } = this.deps.app;
    this.eventRefs.push(
      {
        source: vault,
        ref: vault.on('create', (file) => this.onTouched(file)),
      },
      {
        source: vault,
        ref: vault.on('modify', (file) => this.onTouched(file)),
      },
      {
        source: vault,
        ref: vault.on('delete', (file) => this.onDeleted(file)),
      },
      {
        source: vault,
        ref: vault.on('rename', (file, oldPath) =>
          this.onRenamed(file, oldPath)
        ),
      },
      {
        source: metadataCache,
        ref: metadataCache.on('changed', (file, data, cache) =>
          this.onParsed(file, data, cache.frontmatter)
        ),
      }
    );
    this.unsubscribeFolderPath = eventBus.subscribe('folder-path:changed', () =>
      this.startScan(0)
    );
    this.startScan(0, this.deps.whenVaultReady());
  }

  dispose(): void {
    this.disposed = true;
    for (const { source, ref } of this.eventRefs) source.offref(ref);
    this.eventRefs.length = 0;
    this.unsubscribeFolderPath?.();
    this.unsubscribeFolderPath = null;
    this.endRescanDelay();
    this.listeners.clear();
  }

  onChange(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async whenCurrent(): Promise<void> {
    this.start();
    if (this.scanFailed) this.startScan(0);
    let due: Map<string, number> | null = null;
    for (;;) {
      const scan = this.scan;
      await scan;
      if (this.disposed) throw new Error('The agent trade list was closed');
      if (this.scan !== scan) continue;
      due ??= new Map(
        [...this.dirty].map((path) => [path, this.versions.get(path) ?? 0])
      );
      const stale: string[] = [];
      for (const [path, version] of due) {
        if (this.dirty.has(path) && (this.applied.get(path) ?? -1) < version) {
          stale.push(path);
        }
      }
      if (stale.length === 0) return;
      await this.refreshPaths(stale);
    }
  }

  list(): readonly AgentTradeIndexEntry[] {
    return [...this.entries.values()];
  }

  get(path: string): AgentTradeIndexEntry | undefined {
    return this.entries.get(path);
  }

  markDirty(path: string): void {
    this.bump(path);
    this.dirty.add(path);
  }

  async readTradeDataRow(
    entry: AgentTradeIndexEntry
  ): Promise<Record<string, unknown> | null> {
    if (!entry.tradeData) return null;
    let row = this.rows.get(entry);
    if (!row) {
      row = this.deps.readTradeDataRow(entry.file, entry.frontmatter);
      this.rows.set(entry, row);
      row.catch(() => this.rows.delete(entry));
    }
    return { ...(await row) };
  }

  private isJournalNote(file: unknown): file is TFile {
    return (
      file instanceof TFile &&
      file.extension === 'md' &&
      this.deps.folderPathService.isJournalPath(file.path)
    );
  }

  private bump(path: string): void {
    this.versions.set(path, (this.versions.get(path) ?? 0) + 1);
  }

  private onTouched(file: unknown): void {
    if (!this.isJournalNote(file)) return;
    this.markDirty(file.path);
    this.maybeRescanBulkChange();
  }

  private onDeleted(file: unknown): void {
    if (file instanceof TFolder) this.dropUnder(file.path);
    else if (file instanceof TFile) this.drop(file.path);
  }

  private onRenamed(file: unknown, oldPath: string): void {
    if (file instanceof TFolder) {
      this.dropUnder(oldPath);
      const prefix = `${file.path}/`;
      for (const child of this.deps.app.vault.getMarkdownFiles()) {
        if (child.path.startsWith(prefix)) this.onTouched(child);
      }
      return;
    }
    if (!(file instanceof TFile)) return;
    this.drop(oldPath);
    this.onTouched(file);
  }

  private onParsed(
    file: TFile,
    content: string,
    frontmatter: Record<string, unknown> | undefined
  ): void {
    if (!this.scanApplied || !this.isJournalNote(file)) return;
    if (!isMetadataCacheCurrent(this.deps.app, file)) {
      this.dirty.add(file.path);
      return;
    }
    this.apply(
      file.path,
      this.entryFromContent(file, frontmatter ?? {}, content),
      this.versions.get(file.path) ?? 0
    );
    this.notify();
  }

  private apply(path: string, entry: AgentTradeIndexEntry, version: number) {
    this.entries.set(path, entry);
    this.applied.set(path, version);
    this.dirty.delete(path);
  }

  private drop(path: string): void {
    if (
      !this.versions.has(path) &&
      !this.folderPathIsJournal(path) &&
      !this.entries.has(path)
    ) {
      return;
    }
    this.bump(path);
    this.dirty.delete(path);
    this.applied.delete(path);
    if (this.entries.delete(path)) this.notify();
  }

  private folderPathIsJournal(path: string): boolean {
    return this.deps.folderPathService.isJournalPath(path);
  }

  private dropUnder(folderPath: string): void {
    const prefix = `${folderPath}/`;
    for (const path of [...this.entries.keys(), ...this.dirty]) {
      if (path.startsWith(prefix)) this.drop(path);
    }
  }

  private classify(
    file: TFile,
    frontmatter: Readonly<Record<string, unknown>>
  ): Omit<AgentTradeIndexEntry, 'problem'> {
    const noteType = getTradeIdentityNoteType(frontmatter, file.path);
    return {
      file,
      frontmatter,
      core:
        noteType === 'trade'
          ? 'regular'
          : noteType === 'backtest-trade'
            ? 'backtest'
            : null,
      missed: isManagedMissedTradeNote(
        file,
        frontmatter,
        this.deps.folderPathService
      ),
      plan:
        noteType === null &&
        (frontmatter.type === PLANNED_TRADE_NOTE_TYPE
          ? isTradesFolderNotePath(file.path)
          : isPlanNoteFileName(file.path)),
      tradeData: isTradeIndexEligible(
        file,
        frontmatter,
        this.deps.folderPathService
      ),
    };
  }

  private entryFromContent(
    file: TFile,
    frontmatter: Readonly<Record<string, unknown>>,
    content: string
  ): AgentTradeIndexEntry {
    const entry = this.classify(file, frontmatter);
    return {
      ...entry,
      problem:
        entry.core !== null || entry.missed || entry.plan
          ? findUnreadableTradeNoteInContent(file, frontmatter, content)
          : null,
    };
  }

  private async readEntry(file: TFile): Promise<AgentTradeIndexEntry> {
    const frontmatter = await readCurrentFrontmatter(this.deps.app, file);
    const entry = this.classify(file, frontmatter);
    return {
      ...entry,
      problem:
        entry.core !== null || entry.missed || entry.plan
          ? await findUnreadableTradeNote(this.deps.app, file, frontmatter)
          : null,
    };
  }

  private async refreshPaths(paths: readonly string[]): Promise<void> {
    let next = 0;
    const worker = async (): Promise<void> => {
      while (next < paths.length) await this.refreshOnce(paths[next++]);
    };
    await Promise.all(
      Array.from(
        { length: Math.min(DIRTY_READ_CONCURRENCY, paths.length) },
        worker
      )
    );
    this.notify();
  }

  private refreshOnce(path: string): Promise<void> {
    const version = this.versions.get(path) ?? 0;
    const inFlight = this.reading.get(path);
    if (inFlight?.version === version) return inFlight.done;
    const done = this.refreshPath(path, version).finally(() => {
      if (this.reading.get(path)?.done === done) this.reading.delete(path);
    });
    this.reading.set(path, { version, done });
    return done;
  }

  private async refreshPath(path: string, version: number): Promise<void> {
    const file = this.deps.app.vault.getAbstractFileByPath(path);
    if (!this.isJournalNote(file)) {
      this.entries.delete(path);
      this.applied.delete(path);
      this.dirty.delete(path);
      return;
    }
    let content: string;
    try {
      content = await readFileContentFromDisk(this.deps.app, file);
    } catch (error) {
      if (this.deps.app.vault.getAbstractFileByPath(path) !== file) return;
      throw error;
    }
    if ((this.versions.get(path) ?? 0) !== version) return;
    this.apply(
      path,
      this.entryFromContent(
        file,
        parseFrontmatterFromContent(content),
        content
      ),
      version
    );
  }

  private startScan(delayMs: number, after?: Promise<void>): void {
    if (!this.started || this.disposed) return;
    const generation = ++this.scanGeneration;
    this.scanApplied = false;
    this.scanFailed = false;
    this.endRescanDelay();
    const previous = this.scan.catch(() => undefined);
    const delay =
      delayMs > 0
        ? new Promise<void>((resolve) => {
            this.rescanDelay = {
              release: resolve,
              timer: window.setTimeout(() => {
                this.rescanDelay = null;
                resolve();
              }, delayMs),
            };
          })
        : undefined;
    const scan = Promise.all([previous, delay, after]).then(() =>
      this.scanAll(generation)
    );
    this.scan = scan;
    scan.catch(() => {
      if (this.scan === scan) this.scanFailed = true;
    });
  }

  private endRescanDelay(): void {
    if (!this.rescanDelay) return;
    window.clearTimeout(this.rescanDelay.timer);
    this.rescanDelay.release();
    this.rescanDelay = null;
  }

  private async scanAll(generation: number): Promise<void> {
    const superseded = () =>
      generation !== this.scanGeneration || this.disposed;
    if (superseded()) return;
    const { app } = this.deps;
    const next = new Map<string, AgentTradeIndexEntry>();
    const readVersions = new Map<string, number>();
    const slicer = createTimeSlicer();
    for (const file of app.vault.getMarkdownFiles()) {
      if (!this.isJournalNote(file)) continue;
      readVersions.set(file.path, this.versions.get(file.path) ?? 0);
      try {
        next.set(file.path, await this.readEntry(file));
      } catch (error) {
        if (app.vault.getAbstractFileByPath(file.path) === file) throw error;
      }
      await slicer.maybeYield();
      if (superseded()) return;
    }
    this.entries.clear();
    this.applied.clear();
    for (const [path, entry] of next) {
      this.entries.set(path, entry);
      this.applied.set(path, readVersions.get(path)!);
    }
    for (const path of [...this.dirty]) {
      if (!readVersions.has(path)) {
        if (!this.isJournalNote(app.vault.getAbstractFileByPath(path))) {
          this.dirty.delete(path);
        }
      }
    }
    for (const [path, version] of readVersions) {
      if ((this.versions.get(path) ?? 0) !== version) this.dirty.add(path);
      else this.dirty.delete(path);
    }
    this.scanApplied = true;
    this.notify();
  }

  private maybeRescanBulkChange(): void {
    if (this.rescanDelay) {
      this.startScan(BULK_RESCAN_DELAY_MS);
      return;
    }
    const threshold = Math.max(BULK_CHANGE_MIN_NOTES, this.entries.size / 2);
    if (this.scanApplied && this.dirty.size > threshold) {
      this.startScan(BULK_RESCAN_DELAY_MS);
    }
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
