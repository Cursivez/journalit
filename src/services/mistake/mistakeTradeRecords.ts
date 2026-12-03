import { getTradeMarketSide } from '../trade/core/TradeDirection';
import { inferStoredTradeType } from '../../utils/tradeTypeRouting';
import { getTradingDayString } from '../../utils/tradingDayUtils';
import { isPnlContributingTrade } from '../../utils/tradeStatusUtils';
import {
  calculateSetupTradePnl,
  toSetupTradePnlInput,
} from '../setup/setupTradePnl';
import type { MistakeTradeRecord } from './types';

type PluginWithTradeSettings = Parameters<typeof getTradingDayString>[1];

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function stringArray(value: unknown): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : [];
  return Array.isArray(value)
    ? value.flatMap((item) =>
        typeof item === 'string' && item.trim() ? [item.trim()] : []
      )
    : [];
}

function toDate(value: unknown): Date | null {
  if (value instanceof Date)
    return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value !== 'string' || !value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toMistakeTradeRecord(
  raw: unknown,
  plugin: PluginWithTradeSettings
): MistakeTradeRecord | null {
  if (!isRecord(raw)) return null;
  const path = typeof raw.path === 'string' ? raw.path : undefined;
  if (
    inferStoredTradeType({
      filePath: path,
      type: raw.type,
      isMissedTrade: raw.isMissedTrade,
      isBacktestTrade: raw.isBacktestTrade,
    }) !== 'regular'
  ) {
    return null;
  }
  if (raw.tradeStatus === 'CANCELLED') return null;
  const entry = toDate(raw.entryTime);
  if (!entry) return null;

  const pnlInput = toSetupTradePnlInput(raw);
  const pnl = isPnlContributingTrade(pnlInput)
    ? calculateSetupTradePnl(pnlInput)
    : null;

  return {
    path,
    entryTime: entry.toISOString(),
    tradingDay: getTradingDayString(entry, plugin),
    mistakes: stringArray(raw.mistake),
    instrument: typeof raw.instrument === 'string' ? raw.instrument : null,
    side: getTradeMarketSide(raw),
    setups: stringArray(raw.setup),
    pnl,
  };
}

export function toMistakeTradeRecords(
  tradeData: readonly unknown[],
  plugin: PluginWithTradeSettings
): MistakeTradeRecord[] {
  return tradeData.flatMap((raw) => {
    const record = toMistakeTradeRecord(raw, plugin);
    return record ? [record] : [];
  });
}
