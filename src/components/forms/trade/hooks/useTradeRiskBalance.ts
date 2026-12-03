import { createContext, useState } from 'react';
import type JournalitPlugin from '../../../../main';
import type { TradeRiskMode } from '../../../../settings/types';
import { t, type TranslationKey } from '../../../../lang/helpers';
import { hasAuthoritativeStopLossRiskContext } from '../../../../utils/riskCalculation';
import { useRiskBalanceAccounts } from '../../../risk/useRiskBalanceAccounts';
import {
  findRiskBalanceAccount,
  getDefaultRiskMode,
  getDefaultRiskPercent,
  resolveTradeRiskBalance,
  type TradeRiskBalanceResult,
  type RiskBalanceAccount,
} from '../../../../services/trade/core/TradeRiskBalance';
import { normalizeTradeAccountIdentity } from '../../../../services/trade/core/TradeAccountIdentity';
import type { TradeFormData } from '../types';

const RISK_STATUS_LABELS = {
  'no-account': 'form.risk.select-account',
  loading: 'form.risk.loading-balances',
  'basis-required': 'form.risk.choose-balance',
  'balance-unavailable': 'form.risk.balance-unavailable',
  'currency-mismatch': 'form.risk.currency-mismatch',
  'invalid-amount': 'form.risk.invalid-amount',
} satisfies Record<string, TranslationKey>;

function getRiskStatus({
  accountCount,
  loading,
  hasChoices,
  basis,
  result,
}: {
  accountCount: number;
  loading: boolean;
  hasChoices: boolean;
  basis: string;
  result?: TradeRiskBalanceResult;
}): keyof typeof RISK_STATUS_LABELS | undefined {
  if (accountCount === 0) return 'no-account';
  if (loading) return 'loading';
  if (accountCount > 1) {
    if (!hasChoices) return 'balance-unavailable';
    if (!basis) return 'basis-required';
  }
  if (result?.status !== 'resolved') return result?.status;
}

function resolveRiskDraft({
  mode,
  percent,
  basis,
  accounts,
  form,
  currency,
  loading,
  canEditRisk,
}: {
  mode: TradeRiskMode;
  percent?: number;
  basis: string;
  accounts: readonly RiskBalanceAccount[];
  form: Partial<TradeFormData>;
  currency: string;
  loading: boolean;
  canEditRisk: boolean;
}) {
  const { accountNames } = normalizeTradeAccountIdentity(form);
  const choices = accountNames.flatMap(
    (name) => findRiskBalanceAccount(accounts, name) ?? []
  );
  const selectedBasis = choices.some(({ name }) => name === basis) ? basis : '';
  const multiple = accountNames.length > 1;
  const result =
    mode === 'percent' && percent !== undefined && !loading
      ? resolveTradeRiskBalance(
          form,
          { percent, basis: multiple ? selectedBasis : undefined },
          accounts,
          currency
        )
      : undefined;
  const status =
    mode === 'percent'
      ? getRiskStatus({
          accountCount: accountNames.length,
          loading,
          hasChoices: choices.length > 0,
          basis: selectedBasis,
          result,
        })
      : undefined;
  const statusMessage = status ? t(RISK_STATUS_LABELS[status]) : undefined;
  const mustResolve = canEditRisk || (loading && accountNames.length === 1);
  return {
    basis: selectedBasis,
    choices,
    showPicker: mode === 'percent' && multiple,
    statusMessage,
    resolved: result?.status === 'resolved' ? result : undefined,
    blockedReason:
      statusMessage &&
      percent !== undefined &&
      mustResolve &&
      !hasAuthoritativeStopLossRiskContext(form)
        ? statusMessage
        : undefined,
  };
}

export const TradeRiskBalanceContext = createContext<ReturnType<
  typeof useTradeRiskBalance
> | null>(null);

export function useTradeRiskBalance(
  plugin: JournalitPlugin,
  form: Partial<TradeFormData>,
  useDefault: boolean,
  canEditRisk: boolean
) {
  const [initialMode] = useState<TradeRiskMode>(() =>
    useDefault
      ? getDefaultRiskMode(plugin.settings.trade.defaultRiskMode)
      : 'fixed'
  );
  const [mode, setMode] = useState(initialMode);
  const [initialPercent] = useState(() => {
    const configured = getDefaultRiskPercent(
      plugin.settings.trade.defaultRiskPercent
    );
    return configured || undefined;
  });
  const [percent, setPercent] = useState<number | undefined>(initialPercent);
  const [basis, setBasis] = useState('');
  const { accounts, loading } = useRiskBalanceAccounts(
    plugin,
    mode === 'percent'
  );
  const risk = resolveRiskDraft({
    mode,
    percent,
    basis,
    accounts,
    form,
    loading,
    canEditRisk,
    currency: plugin.settings.general?.currency || 'USD',
  });

  return {
    ...risk,
    mode,
    setMode,
    percent,
    setPercent,
    setBasis,
    loading,
    isDirty:
      mode !== initialMode ||
      (mode === 'percent' && (percent !== initialPercent || risk.basis !== '')),
  };
}
