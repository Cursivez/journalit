

import { parseStopLossTargets } from '../trade/core/StopLossTargets';
import { TradeService } from '../trade/TradeService';
import {
  createDateWithoutTime,
  formatDateDisplay,
  formatLocalDateString,
  getWeekNumberForDate,
  getWeekStartDate,
  getWeekStartDaySetting,
  type WeekStartDaySetting,
} from '../../utils/dateUtils';
import {
  getTradingDay,
  getTradingDayString,
  createTradingDayFromString,
} from '../../utils/tradingDayUtils';
import {
  getProjectedRealizedEventTrades,
  getTradeAnalyticsDate,
  getAnalyticsDateBasis,
  getMissedTradeTradingDay,
  getTradeAnalyticsTradingDay,
  getTradeFirstRealizedTradingDay,
  getTradeRealizedPnlEvents,
} from '../../utils/tradeAnalyticsDate';
import {
  isDayInRecentPeriodWindow,
  isInRecentPeriodWindow,
  resolveRecentPeriodWindow,
  type RecentPeriod,
  type RecentPeriodAccess,
  type RecentPeriodWindow,
} from '../../components/shared/filters/recentPeriod';
import type { AnalyticsDateBasis } from '../../settings/types';
import {
  TimeNode,
  ViewLevel,
  TradeLogMetrics,
  type TradeLogTrade,
  TradeType,
  TradeStatus,
  ReviewStatusFilter,
  DirectionFilter,
  SELECTABLE_TRADE_TYPES_COUNT,
  type PlanLinkFilter,
  type RecentPeriodScope,
  type TradeLogFilters,
} from './types';
import {
  getCurrentRealizedPnL,
  getTradeDisplayStatusWithContext,
  hasDerivableCurrentRealizedPnL,
  hasMissedTradeOutcome,
  isPnlContributingTrade,
} from '../../utils/tradeStatusUtils';
import {
  calculateTotalDividends,
  resolveRealizedOrTerminalPnLResolution,
  type RealizedOrTerminalPnLResolution,
} from '../../utils/pnlCalculation';
import {
  areSnapshotKeysClaimedByCustomFields,
  calculateSnapshotRealizedPnL,
  calculateUnrealizedPnL,
} from '../../utils/unrealizedPnl';
import { calculateEffectiveRMultiple } from '../../utils/formatting';
import { eventBus } from '../events/EventBus';
import type { TradeCommittedPayload, Unsubscribe } from '../events/types';
import { aggregatePnLByCurrency } from '../../utils/currencyAggregation';
import {
  calculateWinRateExcludingBreakeven,
  classifyTradePnL,
} from '../../utils/breakEvenRange';
import type { PartialTradeFrontmatter } from '../../types/TradeFrontmatter';
import type JournalitPlugin from '../../main';
import { normalizePath } from 'obsidian';
import {
  filterTradesByMarketBias,
  NO_TRADE_MARKET_BIAS,
  type TradeBiasAlignment,
  type TradeMarketBias,
  type TradeMarketBiasResolver,
} from '../marketBias/tradeMarketBias';
import { loadTradeMarketBiasResolver } from '../marketBias/loadTradeMarketBiasResolver';
import { TRADE_PLAN_LINK_KEY } from '../plannedTrade/PlannedTradeService';
import {
  type PlannedTrade,
  type PlanStatus,
} from '../plannedTrade/plannedTradeModel';

import { parseTradeRating, type RatingFilter } from '../../utils/tradeRating';
import { t } from '../../lang/helpers';
import {
  type CustomFieldDefinition,
  type CustomFieldFilterSelections,
  CustomFieldType,
  type DropdownOption,
  isDiscreteCustomFieldFilterable,
} from '../../types/customFields';
import {
  fetchBreakEvenAccountBalanceLookup,
  getBreakEvenAccountBalanceFields,
  resolveBreakEvenAccountBalances,
} from '../trade/core/BreakEvenAccountBalance';
import { applyTradeFilters } from '../../components/shared/filters/filterUtils';
import {
  createFilterExclusions,
  type FilterExclusions,
  getFilterExclusionsCacheKey,
} from '../../components/shared/filters/filterExclusions';
import {
  createFilterMatchModes,
  type FilterMatchModes,
  getFilterMatchModesCacheKey,
} from '../../components/shared/filters/filterMatchModes';
import {
  accountsRequiringCopiedRows,
  resolveAccountPhaseWindowsFromPlugin,
} from '../../components/shared/filters/accountPhaseScope';
import type {
  AccountPhaseScope,
  UnifiedFilters,
} from '../../components/shared/filters/types';
import {
  getCopyTradingPeriodForEntryDate,
  isCopyTradingBaseEligible,
} from '../../utils/accountCopyTrading';
import {
  calculateCopiedTradePnL,
  scaleCopiedTradeExecutionFields,
} from '../../utils/copyTradePnL';
import {
  normalizeAccountLookupKey,
  normalizeTradeAccountIdentity,
} from '../trade/core/TradeAccountIdentity';


interface DateComponents {
  date: Date;
  year: number;
  month: number;
  quarter: number;
  dayKey: string;
  weekStartString: string;
  tradingDayString: string;
}




function recentPeriodTradeKey(trade: TradeLogData): string {
  return trade.copySourceFilePath || trade.filePath || trade.path || '';
}

function isTradeLogRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asTradeLogRecord(value: unknown): Record<string, unknown> | undefined {
  return isTradeLogRecord(value) ? value : undefined;
}

function getStringValue(
  record: Record<string, unknown>,
  key: string
): string | undefined {
  const value = record[key];
  return typeof value === 'string' ? value : undefined;
}

function getBooleanValue(
  record: Record<string, unknown>,
  key: string
): boolean | undefined {
  const value = record[key];
  return typeof value === 'boolean' ? value : undefined;
}

function createMissedTradeLogData(
  frontmatter: Record<string, unknown>,
  filePath: string
): TradeLogData | null {
  const entryTimeValue = frontmatter.entryTime;
  const entryTime =
    entryTimeValue instanceof Date
      ? entryTimeValue
      : typeof entryTimeValue === 'string'
        ? new Date(entryTimeValue)
        : null;
  if (!entryTime || Number.isNaN(entryTime.getTime())) {
    return null;
  }

  return {
    ...frontmatter,
    entryTime,
    filePath,
    path: filePath,
    type: 'missed-trade',
    isMissedTrade: true,
    instrument: getStringValue(frontmatter, 'instrument'),
    direction: getStringValue(frontmatter, 'direction'),
    thesis: getStringValue(frontmatter, 'thesis'),
    stopLosses: parseStopLossTargets(frontmatter.stopLosses),
    tradeRating: parseTradeRating(frontmatter.tradeRating),
  };
}

function createPlannedTradeLogRow(plan: PlannedTrade): TradeLogData {
  const [year, month, day] = plan.date.split('-').map(Number);
  return {
    entryTime: new Date(year, month - 1, day, 12),
    filePath: plan.path,
    path: plan.path,
    plannedTrade: plan,
    instrument: plan.instrument,
    assetType: plan.assetType,
    direction: plan.direction,
    account: plan.account,
    setup: plan.setup,
    tags: plan.tags,
    images: plan.images,
    entryPrice: plan.entryPrice,
    positionSize: plan.positionSize,
    stopLosses: plan.stopLosses,
    takeProfits: plan.takeProfits,
    currency: plan.currency,
  };
}

function withoutPlannedRows<T extends { plannedTrade?: PlannedTrade }>(
  rows: T[]
): T[] {
  return rows.some((row) => row.plannedTrade)
    ? rows.filter((row) => !row.plannedTrade)
    : rows;
}

function planInDateRange(
  row: TradeLogData,
  start: Date | null,
  end: Date | null
): boolean {
  const plan = row.plannedTrade;
  if (!plan) return false;
  const day = createTradingDayFromString(plan.date);
  return !(end && day > end) && !(start && day < start);
}

type TradeLogData = PartialTradeFrontmatter &
  Pick<TradeLogTrade, '_analyticsEventContext'> &
  Record<string, unknown> & {
    breakEvenAccountCurrentBalance?: number;
    breakEvenAccountCurrentBalanceCurrency?: string;
    breakEvenAccountCurrentBalanceTotal?: number;
    breakEvenAccountCurrentBalanceTotalCurrency?: string;
    
    entryTime: Date;
    
    path?: string;
    
    _dateComponents?: DateComponents;
    
    _analyticsEventDate?: Date;
    
    _analyticsEventRowId?: string;
    
    hasExplicitExitPrice?: boolean;
    
    isMissedTrade?: boolean;
    isBacktestTrade?: boolean;
    
    performanceIndicator?: 'best' | 'worst';
    
    marketBias?: TradeMarketBias;
    plannedTrade?: PlannedTrade;
    
    isCopiedTrade?: boolean;
    copiedFromAccount?: string;
    copyMultiplier?: number;
    copyAccountLookupKey?: string;
    copyPnlAdjustment?: number;
    copySourceFilePath?: string;
    copiedTradeRowId?: string;
    copiedToAccounts?: Array<{
      account: string;
      pnl: number;
      
      rMultiple: number | undefined;
      multiplier: number;
    }>;
  };


type EnrichedTradeData = TradeLogData & {
  _dateComponents: DateComponents;
  marketBias: TradeMarketBias;
};

interface HierarchicalQueryParams {
  resultMode: 'view' | 'trades';
  viewLevel: ViewLevel;
  startDate?: Date;
  endDate?: Date;
  analyticsDateBasis?: AnalyticsDateBasis;
  tradeTypes?: TradeType[];
  statuses?: TradeStatus[];
  reviewStatus?: ReviewStatusFilter[];
  directions?: DirectionFilter[];
  sessionLogTags?: string[];
  accounts?: string[];
  tickers?: string[];
  setups?: string[];
  tags?: string[];
  mistakes?: string[];
  customFieldFilters?: CustomFieldFilterSelections;
  operationFilePaths?: string[];
  accountPhases?: AccountPhaseScope[];
  exclusions: FilterExclusions;
  matchModes: FilterMatchModes;
  ratings?: RatingFilter[];
  marketBias?: TradeBiasAlignment[];
  recentPeriod?: RecentPeriod;
  planLinks?: PlanLinkFilter[];
  planStatuses?: PlanStatus[];
}

function normalizeCustomFieldFilterValue(value: unknown): string | null {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    return String(value);
  }

  return null;
}

function getTradeCustomFieldRawValue(
  trade: Record<string, unknown>,
  field: CustomFieldDefinition
): unknown {
  const rootLevelValue = trade[field.fieldKey];
  if (rootLevelValue !== undefined) {
    return rootLevelValue;
  }

  const nestedCustomFields = asTradeLogRecord(trade.customFields);
  if (nestedCustomFields) {
    return nestedCustomFields[field.id];
  }

  return undefined;
}

