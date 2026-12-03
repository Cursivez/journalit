import React from 'react';
import { cssVars } from '../../styles/inlineStylePolicy';

export interface SliderProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  | 'type'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onInput'
  | 'min'
  | 'max'
  | 'step'
> {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  ref?: React.Ref<HTMLInputElement>;
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  className,
  ref,
  ...rest
}: SliderProps) {
  const span = max - min;
  const fill = span > 0 ? ((value - min) / span) * 100 : 0;
  return (
    <input
      {...rest}
      ref={ref}
      type="range"
      className={['journalit-slider', className].filter(Boolean).join(' ')}
      min={min}
      max={max}
      step={step}
      value={value}
      style={cssVars({
        '--journalit-slider-fill': `${Math.min(100, Math.max(0, fill))}%`,
      })}
      onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
    />
  );
}
