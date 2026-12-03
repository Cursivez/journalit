

import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { TFile } from 'obsidian';
import { Plus, Ghost } from '../../shared/icons/ObsidianIcon';
import { SkeletonBox } from '../../shared/SkeletonBox';
import { Tooltip } from '../../shared/Tooltip';
import { useEventBus } from '../../../hooks/useEventBus';
import { getTradingDay } from '../../../utils/tradingDayUtils';
import {
  getAnalyticsDateBasis,
  getMissedTradeFrontmatterTradingDay,
} from '../../../utils/tradeAnalyticsDate';
import type { AnalyticsDateBasis } from '../../../settings/types';
import {
  getWeekStartDaySetting,
  safeParseDateValue,
} from '../../../utils/dateUtils';
import { getWeeklyReviewDateRange } from '../../../utils/weeklyReviewDateRange';
import { t, TranslationKey } from '../../../lang/helpers';
import { parseDisplayText } from '../../../utils/tagSchema';
import type { TradeFormData } from '../../forms/trade/types';
import type JournalitPlugin from '../../../main';
import { tradeFormInitialDataForDay } from '../../forms/trade/executionDates';
import { openReviewWidgetFile } from '../reviewWidgetNavigation';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { useReviewReadOnly } from '../ReviewReadOnlyContext';
import { useDisplayFormatter } from '../../../hooks/useDisplayPolicy';
import { calculateEffectiveRMultiple } from '../../../utils/formatting';
import {
  getEffectivePnL,
  hasMissedTradeOutcome,
} from '../../../utils/tradeStatusUtils';
import {
  classifyPnLWithBreakEvenSettings,
  type BreakEvenRangeSettings,
} from '../../../utils/breakEvenRange';
import {
  fetchBreakEvenAccountBalanceLookup,
  resolveBreakEvenAccountBalances,
  type BreakEvenAccountBalanceLookup,
} from '../../../services/trade/core/BreakEvenAccountBalance';
import { Button } from '../../ui/Button';
import { notifyError } from '../../../utils/notify';


const MAX_FRONTMATTER_RETRIES = 5;
const FRONTMATTER_RETRY_DELAY_MS = 100;


type SupportedMissedTradesNoteType = 'drc' | 'weekly-review';


const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const DAY_TRANSLATION_KEYS: Record<string, TranslationKey> = {
  Monday: 'common.day.monday',
  Tuesday: 'common.day.tuesday',
  Wednesday: 'common.day.wednesday',
  Thursday: 'common.day.thursday',
  Friday: 'common.day.friday',
  Saturday: 'common.day.saturday',
  Sunday: 'common.day.sunday',
};

const MAX_VISIBLE_SETUPS = 2;
const MAX_SETUP_LENGTH = 12;
const SUMMARY_PREVIEW_LENGTH = 140;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const asRecord = (value: unknown): Record<string, unknown> | undefined =>
  isRecord(value) ? value : undefined;

const getSupportedNoteType = (
  value: unknown
): SupportedMissedTradesNoteType | null => {
  switch (value) {
    case 'drc':
    case 'weekly-review':
      return value;
    default:
      return null;
  }
};


type MissedTradesWidgetConfig = object;

interface MissedTradesPreviewData {
  missedTrades: MissedTradeDisplayData[];
  noteType?: 'drc' | 'weekly-review';
}

interface MissedTradeFrontmatter {
  type?: string;
  isMissedTrade?: boolean;
  instrument?: string;
  ticker?: string;
  direction?: string;
  setup?: string | string[];
  mistake?: string | string[];
  account?: string | string[];
  missedReason?: string;
  exitReason?: string;
  thesis?: string;
  entryTime?: string | Date;
  reviewed?: boolean;
  currency?: string;
  pnl?: number | null;
  rMultiple?: number | null;
  tradeStatus?: string;
  exitTime?: string | Date | null;
  exitPrice?: number | null;
  exits?: MissedTradeExecutionLeg[];
  entries?: MissedTradeExecutionLeg[];
  useDirectPnLInput?: boolean;
  directPnL?: number | null;
  riskAmount?: number | null;
  commission?: number | null;
  fees?: number | null;
  swap?: number | null;
  rebate?: number | null;
}

