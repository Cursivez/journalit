import React from 'react';
import { Ghost, Plus } from './icons/ObsidianIcon';
import { t } from '../../lang/helpers';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  message?: string;
  className?: string;
  iconSize?: number;
  subMessage?: string;
  actionButtonText?: string;
  actionIcon?: React.ReactNode;
  onActionButtonClick?: () => void;
  actionButtonRef?: React.Ref<HTMLButtonElement>;
  secondaryActionButtonText?: string;
  secondaryActionIcon?: React.ReactNode;
  onSecondaryActionButtonClick?: () => void;
  additionalAction?: React.ReactNode;
  actionsLayout?: 'row' | 'stacked';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = t('shared.empty-state.message'),
  className = '',
  iconSize = 48,
  subMessage,
  actionButtonText,
  actionIcon,
  onActionButtonClick,
  actionButtonRef,
  secondaryActionButtonText,
  secondaryActionIcon,
  onSecondaryActionButtonClick,
  additionalAction,
  actionsLayout = 'row',
}) => {
  return (
    <div className={`journalit-empty-state ${className}`}>
      <div className="journalit-empty-state-icon">
        <Ghost size={iconSize} />
      </div>
      <div className="journalit-empty-state-content">
        <p className="journalit-empty-state-message">{message}</p>
        {subMessage && (
          <p className="journalit-empty-state-submessage">{subMessage}</p>
        )}
        {(actionButtonText ||
          secondaryActionButtonText ||
          additionalAction) && (
          <div
            className={`journalit-empty-state-actions${actionsLayout === 'stacked' ? ' journalit-empty-state-actions--stacked' : ''}`}
          >
            {actionButtonText && onActionButtonClick && (
              <button
                ref={actionButtonRef}
                type="button"
                className="journalit-empty-state-action-button"
                onClick={onActionButtonClick}
              >
                {actionIcon ?? (
                  <Plus
                    size={16}
                    className="journalit-empty-state-action-icon"
                  />
                )}
                {actionButtonText}
              </button>
            )}
            {secondaryActionButtonText && onSecondaryActionButtonClick && (
              <Button
                variant="secondary"
                size="small"
                className="journalit-empty-state-secondary-action-button"
                onClick={onSecondaryActionButtonClick}
              >
                {secondaryActionIcon ?? (
                  <Plus
                    size={16}
                    className="journalit-empty-state-action-icon"
                  />
                )}
                {secondaryActionButtonText}
              </Button>
            )}
            {additionalAction}
          </div>
        )}
      </div>
    </div>
  );
};

export {};
