import React, { use } from 'react';
import { useDisplayFormatter } from '../../../../hooks/useDisplayPolicy';
import { t } from '../../../../lang/helpers';
import { RiskAmountControl } from '../../../risk/RiskAmountControl';
import { RiskBalancePicker } from '../../../risk/RiskBalancePicker';
import { TradeRiskBalanceContext } from '../hooks/useTradeRiskBalance';
import { TRADE_FORM_RISK_AMOUNT_INPUT_ID } from './RiskAmountActions';

export function TradeRiskAmountField({
  value,
  onChange,
  error,
}: {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  error?: string;
}) {
  const risk = use(TradeRiskBalanceContext);
  if (!risk) throw new Error('Trade risk requires the trade form provider.');
  const label = t('form.field.risk-amount');
  const id = TRADE_FORM_RISK_AMOUNT_INPUT_ID;
  const percentProps =
    risk.mode === 'percent'
      ? {
          'aria-label': t('form.risk.amount-percent'),
          value: risk.percent,
          onChange: risk.setPercent,
          placeholder: '0.00',
        }
      : {
          'aria-label': label,
          value,
          onChange,
          placeholder: t('form.placeholder.risk-amount'),
        };

  return (
    <div className="journalit-trade-risk-field">
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <RiskAmountControl
        id={id}
        {...percentProps}
        aria-describedby={risk.mode === 'percent' ? `${id}-hint` : undefined}
        unitLabel={t('form.risk.unit')}
        mode={risk.mode}
        onModeChange={risk.setMode}
        error={error}
      />
      {risk.showPicker && (
        <RiskBalancePicker
          accounts={risk.choices}
          label={t('form.risk.based-on')}
          placeholder={t('form.risk.choose-account-balance')}
          value={risk.basis}
          onChange={risk.setBasis}
          loading={risk.loading}
        />
      )}
      {risk.mode === 'percent' && <RiskBalanceHint risk={risk} id={id} />}
    </div>
  );
}

function RiskBalanceHint({
  risk,
  id,
}: {
  risk: NonNullable<React.ContextType<typeof TradeRiskBalanceContext>>;
  id: string;
}) {
  const { formatValue } = useDisplayFormatter();
  const { resolved, statusMessage, showPicker } = risk;
  if (!resolved && !statusMessage) return <span id={`${id}-hint`} hidden />;
  const balance =
    resolved && !showPicker
      ? formatValue({
          kind: 'balance',
          value: resolved.account.balance,
          currencyCode: resolved.account.currency,
        })
      : undefined;
  const conversion =
    resolved &&
    formatValue({
      kind: 'risk',
      value: resolved.amount,
      showCents: resolved.amount % 1 !== 0,
      currencyCode: resolved.account.currency,
    });
  const hint =
    statusMessage ??
    (showPicker
      ? t('form.risk.one-risk-amount')
      : t('form.risk.account-balance', { balance: balance ?? '' }));
  return (
    <div className="journalit-risk-hint" id={`${id}-hint`}>
      <span>{hint}</span>
      {conversion && (
        <output className="journalit-risk-conversion" htmlFor={id}>
          = {conversion}
        </output>
      )}
    </div>
  );
}