interface MissedTradeExecutionLeg {
  time?: string | Date | null;
  price?: number | null;
  size?: number | null;
}


interface MissedTradeOutcome {
  pnl: number;
  rMultiple: number | null;
  
  breakEvenBalance?: number;
}

export interface MissedTradeDisplayData {
  file: TFile | null;
  instrument: string;
  direction: string;
  setup: string[];
  mistake: string[];
  account: string[];
  missedReason?: string;
  exitReason?: string;
  thesis?: string;
  entryTime: Date;
  
  tradingDay: Date;
  reviewed: boolean;
  path: string;
  
  outcome: MissedTradeOutcome | null;
  currency?: string;
}

interface MissedTradesWidgetProps {
  filePath: string;
  plugin: JournalitPlugin;
  config?: MissedTradesWidgetConfig;
  
  preview?: boolean;
  
  previewData?: MissedTradesPreviewData;
}

const normalizeStringList = (value: unknown): string[] => {
  if (!value) return [];

  const normalized = Array.isArray(value) ? value : [value];

  return normalized.flatMap((item) => {
    const normalizedItem = String(item).trim();
    return normalizedItem ? [normalizedItem] : [];
  });
};

const getValidDate = (value: string | Date | undefined): Date => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }

  if (typeof value === 'string') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  return new Date();
};

const resolveMissedTradeOutcome = (
  frontmatter: MissedTradeFrontmatter,
  context: MissedTradeDisplayContext
): MissedTradeOutcome | null => {
  
  
  const pnl = typeof frontmatter.pnl === 'number' ? frontmatter.pnl : null;
  const trade = { ...frontmatter, pnl, _originalPnlWasNull: pnl === null };
  if (!hasMissedTradeOutcome(trade)) {
    return null;
  }

  
  const outcomePnl = getEffectivePnL(trade);
  const rMultiple = calculateEffectiveRMultiple(
    outcomePnl,
    typeof frontmatter.rMultiple === 'number'
      ? frontmatter.rMultiple
      : undefined,
    typeof frontmatter.riskAmount === 'number'
      ? frontmatter.riskAmount
      : undefined,
    context.settings.trade?.defaultRiskAmount
  );
  return {
    pnl: outcomePnl,
    rMultiple:
      rMultiple !== undefined && Number.isFinite(rMultiple) ? rMultiple : null,
    breakEvenBalance: context.breakEvenAccountBalances
      ? resolveBreakEvenAccountBalances(
          { ...frontmatter },
          context.breakEvenAccountBalances
        ).singleBalance
      : undefined,
  };
};

interface MissedTradeDisplayContext {
  settings: {
    trade?: BreakEvenRangeSettings & {
      defaultRiskAmount?: number;
      analyticsDateBasis?: AnalyticsDateBasis;
      tradingDayCutoffTime?: string;
    };
  };
  
  breakEvenAccountBalances?: BreakEvenAccountBalanceLookup;
}

const usesBalanceBreakEven = (context: MissedTradeDisplayContext): boolean =>
  context.settings.trade?.breakEvenThresholdMode ===
  'percentage_current_balance';

