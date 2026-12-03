import React from 'react';
import { t } from '../../../lang/helpers';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { Input } from '../../core/Input';
import { X } from '../../shared/icons/ObsidianIcon';
import { Button } from '../../ui/Button';

export function TradeMediaLinkForm({
  empty,
  isSaving,
  linkDraft,
  onChange,
  onSubmit,
  onCancel,
}: {
  empty: boolean;
  isSaving: boolean;
  linkDraft: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => Promise<void>;
  onCancel: () => void;
}) {
  const fields = (
    <>
      <Input
        autoFocus
        aria-label={t('image.uploader.url-input-aria')}
        placeholder={t('image.uploader.url-placeholder')}
        containerClassName={
          empty
            ? 'journalit-trade-media-link-field'
            : 'journalit-compact-uploader-url-field'
        }
        value={linkDraft}
        onChange={onChange}
        disabled={isSaving}
      />
      <Button
        type="submit"
        size="small"
        disabled={isSaving || !linkDraft.trim()}
      >
        {t('button.add')}
      </Button>
      {!empty && (
        <Button type="button" size="small" variant="plain" onClick={onCancel}>
          {t('button.cancel')}
        </Button>
      )}
    </>
  );

  return (
    <form
      className={
        empty
          ? 'journalit-trade-media-link'
          : 'journalit-compact-uploader journalit-compact-uploader-container'
      }
      {...shareCaptureExcludeProps}
      onSubmit={(event) => {
        event.preventDefault();
        if (!isSaving && linkDraft.trim()) void onSubmit(linkDraft.trim());
      }}
    >
      {empty && (
        <div className="journalit-trade-media-link-header">
          <span>{t('image.uploader.paste-link')}</span>
          <Button
            size="small"
            variant="plain"
            aria-label={t('button.cancel')}
            onClick={onCancel}
          >
            <X size={16} aria-hidden="true" />
          </Button>
        </div>
      )}
      {empty ? (
        <div className="journalit-trade-media-link-row">{fields}</div>
      ) : (
        fields
      )}
    </form>
  );
}
