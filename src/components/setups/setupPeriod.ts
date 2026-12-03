import type { AnalyticsDateBasis } from '../../settings/types';
import {
  isHomeRecentSelection,
  type HomePeriodSelection,
} from '../../settings/homePeriod';
import type { WeekStartDaySetting } from '../../utils/dateUtils';
import {
  getMissedTradeTradingDay,
  getTradeAnalyticsDate,
  getTradeAnalyticsTradingDay,
  getTradeFirstRealizedTradingDay,
} from '../../utils/tradeAnalyticsDate';
import { isPnlContributingTrade } from '../../utils/tradeStatusUtils';
import { toSetupTradePnlInput } from '../../services/setup/setupTradePnl';
import {
  getSetupTradeType,
  type SetupTradeType,
} from '../../services/setup/setupTradeTypes';
import {
  isInRecentPeriodWindow,
  resolveRecentPeriodWindow,
  type RecentPeriodAccess,
} from '../shared/filters/recentPeriod';
import { getHomePeriodRange } from '../home/utils/homePeriodRange';

type SetupTradeRecord = Record<string, unknown>;

export interface SetupPeriodContext {
  analyticsDateBasis: AnalyticsDateBasis;
  tradingDaySettings: Parameters<typeof getTradeAnalyticsTradingDay>[2];
  today: Date;
  weekStartDay: WeekStartDaySetting;
  tradeTypes: ReadonlySet<SetupTradeType>;
}

interface PeriodItem {
  trade: SetupTradeRecord;
  type: SetupTradeType;
  day: Date | null;
  firstDay: Date | null;
  time: number;
  closed: boolean;
  key: string;
}

const PERIOD_ITEM_ACCESS: RecentPeriodAccess<PeriodItem> = {
  dayOf: (item) => item.day,
  firstDayOf: (item) => item.firstDay,
  isClosed: (item) => item.closed,
  timeOf: (item) => item.time,
  keyOf: (item) => item.key,
};

function toPeriodItem(
  trade: SetupTradeRecord,
  { analyticsDateBasis: basis, tradingDaySettings }: SetupPeriodContext
): PeriodItem {
  const type = getSetupTradeType(trade);
  const pnlInput = toSetupTradePnlInput(trade);
  const input = {
    ...pnlInput,
    entryTime:
      typeof trade.entryTime === 'string' || trade.entryTime instanceof Date
        ? trade.entryTime
        : null,
  };
  const key = typeof trade.path === 'string' ? trade.path : '';
  const time = getTradeAnalyticsDate(input, basis)?.getTime() ?? 0;
  if (type === 'missed') {
    const day = getMissedTradeTradingDay(
      { ...input, _originalPnlWasNull: input.pnl === null },
      basis,
      tradingDaySettings
    );
    return { trade, type, day, firstDay: day, time, closed: true, key };
  }
  return {
    trade,
    type,
    day: getTradeAnalyticsTradingDay(input, basis, tradingDaySettings),
    firstDay: getTradeFirstRealizedTradingDay(input, basis, tradingDaySettings),
    time,
    closed: isPnlContributingTrade(pnlInput),
    key,
  };
}

export function getSetupPeriodDateRange(
  selection: HomePeriodSelection,
  { today, weekStartDay }: Pick<SetupPeriodContext, 'today' | 'weekStartDay'>
): [Date | null, Date | null] {
  return isHomeRecentSelection(selection)
    ? [null, null]
    : getHomePeriodRange(selection, today, weekStartDay);
}

export function filterSetupTradesToPeriod(
  trades: SetupTradeRecord[],
  selection: HomePeriodSelection,
  context: SetupPeriodContext
): SetupTradeRecord[] {
  if (selection.period === 'lifetime') return trades;
  const items = trades.map((trade) => toPeriodItem(trade, context));
  if (!isHomeRecentSelection(selection)) {
    const [start, end] = getSetupPeriodDateRange(selection, context);
    return items.flatMap(({ day, trade }) =>
      day !== null && (!start || day >= start) && (!end || day <= end)
        ? [trade]
        : []
    );
  }
  const countedItems = items.filter(({ type }) =>
    selection.recent.unit === 'trades'
      ? context.tradeTypes.has(type)
      : type !== 'backtest'
  );
  const window = resolveRecentPeriodWindow(
    countedItems,
    selection.recent,
    PERIOD_ITEM_ACCESS,
    { today: context.today }
  );
  const dayWindow = { ...window, keys: undefined };
  return items.flatMap((item) =>
    isInRecentPeriodWindow(
      item,
      context.tradeTypes.has(item.type) ? window : dayWindow,
      PERIOD_ITEM_ACCESS
    )
      ? [item.trade]
      : []
  );
}
