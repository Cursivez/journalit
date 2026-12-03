import React from 'react';
import { DateInput } from '../../../core/DateInput';
import { NumberInput } from '../../../core/NumberInput';
import { Input } from '../../../core/Input';
import type { DateDraftResult } from '../../../core/dateInputDraft';
import { t } from '../../../../lang/helpers';
import {
  formatLocalDateString,
  parseLocalDateSafe,
} from '../../../../utils/dateUtils';
import type { TradeFormData, TradeFormErrors, TradeFormValue } from '../types';
import { getPricePrecision, getSizePrecision } from '../utils';

type OnChange = (field: keyof TradeFormData, value: TradeFormValue) => void;

export const PlanDateField: React.FC<{
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  onChange: OnChange;
}> = ({ data, errors, onChange }) => {
  const onDraft = (result: DateDraftResult) => {
    if (result.kind === 'valid') {
      onChange('planDate', formatLocalDateString(result.date));
    }
  };
  return (
    <div className="field journalit-plan-date">
      <div className="label">
        {t('planned-trade.form.planned-on')}
        <span className="required-indicator">*</span>
      </div>
      <DateInput
        key={data.planDate}
        label={t('planned-trade.form.planned-on')}
        initialValue={parseLocalDateSafe(data.planDate) ?? new Date()}
        onDraftChange={onDraft}
      />
      {errors.planDate && (
        <div className="errorMessage" role="alert">
          {errors.planDate}
        </div>
      )}
    </div>
  );
};

export const PlanEntryFields: React.FC<{
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  onChange: OnChange;
}> = ({ data, errors, onChange }) => (
  <div className="journalit-plan-entry">
    <div className="field">
      <NumberInput
        label={t('planned-trade.form.entry')}
        value={data.entryPrice}
        onChange={(value) => onChange('entryPrice', value)}
        error={errors.entryPrice}
        precision={getPricePrecision(data.assetType)}
        allowDecimal={true}
        min={0}
        placeholder={t('planned-trade.form.entry-placeholder')}
      />
    </div>
    <div className="field">
      <NumberInput
        label={t('planned-trade.form.size')}
        value={data.positionSize}
        onChange={(value) => onChange('positionSize', value)}
        error={errors.positionSize}
        precision={getSizePrecision(data.assetType)}
        allowDecimal={true}
        min={0}
        placeholder={t('planned-trade.form.size-placeholder')}
      />
    </div>
  </div>
);

export const PlanTriggerField: React.FC<{
  data: Partial<TradeFormData>;
  onChange: OnChange;
}> = ({ data, onChange }) => (
  <div className="field">
    <Input
      label={t('planned-trade.trigger')}
      placeholder={t('planned-trade.form.trigger-placeholder')}
      value={data.trigger || ''}
      onChange={(value) => onChange('trigger', value)}
      className="thesisField"
      multiline
    />
  </div>
);
