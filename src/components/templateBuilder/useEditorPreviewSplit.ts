import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type React from 'react';

const SPLIT_MIN_EDITOR_PX = 440;
const SPLIT_MIN_PREVIEW_PX = 400;
const SPLIT_HANDLE_PX = 9;
const SPLIT_MIN_PANE_PX = 860;

const DEFAULT_EDITOR_SHARE = 0.45;
const KEYBOARD_STEP = 0.02;

const clampShare = (share: number, width: number): number => {
  const min = SPLIT_MIN_EDITOR_PX / width;
  const max = 1 - (SPLIT_MIN_PREVIEW_PX + SPLIT_HANDLE_PX) / width;
  return Math.min(max, Math.max(min, share));
};

export interface EditorPreviewSplit {
  isSplit: boolean;
  rootRef: (element: HTMLDivElement | null) => void;
  splitRef: React.RefObject<HTMLDivElement | null>;
  editorShare: number;
  isDragging: boolean;
  handleProps: {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
    onDoubleClick: () => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
  };
}

export function useEditorPreviewSplit(): EditorPreviewSplit {
  const [isSplit, setIsSplit] = useState(false);
  const [editorShare, setEditorShare] = useState(DEFAULT_EDITOR_SHARE);
  const [isDragging, setIsDragging] = useState(false);
  const splitRef = useRef<HTMLDivElement | null>(null);

  const [rootElement, rootRef] = useState<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (!rootElement) return;
    setIsSplit(rootElement.getBoundingClientRect().width >= SPLIT_MIN_PANE_PX);
  }, [rootElement]);
  useEffect(() => {
    if (!rootElement) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      setIsSplit(entry.contentRect.width >= SPLIT_MIN_PANE_PX);
    });
    observer.observe(rootElement);
    return () => observer.disconnect();
  }, [rootElement]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      const container = splitRef.current;
      if (!container || event.button !== 0) return;
      event.preventDefault();
      const handle = event.currentTarget;
      const pointerId = event.pointerId;
      handle.setPointerCapture(pointerId);
      setIsDragging(true);
      const rect = container.getBoundingClientRect();
      const onMove = (move: PointerEvent) => {
        setEditorShare(
          clampShare((move.clientX - rect.left) / rect.width, rect.width)
        );
      };
      const onEnd = () => {
        setIsDragging(false);
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onEnd);
        handle.removeEventListener('pointercancel', onEnd);
        if (handle.hasPointerCapture(pointerId)) {
          handle.releasePointerCapture(pointerId);
        }
      };
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onEnd);
      handle.addEventListener('pointercancel', onEnd);
    },
    []
  );

  const onDoubleClick = useCallback(
    () => setEditorShare(DEFAULT_EDITOR_SHARE),
    []
  );

  const onKeyDown = useCallback((event: React.KeyboardEvent<HTMLElement>) => {
    const container = splitRef.current;
    if (!container) return;
    const step =
      event.key === 'ArrowLeft'
        ? -KEYBOARD_STEP
        : event.key === 'ArrowRight'
          ? KEYBOARD_STEP
          : 0;
    if (step === 0) return;
    event.preventDefault();
    const width = container.getBoundingClientRect().width;
    setEditorShare((share) => clampShare(share + step, width));
  }, []);

  return {
    isSplit,
    rootRef,
    splitRef,
    editorShare,
    isDragging,
    handleProps: { onPointerDown, onDoubleClick, onKeyDown },
  };
}
