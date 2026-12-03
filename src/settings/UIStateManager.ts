

import { Plugin } from 'obsidian';
import {
  normalizeHomeCustomRange,
  normalizeHomePeriodSelection,
  resolveHomePeriodSelection,
  type HomeCustomRange,
  type HomePeriodSelection,
} from './homePeriod';
import { debounceAsync } from '../utils/debounce';
import {
  RecentItem,
  HomePeriod,
  HomeViewMode,
  TradeLogSettings,
  PersistedViewFilters,
  type EconomicCalendarViewFilters,
} from './types';
import {
  isMistakeOverviewWindow,
  MISTAKE_TRADE_SIDES,
  type MistakeOverviewWindow,
  type MistakeTradeSide,
} from '../services/mistake/mistakeOverview';
import { normalizeEconomicCalendarViewFilters } from '../services/economicCalendar/economicCalendarScope';
import {
  normalizeRecentPeriod,
  type RecentPeriod,
} from '../components/shared/filters/recentPeriod';
import type { TradeType } from '../services/tradelog/types';
import {
  normalizeSetupTradeTypes,
  type SetupTradeType,
} from '../services/setup/setupTradeTypes';
import type {
  SetupDirection,
  SetupOverviewChartMode,
  SetupOverviewMetricKey,
  SetupPairMetricKey,
} from '../services/setup/types';
import {
  normalizeSetupTradeOutcomes,
  setupTradeOutcomesFromLegacyScope,
  type SetupTradeOutcome,
} from '../services/setup/setupTradeOutcome';
import {
  migrateLegacyAllStatusSelection,
  migrateLegacyDefaultTradeLogTradeTypes,
} from './viewFiltersDefaults';
import type { JournalSettingsContext } from '../demo/DemoSettingsScope';
import type { DashboardComparisonFilters } from '../components/dashboard/compare/dashboardComparison';
import {
  ensureDemoStateDirectory,
  getDemoStateDirectoryPath,
} from '../demo/DemoManifest';
import { Mutex } from '../utils/mutex';


const UI_STATE_FILENAME = 'ui-state.json';


export interface UIState {
  
  recentItems: RecentItem[];

  
  viewFilters?: PersistedViewFilters;

  
  dashboardCompare?: DashboardComparisonFilters;

  
  statusFilterCancelledMigrationVersion?: number;

  tradeLogPlannedDefaultMigrationVersion?: number;

  
  tradeLog?: TradeLogSettings;

  
  tradeLogMode?: 'trades' | 'imageGallery';

  
  selectedPeriod?: HomePeriod;
  selectedHomeCustomRange?: HomeCustomRange;
  selectedHomeRecentPeriod?: RecentPeriod;

  
  homeViewMode?: HomeViewMode;
  mistakesWindowTrades?: MistakeOverviewWindow;
  mistakesCustomRange?: HomeCustomRange;
  mistakesOverviewSelectedTags?: string[];
  mistakesOverviewSides?: MistakeTradeSide[];
  mistakesOverviewSetups?: string[];

  
  selectedHomeAccounts?: string[];

  
  selectedHomeTradeTypes?: TradeType[];

  
  selectedAccountDashboardTradeTypes?: TradeType[];

  
  accountDashboardMode?: 'accountOverview' | 'challenges';

  
  homeAccountFilterSelectAllActive?: boolean;

  
  lastAssetType?: string;

  
  imageGallery?: {
    sourceType?: string;
    sort?: string;
    size?: string;
    viewMode?: string;
  };

  
  agentChangeHistory?: unknown;

  
  persistentCacheVersion?: string;

  
  oldDerivedStorageCleanupVersion?: string;

  
  gettingStartedDismissed?: boolean;

  
  gettingStartedOpenedTradeLog?: boolean;
  gettingStartedOpenedLayoutBuilder?: boolean;
  gettingStartedOpenedNavigationSidebar?: boolean;

  
  setupDetailAnalysisMode?: 'performance' | 'execution-gap';

  
  setupOverviewMetricKey?: SetupOverviewMetricKey;

