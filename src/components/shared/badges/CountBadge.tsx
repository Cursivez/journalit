import React from 'react';
import { Tooltip } from '../Tooltip';

type CountBadgeTone = 'mistakes' | 'setups';

interface CountBadgeProps {
  tone: CountBadgeTone;
  count: number;
  tooltip: React.ReactNode;
}

export function CountBadge({ tone, count, tooltip }: CountBadgeProps) {
  return (
    <Tooltip content={tooltip} delay={0} preferredPosition="top">
      <span className={`journalit-count-badge journalit-count-badge--${tone}`}>
        {count}
      </span>
    </Tooltip>
  );
}

const TONE_TITLES: Record<CountBadgeTone, string> = {
  mistakes: 'Mistakes:',
  setups: 'Setups:',
};

interface ItemsCountBadgeProps {
  tone: CountBadgeTone;
  items: string | string[] | undefined | null;
}

export function ItemsCountBadge({ tone, items }: ItemsCountBadgeProps) {
  const itemsArray = !items ? [] : Array.isArray(items) ? items : [items];

  if (itemsArray.length === 0) {
    return <span className="trade-no-data">-</span>;
  }

  return (
    <CountBadge
      tone={tone}
      count={itemsArray.length}
      tooltip={
        <div className={`badge-tooltip ${tone}-tooltip`}>
          <div className="tooltip-title">{TONE_TITLES[tone]}</div>
          {itemsArray.map((item) => (
            <div key={item} className="tooltip-item">
              • {item}
            </div>
          ))}
        </div>
      }
    />
  );
}