function buildCustomFieldOptionLabelMap(
  field: CustomFieldDefinition
): Map<string, string> {
  return new Map(
    (field.options || []).map((option) => [option.value, option.label])
  );
}

export class TradeLogService {
  private tradeService: TradeService;
  private cache: Map<string, TimeNode> = new Map();
  private lastUpdateTime: number = 0;
  private updateThreshold: number = 5000; 
  private readonly CACHE_VERSION = 3; 
  private plugin: JournalitPlugin;
  
  private unsubscribeFns: Unsubscribe[] = [];
  
  private readonly latestTradeRevisionById = new Map<string, number>();
  
  private tradeCommitRevisionToken: number = 0;
  private missedTradeAccountOptionsCache: string[] | null = null;
  private resolvedTradePnLCache = new WeakMap<
    object,
    RealizedOrTerminalPnLResolution
  >();

  
  private cachedTradingDayCutoffTime: string | null = null;
  private cachedWeekStartDay: WeekStartDaySetting = 'monday';

  constructor(plugin: JournalitPlugin) {
    this.plugin = plugin;
    this.tradeService = plugin.tradeService;

    
    this.cacheTradingDaySettings();
  }

  connect(): void {
    if (this.unsubscribeFns.length > 0) return;

    const bumpTradeRevisionAndClearCache = () => {
      this.tradeCommitRevisionToken++;
      this.invalidateTradeDataCaches();
    };
    const bumpQueryRevisionAndClearCache = () => {
      this.tradeCommitRevisionToken++;
      this.clearCache();
    };

    const handleTradeCommitted = (payload: TradeCommittedPayload) => {
      const tradeId = payload.receipt?.tradeId ?? payload.change?.tradeId;
      const revision = payload.receipt?.revision;

      if (!tradeId || typeof revision !== 'number' || revision <= 0) {
        bumpTradeRevisionAndClearCache();
        return;
      }

      const latestRevision = this.latestTradeRevisionById.get(tradeId) ?? 0;
      if (revision <= latestRevision) {
        return;
      }

      this.latestTradeRevisionById.set(tradeId, revision);
      bumpTradeRevisionAndClearCache();
    };

    
    
    
    this.unsubscribeFns.push(
      eventBus.subscribe('trade:committed', handleTradeCommitted),
      eventBus.subscribe('trade-data:changed', bumpTradeRevisionAndClearCache),
      eventBus.subscribe(
        'missed-trade:changed',
        bumpTradeRevisionAndClearCache
      ),
      eventBus.subscribe(
        'missed-trade-data:changed',
        bumpTradeRevisionAndClearCache
      ),
      eventBus.subscribe(
        'backtest-trade:changed',
        bumpTradeRevisionAndClearCache
      ),
      eventBus.subscribe('settings:changed', (payload) => {
        if (
          payload?.section === 'trade' ||
          payload?.section === 'copyTradeAdjustments' ||
          payload?.source === 'week-start'
        ) {
          this.clearCache();
        }
      }),
      eventBus.subscribe(
        'drc:session-log-index-invalidated',
        bumpQueryRevisionAndClearCache
      ),
      eventBus.subscribe('market-bias:changed', bumpQueryRevisionAndClearCache),
      eventBus.subscribe(
        'planned-trade-data:changed',
        bumpQueryRevisionAndClearCache
      ),
      eventBus.subscribe('folder-path:changed', bumpQueryRevisionAndClearCache),
      eventBus.subscribe('account:changed', bumpTradeRevisionAndClearCache)
    );
  }

  
  private getMonthAbbreviation(monthIndex: number): string {
    const monthKeys = [
      'calendar.month.jan',
      'calendar.month.feb',
      'calendar.month.mar',
      'calendar.month.apr',
      'calendar.month.may',
      'calendar.month.jun',
      'calendar.month.jul',
      'calendar.month.aug',
      'calendar.month.sep',
      'calendar.month.oct',
      'calendar.month.nov',
      'calendar.month.dec',
    ] as const;
    return t(monthKeys[monthIndex]);
  }

  
  private getDayAbbreviation(dayIndex: number): string {
    const dayKeys = [
      'calendar.day.sun',
      'calendar.day.mon',
      'calendar.day.tue',
      'calendar.day.wed',
      'calendar.day.thu',
      'calendar.day.fri',
      'calendar.day.sat',
    ] as const;
    return t(dayKeys[dayIndex]);
  }

  
  private async getTradesWithPaths(
    tradeTypes?: TradeType[],
    accounts?: string[],
    operationFilePaths?: string[],
    accountPhases?: AccountPhaseScope[]
  ): Promise<TradeLogData[]> {
    

    const allTrades: unknown[] = await this.tradeService.getTradeData();

    
    
    
    
    const operationPathSet = operationFilePaths?.length
      ? new Set(operationFilePaths.map(normalizePath))
      : null;
    const relevantTrades = allTrades.flatMap((trade) => {
      const tradeRecord = asTradeLogRecord(trade);
      if (!tradeRecord) return [];
      const filePath =
        getStringValue(tradeRecord, 'path') ??
        getStringValue(tradeRecord, 'filePath');
      if (!filePath) return [];
      if (operationPathSet && !operationPathSet.has(normalizePath(filePath))) {
        return [];
      }
      return [tradeRecord];
    });

    const breakEvenThresholdMode =
      this.plugin.settings.trade.breakEvenThresholdMode ?? 'fixed';
    const accountBalanceLookup =
      breakEvenThresholdMode === 'percentage_current_balance'
        ? await fetchBreakEvenAccountBalanceLookup(this.plugin)
        : null;
    
    
    const copyMaterializationAccounts = accountsRequiringCopiedRows(
      accounts,
      accountPhases
    );

    
    
    const tradesWithPaths = relevantTrades.flatMap((trade) => {
      const normalizedTrade: TradeLogData = {
        ...trade,
        
        _analyticsEventContext: undefined,
        entryTime:
          trade.entryTime instanceof Date
            ? trade.entryTime
            : new Date(String(trade.entryTime)),
        filePath:
          getStringValue(trade, 'path') ?? getStringValue(trade, 'filePath'),
        
        isBacktestTrade:
          getBooleanValue(trade, 'isBacktestTrade') ||
          getStringValue(trade, 'type') === 'backtest-trade',
        isMissedTrade:
          getBooleanValue(trade, 'isMissedTrade') ||
          getStringValue(trade, 'type') === 'missed-trade',
      };

      if (accountBalanceLookup) {
        Object.assign(
          normalizedTrade,
          getBreakEvenAccountBalanceFields(
            resolveBreakEvenAccountBalances(
              normalizedTrade,
              accountBalanceLookup
            )
          )
        );
      }

      
      
      
      
      const copiedRowsForFilters = operationPathSet
        ? []
        : this.createCopiedTradeLogRows(
            normalizedTrade,
            copyMaterializationAccounts
          );
      const allCopiedRowsForSummary = operationPathSet
        ? []
        : this.createCopiedTradeLogRows(normalizedTrade, [], true);
      const tradeWithCopySummary = allCopiedRowsForSummary.length
        ? {
            ...normalizedTrade,
            copiedToAccounts: allCopiedRowsForSummary.map((copiedRow) => ({
              account: Array.isArray(copiedRow.account)
                ? String(copiedRow.account[0] || '')
                : String(copiedRow.account || ''),
              pnl: this.getResolvedTradePnL(copiedRow),
              rMultiple: copiedRow.rMultiple,
              multiplier: copiedRow.copyMultiplier ?? 0,
            })),
          }
        : normalizedTrade;

      return [tradeWithCopySummary, ...copiedRowsForFilters];
    });

    
    if (!operationPathSet && this.shouldLoadMissedTrades(tradeTypes)) {
      try {
        const missedTrades = await this.getMissedTradeFrontmatter();
        for (const { filePath, frontmatter } of missedTrades) {
          if (!frontmatter.entryTime) {
            continue;
          }

          const missedTradeData = createMissedTradeLogData(
            frontmatter,
            filePath
          );
          if (missedTradeData) {
            tradesWithPaths.push(missedTradeData);
          }
        }
      } catch (error) {
        console.error('Error fetching missed trades for trade log:', error);
      }
    }

    
    
    

    return tradesWithPaths;
  }

  private async getMissedTradeFrontmatter(): Promise<
    Array<{ filePath: string; frontmatter: Record<string, unknown> }>
  > {
    const missedTradeService =
      await this.plugin.serviceManager.getMissedTradeService();
    if (!missedTradeService) {
      return [];
    }

    const missedTradeFiles = await missedTradeService.getMissedTrades(
      new Date('2000-01-01'),
      new Date('2099-12-31')
    );

    return missedTradeFiles.flatMap((file) => {
      const frontmatter = asTradeLogRecord(
        this.plugin.app.metadataCache.getFileCache(file)?.frontmatter
      );
      if (
        !frontmatter ||
        (frontmatter.type !== 'missed-trade' &&
          frontmatter.isMissedTrade !== true)
      ) {
        return [];
      }

      return [{ filePath: file.path, frontmatter }];
    });
  }

  private async getMissedTradeAccountNames(): Promise<string[]> {
    if (this.missedTradeAccountOptionsCache !== null) {
      return this.missedTradeAccountOptionsCache;
    }

    const accountNames = new Map<string, string>();
    try {
      const missedTrades = await this.getMissedTradeFrontmatter();
      for (const { frontmatter } of missedTrades) {
        for (const accountName of normalizeTradeAccountIdentity(frontmatter)
          .accountNames) {
          const normalizedName = accountName.trim();
          const lookupKey = normalizeAccountLookupKey(normalizedName);
          if (!lookupKey || accountNames.has(lookupKey)) {
            continue;
          }

          accountNames.set(lookupKey, normalizedName);
        }
      }
    } catch (error) {
      console.error(
        'Error fetching missed trades for Trade Log account options:',
        error
      );
      return [];
    }

    this.missedTradeAccountOptionsCache = Array.from(accountNames.values());
    return this.missedTradeAccountOptionsCache;
  }

