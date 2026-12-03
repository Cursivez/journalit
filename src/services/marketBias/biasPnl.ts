import type { BreakEvenRangeSettings } from '../../utils/breakEvenRange';
import { classifyPnLWithBreakEvenSettings } from '../../utils/breakEvenRange';
import { getTradeAnalyticsDate } from '../../utils/tradeAnalyticsDate';
import {
  getEffectivePnL,
  isPnlContributingTrade,
} from '../../utils/tradeStatusUtils';
import type { RollingSourceTrade } from './rollingBiasTrades';
import type { TradeMarketBiasResolver } from './tradeMarketBias';

export type BiasSide = 'with' | 'against';

export interface BiasPnlCell {
  pnl: number;
  trades: number;
  wins: number;
  losses: number;
}

export type BiasPnl = Record<BiasSide, BiasPnlCell>;

const emptyCell = (): BiasPnlCell => ({
  pnl: 0,
  trades: 0,
  wins: 0,
  losses: 0,
});

export function calculateBiasPnl(
  trades: readonly RollingSourceTrade[],
  resolveBias: TradeMarketBiasResolver,
  breakEvenSettings: BreakEvenRangeSettings
): BiasPnl {
  const totals: BiasPnl = { with: emptyCell(), against: emptyCell() };
  for (const trade of trades) {
    if (!isPnlContributingTrade(trade)) continue;
    const entryTime = getTradeAnalyticsDate(trade, 'entry');
    if (!entryTime) continue;
    const { alignment } = resolveBias({ ...trade, entryTime });
    if (alignment !== 'with' && alignment !== 'against') continue;
    const cell = totals[alignment];
    const pnl = getEffectivePnL(trade);
    cell.pnl += pnl;
    cell.trades += 1;
    const result = classifyPnLWithBreakEvenSettings(
      pnl,
      breakEvenSettings,
      trade.breakEvenAccountCurrentBalance
    );
    if (result === 'win') cell.wins += 1;
    else if (result === 'loss') cell.losses += 1;
  }
  return totals;
}

export function biasPnlWinRate(cell: BiasPnlCell): number | null {
  const decided = cell.wins + cell.losses;
  return decided > 0 ? (cell.wins / decided) * 100 : null;
}
