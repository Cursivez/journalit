import {
  MarkdownView,
  type View,
  OpenViewState,
  PaneType,
  TFile,
  ViewState,
  ViewStateResult,
  Workspace,
  WorkspaceLeaf,
  normalizePath,
} from 'obsidian';
import { logger } from '../utils/logger';

import JournalitPlugin from '../main';
import {
  DASHBOARD_VIEW_TYPE,
  LegacyDashboardRedirectView,
} from '../components/dashboard/DashboardView';
import { AccountDashboardView } from './AccountDashboardView';
import { TRADE_LOG_VIEW_TYPE, TradeLogView } from './TradeLogView';
import { ACCOUNT_PAGE_VIEW_TYPE, AccountPageView } from './AccountPageView';
import { HOME_VIEW_TYPE, HomeView } from './HomeView';
import { CSV_IMPORT_VIEW_TYPE, CSVImportView } from './CSVImportView';
import { OnboardingView, ONBOARDING_VIEW_TYPE } from './OnboardingView';
import {
  TEMPLATE_BUILDER_VIEW_TYPE,
  TemplateBuilderView,
} from './TemplateBuilderView';
import type { TemplateBuilderSelectionRequest } from './TemplateBuilderView';
import { NAVIGATION_VIEW_TYPE, NavigationView } from './NavigationView';
import {
  normalizeSetupsViewState,
  SETUPS_VIEW_TYPE,
  SetupsView,
} from './SetupsView';
import {
  MISTAKES_VIEW_ICON,
  MISTAKES_VIEW_TYPE,
  MistakesView,
  mistakeViewStateMatchesFile,
  normalizeMistakesViewState,
} from './MistakesView';
import {
  CALENDAR_SIDEBAR_VIEW_TYPE,
  CalendarSidebarView,
} from './CalendarSidebarView';
import {
  ECONOMIC_CALENDAR_VIEW_TYPE,
  EconomicCalendarView,
} from './EconomicCalendarView';
import { SESSION_MODE_VIEW_TYPE, SessionModeView } from './SessionModeView';
import { TradeFormDrawer } from '../components/forms/trade/TradeFormDrawer';
import {
  TradeFormData,
  TradeFormOpenOptions,
} from '../components/forms/trade/types';
import { t } from '../lang/helpers';
import type { SetupsViewState } from '../components/setups/setupsViewTypes';
import type { HomeViewMode } from '../settings/types';
import { resolveNavigationTargetLeaf } from '../navigation/navigationTargetLeaf';

const ACCOUNT_DASHBOARD_VIEW_TYPE = 'account-dashboard';
const RETIRED_RELEASE_NOTES_VIEW_TYPE = 'journalit-release-notes';

const CONTEXT_BOUND_VIEW_TYPES = [
  HOME_VIEW_TYPE,
  DASHBOARD_VIEW_TYPE,
  TRADE_LOG_VIEW_TYPE,
  ACCOUNT_DASHBOARD_VIEW_TYPE,
  ACCOUNT_PAGE_VIEW_TYPE,
  CSV_IMPORT_VIEW_TYPE,
  TEMPLATE_BUILDER_VIEW_TYPE,
  SETUPS_VIEW_TYPE,
  MISTAKES_VIEW_TYPE,
  ECONOMIC_CALENDAR_VIEW_TYPE,
  SESSION_MODE_VIEW_TYPE,
] as const;

interface HomeNavigationOptions {
  newTab?: boolean;
  focusLeaf?: boolean;
}

const getHomeLeafMode = (leaf: WorkspaceLeaf): HomeViewMode | null => {
  if (leaf.view instanceof HomeView) return leaf.view.getMode();

  const mode = leaf.getViewState().state?.mode;
  return mode === 'overview' || mode === 'dashboard' ? mode : null;
};

const selectHomeLeafForNavigation = (
  existingLeaves: readonly WorkspaceLeaf[],
  recentLeaf: WorkspaceLeaf | null,
  mode?: HomeViewMode
): WorkspaceLeaf | undefined => {
  const recentHomeLeaf =
    recentLeaf && existingLeaves.includes(recentLeaf) ? recentLeaf : undefined;

  if (!mode) return recentHomeLeaf ?? existingLeaves[0];
  if (recentHomeLeaf && getHomeLeafMode(recentHomeLeaf) === mode) {
    return recentHomeLeaf;
  }

  return (
    existingLeaves.find((leaf) => getHomeLeafMode(leaf) === mode) ??
    recentHomeLeaf ??
    existingLeaves[0]
  );
};

type WorkspaceLeafSetViewState = (
  this: WorkspaceLeaf,
  state: ViewState,
  result?: ViewStateResult
) => Promise<void>;

type WorkspaceLeafOpenFile = (
  this: WorkspaceLeaf,
  file: TFile,
  openState?: OpenViewState
) => Promise<void>;

type WorkspaceOpenLinkText = (
  this: Workspace,
  linktext: string,
  sourcePath: string,
  newLeaf?: PaneType | boolean,
  openViewState?: OpenViewState
) => Promise<void>;

interface KeyboardScopeAwareView {
  syncActiveKeyboardScope(): void;
}

interface EntityFileOpenOptions {
  leaf?: WorkspaceLeaf | null;
  openState?: OpenViewState;
  honorRequestedLeaf?: boolean;
}

interface EntityViewOpenOptions {
  newTab?: boolean;
  focusLeaf?: boolean;
}

interface AccountPageViewOpenOptions {
  newTab?: boolean;
  focusLeaf?: boolean;
}

interface EntityLeafState {
  page: string;
  id?: string;
  name?: string;
  path?: string;
}

interface EntityViewAdapter {
  viewType: string;
  markerKey: string;
  icon: string;
  getLabel(): string;
  createView(leaf: WorkspaceLeaf): View;
  readView(view: unknown): EntityLeafState | null;
  readState(state: Record<string, unknown> | undefined): EntityLeafState;
  applyState(view: unknown, state: Record<string, unknown>): boolean;
  buildDetailStateFromFile(file: TFile): Record<string, unknown>;
  isEntityFile(file: TFile): Promise<boolean>;
  applyName(view: unknown, name: string): void;
  loadDetailStateFromFile(file: TFile): Promise<Record<string, unknown> | null>;
  resolveNotePath(reference: string): Promise<string | undefined>;
  stateMatchesFile(state: EntityLeafState, filePath: string): boolean;
}

function isKeyboardScopeAwareView(
  view: WorkspaceLeaf['view']
): view is WorkspaceLeaf['view'] & KeyboardScopeAwareView {
  return (
    'syncActiveKeyboardScope' in view &&
    typeof view.syncActiveKeyboardScope === 'function'
  );
}

function setupViewStateMatchesFile(
  state: SetupsViewState,
  filePath: string
): boolean {
  return state.page === 'detail' && state.setupPath === filePath;
}

export class ViewManager {
  private static instance: ViewManager | null;

  private plugin: JournalitPlugin;

  private registeredViews: Set<string> = new Set();
  private markdownOpenSuppression = new WeakMap<
    WorkspaceLeaf,
    Map<string, number>
  >();
  private explicitMarkdownOpenPaths = new WeakMap<WorkspaceLeaf, string>();
  private explicitMarkdownOpenGeneration = new WeakMap<WorkspaceLeaf, number>();
  private pendingExplicitMarkdownOpens = new WeakMap<
    WorkspaceLeaf,
    { generation: number; filePath: string }
  >();
  private interruptedExplicitMarkdownStates = new WeakMap<
    WorkspaceLeaf,
    ViewState
  >();
  private entityMarkdownInterceptorRegistered = false;
  private entityAdapters: {
    setups: EntityViewAdapter;
    mistakes: EntityViewAdapter;
  } | null = null;

  private constructor(plugin: JournalitPlugin) {
    this.plugin = plugin;
  }

  public static getInstance(plugin: JournalitPlugin): ViewManager {
    if (!ViewManager.instance) {
      ViewManager.instance = new ViewManager(plugin);
    }
    return ViewManager.instance;
  }

  public closeContextBoundViews(): void {
    for (const viewType of CONTEXT_BOUND_VIEW_TYPES) {
      for (const leaf of this.plugin.app.workspace.getLeavesOfType(viewType)) {
        leaf.detach();
      }
    }
  }

