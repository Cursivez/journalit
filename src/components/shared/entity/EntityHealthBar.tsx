import React from 'react';

import type { EntityCountItem, EntityHealthSegment } from './types';

export const EntityHealthBar: React.FC<{ segments: EntityHealthSegment[] }> = ({
  segments,
}) => (
  <div className="journalit-entity-brief__health-bar" aria-hidden="true">
    {segments.map((segment) => (
      <span
        className={
          segment.complete
            ? 'journalit-entity-brief__health-segment journalit-entity-brief__health-segment--complete'
            : 'journalit-entity-brief__health-segment'
        }
        key={segment.key}
      />
    ))}
  </div>
);

EntityHealthBar.displayName = 'EntityHealthBar';

export const EntityCountRail: React.FC<{ items: EntityCountItem[] }> = ({
  items,
}) => (
  <div className="journalit-entity-brief__count-rail">
    {items.map((item) => (
      <span key={`${item.value}-${item.label}`}>
        <strong>{item.value}</strong>
        {item.label ? <span>{item.label}</span> : null}
      </span>
    ))}
  </div>
);

EntityCountRail.displayName = 'EntityCountRail';
