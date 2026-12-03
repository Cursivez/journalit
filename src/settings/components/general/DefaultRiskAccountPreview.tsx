import React, { useReducer, useState } from 'react';
import type JournalitPlugin from '../../../main';
import { useDisplayFormatter } from '../../../hooks/useDisplayPolicy';
import { useEventBus } from '../../../hooks/useEventBus';
import { t } from '../../../lang/helpers';
import { RiskBalancePicker } from '../../../components/risk/RiskBalancePicker';
import { useRiskBalanceAccounts } from '../../../components/risk/useRiskBalanceAccounts';
import {
  getDefaultRiskMode,
  getDefaultRiskPercent,
  percentRiskAmount,
} from '../../../services/trade/core/TradeRiskBalance';

export function DefaultRiskAccountPreview({
  plugin,
}: {
  plugin: JournalitPlugin;
}) {
  const { formatValue } = useDisplayFormatter();
  const [basis, setBasis] = useState('');
  const [, refresh] = useReducer((revision: number) => revision + 1, 0);
  useEventBus('settings:changed', ({ section }) => {
    if (section === 'trade' || section === 'all') refresh();
  });
  const enabled =
    getDefaultRiskMode(plugin.settings.trade.defaultRiskMode) === 'percent';
  const { accounts, loading } = useRiskBalanceAccounts(plugin, enabled);
  const selected = accounts.find(({ name }) => name === basis);
  const percent = getDefaultRiskPercent(
    plugin.settings.trade.defaultRiskPercent
  );
  const amount =
    selected && !loading
      ? percentRiskAmount(percent, selected.balance)
      : undefined;
  const conversion =
    selected && amount !== undefined
      ? formatValue({
          kind: 'risk',
          value: amount,
          showCents: amount % 1 !== 0,
          currencyCode: selected.currency,
        })
      : undefined;

  return (
    <div className="journalit-risk-settings-preview">
      <RiskBalancePicker
        accounts={accounts}
        label={t('settings.general.default-risk-account-preview')}
        placeholder={t('settings.general.default-risk-choose-account')}
        hideLabel
        value={selected ? basis : ''}
        onChange={setBasis}
        loading={loading}
      />
      {conversion && (
        <output className="journalit-risk-conversion">= {conversion}</output>
      )}
    </div>
  );
}
