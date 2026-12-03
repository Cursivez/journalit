import type { Trade } from './dataUtils';
import type { MaeMfeDisplayUnit } from '../../../settings/types';
import {
  classifyTradePnL,
  type BreakEvenRangeSettings,
} from '../../../utils/breakEvenRange';
import {
  getTradeMaeTicks,
  getTradeMaeValue,
  getTradeMfeTicks,
  getTradeMfeValue,
} from '../../../utils/tradeExcursion';
import {
  getEffectivePnL,
  getTotalEntrySize,
  hasMissedTradeOutcome,
  isPnlContributingTrade,
  isTradeOpenWithContext,
} from '../../../utils/tradeStatusUtils';

export type ExcursionSide = 'mae' | 'mfe';

export interface ExcursionScatterDataPoint {
  observationId: string;
  observationIndex: number;
  path: string;
  
  excursion: number;
  realized: number;
  outcome: 'win' | 'loss' | 'breakeven' | 'unknown';
}

const EXCURSION_READERS: Record<
  ExcursionSide,
  Record<MaeMfeDisplayUnit, (trade: Trade) => number | undefined>
> = {
  mae: { dollar: getTradeMaeValue, ticks: getTradeMaeTicks },
  mfe: { dollar: getTradeMfeValue, ticks: getTradeMfeTicks },
};

export interface ExcursionObservation {
  point: ExcursionScatterDataPoint;
  trade: Trade;
}

export function collectExcursionObservations(
  trades: readonly Trade[],
  readValue: (trade: Trade) => number | undefined,
  unit: MaeMfeDisplayUnit,
  currency: string,
  breakEvenSettings?: BreakEvenRangeSettings,
  observationKey = 'excursion'
): ExcursionObservation[] {
  const observations: ExcursionObservation[] = [];

  for (let sourceIndex = 0; sourceIndex < trades.length; sourceIndex += 1) {
    const trade = trades[sourceIndex];
    if (
      trade._originalPnlWasNull === true &&
      !(
        trade.useDirectPnLInput === true &&
        typeof trade.directPnL === 'number' &&
        Number.isFinite(trade.directPnL)
      )
    ) {
      continue;
    }
    if (isTradeOpenWithContext(trade) || !isPnlContributingTrade(trade)) {
      continue;
    }
    
    
    if (trade.isMissedTrade === true && !hasMissedTradeOutcome(trade)) {
      continue;
    }
    const excursion = readValue(trade);
    if (excursion === undefined || !Number.isFinite(excursion)) continue;
    let realized = getEffectivePnL(
      trade._originalPnlWasNull ? { ...trade, pnl: null } : trade
    );
    
    
    const outcome = classifyTradePnL(
      realized,
      (trade.currency || currency) === currency ? breakEvenSettings : undefined,
      trade.breakEvenAccountCurrentBalance,
      trade,
      { pnlCurrency: trade.currency || currency }
    );
    if (unit === 'ticks') {
      const size = getTotalEntrySize(trade);
      const tickValue = trade.tickValue;
      if (
        size === null ||
        size <= 0 ||
        typeof tickValue !== 'number' ||
        !Number.isFinite(tickValue) ||
        tickValue <= 0
      ) {
        continue;
      }
      realized =
        (trade.originalPnlBeforeConversion ?? realized) / (tickValue * size);
    } else if ((trade.currency || currency) !== currency) {
      
      continue;
    }
    if (!Number.isFinite(realized)) continue;

    observations.push({
      trade,
      point: {
        observationId:
          trade.tradeId ??
          trade._dashboardExcursionSourceKey ??
          `${trade.path}::${observationKey}::${sourceIndex}`,
        observationIndex: observations.length + 1,
        path: trade.path,
        excursion,
        realized,
        outcome,
      },
    });
  }

  return observations;
}

export function prepareExcursionScatterData(
  trades: readonly Trade[],
  side: ExcursionSide,
  unit: MaeMfeDisplayUnit,
  currency: string,
  breakEvenSettings?: BreakEvenRangeSettings
): ExcursionScatterDataPoint[] {
  return collectExcursionObservations(
    trades,
    EXCURSION_READERS[side][unit],
    unit,
    currency,
    breakEvenSettings,
    side
  ).map(({ point }) => ({ ...point, excursion: Math.abs(point.excursion) }));
}
