import React from 'react';

interface SegmentedProgressStep {
  key: string;
  met: boolean;
  current?: boolean;
}

type SegmentedProgressProps = {
  tone?: 'neutral' | 'attention' | 'positive' | 'warning' | 'negative';
  className?: string;
} & (
  | {
      completed: number;
      total: number;
      steps?: never;
    }
  | { steps: SegmentedProgressStep[]; completed?: never; total?: never }
);

export const SegmentedProgress: React.FC<SegmentedProgressProps> = ({
  completed,
  total,
  steps,
  tone = 'neutral',
  className,
}) => {
  const classNames = `journalit-segmented-progress is-${tone}${className ? ` ${className}` : ''}`;
  const segments: SegmentedProgressStep[] =
    steps ??
    Array.from({ length: total }, (_, index) => ({
      key: String(index),
      met: index < Math.max(0, Math.min(completed, total)),
    }));

  return (
    <span aria-hidden="true" className={classNames}>
      {segments.map((segment) => (
        <span
          className={`journalit-segmented-progress__segment${segment.met ? ' is-met' : ''}${segment.current ? ' is-current' : ''}`}
          key={segment.key}
        />
      ))}
    </span>
  );
};