  private createCopiedTradeLogRows(
    baseTrade: TradeLogData,
    requestedAccounts: string[],
    includeAllCopiedRows = false
  ): TradeLogData[] {
    const accountMetadata = this.plugin.settings.account?.accountMetadata ?? {};
    const entryDate = this.parseTradeDate(baseTrade.entryTime);
    if (!entryDate) {
      return [];
    }

    const includeCopyAccountsInAllAccounts =
      this.plugin.settings.trade.includeCopyAccountsInAllAccountsAnalytics ===
      true;
    const requestedAccountLookupKeys = new Set(
      requestedAccounts.map((accountName) =>
        normalizeAccountLookupKey(accountName)
      )
    );

    if (
      !includeAllCopiedRows &&
      !includeCopyAccountsInAllAccounts &&
      requestedAccountLookupKeys.size === 0
    ) {
      return [];
    }

    const baseAccountLookupKeys = new Set(
      normalizeTradeAccountIdentity(
        baseTrade as Record<string, unknown>
      ).accountNames.map((accountName) =>
        normalizeAccountLookupKey(accountName)
      )
    );
    if (baseAccountLookupKeys.size === 0) {
      return [];
    }

    const resolvedBasePnL = this.getResolvedTradePnLResolution(baseTrade);
    const copiedRows: TradeLogData[] = [];
    for (const [copyAccountName, copyMetadata] of Object.entries(
      accountMetadata
    )) {
      const copyPeriod = getCopyTradingPeriodForEntryDate(
        copyMetadata,
        entryDate
      );
      if (!copyPeriod) {
        continue;
      }

      const copyAccountLookupKey = normalizeAccountLookupKey(copyAccountName);
      if (
        !includeAllCopiedRows &&
        requestedAccountLookupKeys.size > 0 &&
        !requestedAccountLookupKeys.has(copyAccountLookupKey)
      ) {
        continue;
      }

      if (
        !baseAccountLookupKeys.has(
          normalizeAccountLookupKey(copyPeriod.baseAccount)
        )
      ) {
        continue;
      }

      if (
        !isCopyTradingBaseEligible(
          accountMetadata,
          copyMetadata,
          copyPeriod.baseAccount,
          entryDate,
          this.plugin.settings.general?.currency
        )
      ) {
        continue;
      }

      const copiedTradeRowId = `${baseTrade.filePath || baseTrade.path || baseTrade.tradeId || 'trade'}::copy::${copyAccountLookupKey}`;
      const copySourceFilePath = baseTrade.filePath || baseTrade.path;
      const copyBaseTradeKey = String(
        baseTrade.filePath ?? baseTrade.path ?? baseTrade.tradeId ?? 'trade'
      );
      const copyPnlResult = calculateCopiedTradePnL({
        plugin: this.plugin,
        baseTrade: { ...baseTrade, copyBaseTradeKey },
        copyAccountName,
        copyAccountLookupKey,
        multiplier: copyPeriod.multiplier,
        resolvedBaseNetPnL: resolvedBasePnL.pnl ?? undefined,
        resolvedBaseFinancialAdjustmentRatio:
          resolvedBasePnL.financialAdjustmentRatio,
      });
      const { pnl: copiedPnL, commission, adjustment } = copyPnlResult;
      const baseRiskAmount =
        typeof baseTrade.riskAmount === 'number'
          ? baseTrade.riskAmount
          : baseTrade.riskAmount === undefined
            ? undefined
            : Number(baseTrade.riskAmount);
      const copiedRiskAmount =
        baseRiskAmount === undefined
          ? undefined
          : baseRiskAmount * copyPeriod.multiplier;

      copiedRows.push({
        ...baseTrade,
        ...scaleCopiedTradeExecutionFields(baseTrade, copyPeriod.multiplier),
        filePath: copiedTradeRowId,
        path: copiedTradeRowId,
        account: [copyAccountName],
        pnl: copiedPnL ?? undefined,
        directPnL:
          typeof baseTrade.directPnL === 'number'
            ? baseTrade.directPnL * copyPeriod.multiplier
            : baseTrade.directPnL,
        riskAmount: copiedRiskAmount,
        rMultiple:
          copiedPnL !== null && copiedRiskAmount && copiedRiskAmount !== 0
            ? copiedPnL / copiedRiskAmount
            : copiedPnL === null
              ? undefined
              : baseTrade.rMultiple,
        commission: commission ?? 0,
        fees: 0,
        currency: baseTrade.currency ?? copyMetadata.currency,
        
        
        
        brokerBaseCurrencyPnl: undefined,
        brokerBaseCurrency: undefined,
        brokerBaseCurrencyPnlSource: undefined,
        isCopiedTrade: true,
        copiedFromAccount: copyPeriod.baseAccount,
        copyMultiplier: copyPeriod.multiplier,
        copyAccountLookupKey,
        copyPnlAdjustment: adjustment,
        copySourceFilePath,
        copyBaseTradeKey,
        copiedTradeRowId,
      });
    }

    return copiedRows;
  }

