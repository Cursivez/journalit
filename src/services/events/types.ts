

import { UnifiedFilters } from '../../components/shared/filters/types';
import type { TradeCommittedPayload } from '../trade/core/tradeCoreTypes';
import type { TradeJournalCommit } from '../trade/core/TradeJournalFields';
import type { TradeLogColumnId } from '../../settings/types';

export type { TradeCommittedPayload } from '../trade/core/tradeCoreTypes';


export interface TradeChangedPayload {
  journalFields?: TradeJournalCommit;
  action:
    | 'created'
    | 'updated'
    | 'deleted'
    | 'batch'
    | 'relocated'
    | 'trade-review-updated'
    | 'review-status-updated';
  filePaths?: string[];
  filePath?: string;
  oldFilePath?: string;
  importedCount?: number;
  timestamp?: number;
  reviewed?: boolean;
  reviewedAt?: string;
}


export interface TradeDataChangedPayload {
  
  filePaths: string[] | 'all';
}


export interface TradeApplyingInPlacePayload {
  filePaths: string[];
  
  keys: string[];
}


interface TradeLogColumnPreviewPayload {
  preview: {
    columnVisibility: Partial<Record<TradeLogColumnId, boolean>>;
    columnOrder: TradeLogColumnId[];
    expandedMode: boolean;
  } | null;
}

interface TradeFormOpenedPayload {
  mode: 'create' | 'edit';
  filePath?: string;
}


export interface MissedTradeChangedPayload {
  journalFieldsOnly?: boolean;
  action: 'created' | 'updated' | 'deleted';
  filePath?: string;
  timestamp?: number;
  reviewed?: boolean;
  reviewedAt?: string;
}


export interface BacktestTradeChangedPayload {
  journalFieldsOnly?: boolean;
  action: 'created' | 'updated' | 'deleted';
  filePath?: string;
  timestamp?: number;
}


export interface ReviewChangedPayload {
  type: 'drc' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'migration';
  action: 'created' | 'updated' | 'deleted' | 'opened' | 'bulk-migrated';
  filePath?: string;
  filePaths?: string[];
  source?: string;
  count?: number;
}


export interface SettingsChangedPayload {
  component?: string;
  section?: string;
  source?: string;
  settings?: unknown;
}

interface EntityShortcutsChangedPayload {
  surface: 'home' | 'navigation' | 'all';
}


export interface OptionsChangedPayload {
  timestamp: number;
  namespace?: string;
  optionType?: string;
  action?: string;
  accountType?: string;
  instrument?: string;
  assetType?: string;
  applyToTrades?: boolean;
}


interface SetupChangedPayload {
  action: 'created' | 'updated' | 'deleted' | 'archived' | 'batch';
  setupId?: string;
  setupIds?: string[];
  filePath?: string;
  filePaths?: string[];
  timestamp?: number;
}

interface MistakeChangedPayload {
  action: 'created' | 'updated' | 'deleted' | 'archived' | 'batch';
  mistakeId?: string;
  filePath?: string;
  filePaths?: string[];
  timestamp: number;
}


export interface AccountChangedPayload {
  action:
    | 'created'
    | 'updated'
    | 'deleted'
    | 'type-changed'
    | 'transaction-added'
    | 'transaction-deleted'
    | 'batch-updated';
  accountId?: string;
  accountName?: string;
  accountNames?: string[];
  accountType?: string;
  timestamp?: number;
}


interface DataChangedPayload {
  action: 'updated' | 'created' | 'deleted';
  filePath: string;
  type?: 'drc' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
}


interface WidgetsChangedPayload {
  activeWidgets: string[];
}


interface MetricsChangedPayload {
  activeMetrics: string[];
}


export interface DefaultTemplateChangedPayload {
  type: 'drc' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'trade';
  value: string | null;
}


export interface FolderPathChangedPayload {
  type: 'changed';
  value: string;
}


export interface FilterChangedPayload {
  filePath: string;
  filters: UnifiedFilters;
}


export interface ReviewFilterSyncPayload {
  sourceFilePath: string;
  filters: UnifiedFilters;
}


interface IndexInvalidatedPayload {
  indexName: string;
  reason: 'mutation' | 'file-change' | 'manual';
}


interface IndexReadyPayload {
  indexName: string;
}


interface RecentItemsChangedPayload {
  recentItems: Array<{ path: string; timestamp: number; type: string }>;
}


interface LayoutChangedPayload {
  view: 'home' | 'dashboard';
  layoutName: string;
  source: 'ui' | 'agent';
}


export interface EventMap {
  
  'trade:changed': TradeChangedPayload;
  'trade:committed': TradeCommittedPayload;
  'trade-data:changed': TradeDataChangedPayload;
  'trade:applying-in-place': TradeApplyingInPlacePayload;
  'trade-form:opened': TradeFormOpenedPayload;
  'missed-trade:changed': MissedTradeChangedPayload;
  
  'missed-trade-data:changed': TradeDataChangedPayload;
  'planned-trade-data:changed': TradeDataChangedPayload;
  'backtest-trade:changed': BacktestTradeChangedPayload;

  
  'review:changed': ReviewChangedPayload;
  
  'drc:session-log-index-invalidated': void;
  'drc:session-mistakes-invalidated': void;
  
  'drc:reviewed-index-invalidated': void;
  
  'weekly:reviewed-index-invalidated': void;
  
  'market-bias:changed': void;
  'image-gallery:changed': void;
  'filter:changed': FilterChangedPayload;
  'tradelog:filters-updated': void;
  'mistakes:filters-changed': void;
  'setups:filters-changed': void;
  'tradelog:column-preview': TradeLogColumnPreviewPayload;
  
  'dashboard:view-requested': void;
  'home:period-requested': void;
  'review:filter-sync': ReviewFilterSyncPayload;
  'data:changed': DataChangedPayload;

  
  'settings:changed': SettingsChangedPayload;
  'entity-shortcuts:changed': EntityShortcutsChangedPayload;
  
  'home:widget-opacity-changed': void;
  
  'appearance:accent-source-changed': void;
  'options:changed': OptionsChangedPayload;
  'default-template:changed': DefaultTemplateChangedPayload;
  'trade-template:changed': void;
  'review-template:changed': void;
  'folder-path:changed': FolderPathChangedPayload;

  
  'setup:changed': SetupChangedPayload;

  'mistake:changed': MistakeChangedPayload;

  
  'account:changed': AccountChangedPayload;
  'public-name:changed': { publicName: string | null };

  'verified-share:changed': void;

  
  'widgets:changed': WidgetsChangedPayload;
  'metrics:changed': MetricsChangedPayload;
  'recent-items:changed': RecentItemsChangedPayload;
  'layout:changed': LayoutChangedPayload;

  
  'index:invalidated': IndexInvalidatedPayload;
  'index:ready': IndexReadyPayload;

  
  'plugin:updated': void;
}


export type EventName = keyof EventMap;


export type EventCallback<K extends EventName> = (
  payload: EventMap[K]
) => void | Promise<void>;


export type Unsubscribe = () => void;
