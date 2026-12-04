import { normalizeEntityKey } from '../noteEntity/entityKey';
import {
  compareMistakeTrades,
  getMistakeTrend,
  MISTAKE_BASELINE_WINDOWS,
  hasMistakeBaseline,
  MISTAKE_HISTORY_BLOCK_TRADES,
  MISTAKE_HISTORY_BLOCKS,
  type MistakeOverviewBlock,
  type MistakeOverviewSide,
  type MistakeOverviewPeriod,
  type MistakeTrend,
  resolveMistakeWindow,
} from './mistakeOverview';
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

const MISTAKE_CALENDAR_WEEKS = 52;
const WEEKDAY_MIN_TIMES = 3;
const WEEKDAY_STANDOUT_LIFT = 1.5;
const EVEN_SHARE = 0.1;

type MistakeDetailCost =
  | { kind: 'cost'; perTime: number; total: number }
  | { kind: 'better' }
  | { kind: 'even' }
  | { kind: 'no-clean' }
  | { kind: 'none' };

export interface MistakeCalendarDay {
  day: string;
  trades: number;
  times: number;
  missed: number;
  loggedInReview: boolean;
}

interface MistakeWeekdayStat {
  weekday: number;
  trades: number;
  times: number;
}

interface MistakeTogetherStat<Name = string> {
  name: Name;
  times: number;
  pnl: number;
}

export interface MistakeDetail {
  period: MistakeOverviewPeriod;
  windowSize: number;
  tradesInWindow: number;
  totalTrades: number;
  count: number;
  sessionCount: number;
  missedCount: number;
  usual: number | null;
  trend: MistakeTrend | null;
  withMistake: MistakeOverviewSide;
  clean: MistakeOverviewSide;
  cost: MistakeDetailCost;
  allTime: number;
  lastDay: string | null;
  tradesSinceLast: number | null;
  medianGap: number | null;
  longestClean: number;
  history: number[];
  blocks: MistakeOverviewBlock[];
  calendar: MistakeCalendarDay[];
  weekdayStandout: MistakeWeekdayStat | null;
  labels: string[];
  together: MistakeTogetherStat[];
  instruments: MistakeTogetherStat<string | null>[];
}

const DAY_MS = 86_400_000;

function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

function dayString(dayIndex: number): string {
  return new Date(dayIndex * DAY_MS).toISOString().slice(0, 10);
}

