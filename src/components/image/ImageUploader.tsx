import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Menu } from 'obsidian';
import { ClipboardPaste, Image, Plus } from '../shared/icons/ObsidianIcon';
import { Button } from '../ui/Button';
import { t } from '../../lang/helpers';
import { ImageUploadProps } from '../../types/image';
import { PasteManager, PasteContext } from '../../utils/PasteManager';
import { GlobalPasteManager } from '../../utils/GlobalPasteManager';
import { readClipboardText } from '../../utils/clipboard';
import { useMediaFileDrop } from './useMediaFileDrop';

function useImageUploaderModel({
  onUploadStart,
  onImageUploaded,
  onMultipleImagesUploaded,
  onError,
  enableDragDrop = false,
  inputId,
  saveImageFunction,
  multiple,
  enablePaste,
  onPasteText,
  pasteContext,
}: Pick<
  ImageUploadProps,
  | 'onUploadStart'
  | 'onImageUploaded'
  | 'onMultipleImagesUploaded'
  | 'onError'
  | 'enableDragDrop'
  | 'inputId'
  | 'saveImageFunction'
  | 'multiple'
  | 'enablePaste'
  | 'onPasteText'
  | 'pasteContext'
>) {
  const generatedInputId = useRef(
    `image-upload-${Math.random().toString(36).substring(2, 11)}`
  );
  const actualInputId = inputId || generatedInputId.current;

  const container = useRef<HTMLDivElement>(null);

  const [isPasting, setIsPasting] = useState(false);
  const [pasteSupported, setPasteSupported] = useState(false);

  const objectURLsRef = useRef<Set<string>>(new Set());

  const saveImageFunctionRef = useRef(saveImageFunction);
  const onImageUploadedRef = useRef(onImageUploaded);
  const onMultipleImagesUploadedRef = useRef(onMultipleImagesUploaded);
  const onErrorRef = useRef(onError);
  const onPasteTextRef = useRef(onPasteText);
  const handlesText = Boolean(onPasteText);
  const onUploadStartRef = useRef(onUploadStart);
  const handleClipboardPasteRef =
    useRef<(text?: string) => Promise<void>>(undefined);

  useEffect(() => {
    saveImageFunctionRef.current = saveImageFunction;
    onImageUploadedRef.current = onImageUploaded;
    onMultipleImagesUploadedRef.current = onMultipleImagesUploaded;
    onErrorRef.current = onError;
    onPasteTextRef.current = onPasteText;
    onUploadStartRef.current = onUploadStart;
  }, [
    saveImageFunction,
    onImageUploaded,
    onMultipleImagesUploaded,
    onError,
    onPasteText,
    onUploadStart,
  ]);

  useEffect(() => {
    const urls = objectURLsRef.current;
    return () => {
      urls.forEach((url) => {
        URL.revokeObjectURL(url);
      });
      urls.clear();
    };
  }, []);

  const processImageFiles = useCallback(async (filesToProcess: File[]) => {
    onUploadStartRef.current?.();
    const imagePaths = await filesToProcess.reduce<Promise<(string | null)[]>>(
      async (previousImagePaths, file) => {
        const paths = await previousImagePaths;
        try {
          if (saveImageFunctionRef.current) {
            return [...paths, await saveImageFunctionRef.current(file)];
          }

          console.warn(
            'No saveImageFunction provided, using placeholder implementation'
          );
          return [...paths, createTrackedObjectURL(file)];
        } catch (error) {
          console.error(`Failed to process pasted image ${file.name}:`, error);
          if (onErrorRef.current && error instanceof Error) {
            onErrorRef.current(error);
          }
          return [...paths, null];
        }
      },
      Promise.resolve([])
    );

    return imagePaths.filter((path): path is string => path !== null);
  }, []);

  const handleClipboardPaste = useCallback(
    async (pastedText?: string) => {
      if (!enablePaste || isPasting) return;

      setIsPasting(true);

      try {
        const onPasteText = onPasteTextRef.current;
        if (onPasteText && pastedText) {
          await onPasteText(pastedText);
          return;
        }

        const result = await PasteManager.extractClipboardImages();

        if (!result.success) {
          if (onPasteText) {
            const text = await readClipboardText().catch(() => undefined);
            await onPasteText(text?.trim() || undefined);
            return;
          }
          if (result.error && !result.error.includes('No images found')) {
            PasteManager.showPasteResult(result);
          }
          return;
        }

        const context: PasteContext = pasteContext || {
          contextType: 'generic',
          multiple: multiple,
        };

        const contextualFiles = PasteManager.createContextualFiles(
          result.files,
          context
        );

        const filesToProcess = multiple
          ? contextualFiles
          : [contextualFiles[0]];
        const imagePaths = await processImageFiles(filesToProcess);

        if (
          multiple &&
          imagePaths.length > 1 &&
          onMultipleImagesUploadedRef.current
        ) {
          void onMultipleImagesUploadedRef.current(imagePaths);
        } else if (imagePaths.length > 0 && onImageUploadedRef.current) {
          void onImageUploadedRef.current(imagePaths[0]);
        }

        PasteManager.showPasteResult(result, imagePaths.length);
      } catch (error) {
        console.error('Failed to handle paste:', error);
        if (onErrorRef.current && error instanceof Error)
          onErrorRef.current(error);
      } finally {
        setIsPasting(false);
      }
    },
    [enablePaste, isPasting, pasteContext, multiple, processImageFiles]
  );

  useEffect(() => {
    handleClipboardPasteRef.current = handleClipboardPaste;
  }, [handleClipboardPaste]);

  useEffect(() => {
    if (
      !enablePaste ||
      !container.current ||
      (!handlesText && !PasteManager.isClipboardSupported())
    ) {
      return;
    }

    setPasteSupported(true);

    const isTradeForm = pasteContext?.contextType === 'trade';

    if (isTradeForm) {
      const context: PasteContext = pasteContext || {
        contextType: 'generic',
        multiple: multiple,
      };

      const handler = GlobalPasteManager.createImageUploaderHandler(
        container.current,
        context,
        async (files: File[]) => {
          const imagePaths = await processImageFiles(files);

          if (
            multiple &&
            imagePaths.length > 1 &&
            onMultipleImagesUploadedRef.current
          ) {
            void onMultipleImagesUploadedRef.current(imagePaths);
          } else if (imagePaths.length > 0 && onImageUploadedRef.current) {
            void onImageUploadedRef.current(imagePaths[0]);
          }
        },
        multiple
      );

      GlobalPasteManager.getInstance().registerHandler(handler);

      return () => {
        GlobalPasteManager.getInstance().unregisterHandler(handler.id);
      };
    } else {
      const handlePaste = (e: ClipboardEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const text =
          handlesText && !e.clipboardData?.files.length
            ? e.clipboardData?.getData('text/plain').trim()
            : undefined;
        void handleClipboardPasteRef.current?.(text);
      };

      const el = container.current;
      el.addEventListener('paste', handlePaste);

      return () => {
        el.removeEventListener('paste', handlePaste);
      };
    }
  }, [enablePaste, handlesText, pasteContext, multiple, processImageFiles]);

  const createTrackedObjectURL = (file: File): string => {
    const url = URL.createObjectURL(file);
    objectURLsRef.current.add(url);
    return url;
  };

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      const files = event.target.files;
      if (!files || files.length === 0) return;

      const filesToProcess = multiple ? Array.from(files) : [files[0]];
      const imagePaths = await processImageFiles(filesToProcess);

      if (multiple && imagePaths.length > 1 && onMultipleImagesUploaded) {
        void onMultipleImagesUploaded(imagePaths);
      } else if (imagePaths.length > 0) {
        void onImageUploaded(imagePaths[0]);
      }

      event.target.value = '';
    } catch (error) {
      console.error('Failed to process images:', error);
      if (onError && error instanceof Error) onError(error);
    }
  };

  const { isDraggingOver, dropHandlers } = useMediaFileDrop(
    enableDragDrop,
    async (files) => {
      const imagePaths = await processImageFiles(multiple ? files : [files[0]]);
      if (multiple && imagePaths.length > 1 && onMultipleImagesUploaded) {
        void onMultipleImagesUploaded(imagePaths);
      } else if (imagePaths.length > 0) {
        void onImageUploaded(imagePaths[0]);
      }
    }
  );

  const handleUploadAreaClick = () => {
    const fileInput = window.activeDocument.getElementById(actualInputId);
    if (fileInput instanceof HTMLInputElement) {
      fileInput.click();
    }
  };

  return {
    actualInputId,
    isDraggingOver,
    container,
    isPasting,
    pasteSupported,
    handleClipboardPaste,
    handleFileSelect,
    dropHandlers,
    handleUploadAreaClick,
  };
}

