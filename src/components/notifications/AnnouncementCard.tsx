import { setIcon } from 'obsidian';
import React, { useLayoutEffect, useRef } from 'react';
import { t } from '../../lang/helpers';
import type {
  AnnouncementButton,
  AnnouncementText,
} from '../../services/announcements/announcementFeed';
import { X } from '../shared/icons/ObsidianIcon';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';

function RemoteIcon({ icon }: { icon: string }): React.ReactElement {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (ref.current) setIcon(ref.current, icon);
  }, [icon]);
  return (
    <span
      ref={ref}
      className="journalit-announcement-card__button-icon"
      aria-hidden="true"
    />
  );
}

export interface AnnouncementCardProps {
  text: AnnouncementText;
  onButton: (button: AnnouncementButton) => void;
  onClose: () => void;
}

export function AnnouncementCard({
  text,
  onButton,
  onClose,
}: AnnouncementCardProps): React.ReactElement {
  return (
    <div
      className="journalit-announcement-card"
      role="region"
      aria-label={t('announcements.card.aria-label')}
    >
      <div className="journalit-announcement-card__close">
        <IconButton
          ariaLabel={t('announcements.card.hide')}
          className="journalit-announcement-card__close-button"
          onClick={onClose}
        >
          <X size={16} />
        </IconButton>
      </div>
      {text.kicker && (
        <div className="journalit-announcement-card__kicker">{text.kicker}</div>
      )}
      <h3 className="journalit-announcement-card__title">{text.title}</h3>
      {text.body && (
        <p className="journalit-announcement-card__body">{text.body}</p>
      )}
      {text.buttons.length > 0 && (
        <div className="journalit-announcement-card__actions">
          {text.buttons.map((button) => (
            <Button
              key={`${button.url}\0${button.label}`}
              size="small"
              variant={button.kind}
              onClick={() => onButton(button)}
            >
              {button.icon && <RemoteIcon icon={button.icon} />}
              {button.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
