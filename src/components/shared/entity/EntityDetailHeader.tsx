import React from 'react';

import { Button } from '../../ui/Button';
import { MoveLeft } from '../icons/ObsidianIcon';
import { Tooltip } from '../Tooltip';

export const EntityDetailHeader: React.FC<{
  title: string;
  backLabel: string;
  onBack: () => void;
  badges?: React.ReactNode;
  actions?: React.ReactNode;
  headerRef?: React.Ref<HTMLElement>;
  backButtonRef?: React.Ref<HTMLButtonElement>;
  actionsRef?: React.Ref<HTMLDivElement>;
}> = ({
  title,
  backLabel,
  onBack,
  badges,
  actions,
  headerRef,
  backButtonRef,
  actionsRef,
}) => (
  <header className="journalit-entity-detail-header" ref={headerRef}>
    <div className="journalit-entity-detail-header__back">
      <Button
        variant="plain"
        size="small"
        className="journalit-entity-detail-back-button"
        onClick={onBack}
        ref={backButtonRef}
      >
        <MoveLeft size={15} strokeWidth={2} aria-hidden="true" />
        <span className="journalit-entity-detail-back-button-label">
          {backLabel}
        </span>
      </Button>
    </div>
    <div className="journalit-entity-detail-header__identity">
      <Tooltip
        content={title}
        triggerClassName="journalit-entity-detail-header__title-tip"
      >
        <h1 className="journalit-entity-view__title">{title}</h1>
      </Tooltip>
      {badges ? <div className="journalit-entity-badges">{badges}</div> : null}
    </div>
    <div className="journalit-entity-detail-header__actions">
      {actions ? (
        <div
          className="journalit-entity-detail-header__action-buttons"
          ref={actionsRef}
        >
          {actions}
        </div>
      ) : null}
    </div>
  </header>
);

EntityDetailHeader.displayName = 'EntityDetailHeader';
