import React, { useState } from 'react';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { resolveImageInput } from '../../../utils/imageMediaUtils';
import { ImageUploader } from '../../image/ImageUploader';
import { useMediaFileDrop } from '../../image/useMediaFileDrop';
import { TradeMediaLinkForm } from './TradeMediaLinkForm';

const PASTE_CONTEXT = { contextType: 'generic', multiple: true } as const;

export function TradeEditableMedia({
  plugin,
  tradePath,
  trackUpload,
  children,
  empty,
}: {
  plugin: JournalitPlugin;
  tradePath: string;
  trackUpload?: <T>(upload: Promise<T>) => Promise<T>;
  children: (addControl: React.ReactNode) => React.ReactNode;
  empty: boolean;
}) {
  const [linkDraft, setLinkDraft] = useState<string>();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(0);
  const saveImage = async (file: File) => {
    setPending((count) => count + 1);
    try {
      const upload = plugin.tradeService.addTradeJournalImage(tradePath, file);
      return await (trackUpload ? trackUpload(upload) : upload);
    } finally {
      setPending((count) => count - 1);
    }
  };
  const addLink = async (text: string | undefined) => {
    setError('');
    if (!text) {
      setLinkDraft('');
      return;
    }

    setPending((count) => count + 1);
    const upload = (async () => {
      const entry = await resolveImageInput(plugin.app, text, tradePath);
      try {
        await plugin.tradeService.updateTradeJournalFields(tradePath, {
          addImages: [entry],
        });
      } catch (cause) {
        console.error('[TradeEditableMedia] Failed to add media link:', cause);
        throw new Error(t('image.uploader.error-add-failed'));
      }
    })();
    try {
      await (trackUpload ? trackUpload(upload) : upload);
      setLinkDraft(undefined);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setPending((count) => count - 1);
    }
  };
  const { isDraggingOver, dropHandlers } = useMediaFileDrop(
    true,
    async (files) => {
      setError('');
      const results = await Promise.allSettled(files.map(saveImage));
      const uploadErrors = results.flatMap((result) =>
        result.status === 'rejected'
          ? [
              result.reason instanceof Error
                ? result.reason.message
                : String(result.reason),
            ]
          : []
      );
      setError(uploadErrors.join('; '));
      if (!uploadErrors.length) setLinkDraft(undefined);
    }
  );
  const uploader = (
    <ImageUploader
      variant={empty ? 'slot' : 'thumbnail'}
      label={t(empty ? 'image.uploader.upload' : 'button.upload-image')}
      multiple
      enableDragDrop={false}
      enablePaste
      onPasteText={addLink}
      pasteContext={PASTE_CONTEXT}
      saveImageFunction={saveImage}
      onUploadStart={() => setError('')}
      onImageUploaded={() => undefined}
      onError={(cause) =>
        setError((previous) =>
          previous ? `${previous}; ${cause.message}` : cause.message
        )
      }
    />
  );
  const linkForm = linkDraft !== undefined && (
    <TradeMediaLinkForm
      empty={empty}
      isSaving={pending > 0}
      linkDraft={linkDraft}
      onChange={(value) => {
        setLinkDraft(value);
        setError('');
      }}
      onSubmit={addLink}
      onCancel={() => {
        setLinkDraft(undefined);
        setError('');
      }}
    />
  );

  return (
    <div
      className={`journalit-trade-inline-media${!empty && isDraggingOver ? ' is-dragging' : ''}`}
      {...(empty ? shareCaptureExcludeProps : dropHandlers)}
    >
      {empty ? (
        <div
          className={`journalit-trade-media-slot${isDraggingOver ? ' dragging-over' : ''}`}
          data-drop-label={t('image.uploader.drop-release')}
          {...dropHandlers}
          {...shareCaptureExcludeProps}
        >
          {linkForm || uploader}
        </div>
      ) : (
        <>
          {children(
            <div
              className="journalit-trade-inline-media-controls"
              {...shareCaptureExcludeProps}
            >
              {uploader}
            </div>
          )}
          {linkForm}
        </>
      )}
      {pending > 0 && (
        <div role="status" {...shareCaptureExcludeProps}>
          {t('tradelog.settings.saving')}
        </div>
      )}
      {error && (
        <div
          className="journalit-trade-inline-error"
          role="alert"
          {...shareCaptureExcludeProps}
        >
          {error}
        </div>
      )}
    </div>
  );
}
