import {
  parseRollingBiasPeriod,
  type RollingBiasPeriod,
} from '../services/marketBias/rollingBiasWinRate';

export type RollingStatsMetric =
  | 'avgWinLoss'
  | 'winRate'
  | 'profitFactor'
  | 'expectancy'
  | 'avgSessionPnL';

export interface RollingStatsWindow {
  unit: 'trades' | 'sessions';
  size: number;
}

export type RollingStatsWindows = Partial<
  Record<RollingStatsMetric, RollingStatsWindow>
>;

export const ROLLING_STATS_WINDOW_SIZES = {
  trades: [10, 20, 30, 50],
  sessions: [5, 10, 20, 50],
} as const satisfies Record<RollingStatsWindow['unit'], readonly number[]>;

export const DEFAULT_ROLLING_STATS_WINDOW: RollingStatsWindow = {
  unit: 'trades',
  size: 20,
};

const ROLLING_STATS_METRICS: readonly RollingStatsMetric[] = [
  'avgWinLoss',
  'winRate',
  'profitFactor',
  'expectancy',
  'avgSessionPnL',
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const normalizeRollingStatsWindow = (
  value: unknown
): RollingStatsWindow | undefined => {
  if (!isRecord(value)) return undefined;
  const { unit, size } = value;
  if (unit !== 'trades' && unit !== 'sessions') return undefined;
  const sizes: readonly number[] = ROLLING_STATS_WINDOW_SIZES[unit];
  return typeof size === 'number' && sizes.includes(size)
    ? { unit, size }
    : undefined;
};

export function normalizeRollingStatsWindows(
  value: unknown
): RollingStatsWindows {
  if (!isRecord(value)) return {};
  const windows: RollingStatsWindows = {};
  for (const metric of ROLLING_STATS_METRICS) {
    const window = normalizeRollingStatsWindow(value[metric]);
    if (window) windows[metric] = window;
  }
  return windows;
}

export const ROLLING_WIN_LOSS_PERIODS = [10, 20, 30, 50] as const;
export type RollingWinLossPeriod = (typeof ROLLING_WIN_LOSS_PERIODS)[number];

export const DEFAULT_ROLLING_TRADE_PERIOD = 20;

export function parseRollingWinLossPeriod(
  value: unknown
): RollingWinLossPeriod | null {
  return (
    ROLLING_WIN_LOSS_PERIODS.find((period) => period === Number(value)) ?? null
  );
}

export function normalizeRollingWinLossPeriod(
  value: unknown
): RollingWinLossPeriod | undefined {
  return typeof value === 'number'
    ? (parseRollingWinLossPeriod(value) ?? undefined)
    : undefined;
}

export function normalizeRollingBiasWinRatePeriod(
  value: unknown
): RollingBiasPeriod | undefined {
  return typeof value === 'number'
    ? (parseRollingBiasPeriod(value) ?? undefined)
    : undefined;
}
