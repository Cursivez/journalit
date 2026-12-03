

import type { Layout } from '../components/shared/gridLayout/reactGridLayoutCompat';
import {
  createDefaultHomeLayout,
  DEFAULT_HOME_WIDGETS,
} from '../components/home/defaultHomeLayout';
import { DEFAULT_PRIVACY_MASK } from '../constants';
import { DEFAULT_HOME_WIDGET_OPACITY } from './homeWidgetOpacity';
import {
  DEFAULT_TRADING_DAY_CUTOFF_TIME,
  TRADING_DAY_CUTOFF_END_OF_DAY_MIGRATION_VERSION,
} from '../utils/tradingDayUtils';
import { FilterState } from '../components/dashboard/DashboardView';
import type { SavedDashboardComparison } from '../components/dashboard/compare/dashboardComparison';
import { createFilterExclusions } from '../components/shared/filters/filterExclusions';
import { createFilterMatchModes } from '../components/shared/filters/filterMatchModes';
import type { TradeLogFilters } from '../services/tradelog/types';
import type { ReviewNoteOpenLocation } from '../navigation/reviewNoteLeaf';
import type { PersonalPropFirmProfile } from '../services/propChallenge/PersonalPropFirmProfiles';
import type {
  BrokerClientDiagnosticBatch,
  BrokerSyncProviderId,
} from '../services/tradeSync/types';
import type { TradeImportDestination } from '../services/tradeImport/types';

export const SETTINGS_TAB_IDS = {
  
  CONNECTIONS: 'connections',
  ACCOUNTS: 'accounts',
  TRADE_SYNC: 'tradeSync',
  TRADE_IMPORT_SYNC: 'tradeImportSync',
  ECONOMIC_CALENDAR: 'economicCalendar',
  MCP_ACCESS: 'mcpAccess',
  JOURNAL: 'journal',
  REVIEWS: 'reviews',
  SESSION_MODE: 'sessionMode',
  CUSTOM_FIELDS: 'customFields',
  SYMBOLS: 'symbols',
  SYMBOL_MAPPINGS: 'symbolMappings',
  TAGS: 'tags',
  MISTAKES: 'mistakes',
  EVENTS: 'events',
  CALCULATIONS: 'calculations',
  PREFERENCES: 'preferences',
  CURRENCY_AND_DATES: 'currencyAndDates',
  APPEARANCE: 'appearance',
  PRIVACY: 'privacy',
  NOTIFICATIONS: 'notifications',
  FILES_AND_BACKUPS: 'filesAndBackups',
} as const;

export type SettingsTabId =
  (typeof SETTINGS_TAB_IDS)[keyof typeof SETTINGS_TAB_IDS];

import {
  CustomOptionsData,
  DEFAULT_OPTIONS_DATA,
} from '../services/options/CustomOptionsService';
import {
  AccountType,
  DrawdownType,
  ProfitTargetType,
  AccountTransaction,
  ManualDrawdownSnapshot,
} from '../services/account/types';
import {
  CustomFieldsData,
  CustomFieldOptionsStorage,
  DEFAULT_CUSTOM_FIELDS_DATA,
} from '../types/customFields';
import {
  CustomReviewFieldsData,
  DEFAULT_CUSTOM_REVIEW_FIELDS_DATA,
} from '../types/reviewCustomFields';
import { CurrencyCode } from '../utils/currencyConfig';
import type { LocalCSVTemplate } from '../services/csv/types';
import type {
  PropChallengeConfig,
  PropChallengeStage,
  PropFirmIndexCache,
  PropFirmProfileCatalogCache,
} from '../services/propChallenge/types';
import { DEFAULT_CHALLENGE_STAGE_ACCOUNT_TYPES } from '../services/propChallenge/stageAccountTypes';
import type { AccountMergeRecord } from '../services/accountMerge/types';

import type {
  CustomWidgetType,
  ReviewTemplate,
  TradeTemplate,
} from '../types/reviewV2';
import type {
  SessionLogAlertRule,
  SessionLogTagDefinition,
} from '../types/sessionLog';
import {
  DEFAULT_SESSION_LOG_ALERT_RULE,
  DEFAULT_SESSION_LOG_TAGS,
} from '../types/sessionLog';
import type { SessionModeSettings } from '../types/sessionMode';
import { DEFAULT_SESSION_MODE_SETTINGS } from '../types/sessionMode';
import type { UnifiedFilters } from '../components/shared/filters/types';
import type {
  RollingStatsWindows,
  RollingWinLossPeriod,
} from './dashboardRollingWindows';
import type { RollingBiasPeriod } from '../services/marketBias/rollingBiasWinRate';

type AccentColorSource = 'journalit' | 'obsidian';


interface GeneralSettings {
  
  currency: CurrencyCode;
  
  displayName?: string;
  
  homeStartupBehavior?: 'always' | 'ifNone' | 'never';
  
  accentColorSource?: AccentColorSource;
  
  onboardingCompleted?: boolean;
  
  journalFolderPath?: string;
  
  debugLogging?: boolean;
}


interface DisplaySettings {
  
  privacyMode: boolean;
  
  privacyMask: string;
  
  hideDollarAmountsInShares: boolean;
  verifiedShareMarks: boolean;
}


interface ReviewsSettings {
  
  globalAutoCreate: boolean;
  openLocation: ReviewNoteOpenLocation;
}


export interface FTPCredentials {
  user_id?: number; 
  username: string;
  password?: string; 
  server: string;
  port: number;
  lastPasswordReset?: string;
}


export interface FTPProvisionedCredentials extends FTPCredentials {
  source: 'created' | 'reused' | 'rotated';
}


interface WeeklyReviewSettings {
  
  reviewQuestions: string[];
  
  customTimeframes?: string[];
  
  recurringGoals?: string[];
  
  checklistItems?: string[];
  
  autoCreateWeeklyReviewOnNavigation?: boolean;
}


interface MonthlyReviewSettings {
  
  reviewQuestions: string[];
  
  customTimeframes?: string[];
  
  autoCreateMonthlyReviewOnNavigation?: boolean;
}


interface QuarterlyReviewSettings {
  
  reviewQuestions: string[];
  
  customTimeframes?: string[];
  
  autoCreateQuarterlyReviewOnNavigation?: boolean;
}


interface YearlyReviewSettings {
  
  reviewQuestions: string[];
  
  customTimeframes?: string[];
  
  autoCreateYearlyReviewOnNavigation?: boolean;
}



type MaeMfeInputMode = 'price' | 'dollar';
export type MaeMfeDisplayUnit = 'dollar' | 'ticks';

export type TradeRiskMode = 'fixed' | 'percent';


type BreakEvenThresholdMode = 'fixed' | 'percentage_current_balance';


export type WeekStartDay =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export type AnalyticsDateBasis = 'entry' | 'exit';

export type TradeFormInputMode = 'prices' | 'pnl-risk';
export type TradeFormAssetTypeMode = 'show' | 'fixed';

export type TradeFormTakeProfitUnit = 'percent' | 'size';
export type TradeFormStopLossUnit = 'percent' | 'size';
const TRADE_FORM_DEFAULT_ASSET_TYPES = [
  'stock',
  'options',
  'futures',
  'forex',
  'crypto',
  'cfd',
] as const;
export type TradeFormDefaultAssetType =
  (typeof TRADE_FORM_DEFAULT_ASSET_TYPES)[number];

