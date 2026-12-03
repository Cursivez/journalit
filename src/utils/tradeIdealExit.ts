import { calculateDirectionalPriceDiff } from './pnlCalculation';
import { calculateAssetAdjustedPriceMoveValue } from './priceMoveValue';
import type { TradeExcursionInput } from './tradeExcursion';
import {
  getTotalEntrySize,
  getWeightedAverageEntryPrice,
} from './tradeStatusUtils';

export type TradeIdealExitInput = TradeExcursionInput & {
  idealExits?: ReadonlyArray<{ price?: number; size?: number }>;
  currency?: string;
  originalCurrency?: string;
  conversionAmountFactor?: number;
};

const isPositive = (value: number | undefined): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

function resolveIdealExitLegs(
  trade: TradeIdealExitInput | undefined
): Array<{ price: number; size: number }> | undefined {
  const priced = (trade?.idealExits ?? []).flatMap(({ price, size }) =>
    isPositive(price) ? [{ price, size }] : []
  );
  if (!trade || priced.length === 0) return undefined;

  const totalSize = getTotalEntrySize(trade);
  if (totalSize === null || totalSize <= 0) return undefined;

  const unsized = priced.filter((exit) => !isPositive(exit.size));
  const sizedTotal = priced.reduce(
    (sum, exit) => sum + (isPositive(exit.size) ? exit.size : 0),
    0
  );
  const tolerance = 1e-9 * Math.max(1, totalSize);
  const remainder = totalSize - sizedTotal;
  if (unsized.length > 1) return undefined;
  if (
    unsized.length === 1
      ? remainder <= tolerance
      : Math.abs(remainder) > tolerance
  ) {
    return undefined;
  }

  return priced.map((exit) => ({
    price: exit.price,
    size: isPositive(exit.size) ? exit.size : remainder,
  }));
}

export function getTradeIdealExitPrice(
  trade: TradeIdealExitInput | undefined
): number | undefined {
  const legs = resolveIdealExitLegs(trade);
  if (!legs) return undefined;
  const size = legs.reduce((sum, leg) => sum + leg.size, 0);
  return legs.reduce((sum, leg) => sum + leg.price * leg.size, 0) / size;
}

export function getTradeIdealExitValue(
  trade: TradeIdealExitInput | undefined
): number | undefined {
  const legs = resolveIdealExitLegs(trade);
  if (!trade || !legs) return undefined;
  const entryPrice = getWeightedAverageEntryPrice(trade);
  if (entryPrice === null) return undefined;

  let value = 0;
  for (const exit of legs) {
    const priceDiff = calculateDirectionalPriceDiff(
      { assetType: trade.assetType, direction: trade.direction },
      entryPrice,
      exit.price
    );
    if (priceDiff === null) return undefined;
    value += calculateAssetAdjustedPriceMoveValue(trade, priceDiff, exit.size);
  }
  if (!Number.isFinite(value)) return undefined;

  if (
    trade.originalCurrency !== undefined &&
    trade.originalCurrency !== trade.currency
  ) {
    return isPositive(trade.conversionAmountFactor)
      ? value * trade.conversionAmountFactor
      : undefined;
  }
  return value;
}
