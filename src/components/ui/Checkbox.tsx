import React, { useId } from 'react';
import { Check, Minus } from '../shared/icons/ObsidianIcon';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  disabled?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  indeterminate?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  id,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  disabled = false,
  label,
  description,
  className = '',
  indeterminate = false,
}) => {
  const mixed = indeterminate && !checked;
  const generatedId = useId();
  const toggleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange(e.target.checked);
    }
  };

  const checkboxId = id ?? `checkbox-${generatedId}`;

  return (
    <div
      className={`jl-checkbox-wrapper ${className}`}
      data-disabled={disabled ? 'true' : 'false'}
    >
      <input
        type="checkbox"
        id={checkboxId}
        className="jl-checkbox-input"
        checked={checked}
        ref={(input) => {
          if (input) input.indeterminate = mixed;
        }}
        onChange={toggleCheckbox}
        aria-label={
          ariaLabel ?? (typeof label === 'string' ? label : undefined)
        }
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        disabled={disabled}
      />

      <label htmlFor={checkboxId} className="jl-checkbox-label">
        <div
          className="jl-checkbox-box"
          data-checked={checked || mixed ? 'true' : 'false'}
        >
          {checked && (
            <Check size={10} className="jl-checkbox-check" aria-hidden="true" />
          )}
          {mixed && (
            <Minus size={10} className="jl-checkbox-check" aria-hidden="true" />
          )}
        </div>

        {label !== undefined && label !== null && label !== false && (
          <span className="jl-checkbox-text">
            {label}
            {description ? (
              <span className="jl-checkbox-description">{description}</span>
            ) : null}
          </span>
        )}
      </label>
    </div>
  );
};

export default Checkbox;
