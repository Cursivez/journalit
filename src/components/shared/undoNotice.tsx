import React from 'react';
import { Notice } from 'obsidian';
import { createRoot } from 'react-dom/client';
import { Button } from '../ui/Button';
import { t } from '../../lang/helpers';

const UNDO_NOTICE_MS = 10_000;

export function showUndoNotice(
  message: string,
  onUndo: () => Promise<void>
): Notice {
  const fragment = createFragment();
  const content = fragment.createDiv({ cls: 'journalit-undo-notice' });
  const notice = new Notice(fragment, UNDO_NOTICE_MS);
  const root = createRoot(content);

  let unmounted = false;
  const unmount = () => {
    if (unmounted) return;
    unmounted = true;
    window.clearTimeout(expiry);
    root.unmount();
  };
  const expiry = window.setTimeout(unmount, UNDO_NOTICE_MS + 1_000);

  root.render(
    <>
      <span className="journalit-undo-notice__message">{message}</span>
      <Button
        variant="plain"
        size="small"
        className="journalit-undo-notice__action"
        onClick={(event) => {
          event.stopPropagation();
          notice.hide();
          window.setTimeout(unmount, 0);
          void onUndo();
        }}
      >
        {t('notice.undo')}
      </Button>
    </>
  );
  return notice;
}