type ImageUploaderModel = ReturnType<typeof useImageUploaderModel>;

function ImageUploadAddTile({
  model,
  label,
  enablePaste,
  draggingOverClass,
}: {
  model: ImageUploaderModel;
  label: string;
  enablePaste: boolean;
  draggingOverClass: string;
}) {
  const menuRef = useRef<Menu | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const activeMenu = menuRef;
    return () => {
      activeMenu.current?.hide();
    };
  }, []);

  return (
    <button
      type="button"
      className={`journalit-carousel-thumbnail journalit-image-upload-add-tile ${model.isDraggingOver ? draggingOverClass : ''}`}
      aria-label={label}
      aria-haspopup="menu"
      aria-expanded={menuOpen}
      disabled={model.isPasting}
      {...model.dropHandlers}
      onClick={(event) => {
        event.stopPropagation();
        menuRef.current?.hide();
        const trigger = event.currentTarget;
        const menu = new Menu();
        menu.setUseNativeMenu(false);
        menu.addItem((item) =>
          item
            .setTitle(label)
            .setIcon('upload')
            .onClick(model.handleUploadAreaClick)
        );
        if (enablePaste && model.pasteSupported) {
          menu.addItem((item) =>
            item
              .setTitle(t('image.uploader.paste'))
              .setIcon('clipboard-paste')
              .onClick(() => void model.handleClipboardPaste())
          );
        }
        menu.onHide(() => {
          menuRef.current = null;
          setMenuOpen(false);
        });
        menuRef.current = menu;
        setMenuOpen(true);
        const bounds = trigger.getBoundingClientRect();
        menu.showAtPosition(
          { x: bounds.left, y: bounds.bottom },
          trigger.ownerDocument
        );
      }}
    >
      {model.isPasting ? (
        <span className="journalit-spinner" aria-hidden="true" />
      ) : (
        <Plus size={20} aria-hidden="true" />
      )}
    </button>
  );
}

