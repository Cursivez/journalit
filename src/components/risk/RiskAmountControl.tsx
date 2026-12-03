import React from 'react';
import { NumberInput } from '../core/NumberInput';
import type { NumberInputProps } from '../core/types';
import { SegmentedControl } from '../shared/SegmentedControl';
import type { TradeRiskMode } from '../../settings/types';
import { MAX_RISK_PERCENT } from '../../services/trade/core/TradeRiskBalance';

export function RiskAmountControl({
  mode,
  onModeChange,
  unitLabel,
  ...numberProps
}: NumberInputProps & {
  mode: TradeRiskMode;
  onModeChange: (mode: TradeRiskMode) => void;
  unitLabel: string;
}) {
  return (
    <div className="journalit-risk-amount-control">
      <NumberInput
        {...numberProps}
        key={mode}
        allowDecimal
        precision={2}
        min={0}
        max={mode === 'percent' ? MAX_RISK_PERCENT : undefined}
      />
      <SegmentedControl<TradeRiskMode>
        className="journalit-risk-unit-switch"
        ariaLabel={unitLabel}
        groupRole="radiogroup"
        options={[
          { value: 'fixed', label: '$' },
          { value: 'percent', label: '%' },
        ]}
        value={mode}
        onChange={onModeChange}
      />
    </div>
  );
}