  private getEntityAdapters(): EntityViewAdapter[] {
    const { setups, mistakes } = this.getEntityAdapterRegistry();
    return [setups, mistakes];
  }

  private getEntityAdapter(kind: 'setups' | 'mistakes'): EntityViewAdapter {
    return this.getEntityAdapterRegistry()[kind];
  }

  private getEntityAdapterRegistry(): {
    setups: EntityViewAdapter;
    mistakes: EntityViewAdapter;
  } {
    if (this.entityAdapters) return this.entityAdapters;
    const plugin = this.plugin;
    const setups: EntityViewAdapter = {
      viewType: SETUPS_VIEW_TYPE,
      markerKey: 'journalit-setup',
      icon: 'flask-conical',
      getLabel: () => t('settings.customization.setups'),
      createView: (leaf) => new SetupsView(leaf, plugin),
      readView: (view) => {
        if (!(view instanceof SetupsView)) return null;
        const state = view.getSetupsState();
        return {
          page: state.page,
          id: state.setupId,
          name: state.setupName,
          path: state.setupPath,
        };
      },
      readState: (state) => ({
        page: typeof state?.page === 'string' ? state.page : 'overview',
        id: typeof state?.setupId === 'string' ? state.setupId : undefined,
        name:
          typeof state?.setupName === 'string' ? state.setupName : undefined,
        path:
          typeof state?.setupPath === 'string' ? state.setupPath : undefined,
      }),
      applyState: (view, state) => {
        if (!(view instanceof SetupsView)) return false;
        view.setSetupsState(normalizeSetupsViewState(state));
        return true;
      },
      applyName: (view, name) => {
        if (!(view instanceof SetupsView)) return;
        view.setSetupsState({ ...view.getSetupsState(), setupName: name });
      },
      isEntityFile: async (file) =>
        (await plugin.serviceManager.getSetupService()).isSetupFile(file),
      buildDetailStateFromFile: (file) => ({
        page: 'detail',
        setupId: file.basename,
        setupName: file.basename,
        setupPath: file.path,
      }),
      loadDetailStateFromFile: async (file) => {
        const setupService = await plugin.serviceManager.getSetupService();
        if (!(await setupService.isSetupFile(file))) return null;
        const setup = await setupService.getSetupByFilePath(file.path);
        if (!setup) return null;
        return {
          page: 'detail',
          setupId: setup.id,
          setupName: setup.name,
          setupPath: setup.filePath,
        };
      },
      resolveNotePath: async (reference) => {
        const setupService = await plugin.serviceManager.getSetupService();
        return (await setupService.getSetupById(reference))?.filePath;
      },
      stateMatchesFile: (state, filePath) =>
        setupViewStateMatchesFile(
          normalizeSetupsViewState({
            page: state.page,
            setupId: state.id,
            setupName: state.name,
            setupPath: state.path,
          }),
          filePath
        ),
    };
    const mistakes: EntityViewAdapter = {
      viewType: MISTAKES_VIEW_TYPE,
      markerKey: 'journalit-mistake',
      icon: MISTAKES_VIEW_ICON,
      getLabel: () => t('mistakes.view.title'),
      createView: (leaf) => new MistakesView(leaf, plugin),
      readView: (view) => {
        if (!(view instanceof MistakesView)) return null;
        const state = view.getMistakesState();
        return {
          page: state.page,
          id: state.mistakeId,
          name: state.mistakeName,
          path: state.mistakePath,
        };
      },
      readState: (state) => ({
        page: typeof state?.page === 'string' ? state.page : 'overview',
        id: typeof state?.mistakeId === 'string' ? state.mistakeId : undefined,
        name:
          typeof state?.mistakeName === 'string'
            ? state.mistakeName
            : undefined,
        path:
          typeof state?.mistakePath === 'string'
            ? state.mistakePath
            : undefined,
      }),
      applyState: (view, state) => {
        if (!(view instanceof MistakesView)) return false;
        view.setMistakesState(normalizeMistakesViewState(state));
        return true;
      },
      applyName: (view, name) => {
        if (!(view instanceof MistakesView)) return;
        view.setMistakesState({
          ...view.getMistakesState(),
          mistakeName: name,
        });
      },
      isEntityFile: async (file) =>
        (await plugin.serviceManager.getMistakeService()).isMistakeFile(file),
      buildDetailStateFromFile: (file) => ({
        page: 'detail',
        mistakeId: file.basename,
        mistakeName: file.basename,
        mistakePath: file.path,
      }),
      loadDetailStateFromFile: async (file) => {
        const mistakeService = await plugin.serviceManager.getMistakeService();
        if (!(await mistakeService.isMistakeFile(file))) return null;
        const mistake = await mistakeService.getMistakeByFilePath(file.path);
        if (!mistake) return null;
        return {
          page: 'detail',
          mistakeId: mistake.id,
          mistakeName: mistake.name,
          mistakePath: mistake.filePath,
        };
      },
      resolveNotePath: async (reference) => {
        const mistakeService = await plugin.serviceManager.getMistakeService();
        return (await mistakeService.getMistakeById(reference))?.filePath;
      },
      stateMatchesFile: (state, filePath) =>
        mistakeViewStateMatchesFile(
          normalizeMistakesViewState({
            page: state.page,
            mistakeId: state.id,
            mistakeName: state.name,
            mistakePath: state.path,
          }),
          filePath
        ),
    };
    this.entityAdapters = { setups, mistakes };
    return this.entityAdapters;
  }

  private findEntityAdapterForFile(file: TFile): EntityViewAdapter | null {
    const frontmatter =
      this.plugin.app.metadataCache.getFileCache(file)?.frontmatter;
    if (!frontmatter) return null;
    return (
      this.getEntityAdapters().find(
        (adapter) => frontmatter[adapter.markerKey] === true
      ) ?? null
    );
  }

  public registerEntityMarkdownOpenInterceptor(): void {
    if (this.entityMarkdownInterceptorRegistered) return;
    this.entityMarkdownInterceptorRegistered = true;

    const originalSetViewState: WorkspaceLeafSetViewState =
      // eslint-disable-next-line @typescript-eslint/unbound-method -- Capture Obsidian's original method so the entity-note view redirect can delegate with the original leaf receiver.
      WorkspaceLeaf.prototype.setViewState;
    const originalOpenFile: WorkspaceLeafOpenFile =
      // eslint-disable-next-line @typescript-eslint/unbound-method -- Capture Obsidian's original method before installing entity-note routing.
      WorkspaceLeaf.prototype.openFile;
    const originalOpenLinkText: WorkspaceOpenLinkText =
      // eslint-disable-next-line @typescript-eslint/unbound-method -- Capture Obsidian's original method before installing entity-note routing.
      Workspace.prototype.openLinkText;
    const workspace = this.plugin.app.workspace;
    const originalWorkspaceOpenLinkText: WorkspaceOpenLinkText =
      // eslint-disable-next-line @typescript-eslint/unbound-method -- Capture Obsidian's instance method because some app builds bind workspace methods per instance.
      workspace.openLinkText;
    const redirectEntityMarkdownViewState = (
      leaf: WorkspaceLeaf,
      state: ViewState
    ): ViewState => this.redirectEntityMarkdownViewState(leaf, state);
    const recordInterruptedExplicitMarkdownState = (
      leaf: WorkspaceLeaf,
      state: ViewState
    ): void => this.recordInterruptedExplicitMarkdownState(leaf, state);
    const maybeOpenEntityFileFromNativeOpen = (
      file: TFile,
      options?: EntityFileOpenOptions
    ): Promise<boolean> =>
      this.maybeOpenEntityFileFromNativeOpen(file, options);
    const resolveEntityLinkTarget = (
      linktext: string,
      sourcePath: string
    ): TFile | null => this.resolveEntityLinkTarget(linktext, sourcePath);
    const findEntityAdapterForFile = (file: TFile): EntityViewAdapter | null =>
      this.findEntityAdapterForFile(file);

    WorkspaceLeaf.prototype.setViewState = function (
      this: WorkspaceLeaf,
      state: ViewState,
      result?: ViewStateResult
    ): Promise<void> {
      const redirectedState = redirectEntityMarkdownViewState(this, state);
      recordInterruptedExplicitMarkdownState(this, redirectedState);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- Delegates to Obsidian's captured setViewState implementation after replacing entity markdown states.
      return originalSetViewState.call(this, redirectedState, result);
    };

    WorkspaceLeaf.prototype.openFile = async function (
      this: WorkspaceLeaf,
      file: TFile,
      openState?: OpenViewState
    ): Promise<void> {
      if (
        await maybeOpenEntityFileFromNativeOpen(file, {
          leaf: this,
          openState,
          honorRequestedLeaf: true,
        })
      )
        return;
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- Delegates to Obsidian's captured openFile implementation for non-entity files.
      return originalOpenFile.call(this, file, openState);
    };

    const openEntityLinkText = async function (
      this: Workspace,
      linktext: string,
      sourcePath: string,
      newLeaf?: PaneType | boolean,
      openViewState?: OpenViewState
    ): Promise<void> {
      const file = resolveEntityLinkTarget(linktext, sourcePath);
      if (file && findEntityAdapterForFile(file)) {
        const honorRequestedLeaf =
          newLeaf !== undefined || openViewState !== undefined;
        const requestedLeaf = honorRequestedLeaf ? this.getLeaf(newLeaf) : null;
        if (
          await maybeOpenEntityFileFromNativeOpen(file, {
            leaf: requestedLeaf,
            openState: openViewState,
            honorRequestedLeaf,
          })
        )
          return;
      }
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- Delegates to Obsidian's captured openLinkText implementation for non-entity links.
      return originalOpenLinkText.call(
        this,
        linktext,
        sourcePath,
        newLeaf,
        openViewState
      );
    };

    Workspace.prototype.openLinkText = openEntityLinkText;
    workspace.openLinkText = (
      linktext: string,
      sourcePath: string,
      newLeaf?: PaneType | boolean,
      openViewState?: OpenViewState
    ): Promise<void> => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- Delegates to the typed entity-link wrapper with the workspace instance receiver.
      return openEntityLinkText.call(
        workspace,
        linktext,
        sourcePath,
        newLeaf,
        openViewState
      );
    };

