import React, { useCallback, useState } from 'react';
import { t } from '../../../../lang/helpers';
import type { TradeImageUrlResult } from '../types';
import { Input } from '../../../core/Input';

interface TradeAttachmentUrlInputProps {
  onAddImageUrl: (url: string) => Promise<TradeImageUrlResult>;
}

export const TradeAttachmentUrlInput: React.FC<
  TradeAttachmentUrlInputProps
> = ({ onAddImageUrl }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [isResolving, setIsResolving] = useState(false);

  const handleAdd = useCallback(async () => {
    const url = imageUrl.trim();
    if (!url || isResolving) return;

    setIsResolving(true);
    setUrlError(null);
    try {
      const resolved = await onAddImageUrl(url);
      if (resolved.kind === 'invalid') {
        setUrlError(t('image.uploader.error-invalid-url'));
      } else if (resolved.kind === 'duplicate') {
        setUrlError(t('form.field.image-duplicate-error'));
      } else {
        setImageUrl('');
      }
    } finally {
      setIsResolving(false);
    }
  }, [imageUrl, isResolving, onAddImageUrl]);

  return (
    <>
      <div className="journalit-image-url-container">
        <Input
          type="text"
          containerClassName="journalit-image-url-field"
          className={`journalit-image-url-input${urlError ? ' error' : ''}`}
          aria-invalid={urlError ? true : undefined}
          disabled={isResolving}
          value={imageUrl}
          onChange={(nextValue: string) => {
            setImageUrl(nextValue);
            setUrlError(null);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            void handleAdd();
          }}
          placeholder={t('form.field.image-url-placeholder')}
          aria-label={t('image.uploader.url-input-aria')}
        />
        <button
          type="button"
          className={`journalit-image-url-button${imageUrl.trim() ? ' is-active' : ''}`}
          onClick={() => void handleAdd()}
          disabled={isResolving || !imageUrl.trim()}
        >
          {t('button.add')}
        </button>
      </div>
      {urlError ? (
        <div className="journalit-image-url-error">{urlError}</div>
      ) : null}
    </>
  );
};

TradeAttachmentUrlInput.displayName = 'TradeAttachmentUrlInput';