const TRADE_FORM_LAYOUT_ITEM_IDS = [
  'assetSpecific',
  'exchange',
  'directPnlToggle',
  'tradeStatus',
  'tradingCosts',
  'tradingCostRebate',
  'tradingCostSwap',
  'tradingCostFees',
  'riskPlanning',
  'takeProfits',
  'idealExits',
  'unrealizedSnapshot',
  'dividends',
  'maeMfe',
  'tradeCurrency',
  'pnlPreview',
  'importShortcut',
  'plan',
  'setup',
  'mistake',
  'tags',
  'thesis',
  'rating',
  'attachments',
  'customFields',
] as const;

export type TradeFormLayoutItemId = (typeof TRADE_FORM_LAYOUT_ITEM_IDS)[number];

export interface TradeFormLayoutSettings {
  
  inputMode: TradeFormInputMode;
  
  assetTypeMode: TradeFormAssetTypeMode;
  
  defaultAssetType: TradeFormDefaultAssetType;
  
  itemOrder: TradeFormLayoutItemId[];
  
  visibleItems: TradeFormLayoutItemId[];
  
  showManualFxRate: boolean;
  
  takeProfitUnit: TradeFormTakeProfitUnit;
  
  stopLossUnit: TradeFormStopLossUnit;
}


const TRADE_FORM_LAYOUT_ITEMS_HIDDEN_ON_FRESH_INSTALL: readonly TradeFormLayoutItemId[] =
  [
    'idealExits',
    'unrealizedSnapshot',
    'dividends',
    'tradeCurrency',
    
    'maeMfe',
    
    'tradingCostFees',
    
    'takeProfits',
    
    
    'exchange',
    
    'directPnlToggle',
  ];


const LEGACY_TRADE_FORM_LAYOUT_VISIBLE_ITEMS: readonly TradeFormLayoutItemId[] =
  [
    'assetSpecific',
    'exchange',
    'directPnlToggle',
    'tradingCosts',
    'tradingCostRebate',
    'tradingCostSwap',
    'tradingCostFees',
    'riskPlanning',
    'takeProfits',
    'maeMfe',
    'pnlPreview',
    'importShortcut',
    'setup',
    'mistake',
    'tags',
    'thesis',
    'attachments',
    'customFields',
  ];


const TRADE_FORM_LAYOUT_ITEM_SPLIT_SOURCES: ReadonlyMap<
  TradeFormLayoutItemId,
  TradeFormLayoutItemId
> = new Map([['exchange', 'assetSpecific']]);

export const DEFAULT_TRADE_FORM_LAYOUT_SETTINGS: TradeFormLayoutSettings = {
  inputMode: 'prices',
  assetTypeMode: 'show',
  defaultAssetType: 'stock',
  itemOrder: [...TRADE_FORM_LAYOUT_ITEM_IDS],
  visibleItems: TRADE_FORM_LAYOUT_ITEM_IDS.filter(
    (itemId) =>
      !TRADE_FORM_LAYOUT_ITEMS_HIDDEN_ON_FRESH_INSTALL.includes(itemId)
  ),
  showManualFxRate: false,
  takeProfitUnit: 'percent',
  stopLossUnit: 'percent',
};

const TRADE_FORM_LAYOUT_ITEM_ID_SET = new Set<string>(
  TRADE_FORM_LAYOUT_ITEM_IDS
);
function isTradeFormLayoutItemId(
  value: unknown
): value is TradeFormLayoutItemId {
  return typeof value === 'string' && TRADE_FORM_LAYOUT_ITEM_ID_SET.has(value);
}

function uniqueTradeFormLayoutItems(value: unknown): TradeFormLayoutItemId[] {
  if (!Array.isArray(value)) return [];

  const seen = new Set<TradeFormLayoutItemId>();
  const items: TradeFormLayoutItemId[] = [];
  for (const item of value) {
    if (!isTradeFormLayoutItemId(item) || seen.has(item)) continue;
    seen.add(item);
    items.push(item);
  }
  return items;
}

function containsRetiredRealizedPnlPreview(value: unknown): boolean {
  if (!Array.isArray(value)) return false;

  for (const item of value) {
    if (item === 'realizedPnlPreview') return true;
  }
  return false;
}

function resolveTradeFormDefaultAssetType(
  value: unknown
): TradeFormDefaultAssetType {
  if (typeof value !== 'string') {
    return DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.defaultAssetType;
  }

  for (const assetType of TRADE_FORM_DEFAULT_ASSET_TYPES) {
    if (assetType === value) return assetType;
  }

  return DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.defaultAssetType;
}

interface ResolveTradeFormLayoutOptions {
  
  existingInstall?: boolean;
}


type StoredTradeFormLayoutSettings = Omit<
  Partial<TradeFormLayoutSettings>,
  'itemOrder' | 'visibleItems'
> & {
  itemOrder?: unknown;
  visibleItems?: unknown;
};

export function resolveTradeFormLayoutSettings(
  settings: StoredTradeFormLayoutSettings | null | undefined,
  options?: ResolveTradeFormLayoutOptions
): TradeFormLayoutSettings {
  
  
  let baselineVisibleItems = DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.visibleItems;
  if (options?.existingInstall) {
    const kept = new Set<TradeFormLayoutItemId>([
      ...LEGACY_TRADE_FORM_LAYOUT_VISIBLE_ITEMS,
      ...DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.visibleItems,
    ]);
    baselineVisibleItems = DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.itemOrder.filter(
      (itemId) => kept.has(itemId)
    );
  }

  if (!settings) {
    return {
      inputMode: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.inputMode,
      assetTypeMode: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.assetTypeMode,
      defaultAssetType: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.defaultAssetType,
      itemOrder: [...DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.itemOrder],
      visibleItems: [...baselineVisibleItems],
      showManualFxRate: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.showManualFxRate,
      takeProfitUnit: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.takeProfitUnit,
      stopLossUnit: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.stopLossUnit,
    };
  }

  const savedOrder = uniqueTradeFormLayoutItems(settings.itemOrder);
  const savedOrderSet = new Set(savedOrder);
  const itemOrder = [
    ...savedOrder,
    ...DEFAULT_TRADE_FORM_LAYOUT_SETTINGS.itemOrder.filter(
      (itemId) => !savedOrderSet.has(itemId)
    ),
  ];

  const hasSavedVisibleItems = Array.isArray(settings.visibleItems);
  const savedVisible = uniqueTradeFormLayoutItems(settings.visibleItems);
  const visibleSet = new Set(
    hasSavedVisibleItems ? savedVisible : baselineVisibleItems
  );
  if (containsRetiredRealizedPnlPreview(settings.visibleItems)) {
    visibleSet.add('pnlPreview');
  }

  
  
  
  for (const itemId of baselineVisibleItems) {
    if (savedOrderSet.has(itemId)) continue;

    const splitSource = TRADE_FORM_LAYOUT_ITEM_SPLIT_SOURCES.get(itemId);
    if (splitSource && savedOrderSet.has(splitSource)) {
      
      
      if (visibleSet.has(splitSource)) {
        visibleSet.add(itemId);
      }
      continue;
    }

    visibleSet.add(itemId);
  }

  const inputMode = settings.inputMode === 'pnl-risk' ? 'pnl-risk' : 'prices';
  const resolvedVisibleItems = itemOrder.filter((itemId) =>
    visibleSet.has(itemId)
  );

  return {
    inputMode,
    assetTypeMode: settings.assetTypeMode === 'fixed' ? 'fixed' : 'show',
    defaultAssetType: resolveTradeFormDefaultAssetType(
      settings.defaultAssetType
    ),
    itemOrder,
    visibleItems:
      inputMode === 'pnl-risk'
        ? resolvedVisibleItems.filter((itemId) => itemId !== 'idealExits')
        : resolvedVisibleItems,
    showManualFxRate: settings.showManualFxRate === true,
    takeProfitUnit: settings.takeProfitUnit === 'size' ? 'size' : 'percent',
    stopLossUnit: settings.stopLossUnit === 'size' ? 'size' : 'percent',
  };
}

