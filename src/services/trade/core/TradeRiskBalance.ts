import type JournalitPlugin from '../../../main';
import type { TradeRiskMode } from '../../../settings/types';
import {
  normalizeAccountLookupKey,
  normalizeTradeAccountIdentity,
} from './TradeAccountIdentity';

export interface RiskBalanceAccount {
  name: string;
  balance: number;
  currency: string;
}

export interface TradeRiskBalanceInput {
  percent: number;
  basis?: string;
}

export const MAX_RISK_PERCENT = 100;
const MAX_PLANNED_RISK_AMOUNT = 1_000_000_000;

export const getDefaultRiskMode = (mode: unknown): TradeRiskMode =>
  mode === 'percent' ? 'percent' : 'fixed';

export const getDefaultRiskPercent = (percent: unknown): number =>
  typeof percent === 'number' &&
  Number.isFinite(percent) &&
  percent >= 0 &&
  percent <= MAX_RISK_PERCENT
    ? percent
    : 1;

export async function readRiskBalanceAccounts(
  plugin: JournalitPlugin
): Promise<RiskBalanceAccount[]> {
  const service =
    plugin.accountPageService ??
    (await plugin.serviceManager?.getAccountPageService());
  if (!service) return [];
  const accounts = await service.getAllEnhancedAccountsOrThrow(['regular']);
  return accounts.flatMap((account) =>
    account.accountType.toLowerCase() === 'archived'
      ? []
      : [
          {
            name: account.name,
            balance: account.currentBalance,
            currency:
              account.currency || plugin.settings.general?.currency || 'USD',
          },
        ]
  );
}

export const findRiskBalanceAccount = (
  accounts: readonly RiskBalanceAccount[],
  value: string
): RiskBalanceAccount | undefined => {
  const lookup = normalizeAccountLookupKey(value);
  return accounts.find(
    ({ name }) => normalizeAccountLookupKey(name) === lookup
  );
};

export function percentRiskAmount(
  percent: number,
  balance: number
): number | undefined {
  if (
    !Number.isFinite(percent) ||
    percent <= 0 ||
    percent > MAX_RISK_PERCENT ||
    !Number.isFinite(balance) ||
    balance <= 0
  )
    return undefined;
  const amount = Math.round(balance * percent) / 100;
  return amount > 0 && amount <= MAX_PLANNED_RISK_AMOUNT ? amount : undefined;
}

export type TradeRiskBalanceResult =
  | { status: 'resolved'; account: RiskBalanceAccount; amount: number }
  | {
      status:
        | 'no-account'
        | 'basis-required'
        | 'balance-unavailable'
        | 'currency-mismatch'
        | 'invalid-amount';
    };

export function resolveTradeRiskBalance(
  trade: { account?: unknown; currency?: string },
  risk: TradeRiskBalanceInput,
  accounts: readonly RiskBalanceAccount[],
  defaultCurrency: string
): TradeRiskBalanceResult {
  const { refs } = normalizeTradeAccountIdentity(trade);
  if (refs.length === 0) return { status: 'no-account' };

  const linked = refs.map(({ value }) =>
    findRiskBalanceAccount(accounts, value)
  );
  const basis = risk.basis
    ? findRiskBalanceAccount(accounts, risk.basis)
    : linked.length === 1
      ? linked[0]
      : undefined;
  if (linked.length > 1 && (!basis || !linked.includes(basis)))
    return { status: 'basis-required' };
  if (
    !basis ||
    !linked.includes(basis) ||
    !Number.isFinite(basis.balance) ||
    basis.balance <= 0
  ) {
    return { status: 'balance-unavailable' };
  }
  if (basis.currency !== (trade.currency || defaultCurrency))
    return { status: 'currency-mismatch' };
  const amount = percentRiskAmount(risk.percent, basis.balance);
  return amount === undefined
    ? { status: 'invalid-amount' }
    : { status: 'resolved', account: basis, amount };
}