function ImageUploadControls({
  model,
  label,
  enablePaste,
  draggingOverClass,
}: {
  model: ImageUploaderModel;
  label: string;
  enablePaste: boolean;
  draggingOverClass: string;
}) {
  const {
    isDraggingOver,
    isPasting,
    pasteSupported,
    handleClipboardPaste,
    dropHandlers,
    handleUploadAreaClick,
  } = model;

  const handleUploadAreaKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') {
      return;
    }

    e.preventDefault();
    handleUploadAreaClick();
  };

  return (
    <div className="journalit-image-upload-layout">
      <button
        type="button"
        className={`journalit-native-button journalit-native-button--unstyled journalit-image-upload-file-area ${isDraggingOver ? draggingOverClass : ''} ${!enablePaste || !pasteSupported ? 'full-width' : ''}`}
        onClick={() => void handleUploadAreaClick()}
        onKeyDown={(event) => void handleUploadAreaKeyDown(event)}
        data-drop-label={t('image.uploader.drop-release')}
        {...dropHandlers}
      >
        <span className="journalit-image-upload-label">{label}</span>
      </button>

      {enablePaste && pasteSupported && (
        <button
          type="button"
          className={`journalit-image-upload-paste-area ${isPasting ? 'pasting' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            void handleClipboardPaste();
          }}
          disabled={isPasting}
          aria-label={t('image.uploader.paste-title')}
        >
          {isPasting ? (
            <>
              <span className="journalit-spinner"></span>
              <span className="paste-text">{t('image.uploader.pasting')}</span>
            </>
          ) : (
            <>
              <ClipboardPaste className="paste-icon" size={18} />
              <span className="paste-text">{t('image.uploader.paste')}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

function ImageUploadSlot({
  model,
  label,
  enablePaste,
}: {
  model: ImageUploaderModel;
  label: string;
  enablePaste: boolean;
}) {
  return (
    <>
      <span className="journalit-image-upload-slot-icon" aria-hidden="true">
        <Image size={24} />
      </span>
      <div className="journalit-image-upload-slot-prompt">
        {enablePaste && model.pasteSupported && (
          <div className="journalit-image-upload-slot-actions">
            <span>{t('image.uploader.drop-or')}</span>
            <Button
              variant="plain"
              size="small"
              className="journalit-image-upload-slot-paste"
              disabled={model.isPasting}
              onClick={() => void model.handleClipboardPaste()}
            >
              {t(
                model.isPasting
                  ? 'image.uploader.pasting'
                  : 'image.uploader.paste'
              )}
            </Button>
          </div>
        )}
      </div>
      <Button
        variant="plain"
        size="small"
        className="journalit-image-upload-slot-file"
        onClick={model.handleUploadAreaClick}
      >
        {label}
      </Button>
    </>
  );
}

export const ImageUploader: React.FC<ImageUploadProps> = ({
  variant = 'dropzone',
  onUploadStart,
  onImageUploaded,
  onMultipleImagesUploaded,
  onError,
  label = t('button.upload-image'),
  enableDragDrop = true,
  draggingOverClass = 'dragging-over',
  inputId,
  saveImageFunction,
  multiple = true,
  enablePaste = false,
  onPasteText,
  pasteContext,
  className = '',
}) => {
  const model = useImageUploaderModel({
    onUploadStart,
    onImageUploaded,
    onMultipleImagesUploaded,
    onError,
    enableDragDrop,
    inputId,
    saveImageFunction,
    multiple,
    enablePaste,
    onPasteText,
    pasteContext,
  });
  const { actualInputId, container, handleFileSelect } = model;

  return (
    <div
      ref={container}
      className={`journalit-image-upload-wrapper${variant === 'slot' ? ' journalit-image-upload-slot-content' : ''} ${className}`}
      tabIndex={enablePaste && variant !== 'thumbnail' ? 0 : -1}
    >
      {variant === 'slot' ? (
        <ImageUploadSlot
          model={model}
          label={label}
          enablePaste={enablePaste}
        />
      ) : variant === 'thumbnail' ? (
        <ImageUploadAddTile
          model={model}
          label={label}
          enablePaste={enablePaste}
          draggingOverClass={draggingOverClass}
        />
      ) : (
        <ImageUploadControls
          model={model}
          label={label}
          enablePaste={enablePaste}
          draggingOverClass={draggingOverClass}
        />
      )}

      <input
        aria-label={label}
        id={actualInputId}
        type="file"
        accept="image/*,video/*,.mp4,.webm,.mov,.m4v,.ogv,.ogg,.3gp,.mkv"
        multiple={multiple}
        onChange={(event) => void handleFileSelect(event)}
        className="journalit-image-upload-input"
      />
    </div>
  );
};
