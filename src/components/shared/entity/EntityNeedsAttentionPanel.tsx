import React, { useState } from 'react';

import { CheckCircle2, ChevronRight } from '../icons/ObsidianIcon';
import type { EntityAttentionItem } from './types';

const VISIBLE_ITEM_LIMIT = 2;

export const EntityNeedsAttentionPanel: React.FC<{
  items: EntityAttentionItem[];
  title: string;
  countLabel: string;
  emptyLabel: string;
  showLessLabel: string;
  getShowMoreLabel: (hiddenCount: number) => string;
  className?: string;
}> = ({
  items,
  title,
  countLabel,
  emptyLabel,
  showLessLabel,
  getShowMoreLabel,
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hiddenItemCount = Math.max(0, items.length - VISIBLE_ITEM_LIMIT);
  const visibleItems = isExpanded ? items : items.slice(0, VISIBLE_ITEM_LIMIT);

  return (
    <section
      className={['journalit-entity-needs-attention', className ?? '']
        .filter(Boolean)
        .join(' ')}
    >
      <header className="journalit-entity-needs-attention__header">
        <h2>{title}</h2>
        {items.length > 0 ? (
          <span className="journalit-entity-needs-attention__count">
            {countLabel}
          </span>
        ) : null}
      </header>

      {visibleItems.length === 0 ? (
        <div className="journalit-entity-needs-attention__empty">
          <CheckCircle2 size={16} strokeWidth={2.1} aria-hidden="true" />
          <span>{emptyLabel}</span>
        </div>
      ) : (
        <ul className="journalit-entity-needs-attention__list">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <span className="journalit-entity-needs-attention__icon">
                  <Icon size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                <span className="journalit-entity-needs-attention__content">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </span>
                {item.onSelect ? (
                  <ChevronRight
                    size={14}
                    className="journalit-entity-needs-attention__chevron"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            );
            return (
              <li
                className={`journalit-entity-needs-attention__item journalit-entity-needs-attention__item--${item.severity}`}
                key={item.key}
              >
                {item.onSelect ? (
                  <button
                    type="button"
                    className="journalit-entity-needs-attention__action"
                    onClick={item.onSelect}
                  >
                    {content}
                  </button>
                ) : (
                  content
                )}
              </li>
            );
          })}
          {hiddenItemCount > 0 ? (
            <li className="journalit-entity-needs-attention__more-row">
              <button
                type="button"
                className="journalit-entity-needs-attention__more-button"
                onClick={() => setIsExpanded((expanded) => !expanded)}
              >
                {isExpanded ? showLessLabel : getShowMoreLabel(hiddenItemCount)}
              </button>
            </li>
          ) : null}
        </ul>
      )}
    </section>
  );
};

EntityNeedsAttentionPanel.displayName = 'EntityNeedsAttentionPanel';
