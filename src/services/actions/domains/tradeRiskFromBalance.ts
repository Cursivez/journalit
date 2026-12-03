import { ActionPlanError } from '../ActionErrors';
import {
  resolveTradeRiskBalance,
  type RiskBalanceAccount,
} from '../../trade/core/TradeRiskBalance';

export async function planRiskFromBalance({
  trade,
  input,
  getAccounts,
  resolveAccountId,
  currency,
  field,
}: {
  trade: { account?: unknown; currency?: string };
  input: { percent: number; account_id?: string };
  getAccounts?: () => Promise<readonly RiskBalanceAccount[]>;
  resolveAccountId: (id: string) => Promise<string | null>;
  currency: string;
  field: 'risk_from_balance' | 'set.risk_from_balance';
}): Promise<number> {
  if (!getAccounts) throw new ActionPlanError('unsupported_capability', field);
  const account =
    input.account_id === undefined
      ? undefined
      : await resolveAccountId(input.account_id);
  if (account === null)
    throw new ActionPlanError('not_found', `${field}.account_id`);
  const result = resolveTradeRiskBalance(
    trade,
    { percent: input.percent, basis: account },
    await getAccounts(),
    currency
  );
  if (result.status !== 'resolved') {
    throw new ActionPlanError(
      'invalid_request',
      result.status === 'invalid-amount'
        ? `${field}.percent`
        : `${field}.account_id`
    );
  }
  return result.amount;
}
