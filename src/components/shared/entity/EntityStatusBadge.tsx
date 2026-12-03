import React from 'react';

import type { EntityBadgeTone } from './types';

export const EntityStatusBadge: React.FC<{
  tone: EntityBadgeTone;
  label: string;
}> = ({ tone, label }) => (
  <span
    className={
      tone === 'neutral'
        ? 'journalit-entity-badge'
        : `journalit-entity-badge journalit-entity-badge--${tone}`
    }
  >
    {label}
  </span>
);

EntityStatusBadge.displayName = 'EntityStatusBadge';
