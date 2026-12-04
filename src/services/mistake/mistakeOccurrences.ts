import { getTradeMarketSide } from '../trade/core/TradeDirection';
import { inferStoredTradeType } from '../../utils/tradeTypeRouting';
import { getTradingDayString } from '../../utils/tradingDayUtils';
import { isPnlContributingTrade } from '../../utils/tradeStatusUtils';
import {
  calculateSetupTradePnl,
  toSetupTradePnlInput,
} from '../setup/setupTradePnl';
import { mistakeMatchKey } from './mistakeNameMatching';
import type { MistakeSessionRecord, MistakeTradeRecord } from './types';

type MistakeTradeSource = 'trade' | 'missed' | 'backtest';
export type MistakeOccurrenceSource = MistakeTradeSource | 'review';

type PluginWithTradeSettings = Parameters<typeof getTradingDayString>[1];

export interface MistakeOccurrenceData {
  trades: readonly unknown[];
  reviewMistakesByTradingDay: Readonly<Record<string, readonly unknown[]>>;
  plugin: PluginWithTradeSettings;
}

export interface MistakeOccurrenceRequest {
  sources: readonly MistakeOccurrenceSource[];
}

interface MistakeTradeOccurrence {
  source: MistakeTradeSource;
  tradingDay: string;
  label: string;
  key: string;
  trade: MistakeTradeRecord;
}

export interface MistakeReviewOccurrence {
  source: 'review';
  tradingDay: string;
  label: string;
  key: string;
}

type MistakeOccurrence = MistakeTradeOccurrence | MistakeReviewOccurrence;

export interface MistakeOccurrences {
  trades: MistakeTradeRecord[];
  missed: MistakeTradeRecord[];
  reviews: MistakeSessionRecord[];
  occurrences: MistakeOccurrence[];
}

const TRADE_SOURCE_BY_STORED_TYPE = {
  regular: 'trade',
  missed: 'missed',
  backtest: 'backtest',
} as const satisfies Record<
  ReturnType<typeof inferStoredTradeType>,
  MistakeTradeSource
>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mistakeLabels(value: unknown): string[] {
  const values = Array.isArray(value) ? value : [value];
  const labels: string[] = [];
  const seen = new Set<string>();
  for (const item of values) {
    if (
      typeof item !== 'string' &&
      typeof item !== 'number' &&
      typeof item !== 'boolean'
    )
      continue;
    const label = String(item).trim();
    if (!label) continue;
    const key = mistakeMatchKey(label);
    if (seen.has(key)) continue;
    seen.add(key);
    labels.push(label);
  }
  return labels;
}

function setupNames(value: unknown): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : [];
  return Array.isArray(value)
    ? value.flatMap((item) =>
        typeof item === 'string' && item.trim() ? [item.trim()] : []
      )
    : [];
}

function toDate(value: unknown): Date | null {
  if (value instanceof Date)
    return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value !== 'string' || !value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toTradeOccurrenceRecord(
  raw: unknown,
  sources: ReadonlySet<MistakeOccurrenceSource>,
  plugin: PluginWithTradeSettings
): { source: MistakeTradeSource; record: MistakeTradeRecord } | null {
  if (!isRecord(raw)) return null;
  const path = typeof raw.path === 'string' ? raw.path : undefined;
  const source =
    TRADE_SOURCE_BY_STORED_TYPE[
      inferStoredTradeType({
        filePath: path,
        type: raw.type,
        isMissedTrade: raw.isMissedTrade,
        isBacktestTrade: raw.isBacktestTrade,
      })
    ];
  if (!sources.has(source) || raw.tradeStatus === 'CANCELLED') return null;
  const entry = toDate(raw.entryTime);
  if (!entry) return null;

  const pnlInput = toSetupTradePnlInput(raw);
  return {
    source,
    record: {
      path,
      entryTime: entry.toISOString(),
      tradingDay: getTradingDayString(entry, plugin),
      mistakes: mistakeLabels(raw.mistake),
      instrument: typeof raw.instrument === 'string' ? raw.instrument : null,
      side: getTradeMarketSide(raw),
      setups: setupNames(raw.setup),
      pnl: isPnlContributingTrade(pnlInput)
        ? calculateSetupTradePnl(pnlInput)
        : null,
    },
  };
}

export interface MistakeLabelsOnDay {
  tradingDay: string;
  mistakes: readonly string[];
}

export function reviewMistakeOccurrences(
  trades: readonly MistakeLabelsOnDay[],
  reviews: readonly MistakeSessionRecord[]
): MistakeReviewOccurrence[] {
  const onTrade = new Set<string>();
  for (const trade of trades)
    for (const label of trade.mistakes)
      onTrade.add(`${trade.tradingDay}\u0000${mistakeMatchKey(label)}`);
  const occurrences: MistakeReviewOccurrence[] = [];
  for (const review of reviews) {
    if (review.source !== 'review') continue;
    const seen = new Set<string>();
    for (const label of review.mistakes) {
      const key = mistakeMatchKey(label);
      if (seen.has(key)) continue;
      seen.add(key);
      if (onTrade.has(`${review.tradingDay}\u0000${key}`)) continue;
      occurrences.push({
        source: 'review',
        tradingDay: review.tradingDay,
        label,
        key,
      });
    }
  }
  return occurrences;
}

export function readMistakeOccurrences(
  data: MistakeOccurrenceData,
  request: MistakeOccurrenceRequest
): MistakeOccurrences {
  const sources = new Set(request.sources);
  const tradeEntries = data.trades.flatMap((raw) => {
    const entry = toTradeOccurrenceRecord(raw, sources, data.plugin);
    return entry ? [entry] : [];
  });
  const trades: MistakeTradeRecord[] = [];
  const missed: MistakeTradeRecord[] = [];
  for (const { source, record } of tradeEntries)
    (source === 'missed' ? missed : trades).push(record);
  const reviews = sources.has('review')
    ? Object.entries(data.reviewMistakesByTradingDay).flatMap(
        ([tradingDay, labels]): MistakeSessionRecord[] => {
          const mistakes = mistakeLabels(labels);
          return mistakes.length > 0
            ? [{ source: 'review', tradingDay, mistakes }]
            : [];
        }
      )
    : [];
  const occurrences: MistakeOccurrence[] = tradeEntries.flatMap(
    ({ source, record }) =>
      record.mistakes.map((label) => ({
        source,
        tradingDay: record.tradingDay,
        label,
        key: mistakeMatchKey(label),
        trade: record,
      }))
  );
  occurrences.push(
    ...reviewMistakeOccurrences([...trades, ...missed], reviews)
  );
  return { trades, missed, reviews, occurrences };
}
