
import React, { useEffect, useState } from 'react';
import type JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import { DEFAULT_SETTINGS } from '../../settings/types';
import { eventBus } from '../../services/events/EventBus';
import {
  captureElementPng,
  hasShareLoadingContent,
  observeShareLoadingContent,
} from '../../services/share/brandedCapture';
import { writeClipboardPendingPng } from '../../utils/clipboard';
import { saveShareImage } from '../../services/share/saveShareImage';
import { cssVars } from '../../styles/inlineStylePolicy';
import { Button } from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import { notify, notifyError } from '../../utils/notify';


const CARD_WIDTH = 720;
const CARD_PIXEL_RATIO = 1.5;
const FALLBACK_PREVIEW_SCALE = 0.6;

function useLayoutSize(element: HTMLElement | null) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setSize({ width: element.clientWidth, height: element.offsetHeight });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return size;
}

export interface ShareHideDollarAmounts {
  canHideDollarAmounts: boolean;
  hideDollarAmounts: boolean;
  changeHideDollarAmounts: (hide: boolean) => void;
}

export function useShareHideDollarAmounts(
  plugin: JournalitPlugin,
  allowHideDollarAmounts?: boolean
): ShareHideDollarAmounts {
  const canHideDollarAmounts =
    allowHideDollarAmounts ?? Boolean(plugin.settings.trade.displayRMultiples);
  const [hideDollarPreference, setHideDollarAmounts] = useState(
    () => plugin.settings.display?.hideDollarAmountsInShares ?? false
  );
  const hideDollarAmounts = canHideDollarAmounts && hideDollarPreference;
  const changeHideDollarAmounts = (hide: boolean) => {
    setHideDollarAmounts(hide);
    plugin.settings.display = {
      ...(plugin.settings.display ?? DEFAULT_SETTINGS.display!),
      hideDollarAmountsInShares: hide,
    };
    void plugin
      .saveSettings()
      .then(() => {
        eventBus.publish('settings:changed', {
          section: 'display',
          source: 'share-hide-dollar-amounts',
        });
      })
      .catch((error: unknown) => {
        console.error('[Journalit] Failed to save share preference:', error);
        notifyError(t('notice.error.save-settings'), error);
      });
  };
  return { canHideDollarAmounts, hideDollarAmounts, changeHideDollarAmounts };
}

export const ShareComposer: React.FC<{
  plugin: JournalitPlugin;
  hasContent: boolean;
  children: React.ReactNode;
  renderCard: (
    ref: React.RefCallback<HTMLDivElement>,
    hideDollarAmounts: boolean
  ) => React.ReactNode;
  copiedMessage: string;
  failedMessage: string;
  allowHideDollarAmounts?: boolean;
  hideDollarAmountsHint?: string;
  exportPending?: boolean;
  hideDollars?: ShareHideDollarAmounts;
}> = ({
  plugin,
  hasContent,
  children,
  renderCard,
  copiedMessage,
  failedMessage,
  allowHideDollarAmounts,
  hideDollarAmountsHint,
  exportPending = false,
  hideDollars,
}) => {
  const [exporting, setExporting] = useState<'copy' | 'download' | null>(null);
  const ownHideDollars = useShareHideDollarAmounts(
    plugin,
    allowHideDollarAmounts
  );
  const { canHideDollarAmounts, hideDollarAmounts, changeHideDollarAmounts } =
    hideDollars ?? ownHideDollars;
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [card, setCard] = useState<HTMLDivElement | null>(null);
  const [preview, setPreview] = useState<HTMLDivElement | null>(null);
  const [cardContentLoading, setCardLoading] = useState(true);
  const cardLoading = cardContentLoading || exportPending;
  useEffect(() => {
    if (!card) return;
    return observeShareLoadingContent(card, setCardLoading);
  }, [card]);
  const cardHeight = useLayoutSize(card).height;
  const previewWidth = useLayoutSize(preview).width;
  const previewScale =
    previewWidth > 0
      ? Math.min(1, previewWidth / CARD_WIDTH)
      : FALLBACK_PREVIEW_SCALE;

  const exportCard = (action: 'copy' | 'download') => {
    if (
      !frame ||
      !card ||
      !hasContent ||
      exporting ||
      cardLoading ||
      hasShareLoadingContent(card)
    )
      return;
    setExporting(action);
    const png = captureElementPng(plugin.app, card, frame, CARD_PIXEL_RATIO);
    png.catch((error: unknown) => {
      console.error('[Journalit] Failed to render share card:', error);
    });
    
    
    const exported =
      action === 'copy'
        ? writeClipboardPendingPng(png)
        : png.then((blob) =>
            saveShareImage(plugin.app, card.ownerDocument, blob)
          );
    void exported
      .then(() => {
        if (action === 'copy') notify(copiedMessage);
      })
      .catch((error: unknown) => {
        console.error(`[Journalit] Failed to ${action} share card:`, error);
        notifyError(
          action === 'copy' ? failedMessage : t('share.download-failed')
        );
      })
      .finally(() => setExporting(null));
  };

  return (
    <div className="journalit-review-share-layout journalit-share-composer">
      <div ref={setPreview} className="journalit-review-share-preview">
        <div
          className="journalit-review-share-preview-box"
          inert
          style={cssVars({
            '--journalit-share-preview-scale': previewScale,
            '--journalit-share-preview-height': `${cardHeight * previewScale}px`,
          })}
        >
          <div ref={setFrame} className="journalit-share-card-frame">
            {renderCard(setCard, hideDollarAmounts)}
          </div>
        </div>
      </div>
      <div className="journalit-review-share-controls">
        {children}
        <Checkbox
          className="journalit-review-share-option"
          checked={hideDollarAmounts}
          disabled={!canHideDollarAmounts || exporting !== null}
          onChange={changeHideDollarAmounts}
          label={t('share.review.hide-dollar-amounts')}
          description={
            hideDollarAmountsHint ??
            (canHideDollarAmounts
              ? t('share.review.hide-dollar-amounts-hint')
              : t('share.review.hide-dollar-amounts-needs-r'))
          }
        />
      </div>
      <div className="journalit-review-share-export-actions">
        <Button
          variant="primary"
          fullWidth
          onClick={() => exportCard('copy')}
          loading={exporting === 'copy' || (cardLoading && hasContent)}
          disabled={exporting !== null || cardLoading || !hasContent}
        >
          {t('share.review.copy')}
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => exportCard('download')}
          loading={exporting === 'download'}
          disabled={exporting !== null || cardLoading || !hasContent}
        >
          {t('share.download')}
        </Button>
      </div>
    </div>
  );
};
