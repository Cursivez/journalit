import { reviewMistakeOccurrences } from './mistakeOccurrences';
import { mistakeMatchKey } from './mistakeNameMatching';
import type { MistakeOverviewPeriod } from './mistakeOverview';
import type { MistakeSessionRecord, MistakeTradeRecord } from './types';

export interface MistakeSessionOccurrence {
  source: MistakeSessionRecord['source'];
  tradingDay: string;
  afterTrade: number;
}

export function indexSessionMistakeOccurrences(
  sessions: readonly MistakeSessionRecord[],
  sortedTrades: readonly MistakeTradeRecord[],
  today: string
): Map<string, MistakeSessionOccurrence[]> {
  const byKey = new Map<string, MistakeSessionOccurrence[]>();
  const days = sessions
    .filter((session) => session.tradingDay <= today)
    .sort((a, b) => a.tradingDay.localeCompare(b.tradingDay));
  const missed = days.filter((session) => session.source === 'missed');
  const occurrences = [
    ...missed.flatMap((session) =>
      session.mistakes.map((label) => ({
        source: 'missed' as const,
        tradingDay: session.tradingDay,
        key: mistakeMatchKey(label),
      }))
    ),
    ...reviewMistakeOccurrences([...sortedTrades, ...missed], days),
  ].sort((a, b) => a.tradingDay.localeCompare(b.tradingDay));
  let tradesThroughDay = 0;
  for (const occurrence of occurrences) {
    while (
      tradesThroughDay < sortedTrades.length &&
      sortedTrades[tradesThroughDay].tradingDay <= occurrence.tradingDay
    )
      tradesThroughDay += 1;
    const forKey = byKey.get(occurrence.key) ?? [];
    forKey.push({
      source: occurrence.source,
      tradingDay: occurrence.tradingDay,
      afterTrade: tradesThroughDay - 1,
    });
    byKey.set(occurrence.key, forKey);
  }
  return byKey;
}

export function classifySessionOccurrence(
  occurrence: MistakeSessionOccurrence,
  period: MistakeOverviewPeriod,
  baselineStart: number,
  windowStart: number
): 'window' | 'baseline' | null {
  const inWindow =
    period.kind === 'range'
      ? occurrence.tradingDay >= period.range.start &&
        occurrence.tradingDay <= period.range.end
      : windowStart === 0 || occurrence.afterTrade >= windowStart;
  if (inWindow) return 'window';
  if (
    occurrence.afterTrade < windowStart &&
    (baselineStart === 0 || occurrence.afterTrade >= baselineStart)
  )
    return 'baseline';
  return null;
}

export function sessionHistoryBlock(
  occurrence: MistakeSessionOccurrence,
  historyStart: number,
  blockTrades: number,
  blockCount: number
): number | null {
  if (blockCount === 0 || occurrence.afterTrade < historyStart) return null;
  return Math.min(
    blockCount - 1,
    Math.floor((occurrence.afterTrade - historyStart) / blockTrades)
  );
}
