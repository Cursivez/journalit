


export interface ReviewTemplate {
  id: string;
  name: string;
  type: 'drc' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  version: number;
  createdAt: string;
  updatedAt: string;
  isBuiltIn: boolean;
  widgets: WidgetPlacement[];
}


export interface WidgetPlacement {
  type: string;
  id?: string;
  locked?: boolean;
  config?: Record<string, unknown>;
}


export interface TradeTemplate {
  id: string;
  name: string;
  type: 'trade';
  version: number;
  createdAt: string;
  updatedAt: string;
  isBuiltIn: boolean;

  sectionOrder?: TradeNoteSectionId[];
  assetDefaults?: Partial<
    Record<
      TradeTemplateAssetType,
      {
        sectionOrder?: TradeNoteSectionId[];
        sections?: Partial<TradeTemplate['sections']>;
      }
    >
  >;
  
  noteSections?: TradeNoteBodySection[];
  assetOverrides?: Partial<
    Record<
      TradeTemplateAssetType,
      {
        sectionOrder?: TradeNoteSectionId[];
        sections?: Partial<TradeTemplate['sections']>;
      }
    >
  >;

  sections: {
    header: { show: true };
    navigation: { show: boolean };
    images: {
      show: boolean;
      
      layout?: TradeImageLayout;
    };
    metadata: {
      show: boolean;
      showAccounts: boolean;
      showSetups: boolean;
      showMistakes: boolean;
      showTags: boolean;
      showCustomFields?: boolean;
      showPlan?: boolean;
    };
    details: {
      show: boolean;
      showThesis: boolean;
      metrics: TradeMetricType[];
    };
    reviewButton: {
      show: boolean;
    };
    missedReason?: {
      show: boolean;
    };
    planVsExecution?: {
      show: boolean;
    };
    
    rating?: {
      show: boolean;
    };
  };

  display: {
    pnlFormat: 'currency' | 'rMultiple' | 'percentage' | 'both';
    showOpenBadge: boolean;
    showMissedBadge: boolean;
    showBacktestBadge: boolean;
  };
}
export type TradeImageLayout = 'carousel' | 'stacked';

export type TradeNoteBodySection =
  | { id: string; type: 'header'; level: number; text: string }
  | { id: string; type: 'zone'; text: string };

export type TradeNoteSectionId =
  | 'navigation'
  | 'images'
  | 'metrics'
  | 'planVsExecution'
  | 'thesis'
  | 'missedReason'
  | 'metadata'
  | 'reviewButton';

const DEFAULT_TRADE_NOTE_SECTION_ORDER: readonly TradeNoteSectionId[] = [
  'images',
  'metrics',
  'planVsExecution',
  'thesis',
  'missedReason',
  'metadata',
  'reviewButton',
];

export function normalizeTradeNoteSectionOrder(
  order: readonly TradeNoteSectionId[] | undefined
): TradeNoteSectionId[] {
  const configured: readonly unknown[] = Array.isArray(order) ? order : [];
  const result: TradeNoteSectionId[] = [];
  for (const sectionId of DEFAULT_TRADE_NOTE_SECTION_ORDER) {
    if (configured.includes(sectionId)) result.push(sectionId);
  }
  result.sort((a, b) => configured.indexOf(a) - configured.indexOf(b));
  DEFAULT_TRADE_NOTE_SECTION_ORDER.forEach((sectionId, index) => {
    if (result.includes(sectionId)) return;
    const previous = DEFAULT_TRADE_NOTE_SECTION_ORDER[index - 1];
    result.splice(previous ? result.indexOf(previous) + 1 : 0, 0, sectionId);
  });
  return result;
}

export type TradeTemplateAssetType =
  | 'stock'
  | 'options'
  | 'futures'
  | 'forex'
  | 'crypto'
  | 'cfd';


export type TradeMetricType =
  | 'entry'
  | 'exit'
  | 'size'
  | 'duration'
  | 'stopLoss'
  | 'takeProfit'
  | 'executionSummary'
  | 'pnl'
  | 'rMultiple'
  | 'costs';


export interface CustomWidgetType {
  id: string;
  name: string;

  dataSource: {
    type: 'frontmatter' | 'query' | 'static';
    field?: string;
    query?: {
      entity: 'trades' | 'drcs' | 'weekly' | 'accounts';
      filters?: QueryFilter[];
    };
  };

