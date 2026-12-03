import React from 'react';

import { Tooltip } from '../Tooltip';

export const EntityStatStrip: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div
    className={
      className
        ? `journalit-entity-stats ${className}`
        : 'journalit-entity-stats'
    }
  >
    {children}
  </div>
);

EntityStatStrip.displayName = 'EntityStatStrip';

export const EntityStat: React.FC<{
  label: React.ReactNode;
  value: React.ReactNode;
  detail?: React.ReactNode;
  labelTooltip?: string;
  className?: string;
}> = ({ label, value, detail, labelTooltip, className }) => (
  <div
    className={
      className
        ? `journalit-entity-stats__item ${className}`
        : 'journalit-entity-stats__item'
    }
  >
    {labelTooltip === undefined ? (
      <span className="journalit-entity-stats__label">{label}</span>
    ) : (
      <Tooltip
        content={labelTooltip}
        block
        triggerClassName="journalit-entity-stats__label"
      >
        {label}
      </Tooltip>
    )}
    <span className="journalit-entity-stats__value">{value}</span>
    {detail === undefined ? null : (
      <span className="journalit-entity-page__faint">{detail}</span>
    )}
  </div>
);

EntityStat.displayName = 'EntityStat';