function mistakeWeekday(day: string): number {
  return (new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7;
}

function side(trades: readonly MistakeTradeRecord[]): MistakeOverviewSide {
  let count = 0;
  let total = 0;
  for (const trade of trades) {
    if (trade.pnl === null) continue;
    count += 1;
    total += trade.pnl;
  }
  return { trades: count, averagePnl: count > 0 ? total / count : null };
}

function costOf(
  withMistake: MistakeOverviewSide,
  clean: MistakeOverviewSide
): MistakeDetailCost {
  if (withMistake.averagePnl === null) return { kind: 'none' };
  if (clean.averagePnl === null) return { kind: 'no-clean' };
  const gap = clean.averagePnl - withMistake.averagePnl;
  const even = Math.abs(clean.averagePnl) * EVEN_SHARE;
  if (gap > even)
    return { kind: 'cost', perTime: gap, total: gap * withMistake.trades };
  if (gap < -even) return { kind: 'better' };
  return { kind: 'even' };
}

function addTogether<Name>(
  rows: Map<Name | string, MistakeTogetherStat<Name>>,
  key: Name | string,
  name: Name,
  pnl: number | null
): void {
  const row = rows.get(key) ?? { name, times: 0, pnl: 0 };
  row.times += 1;
  row.pnl += pnl ?? 0;
  rows.set(key, row);
}

function byTimes<Name extends string | null>(
  rows: Map<unknown, MistakeTogetherStat<Name>>
): MistakeTogetherStat<Name>[] {
  return [...rows.values()].sort(
    (a, b) => b.times - a.times || (a.name ?? '').localeCompare(b.name ?? '')
  );
}

function median(sortedValues: readonly number[]): number | null {
  return sortedValues.length
    ? sortedValues[Math.floor(sortedValues.length / 2)]
    : null;
}

export function computeMistakeDetail(input: {
  trades: readonly MistakeTradeRecord[];
  sessions: readonly MistakeSessionRecord[];
  mistake: Pick<Mistake, 'name'>;
  mistakeNames: readonly string[];
  period: MistakeOverviewPeriod;
  today: string;
}): MistakeDetail {
  const { period, today } = input;
  const key = normalizeEntityKey(input.mistake.name);
  const noteNames = new Map(
    input.mistakeNames.map((name) => [normalizeEntityKey(name), name])
  );
  const all = input.trades
    .filter((trade) => trade.tradingDay <= today)
    .sort(compareMistakeTrades);
  const tagged = all.map((trade) =>
    trade.mistakes.some((label) => normalizeEntityKey(label) === key)
  );

  const {
    start: windowStart,
    end: windowEnd,
    size: windowSize,
  } = resolveMistakeWindow(
    all.map((trade) => trade.tradingDay),
    period
  );
  const window = all.slice(windowStart, windowEnd);
  const baselineStart = Math.max(
    0,
    windowStart - windowSize * MISTAKE_BASELINE_WINDOWS
  );
  const baselineLength = windowStart - baselineStart;
  let count = 0;
  for (let index = windowStart; index < windowEnd; index += 1)
    if (tagged[index]) count += 1;
  let baselineCount = 0;
  for (let index = baselineStart; index < windowStart; index += 1)
    if (tagged[index]) baselineCount += 1;
  let sessionCount = 0;
  let missedCount = 0;
  const sessionOccurrences =
    indexSessionMistakeOccurrences(input.sessions, all, today).get(key) ?? [];
  for (const occurrence of sessionOccurrences) {
    const placement = classifySessionOccurrence(
      occurrence,
      period,
      baselineStart,
      windowStart
    );
    if (placement === 'window') {
      if (occurrence.source === 'missed') missedCount += 1;
      else sessionCount += 1;
    } else if (placement === 'baseline') baselineCount += 1;
  }
  count += sessionCount + missedCount;
  const hasBaseline = hasMistakeBaseline(windowSize, baselineLength);
  const usual = hasBaseline
    ? (baselineCount / baselineLength) * window.length
    : null;

  const withMistake = side(window.filter((_, i) => tagged[windowStart + i]));
  const clean = side(window.filter((trade) => trade.mistakes.length === 0));

  const indexes = tagged.flatMap((isTagged, index) =>
    isTagged ? [index] : []
  );
  const positions = [
    ...indexes,
    ...sessionOccurrences.map((occurrence) => occurrence.afterTrade + 0.5),
  ].sort((a, b) => a - b);
  const gaps = positions
    .slice(1)
    .map((position, i) => Math.ceil(position) - Math.floor(positions[i]) - 1);
  const lastPosition = positions[positions.length - 1];
  const lastTradeDay =
    indexes.length > 0 ? all[indexes[indexes.length - 1]].tradingDay : null;
  const lastSessionDay =
    sessionOccurrences[sessionOccurrences.length - 1]?.tradingDay ?? null;
  const lastDay =
    lastSessionDay !== null &&
    (lastTradeDay === null || lastSessionDay > lastTradeDay)
      ? lastSessionDay
      : lastTradeDay;

  const blockCount = Math.min(
    MISTAKE_HISTORY_BLOCKS,
    Math.floor(all.length / MISTAKE_HISTORY_BLOCK_TRADES)
  );
  const historyStart = all.length - blockCount * MISTAKE_HISTORY_BLOCK_TRADES;
  const history = new Array<number>(blockCount).fill(0);
  for (let index = historyStart; index < all.length; index += 1)
    if (tagged[index])
      history[
        Math.floor((index - historyStart) / MISTAKE_HISTORY_BLOCK_TRADES)
      ] += 1;
  for (const occurrence of sessionOccurrences) {
    const block = sessionHistoryBlock(
      occurrence,
      historyStart,
      MISTAKE_HISTORY_BLOCK_TRADES,
      blockCount
    );
    if (block !== null)
      history[block] = Math.min(
        MISTAKE_HISTORY_BLOCK_TRADES,
        history[block] + 1
      );
  }
  const blocks = Array.from({ length: blockCount }, (_, block) => {
    const first = historyStart + block * MISTAKE_HISTORY_BLOCK_TRADES;
    return {
      from: all[first].tradingDay,
      to: all[first + MISTAKE_HISTORY_BLOCK_TRADES - 1].tradingDay,
    };
  });

  const byDay = new Map<string, MistakeCalendarDay>();
  const weekdays = Array.from(
    { length: 7 },
    (_, weekday): MistakeWeekdayStat => ({ weekday, trades: 0, times: 0 })
  );
  const labels = new Set<string>([input.mistake.name]);
  const together = new Map<string, MistakeTogetherStat>();
  const instruments = new Map<
    string | null,
    MistakeTogetherStat<string | null>
  >();
  all.forEach((trade, index) => {
    const isTagged = tagged[index];
    const day = byDay.get(trade.tradingDay) ?? {
      day: trade.tradingDay,
      trades: 0,
      times: 0,
      missed: 0,
      loggedInReview: false,
    };
    day.trades += 1;
    if (isTagged) day.times += 1;
    byDay.set(trade.tradingDay, day);
    const weekday = weekdays[mistakeWeekday(trade.tradingDay)];
    weekday.trades += 1;
    if (!isTagged) return;
    weekday.times += 1;
    const seen = new Set<string>([key]);
    for (const label of trade.mistakes) {
      const otherKey = normalizeEntityKey(label);
      if (otherKey === key) labels.add(label);
      if (!otherKey || seen.has(otherKey)) continue;
      seen.add(otherKey);
      addTogether(
        together,
        otherKey,
        noteNames.get(otherKey) ?? label,
        trade.pnl
      );
    }
    addTogether(instruments, trade.instrument, trade.instrument, trade.pnl);
  });

  for (const occurrence of sessionOccurrences) {
    const day = byDay.get(occurrence.tradingDay) ?? {
      day: occurrence.tradingDay,
      trades: 0,
      times: 0,
      missed: 0,
      loggedInReview: false,
    };
    if (occurrence.source === 'missed') day.missed += 1;
    else day.loggedInReview = true;
    byDay.set(occurrence.tradingDay, day);
  }

  const todayIndex = dayNumber(today);
  const calendarEnd = todayIndex + (6 - mistakeWeekday(today));
  const calendarStart = calendarEnd - MISTAKE_CALENDAR_WEEKS * 7 + 1;
  const calendar = Array.from(
    { length: MISTAKE_CALENDAR_WEEKS * 7 },
    (_, offset) => {
      const day = dayString(calendarStart + offset);
      return (
        byDay.get(day) ?? {
          day,
          trades: 0,
          times: 0,
          missed: 0,
          loggedInReview: false,
        }
      );
    }
  );

  const baseRate = all.length > 0 ? indexes.length / all.length : 0;
  const weekdayStandout =
    weekdays
      .filter((row) => row.times >= WEEKDAY_MIN_TIMES)
      .sort((a, b) => b.times / b.trades - a.times / a.trades)
      .find(
        (row) => row.times / row.trades >= baseRate * WEEKDAY_STANDOUT_LIFT
      ) ?? null;

  return {
    period,
    windowSize,
    tradesInWindow: window.length,
    totalTrades: all.length,
    count,
    sessionCount,
    missedCount,
    usual,
    trend: getMistakeTrend(count, usual),
    withMistake,
    clean,
    cost: costOf(withMistake, clean),
    allTime: positions.length,
    lastDay,
    tradesSinceLast:
      lastPosition === undefined
        ? null
        : all.length - 1 - Math.floor(lastPosition),
    medianGap: median([...gaps].sort((a, b) => a - b)),
    longestClean: gaps.length > 0 ? Math.max(...gaps) : 0,
    history,
    blocks,
    calendar,
    weekdayStandout,
    labels: [...labels],
    together: byTimes(together),
    instruments: byTimes(instruments),
  };
}
