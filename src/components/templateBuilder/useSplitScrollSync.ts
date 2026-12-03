import { useCallback, useEffect, useRef } from 'react';
import type React from 'react';

const EDITOR_CARD_SELECTOR = '.template-section-card[data-widget-index]';
const PREVIEW_WIDGET_SELECTOR = '.template-preview-widget[data-widget-index]';

interface ScrollAnchor {
  editor: number;
  preview: number;
}

const contentTop = (element: Element, pane: HTMLElement): number =>
  element.getBoundingClientRect().top -
  pane.getBoundingClientRect().top +
  pane.scrollTop;

const collectAnchors = (
  editorPane: HTMLElement,
  previewPane: HTMLElement
): ScrollAnchor[] => {
  const widgets = new Map<string, Element>();
  for (const widget of previewPane.querySelectorAll<HTMLElement>(
    PREVIEW_WIDGET_SELECTOR
  )) {
    widgets.set(widget.dataset.widgetIndex ?? '', widget);
  }

  const anchors: ScrollAnchor[] = [{ editor: 0, preview: 0 }];
  for (const card of editorPane.querySelectorAll<HTMLElement>(
    EDITOR_CARD_SELECTOR
  )) {
    const widget = widgets.get(card.dataset.widgetIndex ?? '');
    if (!widget) continue;
    const cardTop = contentTop(card, editorPane);
    const widgetTop = contentTop(widget, previewPane);
    anchors.push(
      { editor: cardTop, preview: widgetTop },
      {
        editor: cardTop + card.getBoundingClientRect().height,
        preview: widgetTop + widget.getBoundingClientRect().height,
      }
    );
  }
  anchors.push({
    editor: editorPane.scrollHeight,
    preview: previewPane.scrollHeight,
  });
  return anchors;
};

const scrollPaneToElement = (
  pane: HTMLElement,
  element: Element,
  block: 'start' | 'nearest'
): void => {
  const style = pane.ownerDocument.defaultView?.getComputedStyle(pane);
  const paddingTop = parseFloat(style?.scrollPaddingTop ?? '') || 0;
  const paddingBottom = parseFloat(style?.scrollPaddingBottom ?? '') || 0;
  const top = contentTop(element, pane) - paddingTop;
  const height = element.getBoundingClientRect().height;
  const visibleHeight = pane.clientHeight - paddingTop - paddingBottom;

  let target = top;
  if (block === 'nearest') {
    const viewTop = pane.scrollTop;
    if (top >= viewTop && top + height <= viewTop + visibleHeight) return;
    if (top > viewTop && height <= visibleHeight) {
      target = top + height - visibleHeight;
    }
  }
  pane.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
};

const REVEAL_SETTLE_MS = 1000;

export const revealInPane = (
  pane: HTMLElement,
  element: Element,
  block: 'start' | 'nearest'
): void => {
  scrollPaneToElement(pane, element, block);
  const view = pane.ownerDocument.defaultView;
  if (!view) return;
  let lastHeight = pane.scrollHeight;
  const observer = new view.ResizeObserver(() => {
    if (pane.scrollHeight === lastHeight || !element.isConnected) return;
    lastHeight = pane.scrollHeight;
    scrollPaneToElement(pane, element, block);
  });
  observer.observe(pane);
  if (pane.firstElementChild) observer.observe(pane.firstElementChild);
  view.setTimeout(() => observer.disconnect(), REVEAL_SETTLE_MS);
};

const mapToPreview = (anchors: ScrollAnchor[], editorY: number): number => {
  let previous = anchors[0];
  for (const anchor of anchors) {
    if (anchor.editor <= previous.editor || anchor.preview < previous.preview) {
      continue;
    }
    if (editorY <= anchor.editor) {
      const progress =
        (editorY - previous.editor) / (anchor.editor - previous.editor);
      return previous.preview + progress * (anchor.preview - previous.preview);
    }
    previous = anchor;
  }
  return previous.preview;
};

const USER_SCROLL_INTENT_MS = 250;
const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

const isEditable = (target: EventTarget): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target.closest('input, textarea, select, [role="listbox"]') !== null);

export interface SplitScrollSync {
  editorPaneProps: {
    onScroll: () => void;
    onWheel: () => void;
    onTouchMove: () => void;
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
  };
}

export function useSplitScrollSync(
  enabled: boolean,
  editorPaneRef: React.RefObject<HTMLDivElement | null>,
  previewPaneRef: React.RefObject<HTMLDivElement | null>
): SplitScrollSync {
  const frameRef = useRef<number | null>(null);
  const intentUntilRef = useRef(0);
  const isDraggingScrollbarRef = useRef(false);

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    },
    []
  );

  const sync = useCallback(() => {
    frameRef.current = null;
    const editorPane = editorPaneRef.current;
    const previewPane = previewPaneRef.current;
    if (!editorPane || !previewPane) return;

    const editorRange = editorPane.scrollHeight - editorPane.clientHeight;
    const previewRange = previewPane.scrollHeight - previewPane.clientHeight;
    if (editorRange <= 0 || previewRange <= 0) return;

    const progress = editorPane.scrollTop / editorRange;
    const editorLine =
      editorPane.scrollTop + editorPane.clientHeight * progress;
    const previewLine = mapToPreview(
      collectAnchors(editorPane, previewPane),
      editorLine
    );
    previewPane.scrollTop = Math.min(
      previewRange,
      Math.max(0, previewLine - previewPane.clientHeight * progress)
    );
  }, [editorPaneRef, previewPaneRef]);

  const markIntent = useCallback(() => {
    intentUntilRef.current = performance.now() + USER_SCROLL_INTENT_MS;
  }, []);

  const onScroll = useCallback(() => {
    if (!enabled || frameRef.current !== null) return;
    const userDriven =
      isDraggingScrollbarRef.current ||
      performance.now() < intentUntilRef.current;
    if (userDriven) frameRef.current = window.requestAnimationFrame(sync);
  }, [enabled, sync]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return;
      isDraggingScrollbarRef.current = true;
      event.currentTarget.ownerDocument.addEventListener(
        'pointerup',
        () => {
          isDraggingScrollbarRef.current = false;
        },
        { once: true }
      );
    },
    []
  );

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (SCROLL_KEYS.has(event.key) && !isEditable(event.target)) {
        markIntent();
      }
    },
    [markIntent]
  );

  return {
    editorPaneProps: {
      onScroll,
      onWheel: markIntent,
      onTouchMove: markIntent,
      onPointerDown,
      onKeyDown,
    },
  };
}
