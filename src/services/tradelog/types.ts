

import type { CustomFieldFilterSelections } from '../../types/customFields';
import type { DatePresetSelection } from '../../utils/datePresets';
import type { RecentPeriod } from '../../components/shared/filters/recentPeriod';
import type { AccountPhaseScope } from '../../components/shared/filters/types';
import type { FilterExclusions } from '../../components/shared/filters/filterExclusions';
import type { FilterMatchModes } from '../../components/shared/filters/filterMatchModes';
import type { PartialTradeFrontmatter } from '../../types/TradeFrontmatter';
import type { AnalyticsDateBasis } from '../../settings/types';
import type { RatingFilter } from '../../utils/tradeRating';
import type {
  TradeBiasAlignment,
  TradeMarketBias,
} from '../marketBias/tradeMarketBias';
import type {
  PlannedTrade,
  PlanStatus,
} from '../plannedTrade/plannedTradeModel';

export type ViewLevel =
  | 'years'
  | 'quarters'
  | 'months'
  | 'weeks'
  | 'days'
  | 'trades';

type NodeType =
  | 'root'
  | 'year'
  | 'quarter'
  | 'month'
  | 'week'
  | 'day'
  | 'trade'
  | 'trade-group-header';

export interface TradeLogMetrics {
  totalPnL: number;
  winRate: number;
  tradeCount: number;
  openTradeCount?: number;
  closedTradeCount?: number;
  totalRMultiple?: number;
  bestPeriod?: {
    label: string;
    pnl: number;
  };
  worstPeriod?: {
    label: string;
    pnl: number;
  };
  status?:
    | 'win'
    | 'loss'
    | 'breakeven'
    | 'unknown'
    | 'missed'
    | 'open'
    | 'partially_closed'
    | 'cancelled'
    | 'backtest';
  
  totalPnLByCurrency?: Record<string, number>;
  
  isMultiCurrency?: boolean;
  
  primaryCurrency?: string;
}

export type TradeLogTrade = PartialTradeFrontmatter &
  Record<string, unknown> & {
    filePath?: string;
    path?: string;
    file?: { path?: string };
    
    marketBias?: TradeMarketBias;
    plannedTrade?: PlannedTrade;
    
    _analyticsEventContext?: {
      ownsSourceCashflows: boolean;
      pnl: number | null;
    };
  };

export interface TimeNode {
  type: NodeType;
  id: string;
  label: string;
  metrics: TradeLogMetrics;
  sessionLogTagIds?: string[];
  children?: TimeNode[];
  trade?: TradeLogTrade;
  expanded: boolean;
  dataLoaded: boolean;
  
  anchorDate?: string;
  
  parentPeriodId?: string;
  performanceIndicator?: 'best' | 'worst'; 
}

export type TradeType = 'all' | 'regular' | 'missed' | 'backtest' | 'planned';

export type PlanLinkFilter = 'linked' | 'unlinked';

export type TradeStatus =
  | 'all'
  | 'open'
  | 'partially_closed'
  | 'closed'
  | 'win'
  | 'loss'
  | 'breakeven'
  | 'cancelled';


export const REVIEW_STATUS_FILTER_VALUES = [
  'reviewed',
  'unreviewed',
  'skipped',
] as const;
export type ReviewStatusFilter = (typeof REVIEW_STATUS_FILTER_VALUES)[number];

export type DirectionFilter = 'long' | 'short';

export type ImageAnnotationStatusFilter =
  | 'tagged'
  | 'untagged'
  | 'hasNotes'
  | 'noNotes';



export const SELECTABLE_TRADE_TYPES_COUNT = 3; 
export const SELECTABLE_STATUSES_COUNT = 5; 


export interface RecentPeriodScope {
  
  dateRange: [Date, Date | null];
  
  tradePaths: ReadonlySet<string>;
}

export interface TradeLogFilters {
  dateRange: [Date | null, Date | null];
  
  datePreset?: DatePresetSelection;
  
  recentPeriod?: RecentPeriod;
  analyticsDateBasis?: AnalyticsDateBasis;
  viewLevel: ViewLevel;
  tradeTypes: TradeType[];
  statuses: TradeStatus[];
  accounts: string[];
  accountPhases: AccountPhaseScope[];
  directions: DirectionFilter[];
  sessionLogTags: string[];
  tickers: string[];
  setups: string[];
  tags: string[];
  mistakes: string[];
  reviewStatus: ReviewStatusFilter[];
  ratings: RatingFilter[];
  marketBias: TradeBiasAlignment[];
  planLinks: PlanLinkFilter[];
  planStatuses: PlanStatus[];
  customFieldFilters: CustomFieldFilterSelections;
  exclusions: FilterExclusions;
  matchModes: FilterMatchModes;
  imageAnnotationStatus: ImageAnnotationStatusFilter[];
  imageTags: string[];
}