export const buildMissedTradeDisplayData = (
  frontmatter: MissedTradeFrontmatter | undefined,
  file: TFile,
  context: MissedTradeDisplayContext
): MissedTradeDisplayData | null => {
  if (!frontmatter) return null;
  if (frontmatter.type !== 'missed-trade' && !frontmatter.isMissedTrade) {
    return null;
  }

  
  const tradingDay = getMissedTradeFrontmatterTradingDay(
    frontmatter,
    getAnalyticsDateBasis(context.settings),
    context
  );
  if (!tradingDay) return null;

  return {
    file,
    instrument:
      frontmatter.instrument || frontmatter.ticker || t('common.unknown'),
    direction: frontmatter.direction || t('common.unknown'),
    setup: normalizeStringList(frontmatter.setup),
    mistake: normalizeStringList(frontmatter.mistake),
    account: normalizeStringList(frontmatter.account),
    missedReason: parseDisplayText(frontmatter.missedReason) || '',
    exitReason: parseDisplayText(frontmatter.exitReason) || '',
    thesis: parseDisplayText(frontmatter.thesis) || '',
    entryTime: getValidDate(frontmatter.entryTime),
    tradingDay,
    reviewed: frontmatter.reviewed === true,
    path: file.path,
    outcome: resolveMissedTradeOutcome(frontmatter, context),
    currency:
      typeof frontmatter.currency === 'string' && frontmatter.currency
        ? frontmatter.currency
        : undefined,
  };
};

const truncateSetup = (setup: string): string => {
  if (setup.length <= MAX_SETUP_LENGTH) return setup;
  return setup.substring(0, MAX_SETUP_LENGTH - 1) + '…';
};

const truncateSummary = (text: string | undefined): string => {
  if (!text) return '';

  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= SUMMARY_PREVIEW_LENGTH) {
    return normalized;
  }

  return normalized.substring(0, SUMMARY_PREVIEW_LENGTH - 1).trimEnd() + '…';
};

const SetupTooltipContent: React.FC<{ setup: string }> = ({ setup }) => (
  <div className="journalit-reviewv2-tooltip-content">{setup}</div>
);

const OverflowSetupsTooltip: React.FC<{
  setups: string[];
  title: string;
}> = ({ setups, title }) => (
  <div className="badge-tooltip setups-tooltip">
    <div className="tooltip-title">{title}</div>
    {setups.map((setup) => (
      <div key={setup} className="tooltip-item">
        • {setup}
      </div>
    ))}
  </div>
);

const MissedTradeSetupTags: React.FC<{
  setups: string[];
  additionalSetupsLabel: string;
}> = ({ setups, additionalSetupsLabel }) => {
  if (setups.length === 0) return null;

  const visibleSetups = setups.slice(0, MAX_VISIBLE_SETUPS);
  const remainingCount = setups.length - MAX_VISIBLE_SETUPS;
  const overflowSetups = setups.slice(MAX_VISIBLE_SETUPS);

  return (
    <div className="journalit-reviewv2-missed-setup-tags">
      {visibleSetups.map((setup) => {
        const isTruncated = setup.length > MAX_SETUP_LENGTH;
        const tag = (
          <span key={setup} className="journalit-reviewv2-missed-setup-tag">
            {truncateSetup(setup)}
          </span>
        );

        return isTruncated ? (
          <Tooltip
            key={setup}
            content={<SetupTooltipContent setup={setup} />}
            delay={0}
            preferredPosition="top"
          >
            {tag}
          </Tooltip>
        ) : (
          tag
        );
      })}
      {remainingCount > 0 && (
        <Tooltip
          content={
            <OverflowSetupsTooltip
              setups={overflowSetups}
              title={additionalSetupsLabel}
            />
          }
          delay={0}
          preferredPosition="top"
        >
          <span className="journalit-reviewv2-missed-setup-overflow">
            +{remainingCount}
          </span>
        </Tooltip>
      )}
    </div>
  );
};

const MissedTradeDetailRow: React.FC<{
  label: string;
  value: React.ReactNode;
}> = ({ label, value }) => (
  <div className="journalit-reviewv2-missed-detail-row">
    <span className="journalit-reviewv2-missed-detail-label">{label}</span>
    <span className="journalit-reviewv2-missed-detail-value">{value}</span>
  </div>
);

