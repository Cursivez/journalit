import type { App, TFile } from 'obsidian';
import { createTimeSlicer } from '../../../utils/mainThreadYield';
import {
  ensureTradeIdentityFrontmatter,
  isStrictTradeId,
} from '../../../utils/tradeIdentity';
import { processFrontmatter } from '../../../utils/frontmatterWrite';
import { eventBus } from '../../events';
import type { AgentTradeIndex, AgentTradeIndexEntry } from './AgentTradeIndex';
import {
  compareMissedTradeIdentityOrder,
  generateMissedTradeAgentId,
  isMissedTradeAgentId,
  MISSED_TRADE_AGENT_ID_KEY,
} from './missedTradeIdentityStore';
import {
  reportUnreadableTradeNote,
  UnreadableTradeNoteTracker,
  type UnreadableTradeNote,
} from './unreadableTradeNotes';

const MISSED_TRADE_IDENTITIES_UNAVAILABLE_ERROR =
  'Missed trade identities are temporarily unavailable';
const TRADE_IDENTITIES_UNAVAILABLE_ERROR =
  'Trade identities are temporarily unavailable';

const ID_JOB_BATCH_SIZE = 25;
const ID_JOB_CHECK_DELAY_MS = 500;

export interface AgentTradeIdentityRecord {
  file: TFile;
  tradeId: string;
  tradeType: 'regular' | 'missed' | 'backtest';
  tradeRevision?: number;
}