  setupOverviewStatuses?: SetupTradeOutcome[];

  
  setupOverviewSelectedSetupIds?: string[];

  
  setupOverviewSelectedTags?: string[];

  
  setupOverviewSelectedDirections?: Array<SetupDirection | 'unspecified'>;

  
  setupOverviewTradeTypes?: SetupTradeType[];

  setupOverviewPeriod?: HomePeriodSelection;

  
  setupOverviewChartMode?: SetupOverviewChartMode;

  
  setupOverviewPairMetricKey?: SetupPairMetricKey;

  
  economicCalendar?: {
    lastAutoImportAt?: string;
    lastAutoImportWeekKey?: string;
    viewFilters?: EconomicCalendarViewFilters;
  };
}


const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function normalizeOverviewSelectedTags(value: unknown): string[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return [];

  const normalized: string[] = [];
  const seen = new Set<string>();
  for (const entry of value) {
    if (typeof entry !== 'string') continue;
    const tag = entry.trim();
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) continue;
    seen.add(key);
    normalized.push(tag);
  }
  return normalized;
}

function normalizeMistakeOverviewSides(
  value: unknown
): MistakeTradeSide[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return [];
  return MISTAKE_TRADE_SIDES.filter((side) => value.includes(side));
}

function normalizeSetupOverviewSelectedDirections(
  value: unknown
): Array<SetupDirection | 'unspecified'> {
  if (!Array.isArray(value)) return [];
  const allowed = new Set(['long', 'short', 'both', 'unspecified']);
  return value.filter(
    (entry): entry is SetupDirection | 'unspecified' =>
      typeof entry === 'string' && allowed.has(entry)
  );
}

function normalizeEconomicCalendarUiState(
  value: unknown
): UIState['economicCalendar'] {
  if (!isRecord(value)) return undefined;
  const next: NonNullable<UIState['economicCalendar']> = {};
  if (
    typeof value.lastAutoImportAt === 'string' &&
    value.lastAutoImportAt.length > 0 &&
    !Number.isNaN(Date.parse(value.lastAutoImportAt))
  ) {
    next.lastAutoImportAt = value.lastAutoImportAt;
  }
  if (
    typeof value.lastAutoImportWeekKey === 'string' &&
    value.lastAutoImportWeekKey.length > 0
  ) {
    next.lastAutoImportWeekKey = value.lastAutoImportWeekKey;
  }
  const viewFilters = normalizeEconomicCalendarViewFilters(value.viewFilters);
  if (viewFilters) next.viewFilters = viewFilters;
  return next.lastAutoImportAt || next.lastAutoImportWeekKey || next.viewFilters
    ? next
    : undefined;
}

const DEFAULT_UI_STATE: UIState = {
  recentItems: [],
  imageGallery: {
    sourceType: 'all',
    sort: 'newest',
    size: 'medium',
    viewMode: 'grouped',
  },
  tradeLogMode: 'trades',
  gettingStartedDismissed: false,
  gettingStartedOpenedTradeLog: false,
  gettingStartedOpenedLayoutBuilder: false,
  gettingStartedOpenedNavigationSidebar: false,
};

function createDefaultUIState(): UIState {
  return structuredClone(DEFAULT_UI_STATE);
}

const STATUS_FILTER_CANCELLED_MIGRATION_VERSION = 1;
const TRADE_LOG_PLANNED_DEFAULT_MIGRATION_VERSION = 1;

function migrateTradeLogPlannedDefault(
  filters: PersistedViewFilters
): PersistedViewFilters {
  if (!filters.tradelog) return filters;
  return {
    ...filters,
    tradelog: {
      ...filters.tradelog,
      tradeTypes: migrateLegacyDefaultTradeLogTradeTypes(
        filters.tradelog.tradeTypes
      ),
    },
  };
}

function migratePersistedViewFilters(
  filters: PersistedViewFilters
): PersistedViewFilters {
  return {
    ...filters,
    ...(filters.dashboard
      ? {
          dashboard: {
            ...filters.dashboard,
            statuses: migrateLegacyAllStatusSelection(
              filters.dashboard.statuses
            ),
          },
        }
      : {}),
    ...(filters.tradelog
      ? {
          tradelog: {
            ...filters.tradelog,
            statuses: migrateLegacyAllStatusSelection(
              filters.tradelog.statuses
            ),
          },
        }
      : {}),
    ...(filters.reviews
      ? {
          reviews: {
            ...filters.reviews,
            statuses: migrateLegacyAllStatusSelection(filters.reviews.statuses),
          },
        }
      : {}),
  };
}


