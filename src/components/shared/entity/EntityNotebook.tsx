import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Component, MarkdownRenderer, type TFile } from 'obsidian';

import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { FullscreenImageViewer } from '../../image/FullscreenImageViewer';
import { FullscreenPortal } from '../../image/FullscreenPortal';
import { EmbeddedMarkdownNote } from '../EmbeddedMarkdownNote';
import { registerRenderedMarkdownLinks } from '../renderedMarkdownLinks';
import { ExternalLink, FolderOpen, Plus } from '../icons/ObsidianIcon';
import {
  openLinkNoteModal,
  openLinkedNote,
  openLinkedNotePath,
  triggerLinkedNoteHover,
} from './entityLinkedNotes';

const EntityInlineMarkdown: React.FC<{
  plugin: JournalitPlugin;
  markdown: string;
  sourcePath: string;
}> = ({ plugin, markdown, sourcePath }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const component = new Component();
    component.load();
    container.replaceChildren();
    registerRenderedMarkdownLinks({
      app: plugin.app,
      component,
      container,
      sourcePath,
    });
    void MarkdownRenderer.render(
      plugin.app,
      markdown,
      container,
      sourcePath,
      component
    ).catch((error: unknown) => {
      console.error('Failed to render entity notes markdown:', error);
    });

    return () => {
      component.unload();
      container.replaceChildren();
    };
  }, [plugin.app, sourcePath, markdown]);

  return (
    <div
      ref={containerRef}
      className="journalit-setups-playbook-note-embed journalit-setups-playbook-note-embed__content markdown-rendered"
    />
  );
};

EntityInlineMarkdown.displayName = 'EntityInlineMarkdown';

export interface EntityNotebookPanelProps {
  plugin: JournalitPlugin;
  title: string;
  entityId: string;
  linkedNotes: string[];
  inlineMarkdown: string;
  sourcePath: string;
  emptyMessage: string;
  emptyNoteMessage: string;
  onLinkNote: (filePath: string) => Promise<void>;
  onLinkedNoteRenamed: (newPath: string, oldPath: string) => Promise<void>;
  sectionRef?: React.Ref<HTMLElement>;
}

export const EntityNotebookPanel: React.FC<EntityNotebookPanelProps> = (
  props
) => (
  <EntityNotebookPanelBody
    key={JSON.stringify([props.entityId, props.linkedNotes])}
    {...props}
  />
);

const EntityNotebookPanelBody: React.FC<EntityNotebookPanelProps> = ({
  plugin,
  title,
  linkedNotes,
  inlineMarkdown,
  sourcePath,
  emptyMessage,
  emptyNoteMessage,
  onLinkNote,
  onLinkedNoteRenamed,
  sectionRef,
}) => {
  const [selectedNotePath, setSelectedNotePath] = useState(
    linkedNotes[0] ?? ''
  );
  const [noteHasContent, setNoteHasContent] = useState(false);
  const [fullscreenMediaPath, setFullscreenMediaPath] = useState<string | null>(
    null
  );

  const handleLinkNote = useCallback(() => {
    openLinkNoteModal(plugin, (filePath) => {
      setSelectedNotePath(filePath);
      onLinkNote(filePath).catch((error: unknown) => {
        console.error('Failed to link note:', error);
      });
    });
  }, [plugin, onLinkNote]);
  const handleOpenNote = useCallback(() => {
    if (!selectedNotePath) return;
    void openLinkedNotePath(plugin, selectedNotePath, sourcePath);
  }, [plugin, selectedNotePath, sourcePath]);
  const handleNoteRename = useCallback(
    async (renamedFile: TFile, oldPath: string) => {
      setSelectedNotePath(renamedFile.path);
      await onLinkedNoteRenamed(renamedFile.path, oldPath);
    },
    [onLinkedNoteRenamed]
  );

  return (
    <>
      <section
        className="journalit-entity-page__section journalit-setups-playbook-notebook"
        ref={sectionRef}
      >
        <header className="journalit-setups-playbook-notebook__header">
          <h2 className="journalit-entity-page__title">{title}</h2>
          <div className="journalit-setups-playbook-notebook__actions">
            {selectedNotePath && noteHasContent ? (
              <button
                type="button"
                className="journalit-entity-icon-button journalit-entity-detail-action-icon journalit-icon-button"
                onClick={handleOpenNote}
                aria-label={t('home.widget.embedded-note.open-note')}
              >
                <ExternalLink size={15} />
              </button>
            ) : null}
            <button
              type="button"
              className="journalit-entity-icon-button journalit-entity-detail-action-icon journalit-icon-button"
              onClick={handleLinkNote}
              aria-label={
                selectedNotePath
                  ? t('setups.view.detail.change-playbook-note')
                  : t('setups.view.detail.link-playbook-note')
              }
            >
              {selectedNotePath ? <FolderOpen size={15} /> : <Plus size={15} />}
            </button>
          </div>
        </header>

        {!selectedNotePath && inlineMarkdown.trim() ? (
          <EntityInlineMarkdown
            plugin={plugin}
            markdown={inlineMarkdown}
            sourcePath={sourcePath}
          />
        ) : !selectedNotePath ? (
          <p className="journalit-setups-playbook-notebook__empty">
            {emptyMessage}
          </p>
        ) : (
          <EmbeddedMarkdownNote
            key={selectedNotePath}
            plugin={plugin}
            filePath={selectedNotePath}
            sourcePath={sourcePath}
            className="journalit-setups-playbook-note-embed"
            contentClassName="journalit-setups-playbook-note-embed__content"
            emptyMessage={emptyNoteMessage}
            onOpenMedia={setFullscreenMediaPath}
            onContentStateChange={setNoteHasContent}
            onFileRename={handleNoteRename}
          />
        )}
      </section>

      {fullscreenMediaPath ? (
        <FullscreenPortal
          isOpen={Boolean(fullscreenMediaPath)}
          onClose={() => setFullscreenMediaPath(null)}
          className="journalit-setup-fullscreen-portal"
        >
          <FullscreenImageViewer
            imagePath={fullscreenMediaPath}
            onClose={() => setFullscreenMediaPath(null)}
            useResolveMediaPath
            sourcePath={fullscreenMediaPath}
            navigationContext={{
              images: [fullscreenMediaPath],
              currentIndex: 0,
              onNavigate: () => undefined,
              sourcePath: fullscreenMediaPath,
            }}
          />
        </FullscreenPortal>
      ) : null}
    </>
  );
};