interface TradeSettings {
  
  autoOpenCreatedTrades: boolean;
  
  dateFormat: string;
  
  use24HourTime?: boolean;
  
  showSeconds?: boolean;
  
  favoriteAccounts?: string[];
  
  favoriteSymbol?: string;
  
  skipWeekends: boolean;
  
  weekStartDay?: WeekStartDay;
  
  useDirectPnLInput?: boolean;
  
  useDollarValueInput?: boolean;
  
  maeMfeInputMode?: MaeMfeInputMode;
  
  maeMfeDisplayUnit?: MaeMfeDisplayUnit;
  
  tradingDayCutoffTime?: string;
  
  tradingDayCutoffEndOfDayMigrationVersion?: string;
  
  breakEvenRangeMin?: number;
  
  breakEvenRangeMax?: number;
  
  breakEvenThresholdMode?: BreakEvenThresholdMode;
  
  breakEvenThresholdPercent?: number;
  
  includeUnrealizedPnLInCalculations?: boolean;
  
  defaultRiskAmount?: number;
  defaultRiskMode?: TradeRiskMode;
  defaultRiskPercent?: number;
  
  displayRMultiples?: boolean;
  
  hideDollarAmountsInRMode?: boolean;
  
  includeCopyAccountsInAllAccountsAnalytics?: boolean;
  
  analyticsDateBasis?: AnalyticsDateBasis;
  
  tradeFormLayout?: TradeFormLayoutSettings;
  
  canonicalExecutionMigrationVersion?: string;
  
  tradeReviewMarkdownMigrationVersion?: string;
  
  galleryFolders: string[];
  
  tradeReviewLayoutMigrationVersion?: string;
  tradeReviewQuestionStorageVersion?: string;
  
  manualTradeImportNudgeShown?: boolean;
}


interface DRCSettings {
  
  checklistItems: string[];
  
  reviewQuestions: string[];
  
  customTimeframes: string[];
  
  recurringGoals: string[];
  
  autoCreateDRCOnNavigation: boolean;
  
  sessionLogTags: SessionLogTagDefinition[];
  
  sessionLogAlertRule: SessionLogAlertRule;
}


export type WeekdayPerformanceMetric = 'net' | 'winRate' | 'trades';
export type PerformanceBreakdownMetric = 'net' | 'winRate';
export type PerformanceBreakdownViewMode = 'bestAndWorst' | 'best' | 'worst';

export interface DashboardSettings {
  
  expectancyBenchmarkR?: number | null;
  
  layouts: {
    
    [name: string]: {
      
      topSection: string[];
      
      bottomSection: {
        lg: Layout[]; 
        md: Layout[]; 
        sm: Layout[]; 
        xs?: Layout[]; 
        xxs?: Layout[]; 
      };
    };
  };
  
  activeLayout: string;
  
  weekdayPerformanceMetric?: WeekdayPerformanceMetric;
  
  tickerPerformanceMetric?: PerformanceBreakdownMetric;
  
  tickerPerformanceViewMode?: PerformanceBreakdownViewMode;
  
  setupPerformanceMetric?: PerformanceBreakdownMetric;
  
  setupPerformanceViewMode?: PerformanceBreakdownViewMode;
  
  tagPerformanceMetric?: PerformanceBreakdownMetric;
  
  tagPerformanceViewMode?: PerformanceBreakdownViewMode;
  
  ratingPerformanceMetric?: PerformanceBreakdownMetric;
  rollingStatsWindows?: RollingStatsWindows;
  rollingWinLossRatioPeriod?: RollingWinLossPeriod;
  rollingBiasWinRatePeriod?: RollingBiasPeriod;
  
  savedComparisons?: SavedDashboardComparison[];
  
  defaultFilters: FilterState;
}


export interface RecentItem {
  
  type: 'file' | 'view';
  
  title: string;
  
  path?: string;
  
  viewType?: string;
  
  icon?: string;
  
  openedAt: string;
}


export const QUICK_LINK_ACTIONS = [
  'addTrade',
  'openTradeLog',
  'openSetups',
  'openMistakes',
  'openTradingDashboard',
  'openAccountDashboard',
  'openTodaysDRC',
  'openWeeklyReview',
  'openMonthlyReview',
  'openCSVImport',
  'openQuickTradeImport',
  'syncTradesNow',
  'openLayoutBuilder',
  'openNavigationSidebar',
  'openSessionMode',
  'openHome',
  'openQuarterlyReview',
  'openYearlyReview',
  'openPositionSizeCalculator',
  'openEconomicCalendar',
  'openSettings',
] as const;

export type QuickLinkAction = (typeof QUICK_LINK_ACTIONS)[number];

export type EntityShortcutTarget =
  | { kind: 'account'; accountName: string }
  | { kind: 'setup'; setupId: string };


export interface EntityShortcut {
  id: string;
  target: EntityShortcutTarget;
  order: number;
}


export interface QuickLinkButton {
  
  id: string;
  
  label: string;
  
  icon: string;
  
  color: string;
  
  action: QuickLinkAction;
  
  visible: boolean;
  
  order: number;
}


export interface SidebarNavItem {
  id: string;
  label: string;
  icon: string;
  action: QuickLinkAction;
  section: 'overview' | 'reviews' | 'tools';
  visible: boolean;
  order: number;
}


type SidebarTabBehavior = 'newTab' | 'replaceActiveTab';


interface NavigationSettings {
  items: SidebarNavItem[];
  entityShortcuts: EntityShortcut[];
  tabBehavior: SidebarTabBehavior;
}