export class UIStateManager {
  private plugin: Plugin;
  private state: UIState = createDefaultUIState();
  private loadedFromDisk: boolean = false;
  private activeContext: JournalSettingsContext = 'real';
  private readonly saveMutex = new Mutex();
  private debouncedSave: (() => Promise<void>) & {
    cancel: () => void;
    flush: () => Promise<void | undefined>;
  };

  constructor(plugin: Plugin) {
    this.plugin = plugin;

    
    this.debouncedSave = debounceAsync(() => this.saveStateInternal(), 1000);
  }

  
  private getStatePath(): string {
    if (this.activeContext === 'sample') {
      return this.getSampleStatePath();
    }
    return `${this.plugin.app.vault.configDir}/plugins/${this.plugin.manifest.id}/${UI_STATE_FILENAME}`;
  }

  private getSampleStatePath(): string {
    return `${getDemoStateDirectoryPath(this.plugin)}/${UI_STATE_FILENAME}`;
  }

  getActiveContext(): JournalSettingsContext {
    return this.activeContext;
  }

  async activateContext(context: JournalSettingsContext): Promise<UIState> {
    if (context === this.activeContext) {
      return this.state;
    }
    await this.flush();
    await this.saveMutex.withLock(async () => undefined);
    this.debouncedSave.cancel();
    this.activeContext = context;
    this.state = createDefaultUIState();
    this.loadedFromDisk = false;
    return this.loadState();
  }