EntityNotebookPanel.displayName = 'EntityNotebookPanel';

export interface EntityLinkedNotesSectionProps {
  plugin: JournalitPlugin;
  hoverParent: Component;
  sourcePath: string;
  linkedNotes: string[];
  onEdit: () => void;
}

export const EntityLinkedNotesSection: React.FC<
  EntityLinkedNotesSectionProps
> = ({ plugin, hoverParent, sourcePath, linkedNotes, onEdit }) => {
  const [expanded, setExpanded] = useState(false);
  const hasHiddenNotes = linkedNotes.length > 3;
  const notesPreview =
    expanded || !hasHiddenNotes ? linkedNotes : linkedNotes.slice(0, 2);
  const hiddenNotes = linkedNotes.slice(2);

  return (
    <section className="journalit-entity-brief__section">
      <div className="journalit-entity-brief__section-header">
        <h2>
          {t('setups.view.detail.brief.linked-notes', {
            count: String(linkedNotes.length),
          })}
        </h2>
        <button
          type="button"
          aria-label={t('setups.view.detail.brief.linked-notes-add')}
          className="journalit-entity-icon-button journalit-entity-brief__section-action journalit-icon-button"
          onClick={onEdit}
        >
          <Plus size={14} strokeWidth={2.1} aria-hidden="true" />
        </button>
      </div>
      {notesPreview.length === 0 ? (
        <p className="journalit-entity-muted">
          {t('setups.view.detail.no-linked-notes')}
        </p>
      ) : (
        <ul className="journalit-entity-brief__notes-list">
          {notesPreview.map((note) => (
            <li key={note}>
              <a
                className="journalit-entity-brief__note-link"
                data-href={note}
                href={note}
                onClick={(event) =>
                  void openLinkedNote(plugin, event, note, sourcePath)
                }
                onMouseOver={(event) =>
                  triggerLinkedNoteHover({
                    plugin,
                    event: event.nativeEvent,
                    hoverParent,
                    targetEl: event.currentTarget,
                    linktext: note,
                    sourcePath,
                  })
                }
                onFocus={(event) =>
                  triggerLinkedNoteHover({
                    plugin,
                    event: new MouseEvent('mouseover'),
                    hoverParent,
                    targetEl: event.currentTarget,
                    linktext: note,
                    sourcePath,
                  })
                }
              >
                {note}
              </a>
            </li>
          ))}
          {hasHiddenNotes ? (
            <li>
              <button
                type="button"
                className="journalit-native-button journalit-native-button--unstyled journalit-entity-brief__more-note"
                aria-expanded={expanded}
                onClick={() => setExpanded((current) => !current)}
              >
                {expanded
                  ? t('setups.view.detail.attention.show-less')
                  : t('setups.view.detail.brief.more', {
                      count: String(hiddenNotes.length),
                    })}
              </button>
            </li>
          ) : null}
        </ul>
      )}
    </section>
  );
};

EntityLinkedNotesSection.displayName = 'EntityLinkedNotesSection';