  dateFilter?: {
    type: 'inherit' | 'relative' | 'custom';
    relative?: 'this-week' | 'last-week' | 'this-month' | 'last-month';
  };

  displayType: 'text' | 'list' | 'table' | 'chart' | 'stat-card';
  displayConfig?: {
    style?: 'bullet' | 'checkbox' | 'numbered';
    columns?: string[];
    chartType?: 'line' | 'bar' | 'pie' | 'histogram' | 'area';
    stats?: StatType[];
  };
}


interface QueryFilter {
  field: string;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'contains';
  value: unknown;
}


type StatType = 'pnl' | 'winRate' | 'tradeCount' | 'avgR' | 'profitFactor';


export const DEMON_TRACKER_TRACKING_METHODS = [
  'trade-occurrences',
  'trading-days',
  'daily-review-entries',
] as const;
export type DemonTrackerTrackingMethod =
  (typeof DEMON_TRACKER_TRACKING_METHODS)[number];
export const DEFAULT_DEMON_TRACKER_TRACKING_METHOD: DemonTrackerTrackingMethod =
  'trade-occurrences';
const DEMON_TRACKER_TRACKING_METHOD_SET: ReadonlySet<string> = new Set(
  DEMON_TRACKER_TRACKING_METHODS
);

export function isDemonTrackerTrackingMethod(
  value: unknown
): value is DemonTrackerTrackingMethod {
  return (
    typeof value === 'string' && DEMON_TRACKER_TRACKING_METHOD_SET.has(value)
  );
}

export const DEMON_TRACKER_STOP_THRESHOLDS = [2, 3, 4, 5, 6, 7, 8, 9] as const;
export type DemonTrackerStopThreshold =
  (typeof DEMON_TRACKER_STOP_THRESHOLDS)[number];
export const DEFAULT_DEMON_TRACKER_STOP_THRESHOLD: DemonTrackerStopThreshold = 6;
const DEMON_TRACKER_STOP_THRESHOLD_SET: ReadonlySet<number> = new Set(
  DEMON_TRACKER_STOP_THRESHOLDS
);

export function isDemonTrackerStopThreshold(
  value: unknown
): value is DemonTrackerStopThreshold {
  return (
    typeof value === 'number' && DEMON_TRACKER_STOP_THRESHOLD_SET.has(value)
  );
}


export interface DemonTrackerWidgetConfig {
  trackingMethod?: DemonTrackerTrackingMethod;
  
  stopThreshold?: DemonTrackerStopThreshold;
}

export type ReviewContextFieldsSelectionMode = 'all' | 'group' | 'fields';

export interface ReviewContextFieldsWidgetConfig {
  selectionMode?: ReviewContextFieldsSelectionMode;
  groupId?: string;
  fieldIds?: string;
  showInherited?: boolean;
  showLocal?: boolean;
  hideEmpty?: boolean;
}


type DRCWidgetType =
  | 'header'
  | 'goals'
  | 'checklist'
  | 'session-mistakes'
  | 'day-trade-fields'
  | 'session-log'
  | 'key-levels'
  | 'trades'
  | 'trade-review'
  | 'stats'
  | 'account-breakdown'
  | 'pnl-chart'
  | 'drawdown-chart'
  | 'setup-performance'
  | 'tag-performance'
  | 'best-worst' 
  | 'trades-chart' 
  | 'directional-pnl'
  | 'directional-drawdown'
  | 'long-drawdown'
  | 'short-drawdown'
  | 'breakdown' 
  | 'review'
  | 'review-context-fields'
  | 'missed-trades'
  | 'backtest-trades'
  | 'key-events'
  | 'market-bias'
  | 'trade-plans'
  | 'previous-trading-day-context'
  | 'images'
  | 'markdown-zone'
  | 'markdown-header'
  | 'mark-reviewed';


