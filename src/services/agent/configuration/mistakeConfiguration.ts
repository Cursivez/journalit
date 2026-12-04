import { normalizeEntityKey } from '../../noteEntity/entityKey';
import { computeMistakeDetail } from '../../mistake/mistakeDetail';
import {
  computeMistakeOverview,
  getMistakeTrend,
  type MistakeOverviewPeriod,
} from '../../mistake/mistakeOverview';
import type {
  Mistake,
  MistakeSessionRecord,
  MistakeTradeRecord,
} from '../../mistake/types';
import type { AgentToolContracts } from '../protocol';
import type { SetupLinkedNote } from '../setups/setupLinks';
import {
  configurationRevision,
  isBoundedString,
} from './configurationPrimitives';

type Result = Extract<
  AgentToolContracts['inspect_configuration']['result'],
  { status: 'ok' }
>;
type Projection = NonNullable<Result['configuration']['mistakes']>;
type Summary = Projection['summaries'][number];
type Definition = NonNullable<Projection['definitions']>[number];
type MistakeRecord = Definition['record'];

const SUMMARY_LIMIT = 200;
const INSTRUMENT_LIMIT = 20;
const SHOWS_UP_WITH_LIMIT = 3;
const NAME_MAX = 120;
const LINE_MAX = 1000;
const WEEKDAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export class MistakeProjectionError extends Error {
  constructor(
    readonly code:
      | 'not_found'
      | 'conflict'
      | 'invalid_request'
      | 'limit_exceeded',
    readonly reversedRange = false
  ) {
    super('Mistakes cannot be safely inspected.');
    this.name = 'MistakeProjectionError';
  }
}

export function mistakeRevision(mistake: Mistake): Promise<string> {
  return configurationRevision({
    name: mistake.name,
    status: mistake.status,
    color: mistake.color ?? null,
    tags: mistake.tags,
    plan_items: mistake.planItems.map((item) => [item.label, item.done]),
    notes: mistake.notesMarkdown,
    linked_notes: mistake.linkedNotes,
  });
}

function isLine(value: string): boolean {
  return isBoundedString(value, LINE_MAX) && !/[\r\n]/.test(value);
}

function assertProjectable(mistake: Mistake): void {
  if (
    !isBoundedString(mistake.name, NAME_MAX) ||
    mistake.planItems.length > 50 ||
    mistake.planItems.some((item) => !isLine(item.label)) ||
    mistake.tags.length > 50 ||
    mistake.tags.some((tag) => !isBoundedString(tag, 100)) ||
    mistake.linkedNotes.length > 100
  )
    throw new MistakeProjectionError('limit_exceeded');
}

interface Entry {
  name: string;
  status: Mistake['status'];
  color?: Mistake['color'];
}

function entries(
  mistakes: readonly Mistake[],
  trades: readonly MistakeTradeRecord[],
  sessions: readonly MistakeSessionRecord[]
): Entry[] {
  const byKey = new Map<string, Entry>();
  for (const mistake of mistakes) {
    const key = normalizeEntityKey(mistake.name);
    if (byKey.has(key)) throw new MistakeProjectionError('conflict');
    byKey.set(key, {
      name: mistake.name,
      status: mistake.status,
      ...(mistake.color === undefined ? {} : { color: mistake.color }),
    });
  }
  for (const { mistakes: labels } of [...trades, ...sessions]) {
    for (const label of labels) {
      const name = label.trim();
      const key = normalizeEntityKey(name);
      if (!key || byKey.has(key)) continue;
      byKey.set(key, { name, status: 'active' });
    }
  }
  return [...byKey.values()];
}

function record(
  trades: readonly MistakeTradeRecord[],
  sessions: readonly MistakeSessionRecord[],
  mistake: Mistake,
  mistakeNames: readonly string[],
  period: MistakeOverviewPeriod,
  today: string
): MistakeRecord {
  const detail = computeMistakeDetail({
    trades,
    sessions,
    mistake,
    mistakeNames,
    period,
    today,
  });
  if (
    detail.instruments.some(
      (row) => row.name !== null && !isBoundedString(row.name, 200)
    )
  )
    throw new MistakeProjectionError('limit_exceeded');
  const cost: MistakeRecord['cost'] =
    detail.cost.kind === 'cost'
      ? {
          kind: 'cost',
          per_time: detail.cost.perTime,
          total: detail.cost.total,
        }
      : {
          kind: detail.cost.kind === 'no-clean' ? 'no_clean' : detail.cost.kind,
        };
  const calendarDays = detail.calendar.filter(
    (day) => day.trades > 0 || day.missed > 0 || day.loggedInReview
  );
  return {
    count: detail.count,
    session_count: detail.sessionCount,
    missed_count: detail.missedCount,
    usual: detail.usual,
    trend: detail.trend,
    with_mistake: {
      trades: detail.withMistake.trades,
      average_pnl: detail.withMistake.averagePnl,
    },
    cost,
    all_time: detail.allTime,
    last_trading_day: detail.lastDay,
    trades_since_last: detail.tradesSinceLast,
    median_clean_gap: detail.medianGap,
    longest_clean_run: detail.longestClean,
    times_per_10_trades: [...detail.history],
    shows_up_with: detail.together
      .flatMap((other) =>
        isBoundedString(other.name, NAME_MAX)
          ? [{ name: other.name, times: other.times }]
          : []
      )
      .slice(0, SHOWS_UP_WITH_LIMIT),
    instruments: detail.instruments.slice(0, INSTRUMENT_LIMIT).map((row) => ({
      instrument: row.name,
      times: row.times,
      pnl: row.pnl,
    })),
    instrument_count: detail.instruments.length,
    weekday_standout:
      detail.weekdayStandout === null
        ? null
        : {
            weekday: WEEKDAYS[detail.weekdayStandout.weekday],
            trades: detail.weekdayStandout.trades,
            times: detail.weekdayStandout.times,
          },
    calendar: {
      weeks: 52,
      days_traded: calendarDays.length,
      days_with_it: calendarDays.filter(
        (day) => day.times > 0 || day.missed > 0 || day.loggedInReview
      ).length,
    },
  };
}

