import React from 'react';
import { t } from '../../lang/helpers';
import { SegmentedControl } from '../shared/SegmentedControl';
import type { SegmentOption } from '../shared/SegmentedControl';
import { SkeletonBox } from '../shared/SkeletonBox';
import { EditorPreviewSplitPanes } from './EditorPreviewSplitPanes';
import type { EditorPreviewSplit } from './useEditorPreviewSplit';

export type LayoutViewMode = 'editor' | 'preview';

const getViewModeOptions = (): SegmentOption<LayoutViewMode>[] => [
  { value: 'preview', label: t('templateEditor.mode.preview') },
  { value: 'editor', label: t('templateEditor.mode.editor') },
];

export const LayoutViewModeToggle: React.FC<{
  value: LayoutViewMode;
  onChange: (value: LayoutViewMode) => void;
}> = ({ value, onChange }) => (
  <SegmentedControl
    options={getViewModeOptions()}
    value={value}
    onChange={onChange}
    size="small"
  />
);

export const LayoutEditorPanes: React.FC<{
  split: EditorPreviewSplit;
  viewMode: LayoutViewMode;
  editor: React.ReactNode;
  preview: React.ReactNode;
  editorPaneRef?: React.Ref<HTMLDivElement>;
  previewPaneRef?: React.Ref<HTMLDivElement>;
  editorPaneProps?: React.HTMLAttributes<HTMLDivElement>;
}> = ({ split, viewMode, editor, preview, ...paneProps }) =>
  split.isSplit ? (
    <EditorPreviewSplitPanes
      split={split}
      editor={editor}
      preview={preview}
      {...paneProps}
    />
  ) : (
    <div className="template-editor-canvas template-editor-canvas-container">
      {viewMode === 'preview' ? preview : editor}
    </div>
  );

const SKELETON_EDITOR_CARDS = ['a', 'b', 'c', 'd', 'e', 'f'];
const SKELETON_PREVIEW_BLOCKS = [
  { id: 'header', height: 56 },
  { id: 'first', height: 180 },
  { id: 'second', height: 120 },
  { id: 'third', height: 220 },
];

const EditorSkeleton: React.FC = () => (
  <div className="template-editor-content template-editor-skeleton">
    {SKELETON_EDITOR_CARDS.map((id) => (
      <SkeletonBox
        key={id}
        height={52}
        borderRadius="var(--radius-m)"
        className="template-editor-skeleton__block"
      />
    ))}
  </div>
);

const PreviewSkeleton: React.FC = () => (
  <div className="template-preview template-editor-skeleton">
    {SKELETON_PREVIEW_BLOCKS.map(({ id, height }) => (
      <SkeletonBox
        key={id}
        height={height}
        borderRadius="var(--radius-m)"
        className="template-editor-skeleton__block"
      />
    ))}
  </div>
);

export const LayoutEditorSkeleton: React.FC<{
  split: EditorPreviewSplit;
  viewMode: LayoutViewMode;
  onViewModeChange: (value: LayoutViewMode) => void;
}> = ({ split, viewMode, onViewModeChange }) => (
  <div className="template-editor-root" ref={split.rootRef} aria-busy="true">
    <span className="journalit-sr-only" role="status">
      {t('templateEditor.loading')}
    </span>
    <div className="template-editor-topbar">
      <div className="template-editor-topbar-group">
        {!split.isSplit && (
          <LayoutViewModeToggle value={viewMode} onChange={onViewModeChange} />
        )}
        <div className="template-editor-title-group">
          <SkeletonBox width={160} height={16} borderRadius="8px" />
        </div>
      </div>
    </div>
    <LayoutEditorPanes
      split={split}
      viewMode={viewMode}
      editor={<EditorSkeleton />}
      preview={<PreviewSkeleton />}
    />
  </div>
);