type WeeklyWidgetType =
  | 'header'
  | 'goals'
  | 'checklist'
  | 'key-levels'
  | 'key-events'
  | 'market-bias'
  | 'trade-plans'
  | 'weekly-drc-context'
  | 'stats'
  | 'account-breakdown'
  | 'pnl-chart'
  | 'drawdown-chart'
  | 'rolling-bias-win-rate'
  | 'trades'
  | 'breakdown' 
  | 'demon-tracker'
  | 'setup-performance'
  | 'tag-performance'
  | 'best-worst' 
  | 'trades-chart' 
  | 'directional-pnl'
  | 'directional-drawdown'
  | 'long-drawdown'
  | 'short-drawdown'
  | 'review'
  | 'review-context-fields'
  | 'backtest-trades'
  | 'images'
  | 'markdown-zone'
  | 'markdown-header'
  | 'mark-reviewed';


type MonthlyWidgetType =
  | 'header'
  | 'goals'
  | 'key-levels'
  | 'stats'
  | 'account-breakdown'
  | 'pnl-chart'
  | 'drawdown-chart'
  | 'rolling-bias-win-rate'
  | 'trades'
  | 'breakdown' 
  | 'technical-game'
  | 'mental-game'
  | 'demon-tracker'
  | 'setup-performance'
  | 'tag-performance'
  | 'best-worst' 
  | 'trades-chart' 
  | 'directional-pnl'
  | 'directional-drawdown'
  | 'long-drawdown'
  | 'short-drawdown'
  | 'review'
  | 'review-context-fields'
  | 'backtest-trades'
  | 'images'
  | 'markdown-zone'
  | 'markdown-header'
  | 'mark-reviewed';


type QuarterlyWidgetType =
  | 'header'
  | 'goals'
  | 'stats'
  | 'account-breakdown'
  | 'pnl-chart'
  | 'drawdown-chart'
  | 'rolling-bias-win-rate'
  | 'trades'
  | 'breakdown' 
  | 'technical-game'
  | 'mental-game'
  | 'demon-tracker'
  | 'setup-performance'
  | 'tag-performance'
  | 'best-worst' 
  | 'trades-chart' 
  | 'directional-pnl'
  | 'directional-drawdown'
  | 'long-drawdown'
  | 'short-drawdown'
  | 'review'
  | 'review-context-fields'
  | 'backtest-trades'
  | 'images'
  | 'markdown-zone'
  | 'markdown-header'
  | 'mark-reviewed';


type YearlyWidgetType =
  | 'header'
  | 'goals'
  | 'stats'
  | 'account-breakdown'
  | 'pnl-chart'
  | 'drawdown-chart'
  | 'rolling-bias-win-rate'
  | 'trades'
  | 'breakdown' 
  | 'technical-game'
  | 'mental-game'
  | 'demon-tracker'
  | 'setup-performance'
  | 'tag-performance'
  | 'best-worst' 
  | 'trades-chart' 
  | 'directional-pnl'
  | 'directional-drawdown'
  | 'long-drawdown'
  | 'short-drawdown'
  | 'review'
  | 'review-context-fields'
  | 'backtest-trades'
  | 'images'
  | 'markdown-zone'
  | 'markdown-header'
  | 'mark-reviewed';


export type ReviewWidgetType =
  | DRCWidgetType
  | WeeklyWidgetType
  | MonthlyWidgetType
  | QuarterlyWidgetType
  | YearlyWidgetType;


export type ReviewTemplateType =
  | 'drc'
  | 'weekly'
  | 'monthly'
  | 'quarterly'
  | 'yearly';





import { Trade } from '../components/drc/types';
import type { MarketBiasEntry } from '../services/reviews/marketBias';


export interface GoalsPreviewData {
  goals: Array<{ text: string; checked: boolean }>;
}


export interface ChecklistPreviewData {
  items: Array<{ text: string; checked: boolean }>;
}


export interface HeaderPreviewData {
  date: Date;
  title: string;
  reviewType: 'drc' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  weekNumber?: number;
  month?: string;
  quarter?: number;
  year?: number;
}


export interface ReviewPreviewData {
  mentalGrade: string | number;
  technicalGrade: string | number;
  gradeScale?: 'letter' | 'numeric';
}


export interface MarkReviewedPreviewData {
  reviewed: boolean;
  reviewedAt?: string;
  biasEntries?: MarketBiasEntry[];
}


export interface TradesPreviewData {
  trades: Trade[];
  noteType?:
    | 'drc'
    | 'weekly-review'
    | 'monthly-review'
    | 'quarterly-review'
    | 'yearly-review';
}