const DEFAULT_NAVIGATION_ITEMS: SidebarNavItem[] = [
  {
    id: 'nav-home',
    label: 'Home',
    icon: 'circle-dot-dashed',
    action: 'openHome',
    section: 'overview',
    visible: true,
    order: 0,
  },
  {
    id: 'nav-dashboard',
    label: 'Dashboard',
    icon: 'grip',
    action: 'openTradingDashboard',
    section: 'overview',
    visible: true,
    order: 1,
  },
  {
    id: 'nav-trade-log',
    label: 'Trade Log',
    icon: 'folder-tree',
    action: 'openTradeLog',
    section: 'overview',
    visible: true,
    order: 2,
  },
  {
    id: 'nav-setups',
    label: 'Setups',
    icon: 'flask-conical',
    action: 'openSetups',
    section: 'overview',
    visible: true,
    order: 3,
  },
  {
    id: 'nav-mistakes',
    label: 'Mistakes',
    icon: 'alert-triangle',
    action: 'openMistakes',
    section: 'overview',
    visible: true,
    order: 4,
  },
  {
    id: 'nav-account-dashboard',
    label: 'Accounts',
    icon: 'users',
    action: 'openAccountDashboard',
    section: 'overview',
    visible: true,
    order: 5,
  },
  {
    id: 'nav-drc',
    label: "Today's DRC",
    icon: 'calendar',
    action: 'openTodaysDRC',
    section: 'reviews',
    visible: true,
    order: 0,
  },
  {
    id: 'nav-weekly',
    label: "This Week's Review",
    icon: 'calendar-check',
    action: 'openWeeklyReview',
    section: 'reviews',
    visible: true,
    order: 1,
  },
  {
    id: 'nav-monthly',
    label: "This Month's Review",
    icon: 'calendar-range',
    action: 'openMonthlyReview',
    section: 'reviews',
    visible: true,
    order: 2,
  },
  {
    id: 'nav-quarterly',
    label: "This Quarter's Review",
    icon: 'calendar-search',
    action: 'openQuarterlyReview',
    section: 'reviews',
    visible: true,
    order: 3,
  },
  {
    id: 'nav-yearly',
    label: "This Year's Review",
    icon: 'calendar-heart',
    action: 'openYearlyReview',
    section: 'reviews',
    visible: true,
    order: 4,
  },
  {
    id: 'nav-add-trade',
    label: 'Add Trade',
    icon: 'plus-circle',
    action: 'addTrade',
    section: 'tools',
    visible: true,
    order: 0,
  },
  {
    id: 'nav-sync-trades',
    label: 'Sync Trades',
    icon: 'refresh-cw',
    action: 'syncTradesNow',
    section: 'tools',
    visible: true,
    order: 1,
  },
  {
    id: 'nav-layout-builder',
    label: 'Layout Builder',
    icon: 'lucide-blocks',
    action: 'openLayoutBuilder',
    section: 'tools',
    visible: true,
    order: 2,
  },
  {
    id: 'nav-quick-import',
    label: 'Quick Import',
    icon: 'zap',
    action: 'openQuickTradeImport',
    section: 'tools',
    visible: true,
    order: 3,
  },
  {
    id: 'nav-csv-import',
    label: 'Trade Import',
    icon: 'import',
    action: 'openCSVImport',
    section: 'tools',
    visible: true,
    order: 4,
  },
  {
    id: 'nav-position-size',
    label: 'Position Size Calculator',
    icon: 'calculator',
    action: 'openPositionSizeCalculator',
    section: 'tools',
    visible: true,
    order: 5,
  },
  {
    id: 'nav-session-mode',
    label: 'Session Mode',
    icon: 'radio',
    action: 'openSessionMode',
    section: 'tools',
    visible: true,
    order: 6,
  },
  {
    id: 'nav-economic-calendar',
    label: 'Economic Calendar',
    icon: 'calendar-range',
    action: 'openEconomicCalendar',
    section: 'tools',
    visible: true,
    order: 7,
  },
  {
    id: 'nav-settings',
    label: 'Settings',
    icon: 'settings',
    action: 'openSettings',
    section: 'tools',
    visible: true,
    order: 8,
  },
];

export function createDefaultNavigationSettings(): NavigationSettings {
  return {
    tabBehavior: 'replaceActiveTab',
    items: DEFAULT_NAVIGATION_ITEMS.map((item) => ({ ...item })),
    entityShortcuts: [],
  };
}


export type PositionSizeAssetType = 'stock' | 'futures' | 'forex';


interface PositionSizeDefaults {
  
  riskPercentage: number;
  
  accountBalance?: number;
  
  assetType?: PositionSizeAssetType;
  
  lastFuturesSymbol?: string;
  
  lastForexSymbol?: string;
}


export interface EmbeddedNoteConfig {
  
  filePath: string;
}


export type GoalType =
  | 'pnl'
  | 'tradesJournaled'
  | 'winRate'
  | 'profitFactor'
  | 'expectancy'
  | 'maxDrawdown';


export type GoalPeriod =
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'sessions'
  | 'lifetime';


export type GoalDirection = 'atLeast' | 'atMost';


export type HomePeriod =
  | 'week'
  | 'month'
  | 'quarter'
  | 'year'
  | 'lifetime'
  | 'custom';
export type HomeViewMode = 'overview' | 'dashboard';


export type HomeQuickLinksPosition = 'aboveWidgets' | 'belowWidgets';


export interface GoalConfig {
  
  type: GoalType;
  
  target: number;
  
  period: GoalPeriod;
  
  sessionCount?: number;
  
  direction?: GoalDirection;
  
  useRMultiples?: boolean;
  
  accountAware?: boolean;
  
  accountTargets?: Record<string, number>;
  
  accountTargetAccounts?: string[];
  
  createdAt: string;
}


export type TopBreakdownDimension =
  | 'setups'
  | 'assetTypes'
  | 'tags'
  | 'tickers';


export type TopBreakdownValueMode = 'currency' | 'percentage';


export interface TopBreakdownConfig {
  
  dimension: TopBreakdownDimension;
  
  valueMode: TopBreakdownValueMode;
  
  createdAt: string;
}


export type CurrentStreakKind =
  | 'trade-outcome'
  | 'trade-review'
  | 'drc-review'
  | 'weekly-review'
  | 'monthly-review';


export interface CurrentStreakConfig {
  kind: CurrentStreakKind;
  createdAt: string;
}


type AccountProgressWidgetMode = 'automatic' | 'selected';


export interface AccountProgressWidgetConfig {
  mode: AccountProgressWidgetMode;
  
  maxAccounts: number | null;
  
  accounts: string[];
}


export interface HomeSettings {
  
  layouts: {
    
    [name: string]: {
      
      lg: Layout[]; 
      md: Layout[]; 
      sm: Layout[]; 
      xs?: Layout[]; 
      xxs?: Layout[]; 
    };
  };
  
  activeLayout: string;
  
  filterRecentItemsToJournalit?: boolean;
  
  quickLinks?: QuickLinkButton[];
  
  entityShortcuts?: EntityShortcut[];
  
  quickLinksPosition?: HomeQuickLinksPosition;
  
  activeWidgets?: string[];
  
  embeddedNotes?: Record<string, EmbeddedNoteConfig>;
  
  positionSizeDefaults?: PositionSizeDefaults;
  
  goals?: Record<string, GoalConfig>;
  
  topBreakdowns?: Record<string, TopBreakdownConfig>;
  
  streaks?: Record<string, CurrentStreakConfig>;
  
  accountProgress?: Record<string, AccountProgressWidgetConfig>;
  
  backgroundImagePath?: string;
  
  widgetOpacityLight?: number;
  widgetOpacityDark?: number;
  
  showBackgroundInDashboard?: boolean;
}


export interface AccountMetadata {
  
  name: string;
  
  accountType: AccountType | string;
  
  createdDate: Date;
  
  initialBalance: number;
  
  drawdownType: DrawdownType;
  
  drawdownAmount: number;
  
  hasProfitTarget: boolean;
  
  profitTarget: number;
  
  profitTargetType: ProfitTargetType;
  
  profitTargetDate?: Date;
  
  monthlyCost: number;
  
  liveBalanceAdjustment?: number;
  
