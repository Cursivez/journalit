import React, { useId } from 'react';

interface RadioGroupOption<T extends string> {
  value: T;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  content?: React.ReactNode;
}

export interface RadioGroupProps<T extends string> {
  value: T;
  options: ReadonlyArray<RadioGroupOption<T>>;
  onChange: (value: T) => void;
  name?: string;
  ariaLabel?: string;
  
  ariaLabelledBy?: string;
  disabled?: boolean;
  className?: string;
}

export function RadioGroup<T extends string>({
  value,
  options,
  onChange,
  name,
  ariaLabel,
  ariaLabelledBy,
  disabled = false,
  className,
}: RadioGroupProps<T>) {
  const generatedId = useId();
  const groupName = name ?? `journalit-radio-${generatedId}`;

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-disabled={disabled || undefined}
      className={['journalit-radio-group', className].filter(Boolean).join(' ')}
    >
      {options.map((option, index) => {
        const inputId = `${groupName}-${index}`;
        const descriptionId = option.description
          ? `${inputId}-description`
          : undefined;
        const optionDisabled = disabled || option.disabled === true;
        const selected = option.value === value;
        return (
          <div
            key={option.value}
            className="journalit-radio-group__option"
            data-selected={selected ? 'true' : 'false'}
            data-disabled={optionDisabled ? 'true' : 'false'}
          >
            <input
              type="radio"
              id={inputId}
              className="journalit-radio-group__input"
              name={groupName}
              value={option.value}
              checked={selected}
              disabled={optionDisabled}
              aria-describedby={descriptionId}
              onChange={() => onChange(option.value)}
            />
            <label htmlFor={inputId} className="journalit-radio-group__choice">
              <span
                className="journalit-radio-group__radio"
                aria-hidden="true"
              />
              <span className="journalit-radio-group__text">
                <span className="journalit-radio-group__label">
                  {option.label}
                </span>
                {option.description ? (
                  <span
                    id={descriptionId}
                    className="journalit-radio-group__description"
                  >
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
            {option.content ? (
              <div className="journalit-radio-group__content">
                {option.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
