import {
  classifyTradePnL,
  type BreakEvenRangeSettings,
} from '../../utils/breakEvenRange';

export type SetupTradeOutcome = 'win' | 'loss' | 'breakeven';

const SETUP_TRADE_OUTCOMES: readonly SetupTradeOutcome[] = [
  'win',
  'loss',
  'breakeven',
];

export function normalizeSetupTradeOutcomes(
  value: unknown
): SetupTradeOutcome[] {
  if (!Array.isArray(value)) return [];
  return SETUP_TRADE_OUTCOMES.filter((outcome) => value.includes(outcome));
}

export function setupTradeOutcomesFromLegacyScope(
  value: unknown
): SetupTradeOutcome[] {
  if (value === 'wins') return ['win'];
  if (value === 'losses') return ['loss'];
  return [];
}

export type SetupTradeOutcomeClassifier = (
  pnl: number,
  trade: SetupTradeBalanceFields
) => SetupTradeOutcome;

export interface SetupTradeBalanceFields {
  breakEvenAccountCurrentBalance?: unknown;
  breakEvenAccountCurrentBalanceTotal?: unknown;
}

const finiteNumber = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;

export function createSetupTradeOutcomeClassifier(
  settings: BreakEvenRangeSettings | undefined
): SetupTradeOutcomeClassifier {
  return (pnl, trade) => {
    const outcome = classifyTradePnL(
      pnl,
      settings,
      finiteNumber(trade.breakEvenAccountCurrentBalanceTotal) ??
        finiteNumber(trade.breakEvenAccountCurrentBalance),
      trade
    );
    return outcome === 'unknown' ? 'breakeven' : outcome;
  };
}
