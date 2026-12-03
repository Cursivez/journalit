import React from 'react';

import { IconButton } from '../../ui/IconButton';

export const EntityIconButton: React.FC<{
  ariaLabel: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ ariaLabel, onClick, disabled, className, children }) => (
  <IconButton
    ariaLabel={ariaLabel}
    variant="toolbar"
    className={className}
    disabled={disabled}
    onClick={onClick}
  >
    {children}
  </IconButton>
);

EntityIconButton.displayName = 'EntityIconButton';