    this.plugin.register(() => {
      WorkspaceLeaf.prototype.setViewState = originalSetViewState;
      WorkspaceLeaf.prototype.openFile = originalOpenFile;
      Workspace.prototype.openLinkText = originalOpenLinkText;
      workspace.openLinkText = originalWorkspaceOpenLinkText;
      this.entityMarkdownInterceptorRegistered = false;
    });
  }

  private resolveEntityLinkTarget(
    linktext: string,
    sourcePath: string
  ): TFile | null {
    const linkedFile = this.plugin.app.metadataCache.getFirstLinkpathDest(
      linktext,
      sourcePath
    );
    if (linkedFile instanceof TFile) return linkedFile;

    const normalizedLink = normalizePath(linktext.split('#', 1)[0] ?? '');
    const directFile = this.plugin.app.vault.getAbstractFileByPath(
      normalizedLink.endsWith('.md') ? normalizedLink : `${normalizedLink}.md`
    );
    return directFile instanceof TFile ? directFile : null;
  }

  private async maybeOpenEntityFileFromNativeOpen(
    file: TFile,
    options: EntityFileOpenOptions = {}
  ): Promise<boolean> {
    const { leaf } = options;
    if (leaf && this.isExplicitMarkdownOpen(leaf, file.path)) return false;
    if (leaf && this.isMarkdownOpenSuppressed(leaf, file.path)) return false;
    this.clearExplicitMarkdownOpen(leaf);
    const adapter = this.findEntityAdapterForFile(file);
    if (!adapter) return false;

    await this.openCachedEntityFileAsView(adapter, file, options);
    return true;
  }

  private async openCachedEntityFileAsView(
    adapter: EntityViewAdapter,
    file: TFile,
    options: EntityFileOpenOptions = {}
  ): Promise<void> {
    const { leaf, openState, honorRequestedLeaf } = options;
    const detailState = adapter.buildDetailStateFromFile(file);

    if (honorRequestedLeaf && leaf) {
      const viewState: ViewState = {
        type: adapter.viewType,
        active: openState?.active ?? true,
        state: { ...openState?.state, ...detailState },
      };
      if (openState?.group) viewState.group = openState.group;
      await leaf.setViewState(viewState, openState?.eState);
      if (viewState.active !== false) {
        this.plugin.app.workspace.setActiveLeaf(leaf, { focus: true });
      }
      this.syncGuideContextForLeaf(leaf);
      return;
    }

    const existingLeaf = this.findOpenEntityLeaf(adapter, file.path, leaf);
    if (existingLeaf) {
      this.plugin.app.workspace.setActiveLeaf(existingLeaf, { focus: true });
      this.syncGuideContextForLeaf(existingLeaf);
      if (leaf && leaf !== existingLeaf) {
        leaf.detach();
      }
      return;
    }

    const reusableLeaf = this.findReusableEntityLeaf(adapter);
    const targetLeaf =
      (leaf && adapter.readView(leaf.view)) ||
      !adapter.readView(reusableLeaf.view)
        ? (leaf ?? reusableLeaf)
        : reusableLeaf;
    if (adapter.applyState(targetLeaf.view, detailState)) {
      this.plugin.app.workspace.setActiveLeaf(targetLeaf, { focus: true });
      this.syncGuideContextForLeaf(targetLeaf);
      if (leaf && leaf !== targetLeaf) {
        leaf.detach();
      }
      return;
    }

    await targetLeaf.setViewState({
      type: adapter.viewType,
      active: true,
      state: detailState,
    });
    this.plugin.app.workspace.setActiveLeaf(targetLeaf, { focus: true });
    this.syncGuideContextForLeaf(targetLeaf);
  }

  private redirectEntityMarkdownViewState(
    leaf: WorkspaceLeaf,
    state: ViewState
  ): ViewState {
    if (state.type !== 'markdown' || !this.isRecord(state.state)) {
      this.clearExplicitMarkdownOpen(leaf);
      return state;
    }

    const filePath = state.state.file;
    if (typeof filePath !== 'string' || !filePath) {
      this.clearExplicitMarkdownOpen(leaf);
      return state;
    }
    if (this.isExplicitMarkdownOpen(leaf, filePath)) return state;
    if (this.isMarkdownOpenSuppressed(leaf, filePath)) return state;
    this.clearExplicitMarkdownOpen(leaf);

    const file = this.plugin.app.vault.getAbstractFileByPath(filePath);
    if (!(file instanceof TFile)) return state;
    const adapter = this.findEntityAdapterForFile(file);
    if (!adapter) return state;

    const existingLeaf = this.findOpenEntityLeaf(adapter, file.path, leaf);
    if (existingLeaf) {
      window.setTimeout(() => {
        void this.revealExistingLeafAndDetachDuplicate(existingLeaf, leaf);
      }, 0);
    }

    const detailState = adapter.buildDetailStateFromFile(file);
    adapter.applyState(leaf.view, detailState);

    return {
      ...state,
      type: adapter.viewType,
      state: detailState,
    };
  }

  private findOpenEntityLeaf(
    adapter: EntityViewAdapter,
    filePath: string,
    excludeLeaf?: WorkspaceLeaf | null
  ): WorkspaceLeaf | null {
    for (const leaf of this.plugin.app.workspace.getLeavesOfType(
      adapter.viewType
    )) {
      if (leaf === excludeLeaf) continue;
      const state = adapter.readView(leaf.view);
      if (state && adapter.stateMatchesFile(state, filePath)) return leaf;
    }
    return null;
  }

  private findReusableEntityLeaf(adapter: EntityViewAdapter): WorkspaceLeaf {
    const mostRecentLeaf = this.plugin.app.workspace.getMostRecentLeaf();
    if (mostRecentLeaf && adapter.readView(mostRecentLeaf.view)) {
      return mostRecentLeaf;
    }

    const overviewLeaf = this.plugin.app.workspace
      .getLeavesOfType(adapter.viewType)
      .find((leaf) => adapter.readView(leaf.view)?.page === 'overview');
    if (overviewLeaf) return overviewLeaf;

    return this.plugin.app.workspace.getLeaf(false);
  }

  private async revealExistingLeafAndDetachDuplicate(
    existingLeaf: WorkspaceLeaf,
    duplicateLeaf: WorkspaceLeaf
  ): Promise<void> {
    this.syncGuideContextForLeaf(existingLeaf);
    await Promise.resolve(this.plugin.app.workspace.revealLeaf(existingLeaf));
    this.plugin.app.workspace.setActiveLeaf(existingLeaf, { focus: true });
    this.syncGuideContextForLeaf(existingLeaf);

    if (duplicateLeaf !== existingLeaf) {
      duplicateLeaf.detach();
    }
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  private isMarkdownOpenSuppressed(
    leaf: WorkspaceLeaf,
    filePath: string
  ): boolean {
    return (this.markdownOpenSuppression.get(leaf)?.get(filePath) ?? 0) > 0;
  }

  private isExplicitMarkdownOpen(
    leaf: WorkspaceLeaf,
    filePath: string
  ): boolean {
    return this.explicitMarkdownOpenPaths.get(leaf) === filePath;
  }

  private clearExplicitMarkdownOpen(
    leaf: WorkspaceLeaf | null | undefined
  ): void {
    if (!leaf) return;
    this.explicitMarkdownOpenPaths.delete(leaf);
    this.explicitMarkdownOpenGeneration.set(
      leaf,
      (this.explicitMarkdownOpenGeneration.get(leaf) ?? 0) + 1
    );
  }

  private beginExplicitMarkdownOpen(
    leaf: WorkspaceLeaf,
    filePath: string
  ): number {
    const generation = (this.explicitMarkdownOpenGeneration.get(leaf) ?? 0) + 1;
    this.explicitMarkdownOpenGeneration.set(leaf, generation);
    this.pendingExplicitMarkdownOpens.set(leaf, { generation, filePath });
    this.interruptedExplicitMarkdownStates.delete(leaf);
    return generation;
  }

  private recordInterruptedExplicitMarkdownState(
    leaf: WorkspaceLeaf,
    state: ViewState
  ): void {
    const pending = this.pendingExplicitMarkdownOpens.get(leaf);
    if (!pending) return;
    const filePath = this.isRecord(state.state) ? state.state.file : undefined;
    if (state.type === 'markdown' && filePath === pending.filePath) return;
    this.interruptedExplicitMarkdownStates.set(leaf, state);
  }

  private suppressMarkdownOpen(leaf: WorkspaceLeaf, filePath: string): void {
    const suppressedFiles =
      this.markdownOpenSuppression.get(leaf) ?? new Map<string, number>();
    suppressedFiles.set(filePath, (suppressedFiles.get(filePath) ?? 0) + 1);
    this.markdownOpenSuppression.set(leaf, suppressedFiles);
  }

  private clearMarkdownOpenSuppression(
    leaf: WorkspaceLeaf | null | undefined,
    filePath: string
  ): void {
    if (!leaf) return;
    const suppressedFiles = this.markdownOpenSuppression.get(leaf);
    const count = suppressedFiles?.get(filePath) ?? 0;
    if (count <= 1) {
      suppressedFiles?.delete(filePath);
    } else {
      suppressedFiles?.set(filePath, count - 1);
    }
  }

  private trackRecentView(viewType: string, label: string, icon: string): void {
    if (typeof this.plugin.trackRecentView === 'function') {
      this.plugin.trackRecentView(viewType, label, icon);
    }
  }

  private syncGuideContextForLeaf(leaf: WorkspaceLeaf): void {
    this.plugin.viewGuideService?.syncWorkspaceContext(leaf);
    const view = leaf.view;
    if (isKeyboardScopeAwareView(view)) {
      view.syncActiveKeyboardScope();
    }
  }

  private getRecentViewMeta(
    viewType: string
  ): { label: string; icon: string } | undefined {
    switch (viewType) {
      case DASHBOARD_VIEW_TYPE:
        return { label: t('view.dashboard'), icon: 'grip' };
      case ACCOUNT_DASHBOARD_VIEW_TYPE:
        return { label: t('view.account-dashboard'), icon: 'users' };
      case TRADE_LOG_VIEW_TYPE:
        return { label: t('view.trade-log'), icon: 'folder-tree' };
      case CSV_IMPORT_VIEW_TYPE:
        return { label: t('view.csv-import'), icon: 'import' };
      case ONBOARDING_VIEW_TYPE:
        return { label: t('onboarding.view.title'), icon: 'circle-dot-dashed' };
      case TEMPLATE_BUILDER_VIEW_TYPE:
        return { label: t('view.layout-builder'), icon: 'lucide-blocks' };
      case SETUPS_VIEW_TYPE:
        return {
          label: t('settings.customization.setups'),
          icon: 'flask-conical',
        };
      case ECONOMIC_CALENDAR_VIEW_TYPE:
        return {
          label: t('view.economic-calendar.title'),
          icon: 'calendar-range',
        };
      default:
        return undefined;
    }
  }

  private async ensureViewRegistered(viewType: string): Promise<void> {
    switch (viewType) {
      case HOME_VIEW_TYPE:
        await this.registerHomeView();
        return;
      case DASHBOARD_VIEW_TYPE:
        await this.registerHomeView();
        return;
      case ACCOUNT_DASHBOARD_VIEW_TYPE:
        await this.registerAccountDashboardView();
        return;
      case TRADE_LOG_VIEW_TYPE:
        await this.registerTradeLogView();
        return;
      case CSV_IMPORT_VIEW_TYPE:
        await this.registerCSVImportView();
        return;
      case ONBOARDING_VIEW_TYPE:
        await this.registerOnboardingView();
        return;
      case TEMPLATE_BUILDER_VIEW_TYPE:
        await this.registerTemplateBuilderView();
        return;
      case SETUPS_VIEW_TYPE:
        await this.registerSetupsView();
        return;
      case ACCOUNT_PAGE_VIEW_TYPE:
        await this.registerAccountPageView();
        return;
      case NAVIGATION_VIEW_TYPE:
        await this.registerNavigationView();
        return;
      case CALENDAR_SIDEBAR_VIEW_TYPE:
        await this.registerCalendarSidebarView();
        return;
      case ECONOMIC_CALENDAR_VIEW_TYPE:
        await this.registerEconomicCalendarView();
        return;
      case SESSION_MODE_VIEW_TYPE:
        await this.registerSessionModeView();
        return;
      default:
        return;
    }
  }

  private async revealExistingFunctionalLeaf(
    viewType: string,
    recentView?: { label: string; icon: string },
    focusLeaf: boolean = true
  ): Promise<WorkspaceLeaf | null> {
    const existingLeaves = this.plugin.app.workspace.getLeavesOfType(viewType);
    let functionalLeaf: (typeof existingLeaves)[number] | undefined;

    for (const leaf of existingLeaves) {
      const view = leaf.view;
      if (view && view.getViewType() === viewType) {
        functionalLeaf = leaf;
        break;
      }

      logger.debug(
        `[Journalit] Detaching broken restored leaf for ${viewType}`
      );
      leaf.detach();
    }

    if (functionalLeaf) {
      this.syncGuideContextForLeaf(functionalLeaf);
      await Promise.resolve(
        this.plugin.app.workspace.revealLeaf(functionalLeaf)
      );
      this.plugin.app.workspace.setActiveLeaf(functionalLeaf, {
        focus: focusLeaf,
      });
      this.syncGuideContextForLeaf(functionalLeaf);
      if (recentView) {
        this.trackRecentView(viewType, recentView.label, recentView.icon);
      }
      return functionalLeaf;
    }

    return null;
  }

  public async registerDashboardView(): Promise<void> {
    await this.registerHomeView();

    if (this.registeredViews.has(DASHBOARD_VIEW_TYPE)) {
      return;
    }

    try {
      this.plugin.registerView(
        DASHBOARD_VIEW_TYPE,
        (leaf) => new LegacyDashboardRedirectView(leaf)
      );
      this.registeredViews.add(DASHBOARD_VIEW_TYPE);
    } catch (error) {
      console.error(
        '[Journalit] Failed to register legacy dashboard view:',
        error
      );
    }
  }

  public async restorePlaceholderLeaves(
    extraViewTypes: readonly string[] = []
  ): Promise<void> {
    const viewTypes = new Set([...this.registeredViews, ...extraViewTypes]);
    const placeholders: WorkspaceLeaf[] = [];
    this.plugin.app.workspace.iterateAllLeaves((leaf) => {
      const viewType = leaf.view.getViewType();
      if (
        leaf.isDeferred &&
        viewTypes.has(viewType) &&
        leaf.view.getDisplayText() === viewType
      ) {
        placeholders.push(leaf);
      }
    });

    await Promise.all(
      placeholders.map((leaf) =>
        leaf.setViewState({ ...leaf.getViewState(), active: false })
      )
    );
  }

  public closeRetiredReleaseNotesLeaves(): void {
    this.plugin.app.workspace.detachLeavesOfType(
      RETIRED_RELEASE_NOTES_VIEW_TYPE
    );
  }

  public async migrateLegacyDashboardLeaves(): Promise<void> {
    const legacyLeaves: WorkspaceLeaf[] = [];
    this.plugin.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.getViewState().type === DASHBOARD_VIEW_TYPE) {
        legacyLeaves.push(leaf);
      }
    });

    await Promise.all(
      legacyLeaves.map((leaf) =>
        leaf.setViewState({
          type: HOME_VIEW_TYPE,
          state: { mode: 'dashboard' },
        })
      )
    );
  }

  public async registerAccountDashboardView(): Promise<void> {
    if (this.registeredViews.has(ACCOUNT_DASHBOARD_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves = this.plugin.app.workspace.getLeavesOfType(
        ACCOUNT_DASHBOARD_VIEW_TYPE
      );
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing account dashboard view leaves during registration'
        );
      }

      this.plugin.registerView(
        ACCOUNT_DASHBOARD_VIEW_TYPE,
        (leaf) => new AccountDashboardView(leaf, this.plugin)
      );

      this.registeredViews.add(ACCOUNT_DASHBOARD_VIEW_TYPE);
      logger.debug(
        '[Journalit] Account dashboard view registered successfully'
      );
    } catch (error) {
      console.error(
        '[Journalit] Failed to register account dashboard view:',
        error
      );
    }
  }

  public async registerTradeLogView(): Promise<void> {
    if (this.registeredViews.has(TRADE_LOG_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(TRADE_LOG_VIEW_TYPE);
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing trade log view leaves during registration'
        );
      }

      this.plugin.registerView(
        TRADE_LOG_VIEW_TYPE,
        (leaf) => new TradeLogView(leaf, this.plugin)
      );

      this.registeredViews.add(TRADE_LOG_VIEW_TYPE);
      logger.debug('[Journalit] Trade log view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register trade log view:', error);
    }
  }

  public async registerHomeView(): Promise<void> {
    if (this.registeredViews.has(HOME_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(HOME_VIEW_TYPE);
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing home view leaves during registration'
        );
      }

      this.plugin.registerView(
        HOME_VIEW_TYPE,
        (leaf) => new HomeView(leaf, this.plugin)
      );

      this.registeredViews.add(HOME_VIEW_TYPE);
      logger.debug('[Journalit] Home view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register home view:', error);
    }
  }

  public async registerCSVImportView(): Promise<void> {
    if (this.registeredViews.has(CSV_IMPORT_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(CSV_IMPORT_VIEW_TYPE);
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing CSV import view leaves during registration'
        );
      }

      this.plugin.registerView(
        CSV_IMPORT_VIEW_TYPE,
        (leaf) => new CSVImportView(leaf, this.plugin)
      );

      this.registeredViews.add(CSV_IMPORT_VIEW_TYPE);
    } catch (e) {
      console.error('Error registering CSV import view:', e);
    }
  }

  public async registerOnboardingView(): Promise<void> {
    if (this.registeredViews.has(ONBOARDING_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(ONBOARDING_VIEW_TYPE);
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing onboarding view leaves during registration'
        );
      }

      this.plugin.registerView(
        ONBOARDING_VIEW_TYPE,
        (leaf) => new OnboardingView(leaf, this.plugin)
      );

      this.registeredViews.add(ONBOARDING_VIEW_TYPE);
      logger.debug('[Journalit] Onboarding view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register onboarding view:', error);
    }
  }

  public async registerTradeFormView(): Promise<void> {
    return;
  }

  public async openDashboardView(
    options?: HomeNavigationOptions
  ): Promise<void> {
    await this.openHomeView('dashboard', options);
    this.trackRecentView(DASHBOARD_VIEW_TYPE, t('view.dashboard'), 'grip');
  }

  public async openAccountDashboardView(): Promise<void> {
    await this.registerAccountDashboardView();

    if (
      await this.revealExistingFunctionalLeaf(ACCOUNT_DASHBOARD_VIEW_TYPE, {
        label: t('view.account-dashboard'),
        icon: 'users',
      })
    ) {
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');

    if (leaf) {
      await leaf.setViewState({
        type: ACCOUNT_DASHBOARD_VIEW_TYPE,
        active: true,
      });

      this.syncGuideContextForLeaf(leaf);

      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        ACCOUNT_DASHBOARD_VIEW_TYPE,
        t('view.account-dashboard'),
        'users'
      );
    }
  }

  public async openTradeLogView(): Promise<void> {
    await this.registerTradeLogView();

    if (
      await this.revealExistingFunctionalLeaf(TRADE_LOG_VIEW_TYPE, {
        label: t('view.trade-log'),
        icon: 'folder-tree',
      })
    ) {
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');

    if (leaf) {
      await leaf.setViewState({
        type: TRADE_LOG_VIEW_TYPE,
        active: true,
      });

      this.syncGuideContextForLeaf(leaf);

      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        TRADE_LOG_VIEW_TYPE,
        t('view.trade-log'),
        'folder-tree'
      );
    }
  }

  public async openNewTradeLogView(): Promise<void> {
    await this.registerTradeLogView();

    const leaf = this.plugin.app.workspace.getLeaf('tab');
    if (!leaf) {
      return;
    }

    await leaf.setViewState({
      type: TRADE_LOG_VIEW_TYPE,
      active: true,
    });

    this.syncGuideContextForLeaf(leaf);
    await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
    this.syncGuideContextForLeaf(leaf);

    this.trackRecentView(
      TRADE_LOG_VIEW_TYPE,
      t('view.trade-log'),
      'folder-tree'
    );
  }

  public async reloadOrOpenTradeLogView(): Promise<void> {
    await this.registerTradeLogView();

    const [existingLeaf] =
      this.plugin.app.workspace.getLeavesOfType(TRADE_LOG_VIEW_TYPE);
    if (!existingLeaf) {
      await this.openTradeLogView();
      return;
    }

    await existingLeaf.setViewState({
      type: TRADE_LOG_VIEW_TYPE,
      active: true,
    });

    this.syncGuideContextForLeaf(existingLeaf);
    await Promise.resolve(this.plugin.app.workspace.revealLeaf(existingLeaf));
    this.syncGuideContextForLeaf(existingLeaf);

    this.trackRecentView(
      TRADE_LOG_VIEW_TYPE,
      t('view.trade-log'),
      'folder-tree'
    );
  }

  public async openHomeView(
    mode?: HomeViewMode,
    options?: HomeNavigationOptions
  ): Promise<void> {
    const newTab = options?.newTab ?? true;
    const focusLeaf = options?.focusLeaf ?? true;
    await this.registerHomeView();

    const existingLeaves =
      this.plugin.app.workspace.getLeavesOfType(HOME_VIEW_TYPE);
    const recentLeaf = this.plugin.app.workspace.getMostRecentLeaf();
    const existingLeaf = selectHomeLeafForNavigation(
      existingLeaves,
      recentLeaf,
      mode
    );

    if (existingLeaf) {
      await existingLeaf.loadIfDeferred();
      if (existingLeaf.view instanceof HomeView) {
        if (mode) existingLeaf.view.setMode(mode);
        await Promise.resolve(
          this.plugin.app.workspace.revealLeaf(existingLeaf)
        );
        this.plugin.app.workspace.setActiveLeaf(existingLeaf, {
          focus: focusLeaf,
        });
        this.syncGuideContextForLeaf(existingLeaf);
        return;
      }
    }

    const leaf = this.getNavigationTargetLeaf(newTab);
    try {
      await leaf.setViewState({
        type: HOME_VIEW_TYPE,
        active: true,
        state: mode ? { mode } : undefined,
      });
      if (mode && leaf.view instanceof HomeView) {
        leaf.view.setMode(mode);
      }
      this.syncGuideContextForLeaf(leaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.plugin.app.workspace.setActiveLeaf(leaf, { focus: focusLeaf });
      this.syncGuideContextForLeaf(leaf);
    } catch (error) {
      console.error('[Journalit] Failed to open home view:', error);
      throw error;
    }
  }

  public async openCSVImportView(): Promise<void> {
    await this.registerCSVImportView();

    if (
      await this.revealExistingFunctionalLeaf(CSV_IMPORT_VIEW_TYPE, {
        label: t('view.csv-import'),
        icon: 'import',
      })
    ) {
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');
    if (leaf) {
      await leaf.setViewState({
        type: CSV_IMPORT_VIEW_TYPE,
        active: true,
      });
      this.syncGuideContextForLeaf(leaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        CSV_IMPORT_VIEW_TYPE,
        t('view.csv-import'),
        'import'
      );
    }
  }

  public async registerEconomicCalendarView(): Promise<void> {
    if (this.registeredViews.has(ECONOMIC_CALENDAR_VIEW_TYPE)) {
      return;
    }

    try {
      this.plugin.registerView(
        ECONOMIC_CALENDAR_VIEW_TYPE,
        (leaf) => new EconomicCalendarView(leaf, this.plugin)
      );

      this.registeredViews.add(ECONOMIC_CALENDAR_VIEW_TYPE);
    } catch (e) {
      console.error('Error registering economic calendar view:', e);
    }
  }

  public async openEconomicCalendarView(): Promise<void> {
    await this.registerEconomicCalendarView();

    if (
      await this.revealExistingFunctionalLeaf(ECONOMIC_CALENDAR_VIEW_TYPE, {
        label: t('view.economic-calendar.title'),
        icon: 'calendar-range',
      })
    ) {
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');
    if (leaf) {
      await leaf.setViewState({
        type: ECONOMIC_CALENDAR_VIEW_TYPE,
        active: true,
      });
      this.syncGuideContextForLeaf(leaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        ECONOMIC_CALENDAR_VIEW_TYPE,
        t('view.economic-calendar.title'),
        'calendar-range'
      );
    }
  }

  public async openOnboardingView(): Promise<void> {
    await this.registerOnboardingView();

    if (
      await this.revealExistingFunctionalLeaf(ONBOARDING_VIEW_TYPE, {
        label: t('onboarding.view.title'),
        icon: 'circle-dot-dashed',
      })
    ) {
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');

    if (leaf) {
      await leaf.setViewState({
        type: ONBOARDING_VIEW_TYPE,
        active: true,
      });

      this.syncGuideContextForLeaf(leaf);

      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        ONBOARDING_VIEW_TYPE,
        t('onboarding.view.title'),
        'circle-dot-dashed'
      );
    }
  }

  public async registerAccountPageView(): Promise<void> {
    if (this.registeredViews.has(ACCOUNT_PAGE_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves = this.plugin.app.workspace.getLeavesOfType(
        ACCOUNT_PAGE_VIEW_TYPE
      );
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing account page view leaves during registration'
        );
      }

      this.plugin.registerView(
        ACCOUNT_PAGE_VIEW_TYPE,
        (leaf) => new AccountPageView(leaf)
      );

      this.registeredViews.add(ACCOUNT_PAGE_VIEW_TYPE);
      logger.debug('[Journalit] Account page view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register account page view:', error);
    }
  }

  public async openAccountPageView(
    accountName: string,
    options: AccountPageViewOpenOptions = {}
  ): Promise<void> {
    const newTab = options.newTab ?? true;
    const focusLeaf = options.focusLeaf ?? true;
    await this.registerAccountPageView();

    const existing = this.plugin.app.workspace.getLeavesOfType(
      ACCOUNT_PAGE_VIEW_TYPE
    );
    let matchingLeaf: (typeof existing)[number] | undefined;
    for (const leaf of existing) {
      const view = leaf.view;
      if (
        view instanceof AccountPageView &&
        typeof view.getAccountName === 'function'
      ) {
        if (view.getAccountName() === accountName) {
          matchingLeaf = leaf;
          break;
        }
      }
    }

    if (matchingLeaf) {
      this.syncGuideContextForLeaf(matchingLeaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(matchingLeaf));
      this.plugin.app.workspace.setActiveLeaf(matchingLeaf, {
        focus: focusLeaf,
      });
      this.syncGuideContextForLeaf(matchingLeaf);
      if (typeof this.plugin.trackRecentView === 'function') {
        this.plugin.trackRecentView(
          ACCOUNT_PAGE_VIEW_TYPE,
          `Account: ${accountName}`,
          'user'
        );
      }
      return;
    }

    const leaf = this.getNavigationTargetLeaf(newTab);

    if (leaf) {
      await leaf.setViewState({
        type: ACCOUNT_PAGE_VIEW_TYPE,
        active: true,
        state: {
          accountName: accountName,
        },
      });

      this.syncGuideContextForLeaf(leaf);

      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.plugin.app.workspace.setActiveLeaf(leaf, { focus: focusLeaf });
      this.syncGuideContextForLeaf(leaf);

      if (typeof this.plugin.trackRecentView === 'function') {
        this.plugin.trackRecentView(
          ACCOUNT_PAGE_VIEW_TYPE,
          `Account: ${accountName}`,
          'user'
        );
      }
    }
  }

  public async renameAccountPageViews(
    oldAccountName: string,
    newAccountName: string
  ): Promise<void> {
    await this.registerAccountPageView();

    const existing = this.plugin.app.workspace.getLeavesOfType(
      ACCOUNT_PAGE_VIEW_TYPE
    );

    for (const leaf of existing) {
      const view = leaf.view;
      if (
        view instanceof AccountPageView &&
        typeof view.getAccountName === 'function'
      ) {
        if (view.getAccountName() === oldAccountName) {
          await leaf.setViewState({
            type: ACCOUNT_PAGE_VIEW_TYPE,
            active: true,
            state: {
              accountName: newAccountName,
            },
          });

          this.syncGuideContextForLeaf(leaf);
          await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
          this.syncGuideContextForLeaf(leaf);

          if (typeof this.plugin.trackRecentView === 'function') {
            this.plugin.trackRecentView(
              ACCOUNT_PAGE_VIEW_TYPE,
              `Account: ${newAccountName}`,
              'user'
            );
          }
        }
      }
    }
  }

  public async closeAccountPageViews(accountName: string): Promise<void> {
    const existing = this.plugin.app.workspace.getLeavesOfType(
      ACCOUNT_PAGE_VIEW_TYPE
    );

    for (const leaf of existing) {
      const view = leaf.view;
      if (
        view instanceof AccountPageView &&
        typeof view.getAccountName === 'function'
      ) {
        if (view.getAccountName() === accountName) {
          leaf.detach();
        }
      }
    }
  }

  public async navigateToAccountDashboard(): Promise<void> {
    await this.openAccountDashboardView();
  }

  public async openTradeFormView(
    initialData?: Partial<TradeFormData>
  ): Promise<void> {
    const drawer = new TradeFormDrawer({
      app: this.plugin.app,
      plugin: this.plugin,
      isEditMode: false,
      initialData: initialData || {},
      filePath: '',
    });
    drawer.open();
  }

  public async openTradeFormInEditMode(
    tradeData: Partial<TradeFormData>,
    filePath: string,
    openOptions?: TradeFormOpenOptions
  ): Promise<void> {
    const drawer = new TradeFormDrawer({
      app: this.plugin.app,
      plugin: this.plugin,
      isEditMode: true,
      initialData: tradeData || {},
      filePath: filePath || '',
      openOptions,
    });
    drawer.open();
  }

  public async registerTemplateBuilderView(): Promise<void> {
    if (this.registeredViews.has(TEMPLATE_BUILDER_VIEW_TYPE)) {
      return;
    }

    try {
      const existingLeaves = this.plugin.app.workspace.getLeavesOfType(
        TEMPLATE_BUILDER_VIEW_TYPE
      );
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing layout builder view leaves during registration'
        );
      }

      this.plugin.registerView(
        TEMPLATE_BUILDER_VIEW_TYPE,
        (leaf) => new TemplateBuilderView(leaf, this.plugin)
      );

      this.registeredViews.add(TEMPLATE_BUILDER_VIEW_TYPE);
      logger.debug('[Journalit] Layout builder view registered successfully');
    } catch (error) {
      console.error(
        '[Journalit] Failed to register layout builder view:',
        error
      );
    }
  }

  public async openTemplateBuilderView(
    selection?: TemplateBuilderSelectionRequest
  ): Promise<void> {
    await this.registerTemplateBuilderView();

    const existingLeaf = await this.revealExistingFunctionalLeaf(
      TEMPLATE_BUILDER_VIEW_TYPE,
      {
        label: t('view.layout-builder'),
        icon: 'lucide-blocks',
      }
    );

    if (existingLeaf) {
      if (selection) {
        this.requestTemplateBuilderSelection(existingLeaf, selection);
      }
      return;
    }

    const leaf = this.plugin.app.workspace.getLeaf('tab');

    if (leaf) {
      await leaf.setViewState({
        type: TEMPLATE_BUILDER_VIEW_TYPE,
        active: true,
      });

      if (selection) {
        this.requestTemplateBuilderSelection(leaf, selection);
      }

      this.syncGuideContextForLeaf(leaf);

      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.syncGuideContextForLeaf(leaf);

      this.trackRecentView(
        TEMPLATE_BUILDER_VIEW_TYPE,
        t('view.layout-builder'),
        'lucide-blocks'
      );
    }
  }

  private requestTemplateBuilderSelection(
    leaf: WorkspaceLeaf,
    selection: TemplateBuilderSelectionRequest
  ): void {
    const view = leaf.view;
    if (!(view instanceof TemplateBuilderView)) {
      throw new Error('Layout builder selection request could not be applied.');
    }
    view.requestSelection(selection);
  }

  public async registerSetupsView(): Promise<void> {
    this.registerEntityView(
      SETUPS_VIEW_TYPE,
      (leaf) => new SetupsView(leaf, this.plugin)
    );
  }

  public async registerMistakesView(): Promise<void> {
    this.registerEntityView(
      MISTAKES_VIEW_TYPE,
      (leaf) => new MistakesView(leaf, this.plugin)
    );
  }

  private registerEntityView(
    viewType: string,
    factory: (leaf: WorkspaceLeaf) => View
  ): void {
    if (this.registeredViews.has(viewType)) return;
    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(viewType);
      if (existingLeaves.length > 0) {
        logger.debug(
          `[Journalit] Preserving existing ${viewType} leaves during registration`
        );
      }
      this.plugin.registerView(viewType, factory);
      this.registeredViews.add(viewType);
      logger.debug(`[Journalit] ${viewType} registered successfully`);
    } catch (error) {
      console.error(`[Journalit] Failed to register ${viewType}:`, error);
    }
  }

  public async openSetupsView(
    state?: Record<string, unknown>,
    options: EntityViewOpenOptions = {}
  ): Promise<void> {
    await this.registerSetupsView();
    await this.openEntityView(this.getEntityAdapter('setups'), state, options);
  }

  public async openMistakesView(
    state?: Record<string, unknown>,
    options: EntityViewOpenOptions = {}
  ): Promise<void> {
    await this.registerMistakesView();
    await this.openEntityView(
      this.getEntityAdapter('mistakes'),
      state,
      options
    );
  }

  private async openEntityView(
    adapter: EntityViewAdapter,
    state: Record<string, unknown> | undefined,
    options: EntityViewOpenOptions
  ): Promise<void> {
    const newTab = options.newTab ?? true;
    const focusLeaf = options.focusLeaf ?? true;
    const request = adapter.readState(state);
    const requestedId = request.page === 'detail' ? request.id : undefined;
    const requestsOverview = !state || request.page === 'overview';

    const revealLeaf = async (leaf: WorkspaceLeaf, label: string) => {
      this.syncGuideContextForLeaf(leaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(leaf));
      this.plugin.app.workspace.setActiveLeaf(leaf, { focus: focusLeaf });
      this.syncGuideContextForLeaf(leaf);
      this.trackRecentView(adapter.viewType, label, adapter.icon);
    };

    if (requestsOverview) {
      let overviewLeaf: WorkspaceLeaf | null = null;
      for (const leaf of this.plugin.app.workspace.getLeavesOfType(
        adapter.viewType
      )) {
        const leafState = adapter.readView(leaf.view);
        if (leafState) {
          if (leafState.page === 'overview') {
            if (!overviewLeaf) overviewLeaf = leaf;
            else leaf.detach();
          }
        } else if (leaf.view?.getViewType?.() === adapter.viewType) {
          logger.debug(
            `[Journalit] Detaching broken restored ${adapter.viewType} leaf during overview open`
          );
          leaf.detach();
        }
      }
      if (overviewLeaf) {
        await revealLeaf(overviewLeaf, adapter.getLabel());
        return;
      }
    }

    if (requestedId) {
      const requestedName = request.name;
      for (const leaf of this.plugin.app.workspace.getLeavesOfType(
        adapter.viewType
      )) {
        const leafState = adapter.readView(leaf.view);
        if (leafState) {
          const matches =
            leafState.page === 'detail' &&
            (leafState.id === requestedId ||
              leafState.name === requestedId ||
              (requestedName !== undefined &&
                (leafState.id === requestedName ||
                  leafState.name === requestedName)));
          if (!matches) continue;
          if (requestedName && !leafState.name) {
            adapter.applyName(leaf.view, requestedName);
          }
          await revealLeaf(leaf, requestedName ?? adapter.getLabel());
          return;
        } else if (leaf.view?.getViewType?.() === adapter.viewType) {
          logger.debug(
            `[Journalit] Detaching broken restored ${adapter.viewType} leaf during detail open`
          );
          leaf.detach();
        }
      }
    }

    const leaf = this.getNavigationTargetLeaf(newTab);
    if (!leaf) return;
    await leaf.setViewState({
      type: adapter.viewType,
      active: true,
      state,
    });
    await revealLeaf(leaf, request.name ?? adapter.getLabel());
  }

  public openSetupFileAsSetupsView(
    file: TFile,
    leaf?: WorkspaceLeaf | null
  ): Promise<void> {
    return this.openEntityFileAsView(
      this.getEntityAdapter('setups'),
      file,
      leaf
    );
  }

  public openMistakeFileAsMistakesView(
    file: TFile,
    leaf?: WorkspaceLeaf | null
  ): Promise<void> {
    return this.openEntityFileAsView(
      this.getEntityAdapter('mistakes'),
      file,
      leaf
    );
  }

  private async openEntityFileAsView(
    adapter: EntityViewAdapter,
    file: TFile,
    leaf?: WorkspaceLeaf | null
  ): Promise<void> {
    this.registerEntityView(adapter.viewType, (target) =>
      adapter.createView(target)
    );
    const detailState = await adapter.loadDetailStateFromFile(file);
    if (!detailState) return;

    this.clearMarkdownOpenSuppression(leaf, file.path);
    this.clearExplicitMarkdownOpen(leaf);

    const existingLeaf = this.findOpenEntityLeaf(adapter, file.path, leaf);
    if (existingLeaf) {
      await this.revealExistingLeafAndDetachDuplicate(
        existingLeaf,
        leaf ?? existingLeaf
      );
      return;
    }

    const targetLeaf = leaf ?? this.findReusableEntityLeaf(adapter);
    if (adapter.applyState(targetLeaf.view, detailState)) {
      this.syncGuideContextForLeaf(targetLeaf);
      await Promise.resolve(this.plugin.app.workspace.revealLeaf(targetLeaf));
      this.plugin.app.workspace.setActiveLeaf(targetLeaf, { focus: true });
      this.syncGuideContextForLeaf(targetLeaf);
      this.trackRecentView(
        adapter.viewType,
        adapter.readState(detailState).name ?? adapter.getLabel(),
        adapter.icon
      );
      return;
    }

    await targetLeaf.setViewState({
      type: adapter.viewType,
      active: true,
      state: detailState,
    });
  }

  public openSetupMarkdownView(
    setupReference: string,
    leaf: WorkspaceLeaf
  ): Promise<void> {
    return this.openEntityMarkdownView(
      this.getEntityAdapter('setups'),
      setupReference,
      leaf
    );
  }

  public openMistakeMarkdownView(
    mistakeReference: string,
    leaf: WorkspaceLeaf
  ): Promise<void> {
    return this.openEntityMarkdownView(
      this.getEntityAdapter('mistakes'),
      mistakeReference,
      leaf
    );
  }

  private async openEntityMarkdownView(
    adapter: EntityViewAdapter,
    reference: string,
    leaf: WorkspaceLeaf
  ): Promise<void> {
    const referencedFile =
      this.plugin.app.vault.getAbstractFileByPath(reference);
    let notePath =
      referencedFile instanceof TFile &&
      this.findEntityAdapterForFile(referencedFile) === adapter
        ? referencedFile.path
        : undefined;
    if (!notePath) notePath = await adapter.resolveNotePath(reference);
    if (!notePath) return;
    const filePath = notePath;
    const generation = this.beginExplicitMarkdownOpen(leaf, filePath);
    this.suppressMarkdownOpen(leaf, filePath);
    try {
      await leaf.setViewState({
        type: 'markdown',
        active: true,
        state: { file: filePath, mode: 'source' },
      });
      const isCurrent =
        this.explicitMarkdownOpenGeneration.get(leaf) === generation;
      const pending = this.pendingExplicitMarkdownOpens.get(leaf);
      if (pending?.generation === generation) {
        this.pendingExplicitMarkdownOpens.delete(leaf);
      }
      if (isCurrent) {
        this.explicitMarkdownOpenPaths.set(leaf, filePath);
      } else {
        const interruptedState =
          this.interruptedExplicitMarkdownStates.get(leaf);
        this.interruptedExplicitMarkdownStates.delete(leaf);
        if (interruptedState) {
          await leaf.setViewState(interruptedState);
        }
      }
    } finally {
      window.setTimeout(() => {
        this.clearMarkdownOpenSuppression(leaf, filePath);
      }, 0);
    }
  }

  public async maybeOpenEntityMarkdownAsView(
    leaf: WorkspaceLeaf | null
  ): Promise<void> {
    if (!leaf || !(leaf.view instanceof MarkdownView) || !leaf.view.file) {
      return;
    }
    const file = leaf.view.file;
    if (this.isExplicitMarkdownOpen(leaf, file.path)) return;
    if (this.isMarkdownOpenSuppressed(leaf, file.path)) return;
    this.clearExplicitMarkdownOpen(leaf);
    const adapter =
      this.findEntityAdapterForFile(file) ??
      (await this.findEntityAdapterViaServices(file));
    if (!adapter) return;
    await this.openEntityFileAsView(adapter, file, leaf);
  }

  private async findEntityAdapterViaServices(
    file: TFile
  ): Promise<EntityViewAdapter | null> {
    for (const adapter of this.getEntityAdapters()) {
      if (await adapter.isEntityFile(file)) return adapter;
    }
    return null;
  }

  public isViewRegistered(viewType: string): boolean {
    return this.registeredViews.has(viewType);
  }

  public cleanupViews(): void {
    try {
      this.registeredViews.clear();

      ViewManager.instance = null;
    } catch (e) {
      console.error('Error cleaning up view manager state:', e);
    }
  }

  public async registerNavigationView(): Promise<void> {
    if (this.registeredViews.has(NAVIGATION_VIEW_TYPE)) return;
    try {
      const existingLeaves =
        this.plugin.app.workspace.getLeavesOfType(NAVIGATION_VIEW_TYPE);
      if (existingLeaves.length > 0) {
        logger.debug(
          '[Journalit] Preserving existing navigation view leaves during registration'
        );
      }
      this.plugin.registerView(
        NAVIGATION_VIEW_TYPE,
        (leaf) => new NavigationView(leaf, this.plugin)
      );
      this.registeredViews.add(NAVIGATION_VIEW_TYPE);
      logger.debug('[Journalit] Navigation view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register navigation view:', error);
    }
  }

  public async activateNavigationSidebar(): Promise<void> {
    await this.registerNavigationView();

    if (
      await this.revealExistingFunctionalLeaf(
        NAVIGATION_VIEW_TYPE,
        undefined,
        false
      )
    ) {
      return;
    }

    const leaf = await this.plugin.app.workspace.ensureSideLeaf(
      NAVIGATION_VIEW_TYPE,
      'left',
      {
        active: true,
        split: false,
        reveal: true,
      }
    );

    await this.plugin.app.workspace.revealLeaf(leaf);
  }

  public async registerCalendarSidebarView(): Promise<void> {
    if (this.registeredViews.has(CALENDAR_SIDEBAR_VIEW_TYPE)) return;
    try {
      this.plugin.registerView(
        CALENDAR_SIDEBAR_VIEW_TYPE,
        (leaf) => new CalendarSidebarView(leaf, this.plugin)
      );
      this.registeredViews.add(CALENDAR_SIDEBAR_VIEW_TYPE);
      logger.debug('[Journalit] Calendar sidebar view registered successfully');
    } catch (error) {
      console.error(
        '[Journalit] Failed to register calendar sidebar view:',
        error
      );
    }
  }

  public async registerSessionModeView(): Promise<void> {
    if (this.registeredViews.has(SESSION_MODE_VIEW_TYPE)) return;
    try {
      this.plugin.registerView(
        SESSION_MODE_VIEW_TYPE,
        (leaf) => new SessionModeView(leaf, this.plugin)
      );
      this.registeredViews.add(SESSION_MODE_VIEW_TYPE);
      logger.debug('[Journalit] Session mode view registered successfully');
    } catch (error) {
      console.error('[Journalit] Failed to register session mode view:', error);
    }
  }

  public async activateSessionMode(options?: {
    revealExisting?: boolean;
  }): Promise<void> {
    const revealExisting = options?.revealExisting ?? false;

    await this.registerSessionModeView();

    const existing = this.plugin.app.workspace.getLeavesOfType(
      SESSION_MODE_VIEW_TYPE
    );
    if (existing.length > 0) {
      if (revealExisting) {
        void this.plugin.app.workspace.revealLeaf(existing[0]);
        this.plugin.app.workspace.setActiveLeaf(existing[0], { focus: true });
      }
      return;
    }

    const rightLeaf = await this.plugin.app.workspace.ensureSideLeaf(
      SESSION_MODE_VIEW_TYPE,
      'right',
      {
        active: true,
        split: false,
        reveal: true,
      }
    );

    if (rightLeaf) {
      void this.plugin.app.workspace.revealLeaf(rightLeaf);
    }
  }

  public async activateCalendarSidebar(options?: {
    revealExisting?: boolean;
  }): Promise<void> {
    const revealExisting = options?.revealExisting ?? false;

    await this.registerCalendarSidebarView();

    const existing = this.plugin.app.workspace.getLeavesOfType(
      CALENDAR_SIDEBAR_VIEW_TYPE
    );
    if (existing.length > 0) {
      if (revealExisting) {
        void this.plugin.app.workspace.revealLeaf(existing[0]);
      }
      return;
    }

    const leftLeaf = await this.plugin.app.workspace.ensureSideLeaf(
      CALENDAR_SIDEBAR_VIEW_TYPE,
      'left',
      {
        active: true,
        split: false,
        reveal: true,
      }
    );

    if (leftLeaf) {
      void this.plugin.app.workspace.revealLeaf(leftLeaf);
    }
  }

  public async navigateToView(
    viewType: string,
    state?: Record<string, unknown>,
    newTab: boolean = true,
    focusLeaf: boolean = true
  ): Promise<void> {
    if (viewType === DASHBOARD_VIEW_TYPE) {
      await this.openDashboardView({ newTab, focusLeaf });
      return;
    }

    if (viewType === HOME_VIEW_TYPE) {
      await this.openHomeView('overview', { newTab, focusLeaf });
      return;
    }

    await this.ensureViewRegistered(viewType);

    const recentViewMeta = this.getRecentViewMeta(viewType);
    if (
      await this.revealExistingFunctionalLeaf(
        viewType,
        recentViewMeta,
        focusLeaf
      )
    ) {
      return;
    }

    const leaf = this.getNavigationTargetLeaf(newTab);

    if (leaf) {
      await leaf.setViewState({
        type: viewType,
        active: true,
        state: state,
      });
      this.syncGuideContextForLeaf(leaf);
      void this.plugin.app.workspace.revealLeaf(leaf);
      this.plugin.app.workspace.setActiveLeaf(leaf, { focus: focusLeaf });
      this.syncGuideContextForLeaf(leaf);

      if (recentViewMeta) {
        this.trackRecentView(
          viewType,
          recentViewMeta.label,
          recentViewMeta.icon
        );
      }
    }
  }

  private getNavigationTargetLeaf(newTab: boolean): WorkspaceLeaf {
    return resolveNavigationTargetLeaf(this.plugin.app.workspace, newTab);
  }
}