  manualTransactions?: AccountTransaction[];
  
  manualDrawdownSnapshots?: ManualDrawdownSnapshot[];
  
  lastUpdated: Date;
  
  currency?: CurrencyCode;
  
  copyTradingPeriods?: CopyTradingPeriod[];
  
  propChallenge?: PropChallengeConfig;
  
  propChallengeQuarantine?: unknown;
  
  mergedInto?: string;
}

export interface CopyTradingPeriod {
  
  baseAccount: string;
  
  multiplier: number;
  
  startDate: Date;
  
  endDate?: Date;
}


export interface AccountSettings {
  
  defaultAccountType: AccountType;
  
  defaultDrawdownType: DrawdownType;
  
  defaultDrawdownAmount: number;
  
  showBalanceInDashboard: boolean;
  
  excludedAccountTypes: string[];
  
  includeWithdrawalsFromExcluded: Record<string, boolean>;
  
  accountTypeOrder?: string[];
  
  challengeStageAccountTypes?: Partial<Record<PropChallengeStage, string>>;
  
  accountMetadata?: Record<string, AccountMetadata>;
  
  agentAccountIds?: Record<string, string>;
  
  accountMerges?: Record<string, AccountMergeRecord>;
  
  legacyChallengeOnboarding?: LegacyChallengeOnboardingState;
}


export type LegacyChallengeOnboardingStatus =
  | 'pending'
  | 'completed'
  | 'skipped';

interface LegacyChallengeOnboardingState {
  status: LegacyChallengeOnboardingStatus;
  
  detectedAt: string;
  
  fromVersion: string;
}


export interface BackendIntegrationSettings {
  
  serverUrl?: string;
  
  syncEnabled: boolean;
  
  userId: string;
  
  authenticatedAccountId?: string;
  
  lastSyncTime?: string;
  
  syncCount?: number;
  
  vaultPath?: string;
  
  showSyncNotifications: boolean;
  
  showNewTradeNotifications: boolean;
  
  lastSeenVersion?: string;
  
  dismissedVersion?: string;
  
  lastAvailableUpdateCheckAt?: string;
  
  lastAvailableUpdateAttemptAt?: string;
  
  lastKnownAvailableVersion?: string;
  
  dismissedAvailableVersion?: string;
  showUpdateNotifications?: boolean;
  
  showAvailableUpdateNotifications?: boolean;
  showAnnouncements?: boolean;
  seenAnnouncementIds?: string[];
  
  tradeSyncMapping?: { [tradeId: number]: string };
  
  accountMapping?: { [accountId: string]: string };
  
  ftpUsername?: string;
  
  ftpUserId?: number;
  
  ftpPassword?: string;
  
  vaultIdentifier?: string;
  
  canonicalProjectionMigrationVersion?: number;
  
  canonicalProjectionCustomFieldKeyMigrations?: Array<{
    fieldId: string;
    sourceKey: string;
    targetKey: string;
  }>;
  
  pendingTradeImportProjectionAcks?: Array<{
    ownerUserId?: string;
    vaultId: string;
    deviceId?: string;
    pluginVersion?: string;
    clientOperationId?: string;
    diagnosticSyncRunId?: string;
    diagnosticProvider?: BrokerSyncProviderId;
    results: Array<{
      tradeId: string;
      backendTradeVersion: number;
      filePath?: string;
      status:
        | 'pending'
        | 'synced'
        | 'failed'
        | 'conflict'
        | 'local_deleted'
        | 'needs_rewrite';
      errorCode?: string;
    }>;
  }>;
  
  pendingTradeProjectionAckRecoveryByOwner?: Record<
    string,
    {
      nextAttemptAt?: string;
      blockedBy?: 'authentication' | 'entitlement';
    }
  >;

  
  pendingCanonicalProjectionMigrationAcks?: Array<{
    tradeId: string;
    backendTradeVersion: number;
    filePath?: string;
    status: 'conflict';
    errorCode: 'duplicate_canonical_projection';
  }>;

  
  pendingHyperliquidClientDiagnostics?: BrokerClientDiagnosticBatch<'hyperliquid-client-diagnostics-v2'>[];

  
  pendingTradovateClientDiagnostics?: Array<{
    ownerUserId: string;
    schemaVersion: 'tradovate-client-diagnostics-v2';
    pluginVersion: string;
    vaultId: string;
    deviceId?: string;
    jobId?: string;
    operationId: string;
    connectionId?: string;
    syncRunId?: string;
    events: Array<{
      eventType:
        | 'sync_requested'
        | 'job_poll_started'
        | 'job_poll_completed'
        | 'projection_inventory_loaded'
        | 'account_mapping_missing'
        | 'projection_write_failed'
        | 'projection_ack_queued';
      occurredAt: string;
      errorCode?:
        | 'broker_job_failed'
        | 'broker_job_cancelled'
        | 'job_poll_request_failed'
        | 'local_account_mapping_missing'
        | 'obsidian_write_timeout'
        | 'blocked_by_obsidian_write_timeout'
        | 'obsidian_write_failed'
        | 'trade_cache_lookup_failed';
      count?: number;
    }>;
  }>;
  
  localDeletedCanonicalTradeIds?: string[];
  
  canonicalTradeProjectionOwners?: Record<string, string>;
  
  restoringCanonicalTradeIds?: string[];
  
  serverDeletedTradesCursorByOwner?: Record<string, number>;
  
  secretStorageNamespace?: string;

  
  
  authToken?: string;
  
  refreshToken?: string;
  
  accessTokenExpiresAt?: string;
  
  authSessionId?: string;
  
  userEmail?: string;
  
  subscriptionTier?: 'free' | 'premium';
  
  propFirmProfileCatalogCache?: PropFirmProfileCatalogCache;
  
  propFirmIndexCache?: PropFirmIndexCache;
}

export function createDefaultBackendIntegrationSettings(): BackendIntegrationSettings {
  return {
    syncEnabled: false,
    userId: '',
    showSyncNotifications: true,
    showNewTradeNotifications: true,
    showUpdateNotifications: true,
    showAvailableUpdateNotifications: true,
    showAnnouncements: true,
    seenAnnouncementIds: [],
  };
}


export interface AccountInfo {
  accountId: string;
  displayName: string;
  brokerName?: string;
  firstSeen?: string;
  lastSeen?: string;
  status?: 'active' | 'ignored';
  ignoredAt?: string;
}


export interface SymbolMapping {
  importedSymbol: string; 
  baseSymbol: string; 
  autoDetected: boolean; 
  confirmedByUser?: boolean; 
  dateCreated: string; 
}


type StaticTradeLogColumnId =
  
  | 'select'
  | 'image'
  | 'account'
  | 'ticker'
  | 'exchange'
  | 'status'
  | 'direction'
  
  | 'date'
  | 'entryTime'
  | 'exitDate'
  | 'exitTime'
  | 'duration'
  | 'expirationDate'
  | 'daysToExpiry'
  
  | 'entryPrice'
  | 'exitPrice'
  | 'priceMove'
  | 'stopLoss'
  
  | 'slDistanceDollar'
  | 'slDistancePercent'
  | 'riskAmount'
  | 'rMultiple'
  | 'maxR'
  | 'maePrice'
  | 'mfePrice'
  | 'mae'
  | 'mfe'
  | 'maePercent'
  | 'mfePercent'
  
  | 'positionSize'
  | 'positionValue'
  | 'fees'
  | 'dividends'
  | 'pnl'
  | 'returnPercent'
  
  | 'setups'
  | 'mistakes'
  | 'tags'
  | 'reviewed'
  | 'tradeRating'
  | 'marketBias'
  | 'thesis'
  | 'mtComment';

