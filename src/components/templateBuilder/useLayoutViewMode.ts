import { useState } from 'react';
import type { LayoutViewMode } from './LayoutEditorFrame';

export function useLayoutViewMode(
  templateId: string,
  openInEditor: boolean
): [LayoutViewMode, (viewMode: LayoutViewMode) => void] {
  const [viewMode, setViewMode] = useState<LayoutViewMode>(
    openInEditor ? 'editor' : 'preview'
  );
  const [lastTemplateId, setLastTemplateId] = useState(templateId);
  if (templateId !== lastTemplateId) {
    setLastTemplateId(templateId);
    if (openInEditor) setViewMode('editor');
  }
  return [viewMode, setViewMode];
}
