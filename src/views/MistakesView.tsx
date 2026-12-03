import React from 'react';
import { Menu, WorkspaceLeaf, ViewStateResult } from 'obsidian';
import { ReactView } from './ReactView';
import { RenderFunction } from './types';
import type JournalitPlugin from '../main';
import { MistakesViewContent } from '../components/mistakes/MistakesViewContent';
import type { MistakesViewState } from '../components/mistakes/mistakesViewTypes';
import { t } from '../lang/helpers';

export const MISTAKES_VIEW_TYPE = 'journalit-mistakes-view';
export const MISTAKES_VIEW_ICON = 'alert-triangle';

const DEFAULT_MISTAKES_VIEW_STATE: MistakesViewState = { page: 'overview' };

export class MistakesView extends ReactView {
  private mistakesState: MistakesViewState = DEFAULT_MISTAKES_VIEW_STATE;

  constructor(
    leaf: WorkspaceLeaf,
    private plugin: JournalitPlugin
  ) {
    super(leaf, { containerClass: 'journalit-mistakes-view-container' });
    this.mistakesState = normalizeMistakesViewState(leaf.getViewState().state);
  }

  getDisplayText(): string {
    if (
      this.mistakesState.page === 'detail' &&
      this.mistakesState.mistakeName
    ) {
      return this.mistakesState.mistakeName;
    }
    return t('mistakes.view.title');
  }

  getViewType(): string {
    return MISTAKES_VIEW_TYPE;
  }

  getIcon(): string {
    return MISTAKES_VIEW_ICON;
  }

  onPaneMenu(menu: Menu, source: string): void {
    const reference = getMistakeMarkdownReference(this.mistakesState);
    if (reference) {
      menu.addItem((item) => {
        item
          .setTitle(t('mistakes.view.open-as-markdown'))
          .setIcon('file-text')
          .setSection('pane')
          .onClick(() => {
            void this.plugin.viewManager.openMistakeMarkdownView(
              reference,
              this.leaf
            );
          });
      });
    }
    super.onPaneMenu(menu, source);
  }

  async setState(state: unknown, result: ViewStateResult): Promise<void> {
    await super.setState(state, result);
    this.setMistakesState(
      normalizeMistakesViewState(state),
      this.isRenderReady()
    );
  }

  getState(): Record<string, unknown> {
    return { ...super.getState(), ...this.mistakesState };
  }

  public getMistakesState(): MistakesViewState {
    return this.mistakesState;
  }

  public setMistakesState(
    nextState: MistakesViewState,
    shouldRender: boolean = true
  ): void {
    this.mistakesState = normalizeMistakesViewState(nextState);
    refreshMistakesViewTabHeader(this.leaf);
    if (shouldRender) this.renderComponent();
  }

  protected getRenderFunction(): RenderFunction {
    const MistakesViewRender = () => (
      <MistakesViewContent
        hoverParent={this}
        plugin={this.plugin}
        state={this.getMistakesState()}
        onStateChange={(nextState) => this.setMistakesState(nextState)}
      />
    );
    MistakesViewRender.displayName = 'MistakesViewRender';
    return MistakesViewRender;
  }
}

function getMistakeMarkdownReference(
  state: MistakesViewState
): string | undefined {
  return state.page === 'detail'
    ? (state.mistakePath ?? state.mistakeId)
    : undefined;
}

export function mistakeViewStateMatchesFile(
  state: MistakesViewState,
  filePath: string
): boolean {
  return state.page === 'detail' && state.mistakePath === filePath;
}

export function normalizeMistakesViewState(state: unknown): MistakesViewState {
  if (!state || typeof state !== 'object') return DEFAULT_MISTAKES_VIEW_STATE;
  const candidate = state as Partial<MistakesViewState>;
  const page = candidate.page === 'detail' ? 'detail' : 'overview';
  return {
    page,
    mistakeId:
      page === 'detail' && typeof candidate.mistakeId === 'string'
        ? candidate.mistakeId
        : undefined,
    mistakePath:
      page === 'detail' && typeof candidate.mistakePath === 'string'
        ? candidate.mistakePath
        : undefined,
    mistakeName:
      page === 'detail' && typeof candidate.mistakeName === 'string'
        ? candidate.mistakeName
        : undefined,
  };
}

function refreshMistakesViewTabHeader(leaf: WorkspaceLeaf): void {
  const refreshableLeaf = leaf as WorkspaceLeaf & { updateHeader?: () => void };
  refreshableLeaf.updateHeader?.();
  const headerTitle = leaf.view.containerEl.querySelector('.view-header-title');
  if (headerTitle instanceof HTMLElement) {
    headerTitle.setText(leaf.view.getDisplayText());
  }
}