  private parseTradeDate(value: Date | string | undefined): Date | null {
    if (!value) {
      return null;
    }
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  private async retryHierarchicalDataIfRevisionChanged(
    requestRevisionToken: number,
    query: HierarchicalQueryParams,
    retryCount: number
  ): Promise<TimeNode[] | undefined> {
    if (requestRevisionToken === this.tradeCommitRevisionToken) {
      return undefined;
    }

    if (retryCount < 2) {
      return this.getHierarchicalData(
        query.viewLevel,
        query.startDate,
        query.endDate,
        query.tradeTypes,
        query.statuses,
        query.accounts,
        query.tickers,
        query.setups,
        query.tags,
        query.mistakes,
        query.customFieldFilters,
        query.reviewStatus,
        query.directions,
        query.sessionLogTags,
        query.analyticsDateBasis,
        query.operationFilePaths,
        query.accountPhases,
        query.exclusions,
        query.matchModes,
        query.resultMode,
        query.ratings,
        query.marketBias,
        query.recentPeriod,
        query.planLinks,
        query.planStatuses,
        retryCount + 1
      );
    }

    
    
    return undefined;
  }

  
  async getHierarchicalData(
    viewLevel: ViewLevel,
    startDate?: Date,
    endDate?: Date,
    tradeTypes?: TradeType[],
    statuses?: TradeStatus[],
    accounts?: string[],
    tickers?: string[],
    setups?: string[],
    tags?: string[],
    mistakes?: string[],
    customFieldFilters?: CustomFieldFilterSelections,
    reviewStatus?: ReviewStatusFilter[],
    directions?: DirectionFilter[],
    sessionLogTags?: string[],
    analyticsDateBasis?: AnalyticsDateBasis,
    operationFilePaths?: string[],
    accountPhases?: AccountPhaseScope[],
    exclusions: FilterExclusions = createFilterExclusions(),
    matchModes: FilterMatchModes = createFilterMatchModes(),
    resultMode: 'view' | 'trades' = 'view',
    ratings?: RatingFilter[],
    marketBias?: TradeBiasAlignment[],
    recentPeriod?: RecentPeriod,
    planLinks?: PlanLinkFilter[],
    planStatuses?: PlanStatus[],
    retryCount: number = 0
  ): Promise<TimeNode[]> {
    
    const normalizeFilterArray = (arr?: string[]) =>
      !arr || arr.length === 0 ? 'ALL' : JSON.stringify([...arr].sort());
    const normalizeCustomFieldFilters = (
      filters?: CustomFieldFilterSelections
    ): string => {
      const entries = Object.entries(filters || {})
        .flatMap(([fieldId, values]) =>
          Array.isArray(values) && values.length > 0
            ? ([[fieldId, [...values].sort()]] as const)
            : []
        )
        .sort(([fieldIdA], [fieldIdB]) => fieldIdA.localeCompare(fieldIdB));

      return entries.length === 0 ? 'ALL' : JSON.stringify(entries);
    };
    const query: HierarchicalQueryParams = {
      resultMode,
      viewLevel,
      startDate,
      endDate,
      analyticsDateBasis,
      tradeTypes,
      statuses,
      reviewStatus,
      directions,
      sessionLogTags,
      accounts,
      tickers,
      setups,
      tags,
      mistakes,
      customFieldFilters,
      operationFilePaths,
      accountPhases,
      exclusions,
      matchModes,
      ratings,
      marketBias,
      recentPeriod,
      planLinks,
      planStatuses,
    };

    const requestRevisionToken = this.tradeCommitRevisionToken;
    const includeCopyAccountsInAllAccounts =
      this.plugin.settings.trade.includeCopyAccountsInAllAccountsAnalytics ===
      true;
    const accountPhaseCacheKey =
      !accountPhases || accountPhases.length === 0
        ? 'ALL'
        : [...accountPhases]
            .map((scope) => `${scope.account}\0${scope.phaseId}`)
            .sort()
            .join(',');
    const cacheKey = `v${this.CACHE_VERSION}-${resultMode}-r${requestRevisionToken}-copy${includeCopyAccountsInAllAccounts}-${viewLevel}-${startDate?.toISOString()}-${endDate?.toISOString()}-${analyticsDateBasis ?? 'calendar-entry'}-${normalizeFilterArray(tradeTypes)}-${normalizeFilterArray(statuses)}-${normalizeFilterArray(reviewStatus)}-${normalizeFilterArray(ratings)}-${normalizeFilterArray(directions)}-${normalizeFilterArray(sessionLogTags)}-${normalizeFilterArray(accounts)}-${normalizeFilterArray(tickers)}-${normalizeFilterArray(setups)}-${normalizeFilterArray(tags)}-${normalizeFilterArray(mistakes)}-${normalizeCustomFieldFilters(customFieldFilters)}-${normalizeFilterArray(operationFilePaths)}-${accountPhaseCacheKey}-${getFilterExclusionsCacheKey(exclusions)}-${getFilterMatchModesCacheKey(matchModes)}-${normalizeFilterArray(marketBias)}-${normalizeFilterArray(planLinks)}-${normalizeFilterArray(planStatuses)}-${recentPeriod ? `${recentPeriod.unit}${recentPeriod.count}-${getAnalyticsDateBasis(this.plugin.settings)}` : 'ALL'}`;
    const now = Date.now();

    
    if (
      this.cache.has(cacheKey) &&
      this.cachedEnrichedTradesCacheKey === cacheKey &&
      now - this.lastUpdateTime < this.updateThreshold
    ) {
      const cachedResult = this.cache.get(cacheKey)!.children || [];
      
      
      return cachedResult;
    }

    
    
    const isNewDataRequest = !this.cache.has(cacheKey.split('-')[0]); 
    if (isNewDataRequest && resultMode === 'view') {
      this.cachedEnrichedTrades = null;
      this.cachedEnrichedTradesCacheKey = null;
      this.cachedEnrichedTradesOperationScopeKey = null;
    }

    
    const allTrades = await this.getTradesWithPaths(
      tradeTypes,
      accounts,
      operationFilePaths,
      accountPhases
    );

    
    
    let filteredTrades = this.applySharedTradeFilters(allTrades, {
      accounts: accounts || [],
      accountPhases: accountPhases || [],
      tickers: tickers || [],
      setups: setups || [],
      tags: tags || [],
      mistakes: mistakes || [],
      tradeTypes: tradeTypes || [],
      statuses: statuses || [],
      reviewStatus: reviewStatus || [],
      ratings: ratings || [],
      directions: directions || [],
      
      marketBias: [],
      customFieldFilters: customFieldFilters || {},
      exclusions,
      matchModes,
    });
    filteredTrades = await this.filterByPlanLinks(filteredTrades, planLinks);
    let planRows =
      tradeTypes?.includes('planned') && !operationFilePaths?.length
        ? await this.loadPlannedTradeRows({
            accounts: accounts || [],
            accountPhases: accountPhases || [],
            tickers: tickers || [],
            setups: setups || [],
            tags: tags || [],
            directions: directions || [],
            exclusions,
            matchModes,
            planStatuses: planStatuses || [],
          })
        : [];
    const resolveBias = await this.loadMarketBiasResolver();
    let recentWindow: RecentPeriodWindow | undefined;
    
    
    
    
    if (recentPeriod) {
      filteredTrades = this.filterByMarketBias(
        filteredTrades,
        marketBias ?? [],
        resolveBias
      );
      if (viewLevel === 'days' && sessionLogTags?.length) {
        filteredTrades = await this.filterToSessionLogTagDays(
          filteredTrades,
          sessionLogTags
        );
      }
      const recent = this.resolveRecentPeriod(filteredTrades, recentPeriod);
      filteredTrades = recent.trades;
      recentWindow = recent.window;
      const window = recent.window;
      planRows = window.empty
        ? []
        : planRows.filter((row) =>
            planInDateRange(
              row,
              window.start,
              window.end ??
                createTradingDayFromString(
                  getTradingDayString(new Date(), this.plugin)
                )
            )
          );
    } else if (startDate || endDate || analyticsDateBasis === 'exit') {
      filteredTrades = this.filterTradesByDateRange(
        filteredTrades,
        startDate,
        endDate,
        analyticsDateBasis
      );
      planRows = planRows.filter((row) =>
        planInDateRange(row, startDate ?? null, endDate ?? null)
      );
    }
    if (planRows.length > 0) {
      filteredTrades = [...filteredTrades, ...planRows];
    }

    
    
    let enrichedTrades = filterTradesByMarketBias(
      this.preComputeDateComponents(filteredTrades, resolveBias),
      marketBias ?? [],
      (trade) => trade.marketBias.alignment
    );
    const selectedSessionLogTags = sessionLogTags || [];
    const sessionLogFilterActive =
      viewLevel === 'days' && selectedSessionLogTags.length > 0;
    let matchingDays: Set<string> | null = null;
    let sessionLogTagIdsByDay: ReadonlyMap<string, ReadonlySet<string>> | null =
      null;
    if (viewLevel === 'days') {
      sessionLogTagIdsByDay = await this.loadSessionLogTagIdsByDay();

      if (sessionLogFilterActive) {
        const selectedTagIds = new Set(selectedSessionLogTags);
        matchingDays = new Set<string>();
        for (const [dayId, tagIds] of sessionLogTagIdsByDay) {
          for (const tagId of tagIds) {
            if (selectedTagIds.has(tagId)) {
              matchingDays.add(dayId);
              break;
            }
          }
        }
        const resolvedMatchingDays = matchingDays;
        enrichedTrades = enrichedTrades.filter((trade) =>
          resolvedMatchingDays.has(trade._dateComponents.tradingDayString)
        );
      }
    }

    const retryAfterEnrichment =
      await this.retryHierarchicalDataIfRevisionChanged(
        requestRevisionToken,
        query,
        retryCount
      );
    if (retryAfterEnrichment !== undefined) {
      return retryAfterEnrichment;
    }

    
    let result: TimeNode[];
    
    
    switch (resultMode === 'trades' ? 'trades' : viewLevel) {
      case 'years':
        result = await this.buildYearNodesOptimized(enrichedTrades);
        break;
      case 'quarters':
        result = await this.buildQuarterNodesOptimized(enrichedTrades);
        break;
      case 'months':
        result = await this.buildMonthNodesOptimized(enrichedTrades);
        break;
      case 'weeks':
        result = await this.buildWeekNodesOptimized(enrichedTrades);
        break;
      case 'days':
        result = await this.buildDayNodesOptimized(
          enrichedTrades,
          sessionLogTagIdsByDay
        );
        break;
      case 'trades':
        result = await this.buildTradeNodesOptimized(enrichedTrades);
        break;
      default:
        result = [];
    }

    const rankedGroups = result.filter((node) => node.metrics.tradeCount > 0);
    if (rankedGroups.length < 50) {
      this.markBestWorstPerformers(rankedGroups);
    }

    if (matchingDays && resultMode === 'view') {
      const existingDayIds = new Set(result.map((node) => node.id));
      for (const dayId of matchingDays) {
        if (existingDayIds.has(dayId)) continue;
        const date = createTradingDayFromString(dayId);
        if (startDate && date < startDate) continue;
        if (endDate && date > endDate) continue;
        if (recentWindow && !isDayInRecentPeriodWindow(date, recentWindow))
          continue;
        result.push({
          type: 'day',
          id: dayId,
          label: formatDateDisplay(date, this.plugin.settings.trade.dateFormat),
          metrics: { totalPnL: 0, winRate: 0, tradeCount: 0 },
          sessionLogTagIds: this.getSessionLogTagIdsForDay(
            dayId,
            sessionLogTagIdsByDay
          ),
          expanded: false,
          dataLoaded: true,
          children: [],
        });
      }
      result.sort((a, b) => b.id.localeCompare(a.id));
    }

    const retryAfterBuild = await this.retryHierarchicalDataIfRevisionChanged(
      requestRevisionToken,
      query,
      retryCount
    );
    if (retryAfterBuild !== undefined) {
      return retryAfterBuild;
    }

    
    
    if (resultMode === 'trades') return result;

    
    const rootMetrics = this.calculateGroupMetrics(enrichedTrades);

    
    
    this.cachedEnrichedTrades = enrichedTrades;
    this.cachedEnrichedTradesCacheKey = cacheKey;
    this.cachedEnrichedTradesOperationScopeKey =
      this.getOperationScopeCacheKey(operationFilePaths);

    
    const rootNode: TimeNode = {
      type: 'root',
      id: 'root',
      label: t('tradelog.root.all-trades'),
      metrics: rootMetrics,
      children: result,
      expanded: true,
      dataLoaded: true,
    };
    this.cache.set(cacheKey, rootNode);
    this.lastUpdateTime = now;

    return result;
  }

  
  private cacheTradingDaySettings(): void {
    try {
      this.cachedTradingDayCutoffTime =
        this.plugin.settings.trade.tradingDayCutoffTime || null;
      this.cachedWeekStartDay = getWeekStartDaySetting(this.plugin);
    } catch {
      this.cachedTradingDayCutoffTime = null;
      this.cachedWeekStartDay = 'monday';
    }
  }

  
  private cachedEnrichedTrades: EnrichedTradeData[] | null = null;
  private cachedEnrichedTradesCacheKey: string | null = null;
  private cachedEnrichedTradesOperationScopeKey: string | null = null;

  private getOperationScopeCacheKey(operationFilePaths?: string[]): string {
    if (!operationFilePaths?.length) return 'ALL';
    return JSON.stringify(
      Array.from(new Set(operationFilePaths.map(normalizePath))).sort()
    );
  }

  private filterEnrichedTradesByOperationPaths(
    trades: EnrichedTradeData[],
    operationFilePaths?: string[]
  ): EnrichedTradeData[] {
    if (!operationFilePaths?.length) return trades;
    const operationPathSet = new Set(operationFilePaths.map(normalizePath));
    return trades.filter((trade) => {
      const filePath =
        typeof trade.path === 'string'
          ? trade.path
          : typeof trade.filePath === 'string'
            ? trade.filePath
            : null;
      return filePath ? operationPathSet.has(normalizePath(filePath)) : false;
    });
  }

  
  async getNodeChildren(
    node: TimeNode,
    options: { operationFilePaths?: string[]; retryCount?: number } = {}
  ): Promise<TimeNode[]> {
    const retryCount = options.retryCount ?? 0;
    const requestRevisionToken = this.tradeCommitRevisionToken;
    const requestedOperationScopeKey = this.getOperationScopeCacheKey(
      options.operationFilePaths
    );

    let enrichedTrades = this.cachedEnrichedTrades;

    
    
    if (
      !enrichedTrades ||
      enrichedTrades.length === 0 ||
      this.cachedEnrichedTradesOperationScopeKey !== requestedOperationScopeKey
    ) {
      const trades = await this.getTradesWithPaths(
        undefined,
        undefined,
        options.operationFilePaths
      );

      if (requestRevisionToken !== this.tradeCommitRevisionToken) {
        if (retryCount < 2) {
          return this.getNodeChildren(node, {
            ...options,
            retryCount: retryCount + 1,
          });
        }
      }

      enrichedTrades = this.preComputeDateComponents(
        trades,
        await this.loadMarketBiasResolver()
      );
      if (requestRevisionToken === this.tradeCommitRevisionToken) {
        this.cachedEnrichedTrades = enrichedTrades;
        this.cachedEnrichedTradesCacheKey = null;
        this.cachedEnrichedTradesOperationScopeKey = requestedOperationScopeKey;
      }
    }

    const operationScopedTrades = this.filterEnrichedTradesByOperationPaths(
      enrichedTrades,
      options.operationFilePaths
    );
    const filteredTrades = this.filterTradesByNode(operationScopedTrades, node);

    let children: TimeNode[] = [];

    switch (node.type) {
      case 'year':
        children = this.buildQuartersForYear(filteredTrades, parseInt(node.id));
        break;
      case 'quarter':
        children = this.buildMonthsForQuarter(filteredTrades, node.id);
        break;
      case 'month':
        children = this.buildWeeksForMonth(filteredTrades, node.id);
        break;
      case 'week':
        children = this.buildDaysForWeek(
          filteredTrades,
          await this.loadSessionLogTagIdsByDay()
        );
        break;
      case 'day':
        children = await this.buildTradesForDay(filteredTrades, node.id);
        break;
      default:
        return [];
    }

    
    this.markBestWorstPerformers(children);

    if (requestRevisionToken !== this.tradeCommitRevisionToken) {
      if (retryCount < 2) {
        return this.getNodeChildren(node, {
          ...options,
          retryCount: retryCount + 1,
        });
      }
    }

    return children;
  }

  
  
  private preComputeDateComponents(
    trades: TradeLogData[],
    resolveBias: TradeMarketBiasResolver
  ): EnrichedTradeData[] {
    const result = trades.flatMap((trade) => {
      
      

      if (!trade.entryTime) {
        return []; 
      }

      const date = new Date(trade._analyticsEventDate ?? trade.entryTime);

      
      if (isNaN(date.getTime())) {
        return []; 
      }
      const tradingDayString =
        trade.plannedTrade?.date ?? this.getTradingDayStringMemoized(date);
      const tradingDayDate = createTradingDayFromString(tradingDayString);
      const year = tradingDayDate.getFullYear();
      const month = tradingDayDate.getMonth();
      const quarter = Math.floor(month / 3) + 1;
      const weekStart = getWeekStartDate(
        tradingDayDate,
        this.cachedWeekStartDay
      );

      return [
        {
          ...trade,
          marketBias: trade.plannedTrade
            ? NO_TRADE_MARKET_BIAS
            : resolveBias(trade),
          _dateComponents: {
            date,
            year,
            month: month + 1, 
            quarter,
            dayKey: tradingDayString,
            weekStartString: formatLocalDateString(weekStart),
            tradingDayString,
          },
        },
      ];
    });

    return result;
  }

  
  private tradingDayStringCache = new Map<string, string>();
  private getTradingDayStringMemoized(date: Date): string {
    const key = date.toISOString();
    if (!this.tradingDayStringCache.has(key)) {
      
      const tradingDayString = this.cachedTradingDayCutoffTime
        ? this.getTradingDayStringWithCachedSettings(
            date,
            this.cachedTradingDayCutoffTime
          )
        : getTradingDayString(date, this.plugin);
      this.tradingDayStringCache.set(key, tradingDayString);
    }
    return this.tradingDayStringCache.get(key)!;
  }

  
  private getTradingDayStringWithCachedSettings(
    date: Date,
    cutoffTime: string
  ): string {
    return getTradingDayString(date, {
      settings: { trade: { tradingDayCutoffTime: cutoffTime } },
    });
  }

  
  private getWeekNumber(date: Date): number {
    return getWeekNumberForDate(date, this.cachedWeekStartDay);
  }

  
  private getGroupedDisplayPnL(
    trade: TradeLogData,
    snapshotKeysClaimedByCustomFields: boolean
  ): {
    pnl: number;
    includesUnrealized: boolean;
  } {
    const realizedPnL = this.getResolvedTradePnL(trade);
    if (
      !this.plugin.settings.trade.includeUnrealizedPnLInCalculations ||
      snapshotKeysClaimedByCustomFields
    ) {
      return { pnl: realizedPnL, includesUnrealized: false };
    }

    const unrealizedPnL = calculateUnrealizedPnL(trade);
    if (unrealizedPnL === null) {
      return { pnl: realizedPnL, includesUnrealized: false };
    }

    const currentRealizedPnL = getCurrentRealizedPnL(
      trade,
      calculateTotalDividends(trade)
    );
    if (currentRealizedPnL === null) {
      return { pnl: realizedPnL, includesUnrealized: false };
    }
    const displayedRealizedPnL = calculateSnapshotRealizedPnL(
      trade,
      currentRealizedPnL
    );
    return {
      pnl: displayedRealizedPnL + unrealizedPnL,
      includesUnrealized: true,
    };
  }

  private getMetricContributionTrades(
    trades: TradeLogData[],
    snapshotKeysClaimedByCustomFields: boolean
  ): {
    pnlContributingTrades: TradeLogData[];
    outcomeContributingTrades: TradeLogData[];
  } {
    const pnlContributingTrades: TradeLogData[] = [];
    const outcomeContributingTrades: TradeLogData[] = [];

    for (const trade of trades) {
      if (trade.isMissedTrade) continue;

      const contributesStoredPnL = isPnlContributingTrade(trade);
      const includesUnrealized = this.getGroupedDisplayPnL(
        trade,
        snapshotKeysClaimedByCustomFields
      ).includesUnrealized;
      if (
        contributesStoredPnL ||
        hasDerivableCurrentRealizedPnL(trade) ||
        includesUnrealized
      ) {
        pnlContributingTrades.push(trade);
      }
      if (contributesStoredPnL || includesUnrealized) {
        outcomeContributingTrades.push(trade);
      }
    }

    return { pnlContributingTrades, outcomeContributingTrades };
  }

  
  private calculateMetricsLightweight(rows: TradeLogData[]): TradeLogMetrics {
    const trades = withoutPlannedRows(rows);
    if (trades.length === 0) {
      return { totalPnL: 0, winRate: 0, tradeCount: 0 };
    }

    const openTrades = trades.filter((t) =>
      ['open', 'partially_closed'].includes(this.getTradeStatus(t))
    );
    const closedTrades = trades.filter(
      (t) =>
        !['open', 'partially_closed', 'cancelled'].includes(
          this.getTradeStatus(t)
        ) && !t.isMissedTrade
    );
    const snapshotKeysClaimedByCustomFields =
      areSnapshotKeysClaimedByCustomFields(
        this.plugin.customFieldsService?.getFields()
      );
    const { pnlContributingTrades, outcomeContributingTrades } =
      this.getMetricContributionTrades(
        trades,
        snapshotKeysClaimedByCustomFields
      );

    let wins = 0;
    let losses = 0;
    for (const trade of outcomeContributingTrades) {
      const outcome = this.getOutcomeFromPnL(trade);
      if (outcome === 'win') {
        wins++;
      } else if (outcome === 'loss') {
        losses++;
      }
    }

    const totalPnL = pnlContributingTrades.reduce(
      (sum, trade) =>
        sum +
        this.getGroupedDisplayPnL(trade, snapshotKeysClaimedByCustomFields).pnl,
      0
    );
    const totalRMultiple = outcomeContributingTrades.reduce((sum, trade) => {
      const displayPnL = this.getGroupedDisplayPnL(
        trade,
        snapshotKeysClaimedByCustomFields
      );
      return (
        sum +
        (calculateEffectiveRMultiple(
          displayPnL.pnl,
          displayPnL.includesUnrealized
            ? undefined
            : trade.rMultiple || undefined,
          trade.riskAmount,
          this.plugin.settings.trade.defaultRiskAmount
        ) || 0)
      );
    }, 0);

    
    
    const userCurrency: string =
      this.plugin.settings.general?.currency || 'USD';
    const currencyGrouped = aggregatePnLByCurrency(
      pnlContributingTrades,
      userCurrency,
      (trade) =>
        this.getGroupedDisplayPnL(trade, snapshotKeysClaimedByCustomFields).pnl
    );

    return {
      totalPnL,
      winRate: calculateWinRateExcludingBreakeven(wins, losses) * 100,
      tradeCount: trades.length,
      openTradeCount: openTrades.length,
      closedTradeCount: closedTrades.length,
      totalRMultiple,
      
      
      
      totalPnLByCurrency: currencyGrouped.byCurrency,
      isMultiCurrency:
        currencyGrouped.isMultiCurrency ||
        currencyGrouped.currencies.some(
          (currency) => currency !== userCurrency
        ),
      primaryCurrency: currencyGrouped.defaultCurrency,
      
    };
  }

  private calculateGroupMetrics(rows: TradeLogData[]): TradeLogMetrics {
    const trades = withoutPlannedRows(rows);
    return trades.length > 500
      ? this.calculateMetricsLightweight(trades)
      : this.calculateMetrics(trades);
  }

  
  private calculateMetrics(rows: TradeLogData[]): TradeLogMetrics {
    const trades = withoutPlannedRows(rows);
    if (trades.length === 0) {
      return {
        totalPnL: 0,
        winRate: 0,
        tradeCount: 0,
      };
    }

    
    const openTrades = trades.filter((t) =>
      ['open', 'partially_closed'].includes(this.getTradeStatus(t))
    );
    const closedTrades = trades.filter(
      (t) =>
        !['open', 'partially_closed', 'cancelled'].includes(
          this.getTradeStatus(t)
        ) && !t.isMissedTrade
    );
    const snapshotKeysClaimedByCustomFields =
      areSnapshotKeysClaimedByCustomFields(
        this.plugin.customFieldsService?.getFields()
      );
    const { pnlContributingTrades, outcomeContributingTrades } =
      this.getMetricContributionTrades(
        trades,
        snapshotKeysClaimedByCustomFields
      );

    let wins = 0;
    let losses = 0;
    for (const trade of outcomeContributingTrades) {
      const outcome = this.getOutcomeFromPnL(trade);
      if (outcome === 'win') {
        wins++;
      } else if (outcome === 'loss') {
        losses++;
      }
    }

    const totalPnL = pnlContributingTrades.reduce(
      (sum, trade) =>
        sum +
        this.getGroupedDisplayPnL(trade, snapshotKeysClaimedByCustomFields).pnl,
      0
    );
    const totalRMultiple = outcomeContributingTrades.reduce((sum, trade) => {
      const displayPnL = this.getGroupedDisplayPnL(
        trade,
        snapshotKeysClaimedByCustomFields
      );
      return (
        sum +
        (calculateEffectiveRMultiple(
          displayPnL.pnl,
          displayPnL.includesUnrealized
            ? undefined
            : trade.rMultiple || undefined,
          trade.riskAmount,
          this.plugin.settings.trade.defaultRiskAmount
        ) || 0)
      );
    }, 0);

    
    
    
    const periodMap = new Map<string, number>();

    
    if (pnlContributingTrades.length < 100) {
      pnlContributingTrades.forEach((trade) => {
        const date = new Date(trade.entryTime);
        
        const dayKey = formatLocalDateString(date); 
        periodMap.set(
          dayKey,
          (periodMap.get(dayKey) || 0) +
            this.getGroupedDisplayPnL(trade, snapshotKeysClaimedByCustomFields)
              .pnl
        );
      });
    }

    let bestDay = { label: '', pnl: -Infinity };
    let worstDay = { label: '', pnl: Infinity };

    if (periodMap.size > 0) {
      periodMap.forEach((pnl, label) => {
        if (pnl > bestDay.pnl) {
          bestDay = { label, pnl };
        }
        if (pnl < worstDay.pnl) {
          worstDay = { label, pnl };
        }
      });
    }

    
    
    const userCurrency: string =
      this.plugin.settings.general?.currency || 'USD';
    const currencyGrouped = aggregatePnLByCurrency(
      pnlContributingTrades,
      userCurrency,
      (trade) =>
        this.getGroupedDisplayPnL(trade, snapshotKeysClaimedByCustomFields).pnl
    );

    return {
      totalPnL,
      winRate: calculateWinRateExcludingBreakeven(wins, losses) * 100,
      tradeCount: trades.length,
      openTradeCount: openTrades.length,
      closedTradeCount: closedTrades.length,
      totalRMultiple,
      bestPeriod: bestDay.label && periodMap.size > 0 ? bestDay : undefined,
      worstPeriod: worstDay.label && periodMap.size > 0 ? worstDay : undefined,
      
      
      
      totalPnLByCurrency: currencyGrouped.byCurrency,
      isMultiCurrency:
        currencyGrouped.isMultiCurrency ||
        currencyGrouped.currencies.some(
          (currency) => currency !== userCurrency
        ),
      primaryCurrency: currencyGrouped.defaultCurrency,
    };
  }

  
  private getResolvedTradePnLResolution(
    trade: PartialTradeFrontmatter & Record<string, unknown>
  ): RealizedOrTerminalPnLResolution {
    const cached = this.resolvedTradePnLCache.get(trade);
    if (cached !== undefined) return cached;

    const resolved = resolveRealizedOrTerminalPnLResolution(trade);
    this.resolvedTradePnLCache.set(trade, resolved);
    return resolved;
  }

  private getResolvedTradePnL(
    trade: PartialTradeFrontmatter & Record<string, unknown>
  ): number {
    return this.getResolvedTradePnLResolution(trade).pnl ?? 0;
  }

  
  private getTradeStatus(
    trade: TradeLogData
  ):
    | 'win'
    | 'loss'
    | 'breakeven'
    | 'unknown'
    | 'missed'
    | 'open'
    | 'partially_closed'
    | 'cancelled'
    | 'backtest' {
    return getTradeDisplayStatusWithContext(
      trade,
      this.plugin.settings.trade,
      () => this.getResolvedTradePnL(trade)
    );
  }

  private getOutcomeFromPnL(trade: TradeLogData): 'win' | 'loss' | 'breakeven' {
    const effectivePnL = this.getResolvedTradePnL(trade);
    const breakEvenBalance =
      trade.breakEvenAccountCurrentBalanceTotal ??
      trade.breakEvenAccountCurrentBalance;

    const outcome = classifyTradePnL(
      effectivePnL,
      this.plugin.settings.trade,
      breakEvenBalance,
      trade
    );

    return outcome === 'unknown' ? 'breakeven' : outcome;
  }

  
  
  async resolveRecentPeriodScope(
    filters: TradeLogFilters & { recentPeriod: RecentPeriod }
  ): Promise<RecentPeriodScope | null> {
    let trades = this.applySharedTradeFilters(
      await this.getTradesWithPaths(
        filters.tradeTypes,
        filters.accounts,
        undefined,
        filters.accountPhases
      ),
      {
        accounts: filters.accounts,
        accountPhases: filters.accountPhases,
        tickers: filters.tickers,
        setups: filters.setups,
        tags: filters.tags,
        mistakes: filters.mistakes,
        tradeTypes: filters.tradeTypes,
        statuses: filters.statuses,
        reviewStatus: filters.reviewStatus,
        ratings: filters.ratings,
        directions: filters.directions,
        
        marketBias: [],
        customFieldFilters: filters.customFieldFilters,
        exclusions: filters.exclusions,
        matchModes: filters.matchModes,
      }
    );
    trades = await this.filterByPlanLinks(trades, filters.planLinks);
    trades = this.filterByMarketBias(
      trades,
      filters.marketBias,
      await this.loadMarketBiasResolver()
    );
    
    if (filters.sessionLogTags.length > 0) {
      trades = await this.filterToSessionLogTagDays(
        trades,
        filters.sessionLogTags
      );
    }
    const recent = this.resolveRecentPeriod(trades, filters.recentPeriod);
    if (!recent.window.start) return null;
    return {
      dateRange: [
        createDateWithoutTime(recent.window.start, true),
        recent.window.end
          ? createDateWithoutTime(recent.window.end, false)
          : null,
      ],
      tradePaths: new Set(recent.trades.map(recentPeriodTradeKey)),
    };
  }

  
  private async filterToSessionLogTagDays(
    trades: TradeLogData[],
    sessionLogTags: readonly string[]
  ): Promise<TradeLogData[]> {
    const selected = new Set(sessionLogTags);
    const tagIdsByDay = await this.loadSessionLogTagIdsByDay();
    return trades.filter((trade) => {
      const dayTags = tagIdsByDay.get(
        this.getTradingDayStringMemoized(new Date(trade.entryTime))
      );
      if (!dayTags) return false;
      for (const tag of dayTags) if (selected.has(tag)) return true;
      return false;
    });
  }

  
  private resolveRecentPeriod(
    trades: TradeLogData[],
    period: RecentPeriod
  ): { trades: TradeLogData[]; window: RecentPeriodWindow } {
    const basis = getAnalyticsDateBasis(this.plugin.settings);
    const access: RecentPeriodAccess<TradeLogData> = {
      
      dayOf: (trade) =>
        trade.isMissedTrade
          ? getMissedTradeTradingDay(trade, basis, this.plugin)
          : getTradeAnalyticsTradingDay(trade, basis, this.plugin),
      firstDayOf: (trade) =>
        getTradeFirstRealizedTradingDay(trade, basis, this.plugin),
      isClosed: (trade) =>
        !trade.isMissedTrade && isPnlContributingTrade(trade),
      timeOf: (trade) => getTradeAnalyticsDate(trade, basis)?.getTime() ?? 0,
      keyOf: recentPeriodTradeKey,
    };
    const window = resolveRecentPeriodWindow(trades, period, access, {
      today: getTradingDay(new Date(), this.plugin),
    });
    return {
      trades: trades.filter((trade) =>
        isInRecentPeriodWindow(trade, window, access)
      ),
      window,
    };
  }

  private filterTradesByDateRange(
    trades: TradeLogData[],
    startDate?: Date,
    endDate?: Date,
    analyticsDateBasis?: AnalyticsDateBasis
  ): TradeLogData[] {
    if (analyticsDateBasis === 'exit') {
      return trades.flatMap((trade) =>
        getProjectedRealizedEventTrades(trade, this.plugin).flatMap(
          ({ trade: projectedTrade, event, originalIndex, isFinalEvent }) => {
            if (startDate && event.tradingDay < startDate) return [];
            if (endDate && event.tradingDay > endDate) return [];

            const rowIdentity =
              trade.filePath ||
              trade.path ||
              `${trade.instrument || 'trade'}-${String(trade.entryTime)}`;

            return [
              {
                ...projectedTrade,
                _analyticsEventDate: event.tradingDay,
                _analyticsEventRowId: `${rowIdentity}#realized-${originalIndex}`,
                _analyticsEventContext: {
                  ownsSourceCashflows: isFinalEvent,
                  pnl:
                    trade.isMissedTrade && !hasMissedTradeOutcome(trade)
                      ? null
                      : event.pnl,
                },
              },
            ];
          }
        )
      );
    }

    if (!startDate && !endDate) return trades;

    return trades.filter((trade) => {
      if (analyticsDateBasis) {
        return getTradeRealizedPnlEvents(
          trade,
          analyticsDateBasis,
          this.plugin
        ).some(({ tradingDay }) => {
          if (startDate && tradingDay < startDate) return false;
          if (endDate && tradingDay > endDate) return false;
          return true;
        });
      }

      const tradeDate = new Date(trade.entryTime);
      if (Number.isNaN(tradeDate.getTime())) return false;
      const tradingDayDate = createTradingDayFromString(
        this.getTradingDayStringMemoized(tradeDate)
      );
      if (startDate && tradingDayDate < startDate) return false;
      if (endDate && tradingDayDate > endDate) return false;
      return true;
    });
  }

  private applySharedTradeFilters(
    trades: TradeLogData[],
    filters: UnifiedFilters
  ): TradeLogData[] {
    return applyTradeFilters(
      trades,
      filters,
      this.plugin.customFieldsService?.getFields() || [],
      {
        breakEvenSettings: this.plugin.settings.trade,
        getBreakEvenBalance: (trade) =>
          trade.breakEvenAccountCurrentBalanceTotal ??
          trade.breakEvenAccountCurrentBalance,
        accountPhaseWindows: resolveAccountPhaseWindowsFromPlugin(
          filters.accountPhases,
          this.plugin
        ),
      }
    );
  }

  async getAvailableCustomFieldFilters(
    customFields: CustomFieldDefinition[]
  ): Promise<
    Array<{ field: CustomFieldDefinition; options: DropdownOption[] }>
  > {
    const discreteFields = customFields.filter((field) =>
      isDiscreteCustomFieldFilterable(field)
    );
    if (discreteFields.length === 0) {
      return [];
    }

    const trades = await this.getTradesWithPaths();

    return discreteFields.map((field) => {
      const optionMap = buildCustomFieldOptionLabelMap(field);
      const orderedOptions: DropdownOption[] = [];
      const seenValues = new Set<string>();

      const addOption = (value: unknown, labelOverride?: string) => {
        const normalizedValue = normalizeCustomFieldFilterValue(value);
        if (!normalizedValue || seenValues.has(normalizedValue)) {
          return;
        }

        seenValues.add(normalizedValue);
        orderedOptions.push({
          value: normalizedValue,
          label:
            labelOverride?.trim() ||
            optionMap.get(normalizedValue) ||
            normalizedValue,
        });
      };

      (field.options || []).forEach((option) => {
        addOption(option.value, option.label);
      });

      const savedOptions =
        this.plugin.customFieldsService?.getFieldOptions(field.id) || [];
      savedOptions.forEach((option) => addOption(option, option));

      trades.forEach((trade) => {
        const rawValue = getTradeCustomFieldRawValue(trade, field);

        if (
          field.type === CustomFieldType.MULTISELECT &&
          Array.isArray(rawValue)
        ) {
          rawValue.forEach((value) => addOption(value));
          return;
        }

        addOption(rawValue);
      });

      return {
        field,
        options: orderedOptions,
      };
    });
  }

  
  async getUniqueAccounts(): Promise<string[]> {
    const accountNames = await this.tradeService.getUniqueAccounts();
    const dedupedAccounts = new Map<string, string>();

    const addAccount = (value: unknown): void => {
      if (typeof value !== 'string') {
        return;
      }

      const accountName = value.trim();
      const lookupKey = normalizeAccountLookupKey(accountName);
      if (!lookupKey || dedupedAccounts.has(lookupKey)) {
        return;
      }

      dedupedAccounts.set(lookupKey, accountName);
    };

    accountNames.forEach(addAccount);

    const missedTradeAccountNames = await this.getMissedTradeAccountNames();
    missedTradeAccountNames.forEach(addAccount);

    const plans = await this.plugin.serviceManager.getPlannedTradeService();
    for (const plan of plans.getPlans()) plan.account.forEach(addAccount);

    
    
    
    
    
    
    const accountMetadata = this.plugin.settings.account?.accountMetadata ?? {};
    for (const [accountName, metadata] of Object.entries(accountMetadata)) {
      if (metadata?.copyTradingPeriods?.length) {
        addAccount(accountName);
      }
    }

    return Array.from(dedupedAccounts.values());
  }

  
  private filterTradesByNode(
    trades: EnrichedTradeData[],
    node: TimeNode
  ): EnrichedTradeData[] {
    switch (node.type) {
      case 'year': {
        const year = parseInt(node.id);
        return trades.filter((t) => t._dateComponents.year === year);
      }

      case 'quarter': {
        const [qYear, quarter] = node.id.split('-Q');
        const qNum = parseInt(quarter);
        const yearNum = parseInt(qYear);
        return trades.filter(
          (t) =>
            t._dateComponents.year === yearNum &&
            t._dateComponents.quarter === qNum
        );
      }

      case 'month': {
        const [mYear, month] = node.id.split('-');
        const monthNum = parseInt(month);
        const monthYearNum = parseInt(mYear);
        return trades.filter(
          (t) =>
            t._dateComponents.year === monthYearNum &&
            t._dateComponents.month === monthNum
        );
      }

      case 'week': {
        const weekStartString = node.anchorDate;
        if (!weekStartString) return [];
        return trades.filter((trade) => {
          if (trade._dateComponents.weekStartString !== weekStartString) {
            return false;
          }
          if (!node.parentPeriodId) return true;
          const [parentYear, parentMonth] = node.parentPeriodId.split('-');
          return (
            trade._dateComponents.year === parseInt(parentYear) &&
            trade._dateComponents.month === parseInt(parentMonth)
          );
        });
      }

      case 'day':
        return trades.filter(
          (t) => t._dateComponents.tradingDayString === node.id
        );

      default:
        return trades;
    }
  }

  private invalidateTradeDataCaches(): void {
    void this.tradeService.clearCache();
    this.clearCache();
  }

  
  clearCache(): void {
    this.cache.clear();
    this.tradingDayStringCache.clear();
    this.resolvedTradePnLCache = new WeakMap<
      object,
      RealizedOrTerminalPnLResolution
    >();
    this.missedTradeAccountOptionsCache = null;
    this.cachedEnrichedTrades = null; 
    this.cachedEnrichedTradesCacheKey = null;
    this.cachedEnrichedTradesOperationScopeKey = null;
    this.lastUpdateTime = 0;
    
    this.cacheTradingDaySettings();
  }

  
  private markBestWorstPerformers(nodes: TimeNode[]): void {
    if (nodes.length === 0) return;

    
    if (nodes[0].type === 'trade') return;

    
    let best: TimeNode | null = null;
    let worst: TimeNode | null = null;
    let bestPnL = -Infinity;
    let worstPnL = Infinity;

    nodes.forEach((node: TimeNode) => {
      const pnl = node.metrics.totalPnL;

      
      if (pnl > 0 && pnl > bestPnL) {
        bestPnL = pnl;
        best = node;
      }

      
      if (pnl < 0 && pnl < worstPnL) {
        worstPnL = pnl;
        worst = node;
      }
    });

    
    if (nodes.length === 1) {
      const node = nodes[0];
      if (node.metrics.totalPnL > 0) {
        node.performanceIndicator = 'best';
      } else if (node.metrics.totalPnL < 0) {
        node.performanceIndicator = 'worst';
      }
    } else {
      
      
      if (best !== null && bestPnL > 0) {
        (best as TimeNode).performanceIndicator = 'best';
      }
      
      if (worst !== null && worstPnL < 0 && worst !== best) {
        (worst as TimeNode).performanceIndicator = 'worst';
      }
    }
  }

  
  private markBestWorstPerformersRecursive(nodes: TimeNode[]): void {
    
    this.markBestWorstPerformers(nodes);

    
    nodes.forEach((node) => {
      if (node.children && node.children.length > 0) {
        this.markBestWorstPerformersRecursive(node.children);
      }
    });
  }

  
  private async buildTradesForDay(
    trades: EnrichedTradeData[],
    _dayId: string
  ): Promise<TimeNode[]> {
    try {
      const tradeNodes = await this.buildTradeNodesOptimized(trades);
      return tradeNodes;
    } catch (error) {
      console.error('Error building trades for day:', error);
      return [];
    }
  }

  
  private buildQuartersForYear(
    trades: EnrichedTradeData[],
    year: number
  ): TimeNode[] {
    const quarterMap = new Map<number, EnrichedTradeData[]>();

    trades.forEach((trade) => {
      const quarter = trade._dateComponents.quarter;
      if (!quarterMap.has(quarter)) {
        quarterMap.set(quarter, []);
      }
      quarterMap.get(quarter)!.push(trade);
    });

    const quarterNodes: TimeNode[] = [];
    for (let q = 4; q >= 1; q--) {
      if (quarterMap.has(q)) {
        const quarterTrades = quarterMap.get(q)!;
        quarterNodes.push({
          type: 'quarter',
          id: `${year}-Q${q}`,
          label: `Q${q}`,
          metrics: this.calculateMetrics(quarterTrades),
          expanded: false,
          dataLoaded: false,
        });
      }
    }

    return quarterNodes;
  }

  
  private buildMonthsForQuarter(
    trades: EnrichedTradeData[],
    quarterId: string
  ): TimeNode[] {
    const [year, quarter] = quarterId.split('-Q');
    const qNum = parseInt(quarter);
    const startMonth = (qNum - 1) * 3;

    const monthMap = new Map<number, EnrichedTradeData[]>();
    trades.forEach((trade) => {
      const month = trade._dateComponents.month - 1;
      if (!monthMap.has(month)) {
        monthMap.set(month, []);
      }
      monthMap.get(month)!.push(trade);
    });

    const monthNodes: TimeNode[] = [];
    for (let m = startMonth + 2; m >= startMonth; m--) {
      if (monthMap.has(m)) {
        const monthTrades = monthMap.get(m)!;
        monthNodes.push({
          type: 'month',
          id: `${year}-${(m + 1).toString().padStart(2, '0')}`,
          label: this.getMonthAbbreviation(m),
          metrics: this.calculateMetrics(monthTrades),
          expanded: false,
          dataLoaded: false,
        });
      }
    }

    return monthNodes;
  }

  
  private buildWeeksForMonth(
    trades: EnrichedTradeData[],
    parentPeriodId: string
  ): TimeNode[] {
    const weekMap = new Map<string, EnrichedTradeData[]>();

    trades.forEach((trade) => {
      const weekStartString = trade._dateComponents.weekStartString;
      if (!weekMap.has(weekStartString)) {
        weekMap.set(weekStartString, []);
      }
      weekMap.get(weekStartString)!.push(trade);
    });

    const weekNodes: TimeNode[] = [];
    const sortedWeeks = Array.from(weekMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const weekStartString of sortedWeeks) {
      const weekTrades = weekMap.get(weekStartString)!;
      const weekStart = createTradingDayFromString(weekStartString);
      const weekNum = this.getWeekNumber(weekStart);
      weekNodes.push({
        type: 'week',
        id: `${parentPeriodId}/W:${weekStartString}`,
        label: `${t('common.week')} ${weekNum}`,
        metrics: this.calculateMetrics(weekTrades),
        expanded: false,
        dataLoaded: false,
        anchorDate: weekStartString,
        parentPeriodId,
      });
    }

    return weekNodes;
  }

  
  private buildDaysForWeek(
    trades: EnrichedTradeData[],
    sessionLogTagIdsByDay: ReadonlyMap<string, ReadonlySet<string>>
  ): TimeNode[] {
    const dayMap = new Map<string, EnrichedTradeData[]>();

    trades.forEach((trade) => {
      const dayId = trade._dateComponents.tradingDayString;

      if (!dayMap.has(dayId)) {
        dayMap.set(dayId, []);
      }
      dayMap.get(dayId)!.push(trade);
    });

    const dayNodes: TimeNode[] = [];
    const sortedDays = Array.from(dayMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const dayId of sortedDays) {
      const dayTrades = dayMap.get(dayId)!;
      const date = createTradingDayFromString(dayId);
      const dayName = this.getDayAbbreviation(date.getDay());

      dayNodes.push({
        type: 'day',
        id: dayId,
        label: `${dayName} ${date.getDate()}`,
        metrics: this.calculateMetrics(dayTrades),
        sessionLogTagIds: this.getSessionLogTagIdsForDay(
          dayId,
          sessionLogTagIdsByDay
        ),
        expanded: false,
        dataLoaded: false,
      });
    }

    return dayNodes;
  }

  

  
  private async buildTradeNodesOptimized(
    enrichedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    
    const sortedTrades = [...enrichedTrades].sort((a, b) => {
      return (
        b._dateComponents.date.getTime() - a._dateComponents.date.getTime()
      );
    });

    
    if (sortedTrades.length > 200) {
      return await this.buildTradeNodesLightweight(sortedTrades);
    }

    
    const tradeNodes: TimeNode[] = sortedTrades.map((trade) => {
      if (trade.plannedTrade) return this.buildPlannedRowNode(trade);
      const formattedDate = formatDateDisplay(trade._dateComponents.date);
      const tradeStatus = this.getTradeStatus(trade);
      const isOpenTrade =
        tradeStatus === 'open' || tradeStatus === 'partially_closed';
      const pnl = this.getResolvedTradePnL(trade);
      const instrument = trade.instrument || 'Unknown';

      const label = `${instrument} - ${formattedDate}${isOpenTrade ? ' (OPEN)' : ''}`;

      return {
        type: 'trade' as const,
        id:
          trade._analyticsEventRowId ||
          trade.copiedTradeRowId ||
          trade.filePath ||
          `trade-${instrument}-${trade._dateComponents.date.getTime()}`,
        label,
        metrics: {
          totalPnL: pnl,
          winRate:
            isOpenTrade || this.getOutcomeFromPnL(trade) !== 'win' ? 0 : 100,
          tradeCount: 1,
          status: tradeStatus,
        },
        trade: trade,
        expanded: false,
        dataLoaded: true,
      };
    });

    return tradeNodes;
  }

  private buildPlannedRowNode(trade: EnrichedTradeData): TimeNode {
    return {
      type: 'trade',
      id: trade.plannedTrade?.path ?? trade.filePath ?? '',
      label: `${trade.instrument || 'Unknown'} - ${trade._dateComponents.dayKey}`,
      metrics: { totalPnL: 0, winRate: 0, tradeCount: 0 },
      trade,
      expanded: false,
      dataLoaded: true,
    };
  }

  
  private async buildTradeNodesLightweight(
    sortedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    const tradeNodes: TimeNode[] = [];
    const batchSize = 100;

    for (let i = 0; i < sortedTrades.length; i += batchSize) {
      const batch = sortedTrades.slice(i, i + batchSize);

      const batchNodes = batch.map((trade) => {
        if (trade.plannedTrade) return this.buildPlannedRowNode(trade);
        const tradeStatus = this.getTradeStatus(trade);
        const isOpenTrade =
          tradeStatus === 'open' || tradeStatus === 'partially_closed';
        const pnl = this.getResolvedTradePnL(trade);
        const instrument = trade.instrument || 'Unknown';

        
        const label = `${instrument} - ${trade._dateComponents.dayKey}${isOpenTrade ? ' (OPEN)' : ''}`;

        return {
          type: 'trade' as const,
          id:
            trade._analyticsEventRowId ||
            trade.copiedTradeRowId ||
            trade.filePath ||
            `trade-${instrument}-${trade._dateComponents.date.getTime()}`,
          label,
          metrics: {
            totalPnL: pnl,
            winRate:
              isOpenTrade || this.getOutcomeFromPnL(trade) !== 'win' ? 0 : 100,
            tradeCount: 1,
            status: tradeStatus,
          },
          trade: trade,
          expanded: false,
          dataLoaded: true,
        };
      });

      tradeNodes.push(...batchNodes);

      
      if (i % 200 === 0 && i + batchSize < sortedTrades.length) {
        await new Promise((resolve) => window.setTimeout(resolve, 0));
      }
    }

    return tradeNodes;
  }

  
  private async buildYearNodesOptimized(
    enrichedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    const yearMap = new Map<number, EnrichedTradeData[]>();

    
    enrichedTrades.forEach((trade) => {
      const year = trade._dateComponents.year;
      if (!yearMap.has(year)) {
        yearMap.set(year, []);
      }
      yearMap.get(year)!.push(trade);
    });

    const yearNodes: TimeNode[] = [];
    
    const sortedYears = Array.from(yearMap.keys()).sort((a, b) => b - a);

    for (const year of sortedYears) {
      const yearTrades = yearMap.get(year)!;
      yearNodes.push({
        type: 'year',
        id: year.toString(),
        label: year.toString(),
        metrics: this.calculateGroupMetrics(yearTrades),
        expanded: false,
        dataLoaded: false,
      });
    }

    return yearNodes;
  }

  
  private async buildQuarterNodesOptimized(
    enrichedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    const quarterMap = new Map<string, EnrichedTradeData[]>();

    enrichedTrades.forEach((trade) => {
      const year = trade._dateComponents.year;
      const quarter = trade._dateComponents.quarter;
      const quarterId = `${year}-Q${quarter}`;

      if (!quarterMap.has(quarterId)) {
        quarterMap.set(quarterId, []);
      }
      quarterMap.get(quarterId)!.push(trade);
    });

    const quarterNodes: TimeNode[] = [];
    const sortedQuarters = Array.from(quarterMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const quarterId of sortedQuarters) {
      const quarterTrades = quarterMap.get(quarterId)!;
      const [year, q] = quarterId.split('-Q');

      quarterNodes.push({
        type: 'quarter',
        id: quarterId,
        label: `Q${q} ${year}`,
        metrics: this.calculateGroupMetrics(quarterTrades),
        expanded: false,
        dataLoaded: false,
      });
    }

    return quarterNodes;
  }

  
  private async buildMonthNodesOptimized(
    enrichedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    const monthMap = new Map<string, EnrichedTradeData[]>();

    enrichedTrades.forEach((trade) => {
      const monthId = `${trade._dateComponents.year}-${trade._dateComponents.month.toString().padStart(2, '0')}`;

      if (!monthMap.has(monthId)) {
        monthMap.set(monthId, []);
      }
      monthMap.get(monthId)!.push(trade);
    });

    const monthNodes: TimeNode[] = [];
    const sortedMonths = Array.from(monthMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const monthId of sortedMonths) {
      const monthTrades = monthMap.get(monthId)!;
      const [year, month] = monthId.split('-');

      monthNodes.push({
        type: 'month',
        id: monthId,
        label: `${this.getMonthAbbreviation(parseInt(month) - 1)} ${year}`,
        metrics: this.calculateGroupMetrics(monthTrades),
        expanded: false,
        dataLoaded: false,
      });
    }

    return monthNodes;
  }

  
  private async buildWeekNodesOptimized(
    enrichedTrades: EnrichedTradeData[]
  ): Promise<TimeNode[]> {
    const weekMap = new Map<string, EnrichedTradeData[]>();

    enrichedTrades.forEach((trade) => {
      const weekId = `W:${trade._dateComponents.weekStartString}`;

      if (!weekMap.has(weekId)) {
        weekMap.set(weekId, []);
      }
      weekMap.get(weekId)!.push(trade);
    });

    const weekNodes: TimeNode[] = [];
    const sortedWeeks = Array.from(weekMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const weekId of sortedWeeks) {
      const weekTrades = weekMap.get(weekId)!;

      const weekStartString = weekId.replace(/^W:/, '');
      const weekStart = createTradingDayFromString(weekStartString);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);

      weekNodes.push({
        type: 'week',
        id: weekId,
        label: `${formatDateDisplay(weekStart, this.plugin.settings.trade.dateFormat)} – ${formatDateDisplay(weekEnd, this.plugin.settings.trade.dateFormat)}`,
        metrics: this.calculateGroupMetrics(weekTrades),
        expanded: false,
        dataLoaded: false,
        anchorDate: weekStartString,
      });
    }

    return weekNodes;
  }

  
  private async buildDayNodesOptimized(
    enrichedTrades: EnrichedTradeData[],
    sessionLogTagIdsByDay: ReadonlyMap<string, ReadonlySet<string>> | null
  ): Promise<TimeNode[]> {
    const dayMap = new Map<string, EnrichedTradeData[]>();

    
    enrichedTrades.forEach((trade) => {
      const dayId = trade._dateComponents.tradingDayString;

      if (!dayMap.has(dayId)) {
        dayMap.set(dayId, []);
      }
      dayMap.get(dayId)!.push(trade);
    });

    const dayNodes: TimeNode[] = [];
    const sortedDays = Array.from(dayMap.keys()).sort((a, b) =>
      b.localeCompare(a)
    );

    for (const dayId of sortedDays) {
      const dayTrades = dayMap.get(dayId)!;

      dayNodes.push({
        type: 'day',
        id: dayId,
        label: formatDateDisplay(
          createTradingDayFromString(dayId),
          this.plugin.settings.trade.dateFormat
        ),
        metrics: this.calculateGroupMetrics(dayTrades),
        sessionLogTagIds: this.getSessionLogTagIdsForDay(
          dayId,
          sessionLogTagIdsByDay
        ),
        expanded: false,
        dataLoaded: false,
      });
    }

    return dayNodes;
  }

