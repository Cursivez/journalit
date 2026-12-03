import React from 'react';

import type { SetupStatus } from '../../services/setup/types';
import { EntityStatusBadge } from '../shared/entity/EntityStatusBadge';
import type { EntityBadgeTone } from '../shared/entity/types';
import { getStatusLabel } from './setupsViewModel';

const SETUP_STATUS_TONES: Record<SetupStatus, EntityBadgeTone> = {
  active: 'positive',
  testing: 'accent',
  archived: 'warning',
};

export const SetupStatusBadge: React.FC<{ status: SetupStatus }> = ({
  status,
}) => (
  <EntityStatusBadge
    tone={SETUP_STATUS_TONES[status]}
    label={getStatusLabel(status)}
  />
);

SetupStatusBadge.displayName = 'SetupStatusBadge';