export type CustomTradeLogColumnId = `cf:${string}`;

export type TradeLogColumnId = StaticTradeLogColumnId | CustomTradeLogColumnId;


export interface TradeLogSettings {
  
  columnVisibility: Partial<Record<TradeLogColumnId, boolean>>;
  
  columnOrder: TradeLogColumnId[];
  
  columnWidths: Partial<Record<TradeLogColumnId, number>>;
  
  expandedMode?: boolean;
}


export const CURRENT_BUILT_IN_REVIEW_LAYOUT_EDITION = 2;

export function resolveBuiltInReviewLayoutEdition(
  saved: unknown,
  existingInstall: boolean
): number {
  if (
    typeof saved === 'number' &&
    Number.isInteger(saved) &&
    saved >= 1 &&
    saved <= CURRENT_BUILT_IN_REVIEW_LAYOUT_EDITION
  ) {
    return saved;
  }
  return existingInstall ? 1 : CURRENT_BUILT_IN_REVIEW_LAYOUT_EDITION;
}

export function getBuiltInReviewLayoutEdition(
  settings: Pick<JournalitSettings, 'reviewV2'>
): number {
  return (
    settings.reviewV2?.builtInLayoutEdition ??
    CURRENT_BUILT_IN_REVIEW_LAYOUT_EDITION
  );
}

interface ReviewV2Settings {
  
  openNoteLinksInNewTab?: boolean;
  builtInLayoutEdition?: number;
  
  customWidgetTypes: CustomWidgetType[];
  
  templates?: ReviewTemplate[];
  
  tradeTemplates?: TradeTemplate[];
}

interface AgentInstallationSettings {
  deviceId: string;
  vaultId: string;
  installationId: string;
}

interface AgentAccessSettings {
  enabled: boolean;
  
  fullAccess: boolean;
  
  installation?: AgentInstallationSettings;
}


export interface TemplatesSettings {
  
  defaultTrade: string;
  
  defaultDrc: string;
  
  defaultWeekly: string;
  
  defaultMonthly: string;
  
  defaultQuarterly: string;
  
  defaultYearly: string;
}


export interface PersistedViewFilters {
  
  dashboard: FilterState;
  
  tradelog: TradeLogFilters;
  
  reviews: UnifiedFilters;
}

export type EconomicCalendarImpact = 'none' | 'low' | 'medium' | 'high';


export const ECONOMIC_CALENDAR_IMPACTS: EconomicCalendarImpact[] = [
  'none',
  'low',
  'medium',
  'high',
];


export const ECONOMIC_CALENDAR_IMPACTS_DISPLAY_ORDER: EconomicCalendarImpact[] =
  [...ECONOMIC_CALENDAR_IMPACTS].reverse();


export interface EconomicCalendarViewFilters {
  currencies: string[];
  impacts: EconomicCalendarImpact[];
}

export interface EconomicCalendarImpactOverride {
  source: string;
  event: string;
  currency: string;
  impact: EconomicCalendarImpact;
}

export interface EconomicCalendarSettings {
  
  defaultCurrencies: string[];
  
  impacts: EconomicCalendarImpact[];
  
  includeHolidays: boolean;
  
  autoImport: boolean;
  impactOverrides: EconomicCalendarImpactOverride[];
}

export function createDefaultEconomicCalendarSettings(): EconomicCalendarSettings {
  return {
    defaultCurrencies: [],
    impacts: ['low', 'medium', 'high'],
    includeHolidays: true,
    autoImport: false,
    impactOverrides: [],
  };
}

export const DEFAULT_ECONOMIC_CALENDAR_SETTINGS: EconomicCalendarSettings =
  createDefaultEconomicCalendarSettings();

export const CURRENT_SETTINGS_SCHEMA_VERSION = 4;


export interface JournalitSettings {
  
  personalPropFirmProfiles?: PersonalPropFirmProfile[];
  
  personalPropFirmProfilesQuarantine?: unknown;
  
  settingsSchemaVersion: number;
  
  general?: GeneralSettings;
  
  trade: TradeSettings;
  
  display?: DisplaySettings;
  
  reviewV2?: ReviewV2Settings;
  
  templates?: TemplatesSettings;
  
  drc: DRCSettings;
  sessionMode: SessionModeSettings;
  
  weekly: WeeklyReviewSettings;
  
  monthly?: MonthlyReviewSettings;
  
  quarterly?: QuarterlyReviewSettings;
  
  yearly?: YearlyReviewSettings;
  
  reviews?: ReviewsSettings;
  
  dashboard?: DashboardSettings;
  
  home?: HomeSettings;
  
  customOptions?: CustomOptionsData;
  
  customTradeFields?: CustomFieldsData;
  
  customFieldOptions?: CustomFieldOptionsStorage;
  
  customReviewFields?: CustomReviewFieldsData;
  
  customReviewFieldOptions?: CustomFieldOptionsStorage;
  
  account?: AccountSettings;

  
  agentAccess: AgentAccessSettings;

  
  backendIntegration?: BackendIntegrationSettings;
  
  csvTemplates?: LocalCSVTemplate[];
  
  csvHiddenBrokers?: string[];
  
  csvFavoriteBroker?: string;
  
  csvFavoriteAccount?: string;
  
  csvFavoriteTemplateId?: string;
  
  csvLastAssetType?: Record<string, string>;
  
  csvImportDestinations?: Record<string, TradeImportDestination>;
  
  initializedOptionTypes?: string[];
  
  symbolMappings?: SymbolMapping[];
  
  navigation?: NavigationSettings;
  
  economicCalendar?: EconomicCalendarSettings;
  
  copyTradeAdjustments?: Record<
    string,
    Record<string, { pnlAdjustment: number; note?: string }>
  >;
  

  [key: string]: unknown;
}

