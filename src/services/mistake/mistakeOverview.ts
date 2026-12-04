import type { HomeCustomRange } from '../../settings/homePeriod';
import { normalizeEntityKey } from '../noteEntity/entityKey';
import { createMistakeLabelCanonicalizer } from './mistakeNameMatching';
import {
  indexSessionMistakeOccurrences,
  classifySessionOccurrence,
  sessionHistoryBlock,
} from './mistakeSessionOccurrences';
import type {
  Mistake,
  MistakeSessionRecord,
  MistakeTradeRecord,
} from './types';

export const MISTAKE_OVERVIEW_WINDOWS = [25, 50, 100] as const;
export type MistakeOverviewWindow = (typeof MISTAKE_OVERVIEW_WINDOWS)[number];

export const MISTAKE_HISTORY_BLOCK_TRADES = 10;
export const MISTAKE_HISTORY_BLOCKS = 10;
const MISTAKE_OVERVIEW_MIN_BLOCK_TRADES = 5;
export const MISTAKE_BASELINE_WINDOWS = 2;
export const MISTAKE_BASELINE_MIN_TRADES = 20;
const MISTAKE_AVERAGE_MIN_BLOCKS = 3;

export function hasMistakeBaseline(
  windowSize: number,
  baselineTrades: number
): boolean {
  return (
    windowSize > 0 &&
    baselineTrades >= Math.min(windowSize, MISTAKE_BASELINE_MIN_TRADES)
  );
}

export function mistakeHistoryAverage(
  history: readonly number[]
): number | null {
  if (history.length < MISTAKE_AVERAGE_MIN_BLOCKS) return null;
  return history.reduce((sum, times) => sum + times, 0) / history.length;
}

export function isMistakeOverviewWindow(
  value: unknown
): value is MistakeOverviewWindow {
  return MISTAKE_OVERVIEW_WINDOWS.some((option) => option === value);
}

type MistakeDateRange = HomeCustomRange;

export type MistakeOverviewPeriod =
  | { kind: 'all' }
  | { kind: 'last'; trades: MistakeOverviewWindow }
  | { kind: 'range'; range: MistakeDateRange };

export const DEFAULT_MISTAKE_OVERVIEW_PERIOD: MistakeOverviewPeriod = {
  kind: 'all',
};

export function resolveMistakeWindow(
  days: readonly string[],
  period: MistakeOverviewPeriod
): { start: number; end: number; size: number } {
  if (period.kind === 'all') {
    return { start: 0, end: days.length, size: days.length };
  }
  if (period.kind === 'last') {
    return {
      start: Math.max(0, days.length - period.trades),
      end: days.length,
      size: period.trades,
    };
  }
  let start = 0;
  while (start < days.length && days[start] < period.range.start) start += 1;
  let end = start;
  while (end < days.length && days[end] <= period.range.end) end += 1;
  return { start, end, size: end - start };
}

export const UNTAGGED_MISTAKE_FILTER_VALUE =
  '\u0000journalit:mistake-filter:untagged';

export function narrowMistakeOverviewToTags<
  M extends Pick<Mistake, 'name' | 'tags'>,
>(
  trades: readonly MistakeTradeRecord[],
  mistakes: readonly M[],
  tags: readonly string[],
  sessions: readonly MistakeSessionRecord[]
): {
  trades: readonly MistakeTradeRecord[];
  mistakes: readonly M[];
  sessions: readonly MistakeSessionRecord[];
} {
  if (tags.length === 0) return { trades, mistakes, sessions };
  const includeUntagged = tags.includes(UNTAGGED_MISTAKE_FILTER_VALUE);
  const tagKeys = new Set(tags.map((tag) => tag.trim().toLowerCase()));
  const matches = (mistake: M) =>
    mistake.tags.length === 0
      ? includeUntagged
      : mistake.tags.some((tag) => tagKeys.has(tag.trim().toLowerCase()));

  const known = new Map<string, boolean>();
  for (const mistake of mistakes) {
    known.set(normalizeEntityKey(mistake.name), matches(mistake));
  }
  const keepLabel = (label: string) =>
    known.get(normalizeEntityKey(label)) ?? includeUntagged;

  return {
    mistakes: mistakes.filter(matches),
    trades: trades.map((trade) => {
      const kept = trade.mistakes.filter(keepLabel);
      return kept.length === trade.mistakes.length
        ? trade
        : { ...trade, mistakes: kept };
    }),
    sessions: sessions.flatMap((session) => {
      const kept = session.mistakes.filter(keepLabel);
      return kept.length > 0 ? [{ ...session, mistakes: kept }] : [];
    }),
  };
}

export const NO_SETUP_MISTAKE_FILTER_VALUE =
  '\u0000journalit:mistake-filter:no-setup';

