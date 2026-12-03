import React from 'react';
import { cssVars } from '../../styles/inlineStylePolicy';
import { mergeClassNames } from '../../utils/classNames';
import { t } from '../../lang/helpers';
import type { EditorPreviewSplit } from './useEditorPreviewSplit';

interface EditorPreviewSplitPanesProps {
  split: EditorPreviewSplit;
  editor: React.ReactNode;
  preview: React.ReactNode;
  editorPaneRef?: React.Ref<HTMLDivElement>;
  previewPaneRef?: React.Ref<HTMLDivElement>;
  editorPaneProps?: React.HTMLAttributes<HTMLDivElement>;
}

export const EditorPreviewSplitPanes: React.FC<
  EditorPreviewSplitPanesProps
> = ({
  split,
  editor,
  preview,
  editorPaneRef,
  previewPaneRef,
  editorPaneProps,
}) => (
  <div
    className={mergeClassNames(
      'template-editor-split',
      split.isDragging && 'is-dragging'
    )}
    ref={split.splitRef}
    style={cssVars({
      '--template-editor-split-share': `${(split.editorShare * 100).toFixed(1)}%`,
    })}
  >
    <div
      {...editorPaneProps}
      className="template-editor-canvas template-editor-canvas-container template-editor-split-pane"
      ref={editorPaneRef}
    >
      {editor}
    </div>
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={t('templateEditor.split.resize')}
      aria-valuenow={Math.round(split.editorShare * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      className="template-editor-split-handle"
      {...split.handleProps}
    />
    <div
      className="template-editor-canvas template-editor-split-pane template-editor-split-pane--preview"
      ref={previewPaneRef}
    >
      {preview}
    </div>
  </div>
);