export const DEFAULT_DASHBOARD_LAYOUT: DashboardSettings['layouts'][string] = {
  topSection: [
    'netPnL',
    'winRate',
    'numTrades',
    'maxDrawdown',
    'profitFactor',
    'sharpeRatio',
    'expectancy',
    'bestDay',
  ],
  bottomSection: {
    lg: [
      { i: 'pnlChart', x: 0, y: 0, w: 12, h: 8 },
      { i: 'performanceCalendar', x: 12, y: 0, w: 12, h: 8 },
      { i: 'recentTrades', x: 16, y: 8, w: 8, h: 6 },
      { i: 'longPnLChart', x: 0, y: 8, w: 8, h: 6 },
      { i: 'shortPnLChart', x: 8, y: 8, w: 8, h: 6 },
    ],
    md: [
      { i: 'pnlChart', x: 0, y: 0, w: 6, h: 8 },
      { i: 'performanceCalendar', x: 6, y: 0, w: 6, h: 8 },
      { i: 'recentTrades', x: 0, y: 14, w: 12, h: 4 },
      { i: 'longPnLChart', x: 0, y: 8, w: 6, h: 6 },
      { i: 'shortPnLChart', x: 6, y: 8, w: 6, h: 6 },
    ],
    sm: [
      { i: 'pnlChart', x: 0, y: 0, w: 4, h: 8 },
      { i: 'performanceCalendar', x: 4, y: 0, w: 4, h: 8 },
      { i: 'recentTrades', x: 0, y: 14, w: 8, h: 4 },
      { i: 'longPnLChart', x: 0, y: 8, w: 4, h: 6 },
      { i: 'shortPnLChart', x: 4, y: 8, w: 4, h: 6 },
    ],
    xs: [
      { i: 'pnlChart', x: 0, y: 0, w: 4, h: 6 },
      { i: 'performanceCalendar', x: 0, y: 6, w: 4, h: 6 },
      { i: 'recentTrades', x: 0, y: 12, w: 4, h: 4 },
      { i: 'longPnLChart', x: 0, y: 16, w: 4, h: 6 },
      { i: 'shortPnLChart', x: 0, y: 22, w: 4, h: 6 },
    ],
    xxs: [
      { i: 'pnlChart', x: 0, y: 0, w: 2, h: 6 },
      { i: 'performanceCalendar', x: 0, y: 6, w: 2, h: 6 },
      { i: 'recentTrades', x: 0, y: 12, w: 2, h: 4 },
      { i: 'longPnLChart', x: 0, y: 16, w: 2, h: 6 },
      { i: 'shortPnLChart', x: 0, y: 22, w: 2, h: 6 },
    ],
  },
};