interface Catalog {
  readonly records: readonly AgentTradeIdentityRecord[];
  readonly missedRecords: readonly { file: TFile; tradeId: string }[];
  readonly byId: ReadonlyMap<string, AgentTradeIdentityRecord>;
  readonly ids: ReadonlySet<string>;
  readonly pendingCore: readonly AgentTradeIndexEntry[];
  readonly pendingMissed: readonly AgentTradeIndexEntry[];
  readonly unreadableCore: readonly UnreadableTradeNote[];
  readonly unreadableMissed: readonly UnreadableTradeNote[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getTradeRevision(value: unknown): number | undefined {
  const parsed =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : undefined;

  return parsed !== undefined && Number.isSafeInteger(parsed) && parsed >= 0
    ? parsed
    : undefined;
}

function byIdentityOrder(
  a: AgentTradeIndexEntry,
  b: AgentTradeIndexEntry
): number {
  return compareMissedTradeIdentityOrder(a.file, b.file);
}

type PendingKind = 'core' | 'missed';

function pendingItems(
  kind: PendingKind,
  entries: readonly AgentTradeIndexEntry[]
) {
  return entries.map((entry) => ({
    key: `${kind}:${entry.file.path}`,
    kind,
    entry,
  }));
}

function pendingKeys(
  kind: PendingKind,
  entries: readonly AgentTradeIndexEntry[]
): string[] {
  return pendingItems(kind, entries).map((item) => item.key);
}

function unreadable(entry: AgentTradeIndexEntry): UnreadableTradeNote {
  return { path: entry.file.path, ...entry.problem! };
}

export class AgentTradeIdentityService {
  private catalogCache: Catalog | null = null;
  private readonly entryByRecord = new WeakMap<
    AgentTradeIdentityRecord,
    AgentTradeIndexEntry
  >();
  private job: Promise<void> | null = null;
  private waiting = 0;
  private attempted = new Set<string>();
  private readonly priority = new Map<string, number>();
  private batchDone = Promise.resolve();
  private settleBatch: () => void = () => undefined;
  private checkTimer: number | null = null;
  private readonly unsubscribeIndex: () => void;
  private disposed = false;

  constructor(
    private readonly app: App,
    private readonly index: AgentTradeIndex,
    private readonly unreadableNotes: UnreadableTradeNoteTracker = new UnreadableTradeNoteTracker()
  ) {
    this.unsubscribeIndex = index.onChange(() => {
      this.catalogCache = null;
      this.scheduleIdCheck();
    });
  }

  start(): void {
    this.index.start();
  }

  dispose(): void {
    this.disposed = true;
    this.unsubscribeIndex();
    if (this.checkTimer !== null) window.clearTimeout(this.checkTimer);
    this.checkTimer = null;
    this.index.dispose();
  }

  public async listTradeIdentitiesStrict(): Promise<
    readonly AgentTradeIdentityRecord[]
  > {
    try {
      const catalog = await this.currentCatalog('all');
      this.recordUnreadable(catalog, 'all');
      return catalog.records;
    } catch {
      throw new Error(TRADE_IDENTITIES_UNAVAILABLE_ERROR);
    }
  }

  public async resolveTradeId(
    tradeId: string
  ): Promise<AgentTradeIdentityRecord | null> {
    if (!isStrictTradeId(tradeId)) {
      return null;
    }
    try {
      const catalog = await this.currentCatalog('none');
      this.recordUnreadable(catalog, 'all');
      return catalog.byId.get(tradeId) ?? null;
    } catch {
      throw new Error(TRADE_IDENTITIES_UNAVAILABLE_ERROR);
    }
  }

  public async listMissedTradeIdentitiesStrict(): Promise<
    readonly { file: TFile; tradeId: string }[]
  > {
    try {
      const catalog = await this.currentCatalog('missed');
      this.recordUnreadable(catalog, 'missed');
      return catalog.missedRecords;
    } catch {
      throw new Error(MISSED_TRADE_IDENTITIES_UNAVAILABLE_ERROR);
    }
  }

  public async resolveMissedTradeId(tradeId: string): Promise<TFile | null> {
    if (!isMissedTradeAgentId(tradeId)) {
      return null;
    }
    try {
      const catalog = await this.currentCatalog('none');
      this.recordUnreadable(catalog, 'missed');
      const record = catalog.byId.get(tradeId);
      return record?.tradeType === 'missed' ? record.file : null;
    } catch {
      throw new Error(MISSED_TRADE_IDENTITIES_UNAVAILABLE_ERROR);
    }
  }

  public async readTradeSource(
    record: AgentTradeIdentityRecord
  ): Promise<Record<string, unknown> | null> {
    const entry = this.entryByRecord.get(record);
    if (!entry) {
      throw new Error(
        `Trade identity for "${record.file.path}" was not served by this service`
      );
    }
    if (record.tradeType === 'missed') {
      return {
        ...entry.frontmatter,
        path: entry.file.path,
        isMissedTrade: true,
      };
    }
    return this.index.readTradeDataRow(entry);
  }

  public async readTradeDataRows(): Promise<Array<Record<string, unknown>>> {
    await this.index.whenCurrent();
    const rows: Array<Record<string, unknown>> = [];
    const slicer = createTimeSlicer();
    for (const entry of this.index.list()) {
      const row = await this.index.readTradeDataRow(entry);
      if (row) rows.push(row);
      await slicer.maybeYield();
    }
    return rows;
  }

  private async currentCatalog(
    waitFor: 'all' | 'missed' | 'none'
  ): Promise<Catalog> {
    await this.index.whenCurrent();
    let catalog = this.catalog();
    const pending = [
      ...(waitFor === 'all' ? pendingKeys('core', catalog.pendingCore) : []),
      ...(waitFor === 'none'
        ? []
        : pendingKeys('missed', catalog.pendingMissed)),
    ];
    if (pending.length === 0) return catalog;

    this.waiting += 1;
    for (const key of pending) {
      this.priority.set(key, (this.priority.get(key) ?? 0) + 1);
    }
    try {
      const job = this.runIdJob();
      while (this.job === job) {
        const now = this.catalog();
        const nowPending = new Set([
          ...pendingKeys('core', now.pendingCore),
          ...pendingKeys('missed', now.pendingMissed),
        ]);
        if (
          !pending.some(
            (key) => !this.attempted.has(key) && nowPending.has(key)
          )
        ) {
          break;
        }
        await Promise.race([job, this.batchDone]);
      }
      if (this.job !== job) await job;
    } finally {
      this.waiting -= 1;
      for (const key of pending) {
        const count = this.priority.get(key)! - 1;
        if (count === 0) this.priority.delete(key);
        else this.priority.set(key, count);
      }
    }
    await this.index.whenCurrent();
    catalog = this.catalog();
    const stillPending = new Set([
      ...pendingKeys('core', catalog.pendingCore),
      ...pendingKeys('missed', catalog.pendingMissed),
    ]);
    if (pending.some((key) => stillPending.has(key))) {
      throw new Error('A trade note could not be given an identity');
    }
    return catalog;
  }

  private recordUnreadable(catalog: Catalog, kinds: 'all' | 'missed'): void {
    if (kinds === 'all')
      this.unreadableNotes.record('core', catalog.unreadableCore);
    this.unreadableNotes.record('missed', catalog.unreadableMissed);
    for (const notes of [catalog.unreadableCore, catalog.unreadableMissed]) {
      for (const { path, ...problem } of notes) {
        const entry = this.index.get(path);
        if (entry) reportUnreadableTradeNote(this.app, entry.file, problem);
      }
    }
  }

  private catalog(): Catalog {
    this.catalogCache ??= this.buildCatalog();
    return this.catalogCache;
  }

  private buildCatalog(): Catalog {
    const core: AgentTradeIndexEntry[] = [];
    const missed: AgentTradeIndexEntry[] = [];
    const unreadableCore: UnreadableTradeNote[] = [];
    const unreadableMissed: UnreadableTradeNote[] = [];
    for (const entry of this.index.list()) {
      if (entry.core) {
        if (entry.problem) unreadableCore.push(unreadable(entry));
        else core.push(entry);
      }
      if (entry.missed) {
        if (entry.problem) unreadableMissed.push(unreadable(entry));
        else missed.push(entry);
      }
      if (entry.plan && entry.problem) unreadableCore.push(unreadable(entry));
    }
    core.sort(byIdentityOrder);
    missed.sort(byIdentityOrder);

    const ids = new Set<string>();
    const byId = new Map<string, AgentTradeIdentityRecord>();
    const records: AgentTradeIdentityRecord[] = [];
    const pendingCore: AgentTradeIndexEntry[] = [];
    for (const entry of core) {
      const tradeId = entry.frontmatter.tradeId;
      if (!isStrictTradeId(tradeId) || ids.has(tradeId)) {
        pendingCore.push(entry);
        continue;
      }
      ids.add(tradeId);
      const tradeRevision = getTradeRevision(entry.frontmatter.tradeRevision);
      const record: AgentTradeIdentityRecord = {
        file: entry.file,
        tradeId,
        tradeType: entry.core!,
        ...(tradeRevision === undefined ? {} : { tradeRevision }),
      };
      this.entryByRecord.set(record, entry);
      byId.set(tradeId, record);
      records.push(record);
    }

    const missedRecords: Array<{ file: TFile; tradeId: string }> = [];
    const pendingMissed: AgentTradeIndexEntry[] = [];
    for (const entry of missed) {
      const tradeId = entry.frontmatter[MISSED_TRADE_AGENT_ID_KEY];
      if (!isMissedTradeAgentId(tradeId) || ids.has(tradeId)) {
        pendingMissed.push(entry);
        continue;
      }
      ids.add(tradeId);
      const record: AgentTradeIdentityRecord = {
        file: entry.file,
        tradeId,
        tradeType: 'missed',
      };
      this.entryByRecord.set(record, entry);
      byId.set(tradeId, record);
      records.push(record);
      missedRecords.push({ file: entry.file, tradeId });
    }

    return {
      records,
      missedRecords,
      byId,
      ids,
      pendingCore,
      pendingMissed,
      unreadableCore,
      unreadableMissed,
    };
  }

  private scheduleIdCheck(): void {
    if (this.disposed || this.job || this.checkTimer !== null) return;
    this.checkTimer = window.setTimeout(() => {
      this.checkTimer = null;
      if (this.disposed || this.job) return;
      const catalog = this.catalog();
      if (catalog.pendingCore.length + catalog.pendingMissed.length === 0) {
        return;
      }
      this.runIdJob().catch((error: unknown) => {
        console.warn('Journalit: adding agent trade IDs failed', error);
      });
    }, ID_JOB_CHECK_DELAY_MS);
  }

  private runIdJob(): Promise<void> {
    if (!this.job) {
      const job = this.writeMissingIds();
      this.job = job;
      const settle = () => {
        if (this.job === job) this.job = null;
      };
      job.then(settle, settle);
    }
    return this.job;
  }

  private async writeMissingIds(): Promise<void> {
    this.attempted = new Set();
    this.finishBatch();
    const slicer = createTimeSlicer();
    try {
      while (!this.disposed) {
        await this.index.whenCurrent();
        const catalog = this.catalog();
        const batch = [
          ...pendingItems('core', catalog.pendingCore),
          ...pendingItems('missed', catalog.pendingMissed),
        ]
          .filter((item) => !this.attempted.has(item.key))
          .sort(
            (a, b) =>
              Number(this.priority.has(b.key)) -
              Number(this.priority.has(a.key))
          )
          .slice(0, ID_JOB_BATCH_SIZE);
        if (batch.length === 0) return;

        const ids = new Set(catalog.ids);
        await Promise.all(
          batch.map(async ({ key, kind, entry }) => {
            try {
              await (kind === 'core'
                ? this.persistFreshCoreId(entry.file, entry.core!, ids)
                : this.persistFreshMissedId(entry.file, ids));
            } catch (error) {
              console.warn(
                `Journalit: could not add an agent trade ID to "${entry.file.path}"`,
                error
              );
            }
            this.index.markDirty(entry.file.path);
            this.attempted.add(key);
          })
        );
        this.finishBatch();
        if (this.waiting === 0) await slicer.maybeYield();
      }
    } finally {
      this.finishBatch();
    }
  }

  private finishBatch(): void {
    this.settleBatch();
    this.batchDone = new Promise((resolve) => (this.settleBatch = resolve));
  }

  private async persistFreshCoreId(
    file: TFile,
    tradeType: 'regular' | 'backtest',
    assignedIds: Set<string>
  ): Promise<void> {
    let persistedId = '';
    let identityChanged = false;

    await processFrontmatter(this.app, file, (frontmatter: unknown) => {
      if (!isRecord(frontmatter)) {
        throw new Error(TRADE_IDENTITIES_UNAVAILABLE_ERROR);
      }

      const currentId = frontmatter.tradeId;
      if (isStrictTradeId(currentId) && !assignedIds.has(currentId)) {
        const identity = ensureTradeIdentityFrontmatter(frontmatter);
        persistedId = identity.tradeId;
        identityChanged = identity.changed;
      } else {
        do {
          persistedId = ensureTradeIdentityFrontmatter(frontmatter, {
            forceNewTradeId: true,
          }).tradeId;
        } while (assignedIds.has(persistedId));
        identityChanged = true;
      }
      assignedIds.add(persistedId);
    });
    if (identityChanged) {
      eventBus.publish(
        tradeType === 'backtest' ? 'backtest-trade:changed' : 'trade:changed',
        { action: 'updated', filePath: file.path, timestamp: Date.now() }
      );
    }
  }

  private async persistFreshMissedId(
    file: TFile,
    assignedIds: Set<string>
  ): Promise<void> {
    let identityChanged = false;

    await processFrontmatter(this.app, file, (frontmatter: unknown) => {
      if (!isRecord(frontmatter)) {
        throw new Error(MISSED_TRADE_IDENTITIES_UNAVAILABLE_ERROR);
      }
      const currentId = frontmatter[MISSED_TRADE_AGENT_ID_KEY];
      if (isMissedTradeAgentId(currentId) && !assignedIds.has(currentId)) {
        assignedIds.add(currentId);
        return;
      }
      let tradeId = generateMissedTradeAgentId();
      while (assignedIds.has(tradeId)) {
        tradeId = generateMissedTradeAgentId();
      }
      assignedIds.add(tradeId);
      frontmatter[MISSED_TRADE_AGENT_ID_KEY] = tradeId;
      identityChanged = true;
    });
    if (identityChanged) {
      eventBus.publish('missed-trade:changed', {
        action: 'updated',
        filePath: file.path,
        timestamp: Date.now(),
      });
    }
  }
}
