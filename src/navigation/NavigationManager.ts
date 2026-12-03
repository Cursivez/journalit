import { logger } from '../utils/logger';

import { App, TFile, WorkspaceLeaf, FileView, Platform } from 'obsidian';
import { isViewWithTFile } from '../types/obsidian-extensions';
import { RecentItem } from '../settings/types';
import { HOME_VIEW_TYPE } from '../views/HomeView';
import { ViewManager } from '../views/ViewManager';
import JournalitPlugin from '../main';
import { eventBus } from '../services/events/EventBus';
import type { NavigationSource } from './types';
import { resolveNavigationTargetLeaf } from './navigationTargetLeaf';
import { resolveReviewPaneLeaf } from './reviewNoteLeaf';
import { isReviewNoteType } from '../services/imageGallery/ImageGalleryInternal';

const REVIEW_PANE_GROUP_STORAGE_KEY = 'journalit-review-pane-group';

export class NavigationManager {
  private plugin: JournalitPlugin;
  private app: App;
  private viewManager: ViewManager;

  constructor(plugin: JournalitPlugin, viewManager: ViewManager) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.viewManager = viewManager;
  }

  async openFile(
    filePath: string,
    createNewLeaf: boolean = true,
    focusLeaf: boolean = true,
    source: NavigationSource = 'standard',
    isReviewNote: boolean = false
  ): Promise<void> {
    try {
      const file = this.app.vault.getAbstractFileByPath(filePath);
      if (file instanceof TFile) {
        await this.openResolvedFile(
          file,
          createNewLeaf,
          focusLeaf,
          source,
          isReviewNote
        );
      } else {
        console.error(
          `Could not open file: ${filePath} - File not found or not a valid file`
        );
      }
    } catch (error) {
      console.error(`Error opening file: ${filePath}`, error);
    }
  }

  async openResolvedFile(
    file: TFile,
    createNewLeaf: boolean = true,
    focusLeaf: boolean = true,
    source: NavigationSource = 'standard',
    isReviewNote: boolean = false
  ): Promise<void> {
    let existingLeaf: WorkspaceLeaf | null = null;
    this.app.workspace.iterateRootLeaves((leaf) => {
      if (existingLeaf) return;
      if (file.extension === 'md') {
        if (
          leaf.view.getViewType() === 'markdown' &&
          isViewWithTFile(leaf.view) &&
          leaf.view.file.path === file.path
        ) {
          existingLeaf = leaf;
        }
        return;
      }
      if (leaf.view instanceof FileView && leaf.view.file?.path === file.path) {
        existingLeaf = leaf;
      }
    });

    if (existingLeaf) {
      await Promise.resolve(this.app.workspace.revealLeaf(existingLeaf));
      this.app.workspace.setActiveLeaf(existingLeaf, { focus: focusLeaf });
      return;
    }

    let leaf: WorkspaceLeaf;
    const reviewPaneLeaf =
      (isReviewNote || this.isReviewNoteFile(file)) &&
      this.plugin.settings.reviews?.openLocation === 'rightPane'
        ? this.resolveReviewPaneLeaf()
        : null;
    if (reviewPaneLeaf) {
      leaf = reviewPaneLeaf;
    } else if (source === 'sidebar') {
      leaf = resolveNavigationTargetLeaf(this.app.workspace, createNewLeaf);
    } else {
      leaf = createNewLeaf
        ? this.app.workspace.getLeaf('tab')
        : this.app.workspace.getLeaf();
    }

    await leaf.openFile(file);
    await Promise.resolve(this.app.workspace.revealLeaf(leaf));
    this.app.workspace.setActiveLeaf(leaf, { focus: focusLeaf });
  }

  private resolveReviewPaneLeaf(): WorkspaceLeaf | null {
    const rememberedPaneGroupId: unknown = this.app.loadLocalStorage(
      REVIEW_PANE_GROUP_STORAGE_KEY
    );
    const resolution = resolveReviewPaneLeaf({
      workspace: this.app.workspace,
      splitsAvailable: !Platform.isMobile,
      rememberedPaneGroupId:
        typeof rememberedPaneGroupId === 'string'
          ? rememberedPaneGroupId
          : null,
      isReviewLeaf: (leaf) => this.isReviewLeaf(leaf),
    });
    if (resolution.kind === 'unavailable') return null;
    if (resolution.kind === 'pane' && resolution.paneGroupId !== null) {
      this.app.saveLocalStorage(
        REVIEW_PANE_GROUP_STORAGE_KEY,
        resolution.paneGroupId
      );
    }
    return resolution.leaf;
  }

  private isReviewLeaf(leaf: WorkspaceLeaf): boolean {
    const path: unknown = leaf.getViewState().state?.file;
    if (typeof path !== 'string') return false;
    const file = this.app.vault.getFileByPath(path);
    return file !== null && this.isReviewNoteFile(file);
  }

  private isReviewNoteFile(file: TFile): boolean {
    const type: unknown =
      this.app.metadataCache.getFileCache(file)?.frontmatter?.type;
    return typeof type === 'string' && isReviewNoteType(type);
  }

  trackRecentView(viewType: string, label: string, icon: string): void {
    if (viewType === HOME_VIEW_TYPE) return;

    const newItem: RecentItem = {
      type: 'view',
      title: label,
      viewType: viewType,
      icon: icon,
      openedAt: new Date().toISOString(),
    };

    void this.addRecentItem(newItem);
  }

  async addRecentItem(item: RecentItem): Promise<void> {
    const recentItems = this.plugin.recentItems;

    const filteredItems = recentItems.filter((existing) => {
      if (item.type === 'file') {
        return existing.path !== item.path;
      } else {
        return (
          existing.viewType !== item.viewType || existing.title !== item.title
        );
      }
    });

    filteredItems.unshift(item);

    const updatedItems =
      filteredItems.length > 20 ? filteredItems.slice(0, 20) : filteredItems;

    this.plugin.recentItems = updatedItems;

    await this.plugin.uiStateManager.updateState({
      recentItems: [...updatedItems],
    });

    eventBus.publish('recent-items:changed', {
      recentItems: updatedItems.map((item) => ({
        path: item.path || item.viewType || '',
        timestamp: new Date(item.openedAt).getTime(),
        type: item.type,
      })),
    });
  }

  async openHomeOnStartup(): Promise<void> {
    try {
      const settings = this.plugin.settings;
      const homeStartupBehavior =
        settings.general?.homeStartupBehavior || 'always';

      if (homeStartupBehavior === 'never') {
        return;
      }

      const existingHome = this.app.workspace.getLeavesOfType(HOME_VIEW_TYPE);
      if (existingHome.length > 0) {
        logger.debug(
          '[Journalit] Home view already exists from workspace restoration'
        );
        if (homeStartupBehavior === 'always') {
          logger.debug('[Journalit] Revealing existing home view');
          await this.viewManager.openHomeView();
        }
        return;
      }

      let shouldOpen = false;

      if (homeStartupBehavior === 'always') {
        shouldOpen = true;
      } else if (homeStartupBehavior === 'ifNone') {
        const activeFile = this.app.workspace.getActiveFile();
        const allLeaves = this.app.workspace.getLeavesOfType('markdown');
        const hasActiveContent = activeFile || allLeaves.length > 0;

        shouldOpen = !hasActiveContent;
      }

      if (shouldOpen) {
        logger.debug('[Journalit] Opening Journalit view on startup');
        await this.viewManager.openHomeView();
      }
    } catch (error) {
      console.error('Error opening Journalit on startup:', error);
    }
  }
}