  private getSessionLogTagIdsForDay(
    dayId: string,
    sessionLogTagIdsByDay: ReadonlyMap<string, ReadonlySet<string>> | null
  ): string[] | undefined {
    const tagIds = sessionLogTagIdsByDay?.get(dayId);
    return tagIds && tagIds.size > 0 ? [...tagIds].sort() : undefined;
  }

  
  private filterByMarketBias(
    trades: TradeLogData[],
    selected: readonly TradeBiasAlignment[],
    resolveBias: TradeMarketBiasResolver
  ): TradeLogData[] {
    return filterTradesByMarketBias(trades, selected, (trade) =>
      trade.entryTime
        ? resolveBias({ ...trade, entryTime: trade.entryTime }).alignment
        : 'none'
    );
  }

  private loadMarketBiasResolver(): Promise<TradeMarketBiasResolver> {
    return loadTradeMarketBiasResolver(this.plugin);
  }

  private async loadPlannedTradeRows(
    filters: Pick<
      UnifiedFilters,
      | 'accounts'
      | 'accountPhases'
      | 'tickers'
      | 'setups'
      | 'tags'
      | 'directions'
      | 'exclusions'
      | 'matchModes'
    > & { planStatuses: PlanStatus[] }
  ): Promise<TradeLogData[]> {
    const plans = await this.plugin.serviceManager.getPlannedTradeService();
    const statuses = new Set(filters.planStatuses);
    const rows = plans
      .getPlans()
      .flatMap((plan) =>
        statuses.size === 0 || statuses.has(plan.status)
          ? [createPlannedTradeLogRow(plan)]
          : []
      );
    return this.applySharedTradeFilters(rows, {
      accounts: filters.accounts,
      accountPhases: filters.accountPhases,
      tickers: filters.tickers,
      setups: filters.setups,
      tags: filters.tags,
      directions: filters.directions,
      mistakes: [],
      tradeTypes: [],
      statuses: [],
      reviewStatus: [],
      ratings: [],
      marketBias: [],
      customFieldFilters: {},
      exclusions: {
        ...filters.exclusions,
        mistakes: [],
        customFieldFilters: {},
      },
      matchModes: filters.matchModes,
    });
  }

