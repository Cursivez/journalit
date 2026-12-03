import React, { useId } from 'react';

export interface TextAreaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange' | 'size'
> {
  label?: string;
  error?: string;
  helperText?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'modal';
  onChange?: (value: string) => void;
  containerClassName?: string;
  ref?: React.Ref<HTMLTextAreaElement>;
}

export function TextArea({
  label,
  error,
  helperText,
  size = 'md',
  variant = 'default',
  onChange,
  className,
  containerClassName,
  id,
  rows = 3,
  required,
  ref,
  ...rest
}: TextAreaProps) {
  const generatedId = useId();
  const textareaId = id ?? `textarea-${generatedId}`;
  const isModal = variant === 'modal';
  const messageId = error
    ? `error-${textareaId}`
    : helperText
      ? `helper-${textareaId}`
      : undefined;
  const describedBy =
    [rest['aria-describedby'], messageId].filter(Boolean).join(' ') ||
    undefined;

  const containerClasses = [
    'inputContainer',
    'journalit-input-field',
    isModal ? 'journalit-modal-field' : '',
    containerClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <label htmlFor={textareaId} className="label">
          {label}
          {required && <span className="required-indicator">*</span>}
        </label>
      )}
      <div className="inputWrapper">
        <textarea
          {...rest}
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          className={[
            'input',
            size,
            isModal
              ? 'journalit-modal-input journalit-modal-input--multiline'
              : '',
            error ? 'error' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={error ? true : rest['aria-invalid']}
          aria-describedby={describedBy}
          onChange={(event) => onChange?.(event.target.value)}
        />
      </div>
      {error ? (
        <div id={messageId} className="errorMessage" role="alert">
          {error}
        </div>
      ) : helperText ? (
        <div id={messageId} className="helperText">
          {helperText}
        </div>
      ) : null}
    </div>
  );
}
