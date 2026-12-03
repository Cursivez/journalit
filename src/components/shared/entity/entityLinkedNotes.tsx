import React from 'react';
import { Component, TFile } from 'obsidian';
import { createRoot, type Root } from 'react-dom/client';

import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { JournalitModal } from '../../modals/JournalitModal';
import { NoteFilePicker } from '../NoteFilePicker';

export function triggerLinkedNoteHover({
  plugin,
  event,
  hoverParent,
  targetEl,
  linktext,
  sourcePath,
}: {
  plugin: JournalitPlugin;
  event: MouseEvent;
  hoverParent: Component;
  targetEl: HTMLElement;
  linktext: string;
  sourcePath: string;
}): void {
  plugin.app.workspace.trigger('hover-link', {
    event,
    source: 'preview',
    hoverParent,
    targetEl,
    linktext,
    sourcePath,
  });
}

export async function openLinkedNote(
  plugin: JournalitPlugin,
  event: React.MouseEvent<HTMLAnchorElement>,
  notePath: string,
  sourcePath: string
): Promise<void> {
  event.preventDefault();

  await openLinkedNotePath(plugin, notePath, sourcePath);
}

export async function openLinkedNotePath(
  plugin: JournalitPlugin,
  notePath: string,
  sourcePath: string
): Promise<void> {
  const linkedFile = plugin.app.metadataCache.getFirstLinkpathDest(
    notePath,
    sourcePath
  );
  if (linkedFile instanceof TFile) {
    await plugin.openFile(linkedFile.path, true);
    return;
  }

  if (plugin.app.vault.getAbstractFileByPath(notePath)) {
    await plugin.openFile(notePath, true);
    return;
  }

  await plugin.app.workspace.openLinkText(notePath, sourcePath, true);
}

class LinkNoteModal extends JournalitModal {
  private root: Root | null = null;

  constructor(
    private plugin: JournalitPlugin,
    private onSelectNote: (filePath: string) => void
  ) {
    super(plugin.app);
    this.titleEl.setText(t('home.widget.embedded-note.select-note'));
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    this.modalEl.addClass('journalit-setups-playbook-note-modal');

    const rootEl = contentEl.createDiv({
      cls: 'journalit-setups-playbook-note-modal__picker',
    });
    this.root = createRoot(rootEl);
    this.root.render(
      <NoteFilePicker
        files={this.getCandidateFiles()}
        title={t('home.widget.embedded-note.select-note')}
        showHeader={false}
        emptyMessage={t('setups.view.detail.playbook-note-modal.empty')}
        onSelectFile={(file) => {
          this.onSelectNote(file.path);
          this.close();
        }}
      />
    );
  }

  onClose(): void {
    this.root?.unmount();
    this.root = null;
  }

  private getCandidateFiles(): TFile[] {
    return this.plugin.app.vault
      .getFiles()
      .filter(
        (file) => file.extension === 'md' || file.extension === 'excalidraw'
      )
      .sort((a, b) => a.path.localeCompare(b.path));
  }
}

export function openLinkNoteModal(
  plugin: JournalitPlugin,
  onSelectNote: (filePath: string) => void
): void {
  new LinkNoteModal(plugin, onSelectNote).open();
}