  private async filterByPlanLinks(
    trades: TradeLogData[],
    planLinks: readonly PlanLinkFilter[] | undefined
  ): Promise<TradeLogData[]> {
    if (!planLinks || planLinks.length !== 1) return trades;
    const linked = planLinks[0] === 'linked';
    if (!trades.some((trade) => trade[TRADE_PLAN_LINK_KEY] !== undefined)) {
      return linked ? [] : trades;
    }
    const plans = await this.plugin.serviceManager.getPlannedTradeService();
    return trades.filter((trade) => {
      const link = trade[TRADE_PLAN_LINK_KEY];
      const path = trade.filePath ?? trade.path;
      const hasPlan =
        link !== undefined &&
        typeof path === 'string' &&
        plans.resolvePlanLink(link, path) !== null;
      return hasPlan === linked;
    });
  }

  private async loadSessionLogTagIdsByDay(): Promise<
    ReadonlyMap<string, ReadonlySet<string>>
  > {
    const drcService = await this.plugin.serviceManager.getDRCService();
    return drcService.getSessionLogTagIdsByDay();
  }

  
  private shouldLoadMissedTrades(tradeTypes?: TradeType[]): boolean {
    if (!tradeTypes || tradeTypes.length === 0) return true;
    return (
      tradeTypes.includes('missed') ||
      tradeTypes.filter((type) => type !== 'planned').length ===
        SELECTABLE_TRADE_TYPES_COUNT
    );
  }

  
  destroy(): void {
    
    for (const unsubscribe of this.unsubscribeFns) {
      unsubscribe();
    }
    this.unsubscribeFns = [];

    
    this.tradingDayStringCache.clear();
    this.cache.clear();
    this.resolvedTradePnLCache = new WeakMap<
      object,
      RealizedOrTerminalPnLResolution
    >();
    this.latestTradeRevisionById.clear();
    this.missedTradeAccountOptionsCache = null;
  }
}