const MissedTradeSummaryRow: React.FC<{
  label: string;
  value: string | undefined;
}> = ({ label, value }) => {
  const summary = truncateSummary(value);
  if (!summary) return null;

  return (
    <div className="journalit-reviewv2-missed-summary-row">
      <span className="journalit-reviewv2-missed-summary-label">{label}</span>
      <span className="journalit-reviewv2-missed-summary-value">{summary}</span>
    </div>
  );
};

const formatEntryTime = (date: Date): string => {
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
};

const getDirectionClass = (direction: string) => {
  const dir = direction.toLowerCase();
  if (dir === 'long' || dir === 'buy') {
    return 'journalit-reviewv2-missed-card--long';
  }
  if (dir === 'short' || dir === 'sell') {
    return 'journalit-reviewv2-missed-card--short';
  }
  return 'journalit-reviewv2-missed-card--neutral';
};

const getDirectionLabel = (direction: string): string => {
  const normalizedDirection = direction.toLowerCase();
  if (normalizedDirection === 'long' || normalizedDirection === 'buy') {
    return t('form.field.direction.long');
  }
  if (normalizedDirection === 'short' || normalizedDirection === 'sell') {
    return t('form.field.direction.short');
  }
  return direction;
};

const getDayName = (date: Date): string => {
  return DAYS_OF_WEEK[date.getDay() === 0 ? 6 : date.getDay() - 1];
};

export const groupMissedTradesByDay = (
  trades: MissedTradeDisplayData[]
): Map<string, MissedTradeDisplayData[]> => {
  const grouped = new Map<string, MissedTradeDisplayData[]>();

  for (const day of DAYS_OF_WEEK) {
    grouped.set(day, []);
  }

  for (const trade of trades) {
    const dayName = getDayName(trade.tradingDay);
    const dayTrades = grouped.get(dayName) || [];
    dayTrades.push(trade);
    grouped.set(dayName, dayTrades);
  }

  for (const day of DAYS_OF_WEEK) {
    if (grouped.get(day)?.length === 0) {
      grouped.delete(day);
    }
  }

  return grouped;
};

