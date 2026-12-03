import React, { useState } from 'react';
import { DateInput } from '../../../../components/core/DateInput';
import {
  formatLocalDateString,
  parseLocalDateSafe,
} from '../../../../utils/dateUtils';

export function OAuthBrokerHistoryDateField({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const [field, setField] = useState({ value, generation: 0 });
  if (field.value !== value) {
    setField({ value, generation: field.generation + 1 });
  }

  return (
    <DateInput
      key={field.generation}
      label={label}
      initialValue={parseLocalDateSafe(value)}
      disabled={disabled}
      onDraftChange={(result) => {
        const next =
          result.kind === 'valid' ? formatLocalDateString(result.date) : '';
        setField((current) => ({ ...current, value: next }));
        onChange(next);
      }}
    />
  );
}