export const MISTAKE_TRADE_SIDES = ['long', 'short'] as const;
export type MistakeTradeSide = (typeof MISTAKE_TRADE_SIDES)[number];

export interface MistakeTradeFilters {
  sides: readonly MistakeTradeSide[];
  setups: readonly string[];
}

export function hasMistakeTradeFilters(filters: MistakeTradeFilters): boolean {
  return filters.sides.length > 0 || filters.setups.length > 0;
}

export function filterMistakeTrades(
  trades: readonly MistakeTradeRecord[],
  filters: MistakeTradeFilters
): readonly MistakeTradeRecord[] {
  if (!hasMistakeTradeFilters(filters)) return trades;
  const sides = new Set<string>(filters.sides);
  const includeNoSetup = filters.setups.includes(NO_SETUP_MISTAKE_FILTER_VALUE);
  const setupKeys = new Set(
    filters.setups.map((setup) => setup.trim().toLowerCase())
  );
  return trades.filter(
    (trade) =>
      (sides.size === 0 || (trade.side !== null && sides.has(trade.side))) &&
      (setupKeys.size === 0 ||
        (trade.setups.length === 0
          ? includeNoSetup
          : trade.setups.some((setup) =>
              setupKeys.has(setup.trim().toLowerCase())
            )))
  );
}

export interface MistakeOverviewRow {
  mistakeId: string;
  name: string;
  count: number;
  sessionCount: number;
  missedCount: number;
  baselineRate: number | null;
  pnl: number;
  history: number[];
  tradesSinceLast: number | null;
}

export interface MistakeOverviewBlock {
  from: string;
  to: string;
}

export interface MistakeOverviewSide {
  trades: number;
  averagePnl: number | null;
}

export interface MistakeOverviewPoint {
  tradingDay: string;
  pnl: number | null;
  mistakes: string[];
  actual: number;
  clean: number;
}

export interface MistakeOverview {
  period: MistakeOverviewPeriod;
  windowSize: number;
  tradesInWindow: number;
  taggedTrades: number;
  taggedPnl: number;
  withMistake: MistakeOverviewSide;
  clean: MistakeOverviewSide;
  taggedShare: number | null;
  previousTaggedShare: number | null;
  blocks: MistakeOverviewBlock[];
  blockTrades: number;
  tradesAfterWindow: number;
  rows: MistakeOverviewRow[];
  equity: MistakeOverviewPoint[];
}

interface KeyedTrade {
  trade: MistakeTradeRecord;
  keys: Set<string>;
}

export function compareMistakeTrades(
  a: MistakeTradeRecord,
  b: MistakeTradeRecord
): number {
  return (
    a.entryTime.localeCompare(b.entryTime) ||
    (a.path ?? '').localeCompare(b.path ?? '')
  );
}

function side(trades: readonly KeyedTrade[]): MistakeOverviewSide {
  let count = 0;
  let total = 0;
  for (const { trade } of trades) {
    if (trade.pnl === null) continue;
    count += 1;
    total += trade.pnl;
  }
  return { trades: count, averagePnl: count > 0 ? total / count : null };
}

function taggedShare(trades: readonly KeyedTrade[]): number | null {
  if (trades.length === 0) return null;
  return (
    trades.filter(({ trade }) => trade.mistakes.length > 0).length /
    trades.length
  );
}

function mistakeKeySet(names: readonly string[]): Set<string> {
  const keys = new Set<string>();
  for (const name of names) {
    const key = normalizeEntityKey(name);
    if (key) keys.add(key);
  }
  return keys;
}