export const MissedTradesWidget: React.FC<MissedTradesWidgetProps> = memo(
  ({ filePath, plugin, config: _config, preview, previewData }) => {
    const embeddedReadOnly = useReviewReadOnly();
    const readOnly = preview || embeddedReadOnly;
    const { formatValue, shouldMask } = useDisplayFormatter();
    const isPnlMasked = shouldMask('pnl');
    const defaultCurrency = plugin.settings.general?.currency || 'USD';
    const [missedTrades, setMissedTrades] = useState<MissedTradeDisplayData[]>(
      []
    );
    const [loading, setLoading] = useState(true);
    const [isValidContext, setIsValidContext] = useState(true);
    const [noteType, setNoteType] = useState<'drc' | 'weekly-review' | null>(
      null
    );
    const [noteDate, setNoteDate] = useState<Date | null>(null);
    const retryCountRef = useRef(0);

    const loadMissedTrades = useCallback(async () => {
      if (preview && previewData) {
        setMissedTrades(previewData.missedTrades);
        setNoteType(previewData.noteType || 'drc');
        setLoading(false);
        setIsValidContext(true);
        return;
      }

      const file = plugin.app.vault.getAbstractFileByPath(filePath);
      if (!(file instanceof TFile)) {
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      const cache = plugin.app.metadataCache.getFileCache(file);
      const frontmatter = asRecord(cache?.frontmatter);

      if (!frontmatter) {
        if (retryCountRef.current < MAX_FRONTMATTER_RETRIES) {
          retryCountRef.current++;
          window.setTimeout(
            () => void loadMissedTrades(),
            FRONTMATTER_RETRY_DELAY_MS
          );
          return;
        }
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      const type = getSupportedNoteType(frontmatter.type);
      if (!type) {
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      setNoteType(type);

      let startDate: Date;
      let endDate: Date;

      if (type === 'drc') {
        const drcDate = safeParseDateValue(frontmatter.date);
        if (!drcDate) {
          setIsValidContext(false);
          setLoading(false);
          return;
        }
        const tradingDay = getTradingDay(drcDate, plugin);
        setNoteDate(tradingDay);
        startDate = new Date(tradingDay);
        startDate.setHours(0, 0, 0, 0);
        endDate = new Date(tradingDay);
        endDate.setHours(23, 59, 59, 999);
      } else if (type === 'weekly-review') {
        const weekDate = safeParseDateValue(frontmatter.date);
        if (!weekDate) {
          setIsValidContext(false);
          setLoading(false);
          return;
        }
        ({ start: startDate, end: endDate } = getWeeklyReviewDateRange(
          weekDate,
          getWeekStartDaySetting(plugin),
          frontmatter
        ));
        setNoteDate(startDate);
      } else {
        setIsValidContext(false);
        setLoading(false);
        return;
      }

      try {
        const missedTradeService = plugin.serviceManager
          ? await plugin.serviceManager.getMissedTradeService()
          : plugin.missedTradeService;

        if (!missedTradeService) {
          console.warn(
            '[MissedTradesWidget] MissedTradeService not available yet'
          );
          setMissedTrades([]);
          setIsValidContext(true);
          setLoading(false);
          return;
        }

        
        const missedTradeFiles = await missedTradeService.getMissedTrades(
          startDate,
          endDate,
          { dateBasis: getAnalyticsDateBasis(plugin.settings) }
        );

        const displayContext: MissedTradeDisplayContext = {
          settings: plugin.settings,
          breakEvenAccountBalances: usesBalanceBreakEven(plugin)
            ? await fetchBreakEvenAccountBalanceLookup(plugin)
            : undefined,
        };
        const processedMissedTrades = missedTradeFiles
          .flatMap((mtFile) => {
            const mtCache = plugin.app.metadataCache.getFileCache(mtFile);
            const missedTrade = buildMissedTradeDisplayData(
              mtCache?.frontmatter,
              mtFile,
              displayContext
            );
            return missedTrade ? [missedTrade] : [];
          })
          .sort((a, b) => b.entryTime.getTime() - a.entryTime.getTime());

        setMissedTrades(processedMissedTrades);
      } catch (error) {
        console.error(
          '[MissedTradesWidget] Error loading missed trades:',
          error
        );
        setMissedTrades([]);
      }

      setIsValidContext(true);
      setLoading(false);
    }, [filePath, plugin, preview, previewData]);

    useEffect(() => {
      retryCountRef.current = 0;
      void loadMissedTrades();
    }, [loadMissedTrades]);

    const handleMissedTradeChanged = useCallback(() => {
      void loadMissedTrades();
    }, [loadMissedTrades]);

    useEventBus(
      'missed-trade-data:changed',
      handleMissedTradeChanged,
      !preview
    );
    useEventBus(
      'settings:changed',
      (payload) => {
        if (payload.section === 'trade' || payload.source === 'week-start') {
          void loadMissedTrades();
        }
      },
      !preview
    );

    const handleOpenMissedTrade = useCallback(
      (path: string) => {
        void openReviewWidgetFile(plugin, path);
      },
      [plugin]
    );

    const handleCreateMissedTrade = useCallback(async () => {
      if (!noteDate) {
        notifyError(t('widget.missed-trades.error-no-date'));
        return;
      }

      try {
        const initialData: Partial<TradeFormData> = {
          isMissedTrade: true,
          ...tradeFormInitialDataForDay(noteDate, plugin),
        };

        try {
          const { TradeFormDrawer } =
            await import('../../forms/trade/TradeFormDrawer');
          const drawer = new TradeFormDrawer({
            app: plugin.app,
            plugin: plugin,
            isEditMode: false,
            initialData,
          });
          drawer.open();
        } catch {
          void plugin.viewManager?.openTradeFormView(initialData);
        }
      } catch (error) {
        console.error('[MissedTradesWidget] Error opening trade form:', error);
        notifyError(t('widget.missed-trades.error-open-form'));
      }
    }, [plugin, noteDate]);

    if (loading) {
      return (
        <div className="journalit-reviewv2-card-wrapper">
          <div className="journalit-reviewv2-card journalit-reviewv2-card--centered journalit-reviewv2-card--compact">
            <div className="journalit-reviewv2-missed-header">
              <SkeletonBox width={100} height={14} borderRadius="4px" />
            </div>
            <div className="journalit-reviewv2-missed-list">
              {['first', 'second'].map((key) => (
                <div key={key} className="journalit-reviewv2-missed-card">
                  <div className="journalit-reviewv2-missed-card-meta">
                    <SkeletonBox width={120} height={14} borderRadius="4px" />
                    <SkeletonBox width={60} height={16} borderRadius="10px" />
                    <SkeletonBox width={56} height={16} borderRadius="10px" />
                  </div>
                  <div className="journalit-reviewv2-missed-details">
                    <SkeletonBox width={180} height={10} borderRadius="4px" />
                    <SkeletonBox width={140} height={10} borderRadius="4px" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (!isValidContext) {
      return (
        <div className="journalit-reviewv2-empty">
          {t('widget.missed-trades.invalid-context')}
        </div>
      );
    }

    const getPnlToneClass = (outcome: MissedTradeOutcome): string => {
      if (isPnlMasked) return 'journalit-reviewv2-pnl--muted';
      const result = classifyPnLWithBreakEvenSettings(
        outcome.pnl,
        plugin.settings.trade,
        outcome.breakEvenBalance
      );
      return result === 'win'
        ? 'journalit-reviewv2-pnl--positive'
        : result === 'loss'
          ? 'journalit-reviewv2-pnl--negative'
          : 'journalit-reviewv2-pnl--muted';
    };

    const renderMissedTradeCard = (trade: MissedTradeDisplayData) => {
      const directionClass = getDirectionClass(trade.direction);
      const accountLabel = trade.account.join(', ');

      return (
        <div
          key={trade.path}
          onClick={() => handleOpenMissedTrade(trade.path)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') {
              return;
            }

            event.preventDefault();
            handleOpenMissedTrade(trade.path);
          }}
          role="button"
          tabIndex={0}
          className={`journalit-reviewv2-missed-card ${directionClass}`}
        >
          <div className="journalit-reviewv2-missed-card-header">
            <div className="journalit-reviewv2-missed-card-meta">
              <div className="journalit-reviewv2-missed-card-meta-top-row">
                <div className="journalit-reviewv2-missed-card-meta-top">
                  <h4 className="journalit-reviewv2-missed-instrument">
                    {trade.instrument}
                  </h4>
                  <span className="journalit-reviewv2-missed-direction">
                    {getDirectionLabel(trade.direction)}
                  </span>
                  <span className="journalit-reviewv2-missed-time">
                    {formatEntryTime(trade.entryTime)}
                  </span>
                </div>
                {(trade.outcome || trade.reviewed) && (
                  <div className="journalit-reviewv2-missed-statuses">
                    {trade.outcome && (
                      <span
                        className={`journalit-reviewv2-missed-outcome journalit-reviewv2-pnl ${getPnlToneClass(trade.outcome)}`}
                      >
                        {formatValue({
                          kind: 'pnl',
                          value: trade.outcome.pnl,
                          rMultiple: trade.outcome.rMultiple,
                          currencyCode: trade.currency || defaultCurrency,
                        })}
                      </span>
                    )}
                    {trade.reviewed && (
                      <span className="journalit-reviewv2-missed-reviewed-status">
                        <span
                          className="journalit-reviewv2-missed-reviewed-dot"
                          aria-hidden="true"
                        />
                        <span className="journalit-reviewv2-missed-reviewed-text journalit-cap-label">
                          {t('trade.review.reviewed')}
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>
              {trade.setup.length > 0 && (
                <div className="journalit-reviewv2-missed-card-meta-bottom">
                  <MissedTradeSetupTags
                    setups={trade.setup}
                    additionalSetupsLabel={t(
                      'widget.missed-trades.additional-setups'
                    )}
                  />
                </div>
              )}
            </div>
          </div>

          {(accountLabel || trade.mistake.length > 0) && (
            <div className="journalit-reviewv2-missed-details">
              {accountLabel && (
                <MissedTradeDetailRow
                  label={t('trade.metadata.account')}
                  value={accountLabel}
                />
              )}
              {trade.mistake.length > 0 && (
                <MissedTradeDetailRow
                  label={t('trade.metadata.mistakes')}
                  value={trade.mistake.join(', ')}
                />
              )}
            </div>
          )}

          {(trade.missedReason || trade.exitReason || trade.thesis) && (
            <div className="journalit-reviewv2-missed-summary">
              <MissedTradeSummaryRow
                label={t('drc.missed-trades.label.reason')}
                value={trade.missedReason}
              />
              <MissedTradeSummaryRow
                label={t('trade.metadata.exit-reason')}
                value={trade.exitReason}
              />
              <MissedTradeSummaryRow
                label={t('trade.details.thesis')}
                value={trade.thesis}
              />
            </div>
          )}
        </div>
      );
    };

    const renderDaySection = (
      dayName: string,
      trades: MissedTradeDisplayData[]
    ) => (
      <div key={dayName} className="journalit-reviewv2-missed-day">
        <div className="journalit-reviewv2-missed-day-title">
          {t(DAY_TRANSLATION_KEYS[dayName] ?? 'common.day.monday')}
        </div>
        <div className="journalit-reviewv2-missed-day-list">
          {trades.map(renderMissedTradeCard)}
        </div>
      </div>
    );

    const emptyLabel =
      noteType === 'drc'
        ? t('widget.missed-trades.no-trades-today')
        : t('widget.missed-trades.no-trades-week');

    const groupedTrades =
      noteType === 'weekly-review'
        ? groupMissedTradesByDay(missedTrades)
        : null;

    return (
      <div className="journalit-reviewv2-card-wrapper">
        <div
          className={`journalit-reviewv2-card journalit-reviewv2-card--centered journalit-reviewv2-card--compact${
            missedTrades.length === 0
              ? ' journalit-reviewv2-missed-card-shell--empty'
              : ''
          }`}
        >
          <div className="journalit-reviewv2-missed-header">
            <span className="journalit-reviewv2-card-title journalit-reviewv2-card-title--uppercase">
              {t('widget.missed-trades.title')}{' '}
              {missedTrades.length > 0 && `(${missedTrades.length})`}
            </span>
            {missedTrades.length === 0 && (
              <span className="journalit-reviewv2-missed-empty-inline">
                <Ghost
                  size={13}
                  className="journalit-reviewv2-missed-empty-inline-icon"
                  aria-hidden="true"
                />
                <span className="journalit-cap-label">{emptyLabel}</span>
              </span>
            )}
            {!readOnly && noteType === 'drc' && (
              <Button
                variant="secondary"
                size="small"
                {...shareCaptureExcludeProps}
                onClick={() => void handleCreateMissedTrade()}
                className="journalit-reviewv2-missed-add"
                aria-label={t('widget.missed-trades.add-aria')}
              >
                <Plus size={12} />
                {t('widget.missed-trades.add-button')}
              </Button>
            )}
          </div>

          {missedTrades.length === 0 ? null : noteType === 'weekly-review' &&
            groupedTrades ? (
            <div>
              {DAYS_OF_WEEK.flatMap((day) =>
                groupedTrades.has(day)
                  ? [renderDaySection(day, groupedTrades.get(day) || [])]
                  : []
              )}
            </div>
          ) : (
            <div className="journalit-reviewv2-missed-list">
              {missedTrades.map(renderMissedTradeCard)}
            </div>
          )}
        </div>
      </div>
    );
  }
);

MissedTradesWidget.displayName = 'MissedTradesWidget';

export {};
