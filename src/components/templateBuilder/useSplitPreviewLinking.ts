import type React from 'react';
import {
  useCallback,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { WidgetDefinition } from '../../data/widgetRegistry';
import { revealInPane, useSplitScrollSync } from './useSplitScrollSync';

interface SplitPreviewLinkingInput<TWidget, TTemplate> {
  isSplit: boolean;
  isSorting: boolean;
  editingWidgets: TWidget[];
  getWidgetEditorId: (widget: TWidget) => string;
  previewTemplate: TTemplate;
  handleAddWidget: () => string | null;
  handleInsertWidget: (index: number) => string | null;
  handleDuplicateWidget: (index: number) => string | null;
  handleWidgetChange: (index: number, widgetDef: WidgetDefinition) => void;
}

const editorCardIndex = (target: EventTarget): number | null => {
  if (!(target instanceof Element)) return null;
  const card = target.closest<HTMLElement>(
    '.template-section-card[data-widget-index]'
  );
  return card ? Number(card.dataset.widgetIndex) : null;
};

const flashRevealed = (widget: HTMLElement): void => {
  widget.classList.remove('is-revealed');
  void widget.offsetWidth;
  widget.classList.add('is-revealed');
  widget.addEventListener(
    'animationend',
    () => widget.classList.remove('is-revealed'),
    { once: true }
  );
};

export function useSplitPreviewLinking<
  TWidget,
  TTemplate extends { id: string } | null,
>({
  isSplit,
  isSorting,
  editingWidgets,
  getWidgetEditorId,
  previewTemplate,
  handleAddWidget,
  handleInsertWidget,
  handleDuplicateWidget,
  handleWidgetChange,
}: SplitPreviewLinkingInput<TWidget, TTemplate>) {
  const deferredTemplate = useDeferredValue(previewTemplate);
  const deferredPreviewTemplate =
    deferredTemplate?.id === previewTemplate?.id
      ? deferredTemplate
      : previewTemplate;
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);
  const editorPaneRef = useRef<HTMLDivElement | null>(null);
  const previewPaneRef = useRef<HTMLDivElement | null>(null);
  const widgetIdsRef = useRef<string[]>([]);
  useLayoutEffect(() => {
    widgetIdsRef.current = editingWidgets.map(getWidgetEditorId);
  });
  const selectedIndex =
    isSplit && selectedWidgetId
      ? editingWidgets.findIndex(
          (widget) => getWidgetEditorId(widget) === selectedWidgetId
        )
      : -1;

  const scrollSync = useSplitScrollSync(
    isSplit && !isSorting,
    editorPaneRef,
    previewPaneRef
  );

  const scrollPreviewTo = useCallback((index: number, flash: boolean) => {
    const pane = previewPaneRef.current;
    const widget = pane?.querySelector<HTMLElement>(
      `.template-preview-widget[data-widget-index="${index}"]`
    );
    if (!pane || !widget) return;
    revealInPane(pane, widget, 'start');
    if (flash) flashRevealed(widget);
  }, []);

  const pendingRevealIdRef = useRef<string | null>(null);
  const previewCaughtUp = deferredPreviewTemplate === previewTemplate;
  useEffect(() => {
    const pendingId = pendingRevealIdRef.current;
    if (!pendingId || !isSplit || !previewCaughtUp) return;
    pendingRevealIdRef.current = null;
    const index = widgetIdsRef.current.indexOf(pendingId);
    if (index >= 0) scrollPreviewTo(index, true);
  });

  const revealWidget = useCallback((editorId: string | null) => {
    if (!editorId) return;
    setSelectedWidgetId(editorId);
    pendingRevealIdRef.current = editorId;
  }, []);

  const handleInsertWidgetAndReveal = useCallback(
    (index: number) => revealWidget(handleInsertWidget(index)),
    [handleInsertWidget, revealWidget]
  );
  const handleAddWidgetAndReveal = () => revealWidget(handleAddWidget());
  const handleDuplicateWidgetAndReveal = useCallback(
    (index: number) => revealWidget(handleDuplicateWidget(index)),
    [handleDuplicateWidget, revealWidget]
  );
  const handleWidgetChangeAndReveal = useCallback(
    (index: number, widgetDef: WidgetDefinition) => {
      handleWidgetChange(index, widgetDef);
      revealWidget(widgetIdsRef.current[index] ?? null);
    },
    [handleWidgetChange, revealWidget]
  );

  const handlePreviewWidgetSelect = useCallback((index: number) => {
    setSelectedWidgetId(widgetIdsRef.current[index] ?? null);
    const pane = editorPaneRef.current;
    const card = pane?.querySelector(
      `.template-section-card[data-widget-index="${index}"]`
    );
    if (pane && card) revealInPane(pane, card, 'nearest');
  }, []);

  const handleEditorPaneClick = (event: React.MouseEvent<HTMLElement>) => {
    const index = editorCardIndex(event.target);
    if (index === null) return;
    setSelectedWidgetId(widgetIdsRef.current[index] ?? null);
    scrollPreviewTo(index, false);
  };

  const handleEditorPaneFocus = (event: React.FocusEvent<HTMLElement>) => {
    const index = editorCardIndex(event.target);
    if (index === null) return;
    const editorId = widgetIdsRef.current[index] ?? null;
    if (editorId === selectedWidgetId) return;
    setSelectedWidgetId(editorId);
    scrollPreviewTo(index, false);
  };

  return {
    deferredPreviewTemplate,
    selectedIndex,
    editorPaneRef,
    previewPaneRef,
    scrollSync,
    handleAddWidgetAndReveal,
    handleInsertWidgetAndReveal,
    handleDuplicateWidgetAndReveal,
    handleWidgetChangeAndReveal,
    handlePreviewWidgetSelect,
    handleEditorPaneClick,
    handleEditorPaneFocus,
  };
}
