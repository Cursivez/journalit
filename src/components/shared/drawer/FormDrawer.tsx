import React, {
  createRef,
  useImperativeHandle,
  type ReactNode,
  type Ref,
} from 'react';
import { Component } from 'obsidian';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { showConfirmationModal } from '../ConfirmationModal';
import { Drawer } from './Drawer';

type FormDrawerCloseState = 'saving' | 'unsaved' | 'clean';

export interface FormDrawerCloseHandle {
  closeState: () => FormDrawerCloseState;
}

export interface FormDrawerControls {
  closeHandle: Ref<FormDrawerCloseHandle>;
  requestClose: () => void;
  closeWithoutConfirm: () => void;
  ownerDocument: Document;
}

export interface FormDrawerOptions {
  plugin: JournalitPlugin;
  key: string;
  title: string;
  subtitle?: string;
  panelClassName?: string;
  size?: 'default' | 'narrow';
  backdrop?: 'dim' | 'clear';
  suspendViewGuides?: boolean;
  unsavedChangesMessage: Parameters<typeof showConfirmationModal>[1]['message'];
  render: (controls: FormDrawerControls) => ReactNode;
  onPanel?: (panel: HTMLDivElement | null) => void;
  onClosed?: () => void;
}

export function useFormDrawerCloseState(
  closeHandle: Ref<FormDrawerCloseHandle> | undefined,
  isSaving: boolean,
  hasUnsavedInput: () => boolean
): void {
  useImperativeHandle(
    closeHandle,
    () => ({
      closeState: () => {
        if (isSaving) return 'saving';
        return hasUnsavedInput() ? 'unsaved' : 'clean';
      },
    }),
    [isSaving, hasUnsavedInput]
  );
}

export class FormDrawer extends Component {
  private static active = new Map<Document, Map<string, FormDrawer>>();

  private readonly closeHandle = createRef<FormDrawerCloseHandle>();
  private root: Root | null = null;
  private container: HTMLElement | null = null;
  private doc: Document | null = null;
  private panel: HTMLDivElement | null = null;
  private confirming = false;
  private closing = false;
  private readonly confirmationAbort = new AbortController();

  constructor(private readonly options: FormDrawerOptions) {
    super();
  }

  static find(key: string, doc = window.activeDocument): FormDrawer | null {
    return FormDrawer.active.get(doc)?.get(key) ?? null;
  }

  open(): FormDrawer {
    const doc = window.activeDocument;
    const existing = FormDrawer.find(this.options.key, doc);
    if (existing) {
      existing.focus();
      return existing;
    }
    this.doc = doc;
    const forDoc = FormDrawer.active.get(doc) ?? new Map<string, FormDrawer>();
    forDoc.set(this.options.key, this);
    FormDrawer.active.set(doc, forDoc);
    this.options.plugin.addChild(this);
    const onWindowClose = () => this.options.plugin.removeChild(this);
    doc.defaultView?.addEventListener('unload', onWindowClose);
    this.register(() =>
      doc.defaultView?.removeEventListener('unload', onWindowClose)
    );
    this.container = doc.body.createDiv({ cls: 'journalit-form-drawer-root' });
    this.root = createRoot(this.container);
    this.renderDrawer();
    return this;
  }

  async requestClose(): Promise<boolean> {
    if (this.confirming || this.closing) return false;
    const state = this.closeHandle.current?.closeState() ?? 'clean';
    if (state === 'saving') return false;
    if (state === 'unsaved') {
      this.confirming = true;
      try {
        const discard = await showConfirmationModal(this.options.plugin.app, {
          title: t('form.modal.unsaved-changes.title'),
          message: this.options.unsavedChangesMessage,
          cancelLabel: t('form.modal.unsaved-changes.continue'),
          confirmLabel: t('form.modal.unsaved-changes.discard'),
          destructive: true,
          signal: this.confirmationAbort.signal,
        });
        if (!discard || this.confirmationAbort.signal.aborted) return false;
      } finally {
        this.confirming = false;
      }
    }
    this.closeWithoutConfirm();
    return true;
  }

  closeWithoutConfirm(): void {
    if (this.closing || !this.root) return;
    this.closing = true;
    flushSync(() => this.renderDrawer());
    const view = this.doc?.defaultView;
    const reduceMotion =
      view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
    const inner = this.panel?.querySelector('.journalit-drawer-inner');
    const exiting = reduceMotion ? [] : (inner?.getAnimations() ?? []);
    if (exiting.length === 0) {
      this.options.plugin.removeChild(this);
      return;
    }
    void Promise.allSettled(
      exiting.map((animation) => animation.finished)
    ).then(() => {
      if (this.root) this.options.plugin.removeChild(this);
    });
  }

  private focus(): void {
    this.panel
      ?.querySelector<HTMLElement>('input, select, textarea, button')
      ?.focus();
  }

  private readonly setPanel = (panel: HTMLDivElement | null) => {
    this.panel = panel;
    this.options.onPanel?.(panel);
  };

  private renderDrawer(): void {
    const { root, doc, options } = this;
    if (!root || !doc) return;
    root.render(
      <Drawer
        title={options.title}
        subtitle={options.subtitle}
        ownerDocument={doc}
        panelRef={this.setPanel}
        panelClassName={options.panelClassName}
        size={options.size}
        backdrop={options.backdrop}
        closing={this.closing}
        suspendViewGuides={options.suspendViewGuides ?? true}
        onClose={() => void this.requestClose()}
      >
        {options.render({
          closeHandle: this.closeHandle,
          requestClose: () => void this.requestClose(),
          closeWithoutConfirm: () => this.closeWithoutConfirm(),
          ownerDocument: doc,
        })}
      </Drawer>
    );
  }

  onunload(): void {
    this.confirmationAbort.abort();
    this.root?.unmount();
    this.root = null;
    this.container?.remove();
    this.container = null;
    if (this.doc) {
      const forDoc = FormDrawer.active.get(this.doc);
      if (forDoc?.get(this.options.key) === this) {
        forDoc.delete(this.options.key);
        if (forDoc.size === 0) FormDrawer.active.delete(this.doc);
      }
    }
    this.options.onClosed?.();
  }
}