  async removeSampleState(): Promise<void> {
    const path = this.getSampleStatePath();
    if (await this.plugin.app.vault.adapter.exists(path)) {
      await this.plugin.app.vault.adapter.remove(path);
    }
  }

  
  async loadState(): Promise<UIState> {
    try {
      const statePath = this.getStatePath();
      const exists = await this.plugin.app.vault.adapter.exists(statePath);

      if (!exists) {
        this.state = {
          ...createDefaultUIState(),
          statusFilterCancelledMigrationVersion:
            STATUS_FILTER_CANCELLED_MIGRATION_VERSION,
          tradeLogPlannedDefaultMigrationVersion:
            TRADE_LOG_PLANNED_DEFAULT_MIGRATION_VERSION,
        };
        this.loadedFromDisk = false;
        return this.state;
      }

      const content = await this.plugin.app.vault.adapter.read(statePath);
      const data: unknown = JSON.parse(content);
      const {
        setupOverviewOutcomeScope: legacySetupOverviewOutcomeScope,
        ...persistedState
      } = isRecord(data) ? data : {};
      const homePeriod = resolveHomePeriodSelection(
        persistedState.selectedPeriod,
        persistedState.selectedHomeCustomRange,
        persistedState.selectedHomeRecentPeriod
      );

      
      this.state = {
        ...createDefaultUIState(),
        ...persistedState,
        selectedPeriod:
          persistedState.selectedPeriod === undefined
            ? undefined
            : homePeriod.period,
        selectedHomeCustomRange: normalizeHomeCustomRange(
          persistedState.selectedHomeCustomRange
        ),
        selectedHomeRecentPeriod: normalizeRecentPeriod(
          persistedState.selectedHomeRecentPeriod
        ),
        setupOverviewSelectedTags: normalizeOverviewSelectedTags(
          persistedState.setupOverviewSelectedTags
        ),
        setupOverviewSelectedDirections:
          normalizeSetupOverviewSelectedDirections(
            persistedState.setupOverviewSelectedDirections
          ),
        setupOverviewStatuses:
          legacySetupOverviewOutcomeScope === undefined
            ? normalizeSetupTradeOutcomes(persistedState.setupOverviewStatuses)
            : setupTradeOutcomesFromLegacyScope(
                legacySetupOverviewOutcomeScope
              ),
        setupOverviewTradeTypes: normalizeSetupTradeTypes(
          persistedState.setupOverviewTradeTypes
        ),
        setupOverviewPeriod: normalizeHomePeriodSelection(
          persistedState.setupOverviewPeriod
        ),
        economicCalendar: normalizeEconomicCalendarUiState(
          persistedState.economicCalendar
        ),
        mistakesWindowTrades: isMistakeOverviewWindow(
          persistedState.mistakesWindowTrades
        )
          ? persistedState.mistakesWindowTrades
          : undefined,
        mistakesCustomRange: normalizeHomeCustomRange(
          persistedState.mistakesCustomRange
        ),
        mistakesOverviewSelectedTags: normalizeOverviewSelectedTags(
          persistedState.mistakesOverviewSelectedTags
        ),
        mistakesOverviewSides: normalizeMistakeOverviewSides(
          persistedState.mistakesOverviewSides
        ),
        mistakesOverviewSetups: normalizeOverviewSelectedTags(
          persistedState.mistakesOverviewSetups
        ),
      };
      let shouldPersistNormalizedState =
        legacySetupOverviewOutcomeScope !== undefined;
      const persistedViewFilters = this.state.viewFilters;
      if (persistedViewFilters?.tradelog?.analyticsDateBasis !== undefined) {
        this.state.viewFilters = {
          ...persistedViewFilters,
          tradelog: {
            ...persistedViewFilters.tradelog,
            analyticsDateBasis: undefined,
          },
        };
        shouldPersistNormalizedState = true;
      }
      if (
        this.state.statusFilterCancelledMigrationVersion !==
        STATUS_FILTER_CANCELLED_MIGRATION_VERSION
      ) {
        if (this.state.viewFilters) {
          this.state.viewFilters = migratePersistedViewFilters(
            this.state.viewFilters
          );
        }
        this.state.statusFilterCancelledMigrationVersion =
          STATUS_FILTER_CANCELLED_MIGRATION_VERSION;
        shouldPersistNormalizedState = true;
      }
      if (
        this.state.tradeLogPlannedDefaultMigrationVersion !==
        TRADE_LOG_PLANNED_DEFAULT_MIGRATION_VERSION
      ) {
        if (this.state.viewFilters) {
          this.state.viewFilters = migrateTradeLogPlannedDefault(
            this.state.viewFilters
          );
        }
        this.state.tradeLogPlannedDefaultMigrationVersion =
          TRADE_LOG_PLANNED_DEFAULT_MIGRATION_VERSION;
        shouldPersistNormalizedState = true;
      }
      if (shouldPersistNormalizedState) {
        await this.saveStateInternal();
      }
      this.loadedFromDisk = true;

      return this.state;
    } catch (error) {
      console.warn(
        'UIStateManager: Failed to load UI state, using defaults:',
        error
      );
      this.state = createDefaultUIState();
      this.loadedFromDisk = false;
      return this.state;
    }
  }

  
  hasPersistedState(): boolean {
    return this.loadedFromDisk;
  }

  
  getState(): UIState {
    return this.state;
  }

  
  async updateState(updates: Partial<UIState>): Promise<void> {
    this.state = {
      ...this.state,
      ...updates,
    };
    await this.debouncedSave();
  }

  
  async updateStateImmediate(updates: Partial<UIState>): Promise<void> {
    this.state = {
      ...this.state,
      ...updates,
    };
    this.debouncedSave.cancel();
    await this.saveStateInternal();
  }

  
  getDebouncedSave(): (() => Promise<void>) & {
    cancel: () => void;
    flush: () => Promise<void | undefined>;
  } {
    return this.debouncedSave;
  }

  
  private async saveStateInternal(): Promise<void> {
    await this.saveMutex.withLock(async () => {
      try {
        const statePath = this.getStatePath();
        const serializedState = JSON.stringify(this.state, null, 2);
        if (this.activeContext === 'sample') {
          await ensureDemoStateDirectory(this.plugin);
        }
        await this.plugin.app.vault.adapter.write(statePath, serializedState);
      } catch (error) {
        console.error('UIStateManager: Failed to save UI state:', error);
      }
    });
  }

  
  async flush(): Promise<void> {
    await this.debouncedSave.flush();
  }
}