export const DEFAULT_SETTINGS: JournalitSettings = {
  settingsSchemaVersion: CURRENT_SETTINGS_SCHEMA_VERSION,
  general: {
    currency: CurrencyCode.USD, 
    displayName: '',
    homeStartupBehavior: 'always',
    accentColorSource: 'journalit',
    onboardingCompleted: false,
    journalFolderPath: '', 
    debugLogging: false,
  },
  display: {
    privacyMode: false,
    privacyMask: DEFAULT_PRIVACY_MASK,
    hideDollarAmountsInShares: false,
    verifiedShareMarks: true,
  },
  trade: {
    autoOpenCreatedTrades: true,
    dateFormat: 'DDMMYY',
    use24HourTime: false, 
    showSeconds: false,
    favoriteAccounts: [],
    favoriteSymbol: '',
    skipWeekends: true,
    weekStartDay: 'monday',
    useDirectPnLInput: false, 
    useDollarValueInput: false, 
    maeMfeInputMode: 'dollar', 
    maeMfeDisplayUnit: 'dollar',
    tradingDayCutoffTime: DEFAULT_TRADING_DAY_CUTOFF_TIME, 
    tradingDayCutoffEndOfDayMigrationVersion:
      TRADING_DAY_CUTOFF_END_OF_DAY_MIGRATION_VERSION,
    breakEvenRangeMin: 0, 
    breakEvenRangeMax: 0, 
    breakEvenThresholdMode: 'fixed',
    breakEvenThresholdPercent: 0.05,
    includeUnrealizedPnLInCalculations: false, 
    defaultRiskAmount: 0,
    defaultRiskMode: 'fixed',
    defaultRiskPercent: 1,
    displayRMultiples: false,
    hideDollarAmountsInRMode: false,
    includeCopyAccountsInAllAccountsAnalytics: false,
    analyticsDateBasis: 'entry',
    tradeFormLayout: DEFAULT_TRADE_FORM_LAYOUT_SETTINGS,
    galleryFolders: [],
  },
  reviewV2: {
    openNoteLinksInNewTab: true,
    builtInLayoutEdition: CURRENT_BUILT_IN_REVIEW_LAYOUT_EDITION,
    customWidgetTypes: [],
    templates: [],
    tradeTemplates: [],
  },
  templates: {
    defaultTrade: 'builtin-trade-standard',
    defaultDrc: 'builtin-drc-standard',
    defaultWeekly: 'builtin-weekly-standard',
    defaultMonthly: 'builtin-monthly-standard',
    defaultQuarterly: 'builtin-quarterly-standard',
    defaultYearly: 'builtin-yearly-standard',
  },
  reviews: {
    globalAutoCreate: true,
    openLocation: 'tab',
  },
  customOptions: DEFAULT_OPTIONS_DATA, 
  customTradeFields: DEFAULT_CUSTOM_FIELDS_DATA, 
  customFieldOptions: {}, 
  customReviewFields: DEFAULT_CUSTOM_REVIEW_FIELDS_DATA, 
  customReviewFieldOptions: {}, 
  weekly: {
    reviewQuestions: [
      'What worked well this week?',
      "What didn't work this week?",
      'Which setups were most profitable?',
      'What mistakes cost me the most money?',
      'What could I improve for next week?',
    ],
    customTimeframes: ['Monthly', 'Weekly', 'Daily'],
    recurringGoals: [],
    checklistItems: [
      'Check ForexFactory news',
      'Build weekly plan',
      'Prepare HTF narrative',
    ],
    autoCreateWeeklyReviewOnNavigation: true, 
  },
  monthly: {
    reviewQuestions: [
      'What were the key lessons from this month?',
      'Which strategies performed best?',
      'What patterns do I notice in my trading?',
      'What are my goals for next month?',
      'How can I improve my risk management?',
    ],
    customTimeframes: ['Quarterly', 'Monthly', 'Weekly'],
    autoCreateMonthlyReviewOnNavigation: true, 
  },
  quarterly: {
    reviewQuestions: [
      'What were the major wins and losses this quarter?',
      'Which trading strategies performed best over the quarter?',
      'What market conditions did I handle well or poorly?',
      'What are my goals for next quarter?',
      'How has my trading evolved compared to previous quarters?',
    ],
    customTimeframes: ['Yearly', 'Quarterly', 'Monthly'],
    autoCreateQuarterlyReviewOnNavigation: true, 
  },
  yearly: {
    reviewQuestions: [
      'What were my biggest wins and losses this year?',
      'Which trading strategies performed best over the year?',
      'How did I handle different market conditions throughout the year?',
      'What are my goals for next year?',
      'How has my trading evolved compared to previous years?',
      'What key lessons did I learn this year?',
    ],
    customTimeframes: ['Yearly', 'Quarterly', 'Monthly'],
    autoCreateYearlyReviewOnNavigation: true, 
  },
  drc: {
    checklistItems: [
      'Review market conditions',
      'Check economic calendar',
      'Set risk limits for the day',
      "Review previous day's trades",
    ],
    reviewQuestions: [
      'What did I do well today?',
      'What could I improve on?',
      'What will I focus on for the next session?',
    ],
    
    customTimeframes: ['Daily', '4H', '1H', '30M'],
    recurringGoals: [],
    autoCreateDRCOnNavigation: true, 
    sessionLogTags: DEFAULT_SESSION_LOG_TAGS,
    sessionLogAlertRule: DEFAULT_SESSION_LOG_ALERT_RULE,
  },
  sessionMode: DEFAULT_SESSION_MODE_SETTINGS,
  dashboard: {
    expectancyBenchmarkR: null,
    layouts: {
      Default: DEFAULT_DASHBOARD_LAYOUT,
    },
    activeLayout: 'Default',
    weekdayPerformanceMetric: 'net',
    tickerPerformanceMetric: 'net',
    tickerPerformanceViewMode: 'bestAndWorst',
    setupPerformanceMetric: 'net',
    setupPerformanceViewMode: 'bestAndWorst',
    tagPerformanceMetric: 'net',
    tagPerformanceViewMode: 'bestAndWorst',
    ratingPerformanceMetric: 'net',
    defaultFilters: {
      dateRange: [null, null],
      accounts: [],
      accountPhases: [],
      tickers: [],
      setups: [],
      tags: [],
      mistakes: [],
      tradeTypes: [],
      statuses: [],
      reviewStatus: [],
      ratings: [],
      directions: [],
      marketBias: [],
      customFieldFilters: {},
      exclusions: createFilterExclusions(),
      matchModes: createFilterMatchModes(),
    },
  },
  home: {
    layouts: {
      Default: createDefaultHomeLayout(),
    },
    activeLayout: 'Default',
    entityShortcuts: [],
    quickLinks: [
      {
        id: 'add-trade',
        label: 'Add Trade',
        icon: 'plus-circle',
        color: 'var(--interactive-accent)',
        action: 'addTrade',
        visible: true,
        order: 0,
      },
      {
        id: 'sync-trades',
        label: 'Sync Trades',
        icon: 'refresh-cw',
        color: 'var(--interactive-accent)',
        action: 'syncTradesNow',
        visible: true,
        order: 1,
      },
      {
        id: 'trade-log',
        label: 'Trade Log',
        icon: 'folder-tree',
        color: 'var(--text-accent)',
        action: 'openTradeLog',
        visible: true,
        order: 2,
      },
      {
        id: 'setups',
        label: 'Setups',
        icon: 'flask-conical',
        color: 'var(--text-accent)',
        action: 'openSetups',
        visible: true,
        order: 3,
      },
      {
        id: 'mistakes',
        label: 'Mistakes',
        icon: 'alert-triangle',
        color: 'var(--text-accent)',
        action: 'openMistakes',
        visible: false,
        order: 4,
      },
      {
        id: 'trading-dashboard',
        label: 'Dashboard',
        icon: 'grip',
        color: 'var(--text-accent)',
        action: 'openTradingDashboard',
        visible: true,
        order: 4,
      },
      {
        id: 'account-dashboard',
        label: 'Accounts',
        icon: 'users',
        color: 'var(--text-accent)',
        action: 'openAccountDashboard',
        visible: true,
        order: 5,
      },
      {
        id: 'todays-drc',
        label: "Today's DRC",
        icon: 'calendar',
        color: 'var(--text-accent)',
        action: 'openTodaysDRC',
        visible: true,
        order: 1,
      },
      {
        id: 'weekly-review',
        label: 'This Week Review',
        icon: 'calendar-check',
        color: 'var(--text-accent)',
        action: 'openWeeklyReview',
        visible: false,
        order: 6,
      },
      {
        id: 'monthly-review',
        label: 'This Month Review',
        icon: 'calendar-range',
        color: 'var(--text-accent)',
        action: 'openMonthlyReview',
        visible: false,
        order: 7,
      },
      {
        id: 'quarterly-review',
        label: 'This Quarter Review',
        icon: 'calendar-search',
        color: 'var(--text-accent)',
        action: 'openQuarterlyReview',
        visible: false,
        order: 8,
      },
      {
        id: 'yearly-review',
        label: 'This Year Review',
        icon: 'calendar-heart',
        color: 'var(--text-accent)',
        action: 'openYearlyReview',
        visible: false,
        order: 9,
      },
      {
        id: 'csv-import',
        label: 'Trade Import',
        icon: 'import',
        color: 'var(--text-accent)',
        action: 'openCSVImport',
        visible: true,
        order: 10,
      },
      {
        id: 'quick-import',
        label: 'Quick Import',
        icon: 'zap',
        color: 'var(--text-accent)',
        action: 'openQuickTradeImport',
        visible: false,
        order: 11,
      },
      {
        id: 'layout-builder',
        label: 'Layout Builder',
        icon: 'lucide-blocks',
        color: 'var(--text-accent)',
        action: 'openLayoutBuilder',
        visible: true,
        order: 12,
      },
      {
        id: 'navigation-sidebar',
        label: 'Navigation Sidebar',
        icon: 'panel-left-open',
        color: 'var(--text-accent)',
        action: 'openNavigationSidebar',
        visible: false,
        order: 13,
      },
      {
        id: 'session-mode',
        label: 'Session Mode',
        icon: 'radio',
        color: 'var(--text-accent)',
        action: 'openSessionMode',
        visible: true,
        order: 14,
      },
      {
        
        
        id: 'economic-calendar',
        label: 'Economic Calendar',
        icon: 'calendar-range',
        color: 'var(--text-accent)',
        action: 'openEconomicCalendar',
        visible: false,
        order: 15,
      },
    ],
    quickLinksPosition: 'belowWidgets',
    activeWidgets: [...DEFAULT_HOME_WIDGETS],
    embeddedNotes: {},
    goals: {},
    topBreakdowns: {},
    streaks: {},
    positionSizeDefaults: {
      riskPercentage: 1,
      accountBalance: undefined,
      assetType: 'stock',
      lastFuturesSymbol: 'ES',
      lastForexSymbol: 'EURUSD',
    },
    backgroundImagePath: '',
    widgetOpacityLight: DEFAULT_HOME_WIDGET_OPACITY,
    widgetOpacityDark: DEFAULT_HOME_WIDGET_OPACITY,
    showBackgroundInDashboard: false,
  },
  account: {
    defaultAccountType: AccountType.DEMO,
    defaultDrawdownType: DrawdownType.NONE,
    defaultDrawdownAmount: 0,
    showBalanceInDashboard: true,
    excludedAccountTypes: ['archived'],
    includeWithdrawalsFromExcluded: { archived: true, demo: false },
    accountTypeOrder: ['funded', 'evaluation', 'demo', 'archived'],
    challengeStageAccountTypes: DEFAULT_CHALLENGE_STAGE_ACCOUNT_TYPES,
    accountMetadata: {},
    agentAccountIds: {},
  },

  agentAccess: {
    enabled: false,
    fullAccess: false,
  },

  copyTradeAdjustments: {},
  backendIntegration: {
    serverUrl: 'https://api.journalit.co', 
    syncEnabled: false,
    userId: '', 
    showSyncNotifications: true,
    showNewTradeNotifications: true,
    showUpdateNotifications: true,
    showAvailableUpdateNotifications: true,
    showAnnouncements: true,
    seenAnnouncementIds: [],
    lastSeenVersion: '',
    dismissedVersion: '',
    lastAvailableUpdateCheckAt: '',
    lastAvailableUpdateAttemptAt: '',
    lastKnownAvailableVersion: '',
    dismissedAvailableVersion: '',
    
    userEmail: '',
    subscriptionTier: 'free',
  },
  csvTemplates: [],
  csvHiddenBrokers: [],
  csvFavoriteBroker: undefined,
  csvFavoriteAccount: undefined,
  csvFavoriteTemplateId: undefined,
  csvLastAssetType: {},
  csvImportDestinations: {},
  initializedOptionTypes: [],
  symbolMappings: [],
  navigation: createDefaultNavigationSettings(),
  economicCalendar: createDefaultEconomicCalendarSettings(),
};

export {};
