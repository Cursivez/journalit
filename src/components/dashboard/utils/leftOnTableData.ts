import type { Trade } from './dataUtils';
import type { BreakEvenRangeSettings } from '../../../utils/breakEvenRange';
import { getTradeMfeValue } from '../../../utils/tradeExcursion';
import { getTradeIdealExitValue } from '../../../utils/tradeIdealExit';
import { collectExcursionObservations } from './excursionScatterData';

export type LeftOnTableReference = 'mfe' | 'ideal';

export interface LeftOnTableBar {
  observationId: string;
  path: string;
  time: number;
  setup: string | undefined;
  realized: number;
  reference: number;
  left: number;
  ideal: number | undefined;
}

export function leftOnTheTable(realized: number, reference: number): number {
  if (!(reference > 0)) return 0;
  return Math.max(0, reference - Math.max(0, realized));
}

export function keptShare(realized: number, reference: number): number | null {
  if (!(reference > 0)) return null;
  return Math.max(0, Math.min(realized, reference)) / reference;
}

const readReference = (
  kind: LeftOnTableReference,
  trade: Trade
): number | undefined => {
  if (kind === 'ideal') return getTradeIdealExitValue(trade);
  const mfe = getTradeMfeValue(trade);
  return mfe === undefined ? undefined : Math.abs(mfe);
};

const tradeTime = (trade: Trade): number => {
  for (const date of [trade.exitTime, trade.entryTime]) {
    const time = date instanceof Date ? date.getTime() : Number.NaN;
    if (Number.isFinite(time)) return time;
  }
  return 0;
};

export function prepareLeftOnTableBars(
  trades: readonly Trade[],
  kind: LeftOnTableReference,
  currency: string,
  breakEvenSettings?: BreakEvenRangeSettings
): LeftOnTableBar[] {
  return collectExcursionObservations(
    trades,
    (trade) => readReference(kind, trade),
    'dollar',
    currency,
    breakEvenSettings,
    `left-${kind}`
  )
    .map(({ point, trade }) => ({
      observationId: point.observationId,
      path: point.path,
      time: tradeTime(trade),
      setup: trade.setup?.[0],
      realized: point.realized,
      reference: point.excursion,
      left: leftOnTheTable(point.realized, point.excursion),
      ideal: kind === 'mfe' ? getTradeIdealExitValue(trade) : undefined,
    }))
    .sort((a, b) => a.time - b.time);
}
