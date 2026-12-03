import type { ExchangeRateService } from '../exchangeRate/ExchangeRateService';
import type { PlanLinkedTrade } from './PlannedTradeService';
import type { PlanStatus } from './plannedTradeModel';

export interface LinkedTradeResult {
  pnl: number;
  rMultiple: number | null;
}

const OUTCOME_TRADE_KIND: Partial<Record<PlanStatus, PlanLinkedTrade['kind']>> =
  {
    taken: 'regular',
    missed: 'missed',
  };

export const outcomeTrades = (
  status: PlanStatus,
  trades: readonly PlanLinkedTrade[]
): PlanLinkedTrade[] =>
  trades.filter((trade) => trade.kind === OUTCOME_TRADE_KIND[status]);

type WithPnl = PlanLinkedTrade & { pnl: number };

const withResults = (trades: readonly PlanLinkedTrade[]): WithPnl[] =>
  trades.filter((trade): trade is WithPnl => trade.pnl !== undefined);

const sum = (trades: readonly WithPnl[]): LinkedTradeResult => ({
  pnl: trades.reduce((total, trade) => total + trade.pnl, 0),
  rMultiple: trades.every((trade) => trade.rMultiple !== undefined)
    ? trades.reduce((total, trade) => total + (trade.rMultiple ?? 0), 0)
    : null,
});

export function linkedResultNeedsConversion(
  trades: readonly PlanLinkedTrade[],
  baseCurrency: string
): boolean {
  return withResults(trades).some(
    (trade) => (trade.currency ?? baseCurrency) !== baseCurrency
  );
}

export function sumLinkedResults(
  trades: readonly PlanLinkedTrade[]
): LinkedTradeResult | null {
  const results = withResults(trades);
  return results.length > 0 ? sum(results) : null;
}

export async function convertLinkedResults(
  trades: readonly PlanLinkedTrade[],
  baseCurrency: string,
  rates: Pick<ExchangeRateService, 'convertTrades'>
): Promise<LinkedTradeResult | null> {
  const results = withResults(trades);
  if (results.length === 0) return null;
  const converted = await rates.convertTrades(results, baseCurrency);
  if (!converted || converted.excludedTrades.length > 0) return null;
  return sum(converted.trades);
}
