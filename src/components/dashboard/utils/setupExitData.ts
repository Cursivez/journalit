import type { Trade } from './dataUtils';
import type { BreakEvenRangeSettings } from '../../../utils/breakEvenRange';
import { calculateDirectionalPriceDiff } from '../../../utils/pnlCalculation';
import { calculateEffectiveRMultiple } from '../../../utils/formatting';
import { getTradeSetupGroups } from '../../../utils/tradeGrouping';
import { getTradeMfeValue } from '../../../utils/tradeExcursion';
import {
  getTradeIdealExitPrice,
  getTradeIdealExitValue,
} from '../../../utils/tradeIdealExit';
import { getResolvedWeightedAverageExitPrice } from '../../../utils/tradeStatusUtils';
import { extractPriceMoveValueFields } from '../../../utils/priceMoveValue';
import { resolveTradeRiskAmount } from '../../../utils/riskCalculation';
import { collectExcursionObservations } from './excursionScatterData';
import { leftOnTheTable } from './leftOnTableData';

export const MIN_SETUP_EXIT_TRADES = 10;
export const THIN_SETUP_TRADES = 3;
const IDEAL_COVERAGE = 0.5;

export interface SetupExitRow {
  setup: string;
  trades: number;
  mfeTrades: number;
  realized: number | undefined;
  mfe: number | undefined;
  left: number | undefined;
  ideal: number | undefined;
  idealTrades: number;
  comparedTrades: number;
  earlyTrades: number;
  earlyRate: number | undefined;
}

export interface SetupExitData {
  rows: SetupExitRow[];
  usableTrades: number;
}

export interface SetupExitOptions {
  currency: string;
  inR: boolean;
  defaultRiskAmount: number | undefined;
  breakEvenSettings?: BreakEvenRangeSettings;
}

function exitedBeforeIdeal(trade: Trade): boolean | undefined {
  const ideal = getTradeIdealExitPrice(trade);
  if (ideal === undefined) return undefined;
  const hasUnpricedExit = (trade.exits ?? []).some(
    (exit) =>
      (exit.size ?? 0) > 0 &&
      (exit.price === null ||
        exit.price === undefined ||
        exit.hasExplicitPrice === false)
  );
  if (hasUnpricedExit) return undefined;
  const beyond = calculateDirectionalPriceDiff(
    trade,
    ideal,
    getResolvedWeightedAverageExitPrice(trade)
  );
  if (beyond === null) return undefined;
  return beyond < -1e-9 * Math.max(1, ideal);
}

function riskOf(
  trade: Trade,
  realized: number,
  defaultRiskAmount: number | undefined
): number | undefined {
  const r = calculateEffectiveRMultiple(
    realized,
    trade.rMultiple,
    trade.riskAmount,
    defaultRiskAmount
  );
  if (r !== undefined && Number.isFinite(r) && realized / r > 0) {
    return realized / r;
  }
  const amount = stopRiskOf(trade) ?? trade.riskAmount ?? defaultRiskAmount;
  return amount !== undefined && amount > 0 ? amount : undefined;
}

function stopRiskOf(trade: Trade): number | undefined {
  const risk = resolveTradeRiskAmount({
    ...extractPriceMoveValueFields(trade),
    stopLosses: trade.stopLosses,
    direction: trade.direction,
    entryPrice: trade.entryPrice,
    positionSize: trade.positionSize,
    entries: trade.entries?.map((entry) => ({
      price: entry.price ?? undefined,
      size: entry.size ?? undefined,
    })),
  });
  if (
    risk === undefined ||
    trade.originalCurrency === undefined ||
    trade.originalCurrency === trade.currency
  ) {
    return risk;
  }
  return trade.conversionAmountFactor === undefined
    ? undefined
    : risk * trade.conversionAmountFactor;
}

interface Totals {
  trades: number;
  mfeTrades: number;
  realized: number;
  mfe: number;
  ideal: number;
  idealTrades: number;
  comparedTrades: number;
  earlyTrades: number;
}

const emptyTotals = (): Totals => ({
  trades: 0,
  mfeTrades: 0,
  realized: 0,
  mfe: 0,
  ideal: 0,
  idealTrades: 0,
  comparedTrades: 0,
  earlyTrades: 0,
});

const toRow = (setup: string, totals: Totals): SetupExitRow => {
  const measured = totals.mfeTrades > 0;
  const covered =
    measured && totals.idealTrades / totals.mfeTrades >= IDEAL_COVERAGE;
  return {
    setup,
    trades: totals.trades,
    mfeTrades: totals.mfeTrades,
    realized: measured ? totals.realized : undefined,
    mfe: measured ? totals.mfe : undefined,
    left: measured ? leftOnTheTable(totals.realized, totals.mfe) : undefined,
    ideal: covered ? totals.ideal : undefined,
    idealTrades: totals.idealTrades,
    comparedTrades: totals.comparedTrades,
    earlyTrades: totals.earlyTrades,
    earlyRate:
      totals.comparedTrades > 0
        ? totals.earlyTrades / totals.comparedTrades
        : undefined,
  };
};

export const compareSetupExitRows = (
  a: SetupExitRow,
  b: SetupExitRow
): number =>
  (b.left ?? -1) - (a.left ?? -1) ||
  (b.earlyRate ?? -1) - (a.earlyRate ?? -1) ||
  a.setup.localeCompare(b.setup);

export function prepareSetupExits(
  trades: readonly Trade[],
  { currency, inR, defaultRiskAmount, breakEvenSettings }: SetupExitOptions
): SetupExitData {
  const groups = new Map<string, Totals>();
  let usableTrades = 0;
  const closed = collectExcursionObservations(
    trades,
    () => 0,
    'dollar',
    currency,
    breakEvenSettings,
    'setup-exit'
  );

  for (const { point, trade } of closed) {
    const setups = getTradeSetupGroups(trade);
    if (setups.length === 0) continue;
    const risk = inR ? riskOf(trade, point.realized, defaultRiskAmount) : 1;
    const excursion = getTradeMfeValue(trade);
    const early = exitedBeforeIdeal(trade);
    const barred = excursion !== undefined && risk !== undefined;
    if (barred) usableTrades += 1;
    const idealValue = getTradeIdealExitValue(trade);

    for (const setup of setups) {
      const totals = groups.get(setup) ?? emptyTotals();
      groups.set(setup, totals);
      totals.trades += 1;
      if (early !== undefined) {
        totals.comparedTrades += 1;
        if (early) totals.earlyTrades += 1;
      }
      if (excursion === undefined || risk === undefined) continue;
      totals.mfeTrades += 1;
      totals.realized += point.realized / risk;
      totals.mfe += Math.abs(excursion) / risk;
      totals.ideal += (idealValue ?? point.realized) / risk;
      if (idealValue !== undefined) totals.idealTrades += 1;
    }
  }

  return {
    rows: Array.from(groups, ([setup, totals]) => toRow(setup, totals))
      .filter((row) => row.mfeTrades > 0 || row.comparedTrades > 0)
      .sort(compareSetupExitRows),
    usableTrades,
  };
}
