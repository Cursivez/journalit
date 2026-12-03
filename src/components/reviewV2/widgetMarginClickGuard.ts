
import { EditorView } from '@codemirror/view';
import { editorLivePreviewField } from 'obsidian';

const JOURNALIT_WIDGET_BLOCK_SELECTOR =
  '.cm-embed-block[class*="cm-lang-journalit-"]';


function isMousedownBesideJournalitWidget(
  view: EditorView,
  event: MouseEvent
): boolean {
  if (event.button !== 0) return false;
  if (!view.state.field(editorLivePreviewField, false)) return false;

  const y = event.clientY;
  const besideBlock = Array.from(
    view.contentDOM.querySelectorAll(JOURNALIT_WIDGET_BLOCK_SELECTOR)
  ).find((block) => {
    const rect = block.getBoundingClientRect();
    return y >= rect.top && y < rect.bottom;
  });
  return (
    besideBlock !== undefined && !event.composedPath().includes(besideBlock)
  );
}

export const journalitWidgetMarginClickGuard = EditorView.domEventHandlers({
  mousedown(event, view) {
    if (!isMousedownBesideJournalitWidget(view, event)) return false;
    event.preventDefault();
    return true;
  },
});