export function computeMistakeOverview(input: {
  trades: readonly MistakeTradeRecord[];
  sessions: readonly MistakeSessionRecord[];
  mistakes: ReadonlyArray<Pick<Mistake, 'id' | 'name'>>;
  period: MistakeOverviewPeriod;
  today: string;
}): MistakeOverview {
  const { period } = input;
  const all: KeyedTrade[] = input.trades
    .filter((trade) => trade.tradingDay <= input.today)
    .sort(compareMistakeTrades)
    .map((trade) => ({
      trade,
      keys: mistakeKeySet(trade.mistakes),
    }));
  const {
    start: windowStart,
    end: windowEnd,
    size: windowSize,
  } = resolveMistakeWindow(
    all.map(({ trade }) => trade.tradingDay),
    period
  );
  const window = all.slice(windowStart, windowEnd);
  const baselineStart = Math.max(
    0,
    windowStart - windowSize * MISTAKE_BASELINE_WINDOWS
  );
  const baseline = all.slice(baselineStart, windowStart);
  const previous = all.slice(
    Math.max(0, windowStart - windowSize),
    windowStart
  );
  const hasBaseline = hasMistakeBaseline(windowSize, baseline.length);

  const blockTrades = Math.max(
    MISTAKE_OVERVIEW_MIN_BLOCK_TRADES,
    Math.ceil(window.length / MISTAKE_HISTORY_BLOCKS)
  );
  const blockCount = Math.floor(window.length / blockTrades);
  const historyStart = windowEnd - blockCount * blockTrades;
  const blocks: MistakeOverviewBlock[] = Array.from(
    { length: blockCount },
    (_, index) => {
      const first = historyStart + index * blockTrades;
      return {
        from: all[first].trade.tradingDay,
        to: all[first + blockTrades - 1].trade.tradingDay,
      };
    }
  );

  const sessionOccurrences = indexSessionMistakeOccurrences(
    input.sessions,
    all.map(({ trade }) => trade),
    input.today
  );

  const rows = input.mistakes.map((mistake): MistakeOverviewRow => {
    const key = normalizeEntityKey(mistake.name);
    let count = 0;
    let pnl = 0;
    for (const { trade, keys } of window) {
      if (!keys.has(key)) continue;
      count += 1;
      pnl += trade.pnl ?? 0;
    }
    const history = new Array<number>(blockCount).fill(0);
    for (let index = historyStart; index < windowEnd; index += 1) {
      if (all[index].keys.has(key)) {
        history[Math.floor((index - historyStart) / blockTrades)] += 1;
      }
    }
    let lastIndex = -1;
    for (let index = all.length - 1; index >= 0; index -= 1) {
      if (all[index].keys.has(key)) {
        lastIndex = index;
        break;
      }
    }
    let baselineCount = baseline.filter(({ keys }) => keys.has(key)).length;
    let sessionCount = 0;
    let missedCount = 0;
    let lastSessionAfterTrade: number | null = null;
    for (const occurrence of sessionOccurrences.get(key) ?? []) {
      lastSessionAfterTrade = occurrence.afterTrade;
      const placement = classifySessionOccurrence(
        occurrence,
        period,
        baselineStart,
        windowStart
      );
      if (placement === 'window') {
        if (occurrence.source === 'missed') missedCount += 1;
        else sessionCount += 1;
        const block = sessionHistoryBlock(
          occurrence,
          historyStart,
          blockTrades,
          blockCount
        );
        if (block !== null) history[block] += 1;
      } else if (placement === 'baseline') {
        baselineCount += 1;
      }
    }
    const lastPosition =
      lastSessionAfterTrade === null
        ? lastIndex
        : Math.max(lastIndex, lastSessionAfterTrade);
    return {
      mistakeId: mistake.id,
      name: mistake.name,
      count: count + sessionCount + missedCount,
      sessionCount,
      missedCount,
      baselineRate: hasBaseline ? baselineCount / baseline.length : null,
      pnl,
      history,
      tradesSinceLast:
        lastIndex < 0 && lastSessionAfterTrade === null
          ? null
          : all.length - 1 - lastPosition,
    };
  });
  rows.sort(
    (a, b) =>
      Number(b.count > 0) - Number(a.count > 0) ||
      a.pnl - b.pnl ||
      b.count - a.count ||
      a.name.localeCompare(b.name)
  );

  const tagged = window.filter(({ trade }) => trade.mistakes.length > 0);
  const untagged = window.filter(({ trade }) => trade.mistakes.length === 0);
  const canonicalLabels = createMistakeLabelCanonicalizer(
    input.mistakes.map((mistake) => mistake.name)
  );
  let actual = 0;
  let clean = 0;
  const equity = window.map(({ trade }): MistakeOverviewPoint => {
    const tradePnl = trade.pnl ?? 0;
    actual += tradePnl;
    if (trade.mistakes.length === 0) clean += tradePnl;
    return {
      tradingDay: trade.tradingDay,
      pnl: trade.pnl,
      mistakes: canonicalLabels(trade.mistakes),
      actual,
      clean,
    };
  });

  return {
    period,
    windowSize,
    tradesInWindow: window.length,
    taggedTrades: tagged.length,
    taggedPnl: tagged.reduce((sum, { trade }) => sum + (trade.pnl ?? 0), 0),
    withMistake: side(tagged),
    clean: side(untagged),
    taggedShare: taggedShare(window),
    previousTaggedShare: hasMistakeBaseline(windowSize, previous.length)
      ? taggedShare(previous)
      : null,
    blocks,
    blockTrades,
    tradesAfterWindow: all.length - windowEnd,
    rows,
    equity,
  };
}

export type MistakeTrend = 'up' | 'down' | 'flat';

export function getMistakeTrend(
  count: number,
  usual: number | null
): MistakeTrend | null {
  if (usual === null || Math.max(count, usual) < 2) return null;
  if (count > usual * 1.25) return 'up';
  if (count < usual * 0.75) return 'down';
  return 'flat';
}

export function isRepeatingLeak(row: MistakeOverviewRow): boolean {
  return row.count >= 2 && row.pnl < 0;
}
