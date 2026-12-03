import React from 'react';
import { Select } from '../core/Select';
import { useDisplayFormatter } from '../../contexts/DisplayPolicyContext';
import type { RiskBalanceAccount } from '../../services/trade/core/TradeRiskBalance';
import { t } from '../../lang/helpers';

export function RiskBalancePicker({
  accounts,
  label,
  placeholder,
  value,
  onChange,
  hideLabel,
  loading,
}: {
  accounts: readonly RiskBalanceAccount[];
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  hideLabel?: boolean;
  loading: boolean;
}) {
  const { formatValue } = useDisplayFormatter();
  return (
    <Select
      label={hideLabel ? undefined : label}
      aria-label={label}
      className="journalit-risk-balance-picker"
      options={accounts.map((account) => {
        const balance = formatValue({
          kind: 'balance',
          value: account.balance,
          currencyCode: account.currency,
        });
        return {
          value: account.name,
          label: balance ? `${account.name} (${balance})` : account.name,
        };
      })}
      value={value}
      onChange={onChange}
      disabled={loading || accounts.length === 0}
      placeholder={loading ? t('form.risk.loading-balances') : placeholder}
    />
  );
}