export async function projectMistakes(input: {
  mistakes: readonly Mistake[];
  trades: readonly MistakeTradeRecord[];
  sessions: readonly MistakeSessionRecord[];
  today: string;
  period: Exclude<MistakeOverviewPeriod, { kind: 'all' }>;
  names: readonly string[] | undefined;
  notesMaxChars: number;
  describeLinks(mistake: Mistake): Promise<SetupLinkedNote[]>;
}): Promise<Projection> {
  const { trades, sessions, today, period } = input;
  if (period.kind === 'range' && period.range.start > period.range.end)
    throw new MistakeProjectionError('invalid_request', true);
  const all = entries(input.mistakes, trades, sessions);
  const overview = computeMistakeOverview({
    trades,
    sessions,
    mistakes: all.map((entry) => ({ id: entry.name, name: entry.name })),
    period,
    today,
  });
  const byName = new Map(all.map((entry) => [entry.name, entry]));
  const rows = overview.rows
    .filter((row) => isBoundedString(row.name, NAME_MAX))
    .sort(
      (a, b) =>
        Number(byName.get(a.name)?.status === 'archived') -
        Number(byName.get(b.name)?.status === 'archived')
    );
  const summaries = rows.slice(0, SUMMARY_LIMIT).map((row): Summary => {
    const entry = byName.get(row.name);
    if (!entry) throw new Error('Mistake summary has no mistake.');
    const usual =
      row.baselineRate === null
        ? null
        : row.baselineRate * overview.tradesInWindow;
    return {
      name: entry.name,
      status: entry.status,
      ...(entry.color === undefined ? {} : { color: entry.color }),
      count: row.count,
      session_count: row.sessionCount,
      missed_count: row.missedCount,
      usual,
      trend: getMistakeTrend(row.count, usual),
      pnl: row.count > row.sessionCount + row.missedCount ? row.pnl : null,
      trades_since_last: row.tradesSinceLast,
    };
  });

  const projection: Projection = {
    ...(period.kind === 'last'
      ? { window_trades: period.trades }
      : { date_range: { from: period.range.start, to: period.range.end } }),
    trades_in_window: overview.tradesInWindow,
    total_trades: trades.filter((trade) => trade.tradingDay <= today).length,
    tagged_trades: overview.taggedTrades,
    tagged_share: overview.taggedShare,
    previous_tagged_share: overview.previousTaggedShare,
    with_mistake: {
      trades: overview.withMistake.trades,
      average_pnl: overview.withMistake.averagePnl,
    },
    clean: {
      trades: overview.clean.trades,
      average_pnl: overview.clean.averagePnl,
    },
    summaries,
    omitted_count: overview.rows.length - summaries.length,
  };
  if (input.names === undefined) return projection;

  const pages = new Map(
    input.mistakes.map((mistake) => [normalizeEntityKey(mistake.name), mistake])
  );
  const requested = new Set(input.names.map(normalizeEntityKey));
  if (requested.size !== input.names.length)
    throw new MistakeProjectionError('invalid_request');
  const selected = input.names.map((name) => {
    const mistake = pages.get(normalizeEntityKey(name));
    if (!mistake) throw new MistakeProjectionError('not_found');
    assertProjectable(mistake);
    return mistake;
  });
  const definitions: Definition[] = await Promise.all(
    selected.map(async (mistake) => {
      const notes = Array.from(mistake.notesMarkdown);
      const [revision, linkedNotes] = await Promise.all([
        mistakeRevision(mistake),
        input.describeLinks(mistake),
      ]);
      return {
        name: mistake.name,
        revision,
        status: mistake.status,
        ...(mistake.color === undefined ? {} : { color: mistake.color }),
        tags: [...mistake.tags],
        plan_items: mistake.planItems.map((item) => ({
          label: item.label,
          done: item.done,
        })),
        notes: notes.slice(0, input.notesMaxChars).join(''),
        notes_truncated: notes.length > input.notesMaxChars,
        linked_notes: linkedNotes,
        record: record(
          trades,
          sessions,
          mistake,
          input.mistakes.map(({ name }) => name),
          period,
          today
        ),
      };
    })
  );
  return { ...projection, definitions };
}
