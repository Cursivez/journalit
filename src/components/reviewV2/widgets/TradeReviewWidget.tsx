import React, {
  useCallback,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
  useImperativeHandle,
} from 'react';
import type JournalitPlugin from '../../../main';
import { Scope, type App } from 'obsidian';
import { TradeEditableMedia } from '../../trade/components/TradeEditableMedia';
import { getTradeMediaOwner } from '../../../services/trade/core/TradeMediaOwnership';
import {
  isEditingTradeReviewField,
  TradeReviewEditableValue,
  useTradeReviewJournalEditing,
  type TradeReviewJournalSaveHandle,
} from './TradeReviewInlineEditing';
import {
  isEditableJournalField,
  normalizeTradeJournalSelection,
} from '../../../services/trade/core/TradeJournalFields';
import type { TradeReviewData } from '../../../services/backend/types';
import type { CustomFieldDefinition } from '../../../types/customFields';
import { ImageCarousel } from '../../image/ImageCarousel';
import { useReviewTrades } from '../hooks/useReviewData';
import { useCurrency } from '../../../contexts/CurrencyContext';
import { useDisplayFormatter } from '../../../contexts/DisplayPolicyContext';
import { getCurrencyConfig } from '../../../utils/currencyConfig';
import { formatTradePositionSize } from '../../forms/trade/utils';
import { calculateEffectiveRMultiple } from '../../../utils/formatting';
import {
  getEffectivePnL,
  getExecutionFillPrices,
} from '../../../utils/tradeStatusUtils';
import { getTradeDirectionDisplayKind } from '../../../services/trade/core/TradeDirection';
import { useReviewReadOnly } from '../ReviewReadOnlyContext';
import { usePdfExportRender } from '../PdfExportRenderContext';
import { useShareCardRender } from '../ShareCardRenderContext';

import { t } from '../../../lang/helpers';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowUpRightFromSquare,
  Pencil,
} from '../../shared/icons/ObsidianIcon';
import { IconButton } from '../../ui/IconButton';
import { SegmentedProgress } from '../../shared/SegmentedProgress';
import { TextArea } from '../../core/TextArea';
import { StickyHeaderPortal, useStickyHeader } from '../../shared/StickyHeader';
import { keepReviewItemHeaderInPlaceOnCollapse } from './shared/reviewScrollUtils';
import { ReviewWidgetSkeleton } from './shared/ReviewWidgetSkeleton';
import { openReviewWidgetFile } from '../reviewWidgetNavigation';
import {
  orderTradeReviewQuestionsByHierarchy,
  resolveTradeReviewQuestionDepths,
  resolveVisibleTradeReviewQuestions,
  expandTradeReviewFieldGroups,
  getTradeReviewBuiltInFieldLabel,
  getTradeReviewCustomFieldId,
  isTradeReviewCustomFieldRef,
  resolveTradeReviewFieldLayout,
  type TradeReviewCardField,
  type TradeReviewChoiceOption,
  type TradeReviewFieldId,
  type TradeReviewQuestionConfig,
  type TradeReviewWidgetConfig,
} from './tradeReviewConfig';
import {
  getTradeReviewAnswerOptionId,
  getTradeReviewAnswerText,
  getTradeReviewOutcome,
  getTradeReviewQuestionOrder,
  getTradeReviewQuestionsForOutcome,
  getTradeReviewSelectedOptionId,
  includeLegacyAnsweredTradeReviewQuestions,
  type TradeReviewTradeOutcome,
} from './tradeReviewAnswers';
import { shareCaptureExcludeProps } from '../../../services/share/brandedCapture';
import { partitionMarkdownSectionsByHeading } from '../../../utils/markdownSectionExtractor';
import { formatDateDisplay } from '../../../utils/dateUtils';
import {
  formatLocalizedDateTime,
  formatLocalizedTime,
} from '../../../utils/localizedDateTime';
import { TradeReviewMarkdownText } from './TradeReviewMarkdownText';
import { Button } from '../../ui/Button';
import { cssVars } from '../../../styles/inlineStylePolicy';
import { useStickyFooterEdgeOffset } from './shared/useStickyFooterEdgeOffset';
import { notifyError } from '../../../utils/notify';

const RESOLVED_SAVE_PROMISE = Promise.resolve();

interface TradeReviewWidgetProps {
  filePath: string;
  plugin: JournalitPlugin;
  config?: TradeReviewWidgetConfig;
  preview?: boolean;
  previewData?: { trades: unknown[] };
}

type ReviewTrade = Record<string, unknown> & {
  id?: string | number;
  tradeId?: string;
  path?: string;
  instrument?: string;
  direction?: string;
  assetType?: string;
  optionType?: string;
  entryTime?: Date | string;
  exitTime?: Date | string;
  entryPrice?: number;
  exitPrice?: number;
  positionSize?: number;
  entries?: Array<{ time?: Date | string; price?: number; size?: number }>;
  exits?: Array<{ time?: Date | string; price?: number; size?: number }>;
  pnl?: number | null;
  authoritativePnl?: number | null;
  _originalPnlWasNull?: boolean;
  directPnL?: number | null;
  useDirectPnLInput?: boolean;
  rMultiple?: number;
  riskAmount?: number;
  stopLosses?: Array<{ price?: number }>;
  takeProfits?: Array<{ price?: number; closePercent?: number }>;
  commission?: number;
  fees?: number;
  mae?: number;
  mfe?: number;
  account?: string | string[];
  setup?: string[];
  mistake?: string[];
  tags?: string[];
  images?: string[] | string;
  tradeStatus?: string;
  tradeReview?: TradeReviewData;
  reviewed?: boolean;
  reviewedAt?: string;
  isMissedTrade?: boolean;
  isBacktestTrade?: boolean;
  isCopiedTrade?: boolean;
  reviewSessionVisible?: boolean;
  thesis?: string;
  notes?: string;
  customFields?: Record<string, unknown>;
  breakEvenAccountCurrentBalance?: number;
  breakEvenAccountCurrentBalanceTotal?: number;
};

type TradeReviewQuestionSaveHandle = {
  flushPendingSaves: () => Promise<void>;
};

const SESSION_VISIBLE_REVIEWED_PATHS_BY_REVIEW = new Map<string, Set<string>>();
const RECENT_REVIEW_TOGGLE_VISIBLE_UNTIL_BY_REVIEW = new Map<
  string,
  Map<string, number>
>();
const REVIEW_TOGGLE_VISIBILITY_GRACE_MS = 5000;
const LAST_NON_EMPTY_DISPLAY_TRADES_BY_REVIEW = new Map<
  string,
  { trades: ReviewTrade[]; visibleUntil: number }
>();
const REVIEW_CARD_EXPANSION_BY_REVIEW = new Map<string, Map<string, boolean>>();

function getStoredCardExpansion(
  reviewFilePath: string,
  cardKey: string
): boolean | undefined {
  return REVIEW_CARD_EXPANSION_BY_REVIEW.get(reviewFilePath)?.get(cardKey);
}

function setStoredCardExpansion(
  reviewFilePath: string,
  cardKey: string,
  expanded: boolean
): void {
  const reviewExpansion =
    REVIEW_CARD_EXPANSION_BY_REVIEW.get(reviewFilePath) ??
    new Map<string, boolean>();
  reviewExpansion.set(cardKey, expanded);
  REVIEW_CARD_EXPANSION_BY_REVIEW.set(reviewFilePath, reviewExpansion);
}

function focusAdjacentReviewTextarea(
  currentTextarea: HTMLTextAreaElement,
  direction: 1 | -1
): boolean {
  const widget = currentTextarea.closest<HTMLElement>(
    '.journalit-trade-review-widget'
  );
  if (!widget) return false;

  const textareas = Array.from(
    widget.querySelectorAll<HTMLTextAreaElement>(
      '.journalit-trade-review-textarea'
    )
  );
  const currentIndex = textareas.indexOf(currentTextarea);
  const nextTextarea = textareas[currentIndex + direction];
  if (!nextTextarea) return false;

  nextTextarea.focus();
  return true;
}

function isTradeReviewTextareaFocused(): boolean {
  
  return (
    window.activeDocument.activeElement?.classList.contains(
      'journalit-trade-review-textarea'
    ) ?? false
  );
}

function getSessionVisibleReviewedPaths(reviewFilePath: string): Set<string> {
  return new Set(
    SESSION_VISIBLE_REVIEWED_PATHS_BY_REVIEW.get(reviewFilePath) ?? []
  );
}

function setSessionVisibleReviewedPath(
  reviewFilePath: string,
  tradeFilePath: string,
  keepVisible: boolean
): Set<string> {
  const reviewRecentToggles =
    RECENT_REVIEW_TOGGLE_VISIBLE_UNTIL_BY_REVIEW.get(reviewFilePath) ??
    new Map<string, number>();
  reviewRecentToggles.set(
    tradeFilePath,
    Date.now() + REVIEW_TOGGLE_VISIBILITY_GRACE_MS
  );
  RECENT_REVIEW_TOGGLE_VISIBLE_UNTIL_BY_REVIEW.set(
    reviewFilePath,
    reviewRecentToggles
  );
  const nextPaths = getSessionVisibleReviewedPaths(reviewFilePath);
  if (keepVisible) {
    nextPaths.add(tradeFilePath);
  } else {
    nextPaths.delete(tradeFilePath);
  }

  if (nextPaths.size === 0) {
    SESSION_VISIBLE_REVIEWED_PATHS_BY_REVIEW.delete(reviewFilePath);
  } else {
    SESSION_VISIBLE_REVIEWED_PATHS_BY_REVIEW.set(reviewFilePath, nextPaths);
  }

  return nextPaths;
}

function hasRecentReviewToggle(
  reviewFilePath: string,
  tradeFilePath: string
): boolean {
  const reviewRecentToggles =
    RECENT_REVIEW_TOGGLE_VISIBLE_UNTIL_BY_REVIEW.get(reviewFilePath);
  const visibleUntil = reviewRecentToggles?.get(tradeFilePath);
  if (visibleUntil === undefined) return false;
  if (visibleUntil > Date.now()) return true;
  reviewRecentToggles?.delete(tradeFilePath);
  if (reviewRecentToggles?.size === 0) {
    RECENT_REVIEW_TOGGLE_VISIBLE_UNTIL_BY_REVIEW.delete(reviewFilePath);
  }
  return false;
}

function getStableDisplayTrades(
  reviewFilePath: string,
  displayTrades: ReviewTrade[],
  options: { isTransientRefresh: boolean } = { isTransientRefresh: false }
): ReviewTrade[] {
  if (displayTrades.length > 0) {
    LAST_NON_EMPTY_DISPLAY_TRADES_BY_REVIEW.set(reviewFilePath, {
      trades: displayTrades,
      visibleUntil: Date.now() + REVIEW_TOGGLE_VISIBILITY_GRACE_MS,
    });
    return displayTrades;
  }

  if (!options.isTransientRefresh) {
    LAST_NON_EMPTY_DISPLAY_TRADES_BY_REVIEW.delete(reviewFilePath);
    return displayTrades;
  }

  const lastDisplay =
    LAST_NON_EMPTY_DISPLAY_TRADES_BY_REVIEW.get(reviewFilePath);
  if (!lastDisplay) return displayTrades;
  if (lastDisplay.visibleUntil < Date.now()) {
    LAST_NON_EMPTY_DISPLAY_TRADES_BY_REVIEW.delete(reviewFilePath);
    return displayTrades;
  }
  return lastDisplay.trades;
}

function ReviewedCheckmark() {
  return (
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function asReviewTrades(value: unknown): ReviewTrade[] {
  return Array.isArray(value)
    ? value.filter((item): item is ReviewTrade =>
        Boolean(
          item &&
          typeof item === 'object' &&
          !Array.isArray(item) &&
          Reflect.get(item, 'isCopiedTrade') !== true
        )
      )
    : [];
}

function parseDate(value: Date | string | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function sameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function TradeTimeRange({ trade }: { trade: ReviewTrade }) {
  const entryDate = parseDate(trade.entryTime ?? trade.entries?.[0]?.time);
  const exitDate = parseDate(
    trade.exitTime ?? trade.exits?.[trade.exits.length - 1]?.time
  );
  if (!entryDate && !exitDate) return <>{t('common.na')}</>;
  const format =
    entryDate && exitDate && sameCalendarDay(entryDate, exitDate)
      ? formatLocalizedTime
      : formatLocalizedDateTime;
  return (
    <>
      <span className="journalit-trade-review-card-time-part">
        {entryDate ? format(entryDate) : '—'} →
      </span>{' '}
      <span className="journalit-trade-review-card-time-part">
        {exitDate ? format(exitDate) : t('widget.trade-review.time.open')}
      </span>
    </>
  );
}

function formatDuration(trade: ReviewTrade): string {
  const entryDate = parseDate(trade.entryTime ?? trade.entries?.[0]?.time);
  const exitDate = parseDate(
    trade.exitTime ?? trade.exits?.[trade.exits.length - 1]?.time
  );
  if (!entryDate || !exitDate) return t('common.na');
  const minutes = Math.max(
    0,
    Math.round((exitDate.getTime() - entryDate.getTime()) / 60000)
  );
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return remaining > 0 ? `${hours}h ${remaining}m` : `${hours}h`;
}

function normalizeImages(images: ReviewTrade['images']): string[] {
  if (!images) return [];
  if (Array.isArray(images)) {
    return images.flatMap(normalizeImagePath);
  }
  if (typeof images !== 'string') return [];
  const trimmed = images.trim();
  if (!trimmed) return [];
  try {
    const parsed: unknown = JSON.parse(trimmed);
    return Array.isArray(parsed)
      ? parsed.flatMap(normalizeImagePath)
      : normalizeImagePath(trimmed);
  } catch {
    return normalizeImagePath(trimmed);
  }
}

function normalizeImagePath(image: unknown): string[] {
  if (typeof image !== 'string') return [];
  const trimmed = image.trim().replace(/^['"]|['"]$/g, '');
  return trimmed ? [trimmed] : [];
}

function uniqueInstruments(trades: ReviewTrade[]): Set<string> {
  return new Set(
    trades.flatMap((trade) => {
      const instrument =
        typeof trade.instrument === 'string' ? trade.instrument.trim() : '';
      return instrument ? [instrument] : [];
    })
  );
}

function getTradeKey(trade: ReviewTrade, index: number): string {
  return String(trade.tradeId ?? trade.id ?? trade.path ?? `trade-${index}`);
}

function getDisplayQuestions(
  config: TradeReviewWidgetConfig,
  outcome: TradeReviewTradeOutcome,
  isOutcomeMasked: boolean
): TradeReviewQuestionConfig[] {
  if (isOutcomeMasked) return [];
  return getTradeReviewQuestionsForOutcome(config, outcome);
}

function getPreferredOutcomeLabel({
  outcome,
  displayRMultiples,
  effectiveR,
  pnl,
  currency,
  formatValue,
}: {
  outcome: TradeReviewTradeOutcome;
  displayRMultiples: boolean;
  effectiveR: number | undefined;
  pnl: number | null;
  currency: string;
  formatValue: ReturnType<typeof useDisplayFormatter>['formatValue'];
}): string {
  if (outcome === 'cancelled') {
    return t('tradelog.status.cancelled');
  }
  if (outcome === 'open') {
    return t('widget.trade-review.time.open');
  }
  if (outcome === 'unknown') {
    return t('common.unknown');
  }

  if (displayRMultiples) {
    return effectiveR !== undefined
      ? formatValue({ kind: 'rMultiple', value: effectiveR })
      : t('common.na');
  }

  return formatValue({ kind: 'pnl', value: pnl, currencyCode: currency });
}


function getChipField(
  trade: ReviewTrade,
  field: TradeReviewCardField
): {
  values: string[];
  selectionId: 'setup' | 'mistake' | 'tags' | null;
} | null {
  switch (field) {
    case 'account':
      return { values: formatItems(trade.account), selectionId: null };
    case 'setup':
      return {
        values: formatItems(
          normalizeTradeJournalSelection(trade.setup, 'setup')
        ),
        selectionId: 'setup',
      };
    case 'mistakes':
      return {
        values: formatItems(
          normalizeTradeJournalSelection(trade.mistake, 'mistake')
        ),
        selectionId: 'mistake',
      };
    case 'tags':
      return {
        values: formatItems(trade.tags),
        selectionId: 'tags',
      };
    default:
      return null;
  }
}

function formatItems(value: unknown): string[] {
  if (Array.isArray(value)) {
    
    return [
      ...new Set(
        value.filter(
          (item): item is string =>
            typeof item === 'string' && item.trim().length > 0
        )
      ),
    ];
  }
  if (typeof value === 'string' && value.trim()) return [value.trim()];
  return [];
}

function formatDirectionLabel(trade: ReviewTrade): string | null {
  const directionKind = getTradeDirectionDisplayKind({
    direction: trade.direction,
    assetType: trade.assetType,
    optionType: trade.optionType,
  });

  return directionKind === 'unknown' ? null : directionKind.toUpperCase();
}

type TradeReviewEditableField = React.ComponentProps<
  typeof TradeReviewEditableValue
>['field'];

type TradeReviewJournalEditing = ReturnType<
  typeof useTradeReviewJournalEditing
>;


type TradeReviewFieldDisplay = {
  id: string;
  label: string;
  
  editableField?: TradeReviewEditableField;
} & (
  | { kind: 'chips'; field: TradeReviewCardField; values: string[] }
  | {
      kind: 'text';
      value: string;
      
      markdownSourcePath?: string;
    }
);

function hasDisplayValue(item: TradeReviewFieldDisplay): boolean {
  return item.kind === 'chips'
    ? item.values.length > 0
    : isPresentDisplayValue(item.value);
}


function getShownFieldDisplays(
  items: TradeReviewFieldDisplay[],
  editing: TradeReviewJournalEditing
): TradeReviewFieldDisplay[] {
  return items.filter(
    (item) =>
      hasDisplayValue(item) ||
      (editing.enabled && item.editableField !== undefined)
  );
}

function TradeReviewMetrics({
  items,
  editing,
}: {
  items: TradeReviewFieldDisplay[];
  editing: TradeReviewJournalEditing;
}) {
  
  const shownItems = getShownFieldDisplays(items, editing);
  if (shownItems.length === 0) return null;

  return (
    <div
      className={`journalit-trade-review-metrics journalit-trade-review-metrics--count-${shownItems.length}`}
    >
      {shownItems.map((item) => {
        const empty = !hasDisplayValue(item);
        const valueEl = (
          <span className="journalit-trade-review-metric-value">
            {item.kind === 'chips' ? item.values.join(', ') : item.value}
          </span>
        );
        return (
          <div
            key={item.id}
            
            className={`journalit-trade-review-metric-card${
              item.editableField &&
              isEditingTradeReviewField(editing, item.editableField)
                ? ' journalit-trade-review-metric-card--editing'
                : ''
            }`}
            {...(empty ? shareCaptureExcludeProps : {})}
          >
            <span className="journalit-trade-review-metric-label">
              {item.label}
            </span>
            {item.editableField ? (
              <TradeReviewEditableValue
                editing={editing}
                field={item.editableField}
                empty={empty}
              >
                {valueEl}
              </TradeReviewEditableValue>
            ) : (
              valueEl
            )}
          </div>
        );
      })}
    </div>
  );
}


function TradeReviewFieldRow({
  item,
  editing,
  plugin,
}: {
  item: TradeReviewFieldDisplay;
  plugin: JournalitPlugin;
  editing: TradeReviewJournalEditing;
}) {
  const empty = !hasDisplayValue(item);
  const editable = (content: React.ReactNode) =>
    item.editableField ? (
      <TradeReviewEditableValue
        editing={editing}
        field={item.editableField}
        empty={empty}
      >
        {content}
      </TradeReviewEditableValue>
    ) : (
      content
    );

  return (
    <div
      data-context-field={item.id}
      className="journalit-trade-review-context-row"
      {...(empty ? shareCaptureExcludeProps : {})}
    >
      <span className="journalit-trade-review-context-label">{item.label}</span>
      {item.kind === 'chips' ? (
        <div className="journalit-trade-review-context-values">
          {editable(
            item.values.map((value) => (
              <span
                key={value}
                className={`journalit-trade-review-context-chip journalit-trade-review-context-chip--${item.field}`}
              >
                {value}
              </span>
            ))
          )}
        </div>
      ) : item.markdownSourcePath !== undefined ? (
        editable(
          <TradeReviewMarkdownText
            plugin={plugin}
            markdown={item.value}
            sourcePath={item.markdownSourcePath}
          />
        )
      ) : (
        editable(
          <span className="journalit-trade-review-context-text">
            {item.value}
          </span>
        )
      )}
    </div>
  );
}

function TradeReviewContext({
  items,
  editing,
  plugin,
}: {
  items: TradeReviewFieldDisplay[];
  editing: TradeReviewJournalEditing;
  plugin: JournalitPlugin;
}) {
  const shownItems = getShownFieldDisplays(items, editing);
  if (shownItems.length === 0) return null;

  return (
    <div className="journalit-trade-review-context">
      {shownItems.map((item) => (
        <TradeReviewFieldRow
          key={item.id}
          item={item}
          editing={editing}
          plugin={plugin}
        />
      ))}
    </div>
  );
}

function isPresentDisplayValue(value: string): boolean {
  const trimmedValue = value.trim();
  return trimmedValue.length > 0 && trimmedValue !== t('common.na');
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const parsedValue = Number(value.trim());
    return Number.isFinite(parsedValue) ? parsedValue : null;
  }
  return null;
}

function TradeReviewMoreContext({
  items,
  editing,
  plugin,
}: {
  items: TradeReviewFieldDisplay[];
  editing: TradeReviewJournalEditing;
  plugin: JournalitPlugin;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shownItems = getShownFieldDisplays(items, editing);
  if (shownItems.length === 0) return null;

  return (
    <div
      className={`journalit-trade-review-more-context ${isExpanded ? 'journalit-trade-review-more-context--expanded' : ''}`}
      
      {...(isExpanded ? {} : shareCaptureExcludeProps)}
    >
      <button
        type="button"
        className="journalit-trade-review-more-context-toggle"
        aria-expanded={isExpanded}
        onClick={() => {
          if (!isExpanded) {
            setIsExpanded(true);
            return;
          }
          void editing
            .save()
            .then(() => setIsExpanded(false))
            .catch(() => {
              // intentional
            });
        }}
      >
        <span
          className={`journalit-weekly-drc-accordion-indicator journalit-trade-review-more-context-chevron ${isExpanded ? 'is-expanded' : ''}`}
          aria-hidden="true"
        >
          <ChevronDown size={14} />
        </span>
        <span>{t('widget.trade-review.more-context')}</span>
        <span className="journalit-trade-review-more-context-count">
          {shownItems.filter(hasDisplayValue).length}
        </span>
      </button>
      {isExpanded && (
        <div className="journalit-trade-review-more-context-body">
          {shownItems.map((item) => (
            <TradeReviewFieldRow
              key={item.id}
              item={item}
              editing={editing}
              plugin={plugin}
            />
          ))}
        </div>
      )}
    </div>
  );
}


function formatContextScalar(value: unknown): string {
  if (Array.isArray(value)) {
    const formattedValues: string[] = [];
    for (const item of value) {
      const formattedValue = formatContextScalar(item);
      if (isPresentDisplayValue(formattedValue)) {
        formattedValues.push(formattedValue);
      }
    }
    return formattedValues.join(', ');
  }
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (typeof value === 'boolean')
    return value ? t('common.yes') : t('common.no');
  if (value instanceof Date) return formatDateDisplay(value);
  return '';
}


function formatTargetPrices(
  targets: Array<{ price?: number }> | undefined,
  formatPrice: (value: unknown) => string,
  emptyValue?: string
): string {
  if (!Array.isArray(targets)) return t('common.na');
  const values: string[] = [];
  for (const target of targets) {
    const formattedTarget = formatPrice(toFiniteNumber(target.price));
    if (isPresentDisplayValue(formattedTarget)) {
      values.push(formattedTarget);
    }
  }
  return values.length === 0 && emptyValue !== undefined
    ? emptyValue
    : values.join(', ');
}

function getCustomFieldValue(
  trade: ReviewTrade,
  field: CustomFieldDefinition
): unknown {
  if (
    trade.customFields &&
    Object.prototype.hasOwnProperty.call(trade.customFields, field.id)
  ) {
    return trade.customFields[field.id];
  }
  return trade[field.fieldKey];
}

interface TradeReviewFieldValueSources {
  trade: ReviewTrade;
  factValues: Partial<Record<TradeReviewCardField, string>>;
  customFieldDefinitions: CustomFieldDefinition[];
  formatCustomFieldValue: (value: unknown) => string;
  notesSections: string[] | undefined;
  
  notesSourcePath: string;
}


function buildFieldDisplays(
  fields: readonly TradeReviewFieldId[],
  {
    trade,
    factValues,
    customFieldDefinitions,
    formatCustomFieldValue,
    notesSections,
    notesSourcePath,
  }: TradeReviewFieldValueSources
): TradeReviewFieldDisplay[] {
  const items: TradeReviewFieldDisplay[] = [];
  const definitionsById = new Map(
    customFieldDefinitions.map((definition) => [definition.id, definition])
  );

  for (const field of fields) {
    if (isTradeReviewCustomFieldRef(field)) {
      const definition = definitionsById.get(
        getTradeReviewCustomFieldId(field)
      );
      if (!definition) continue;
      items.push({
        id: field,
        label: definition.label,
        kind: 'text',
        value: formatCustomFieldValue(getCustomFieldValue(trade, definition)),
        editableField: isEditableJournalField(definition)
          ? {
              kind: 'custom',
              id: definition.id,
              label: definition.label,
              definition,
            }
          : undefined,
      });
      continue;
    }
    if (field === 'customFields') continue;

    const label = getTradeReviewBuiltInFieldLabel(field);
    const chipField = getChipField(trade, field);
    if (chipField) {
      const { values, selectionId } = chipField;
      items.push({
        id: field,
        label,
        kind: 'chips',
        field,
        values,
        editableField: selectionId
          ? { kind: 'selection', id: selectionId, label }
          : undefined,
      });
      continue;
    }
    if (field === 'thesis') {
      items.push({
        id: field,
        label,
        kind: 'text',
        value: formatContextScalar(trade.thesis),
        editableField: { kind: 'text', id: 'thesis', label },
      });
      continue;
    }
    if (field === 'notes') {
      if (notesSections && notesSections.length > 0) {
        
        partitionMarkdownSectionsByHeading(
          typeof trade.notes === 'string' ? trade.notes : '',
          notesSections
        ).forEach((section, index) => {
          items.push({
            id: `notes:${index}`,
            label: section.heading,
            kind: 'text',
            value: section.content,
            markdownSourcePath: notesSourcePath,
          });
        });
      } else {
        items.push({
          id: field,
          label,
          kind: 'text',
          value: formatContextScalar(trade.notes),
          markdownSourcePath: notesSourcePath,
        });
      }
      continue;
    }
    items.push({
      id: field,
      label,
      kind: 'text',
      value: factValues[field] ?? '',
    });
  }

  return items;
}


function formatPositionSize({
  trade,
  currency,
  formatValue,
  isMasked,
}: {
  trade: ReviewTrade;
  currency: string;
  formatValue: ReturnType<typeof useDisplayFormatter>['formatValue'];
  isMasked: boolean;
}): string {
  const value = toFiniteNumber(trade.positionSize);
  if (isMasked || value === null) {
    return formatValue({
      kind: 'positionSize',
      value,
      fallback: t('common.na'),
    });
  }
  return formatTradePositionSize(
    value,
    trade.assetType,
    getCurrencyConfig(currency).locale
  );
}

function buildFactValues({
  trade,
  currency,
  formatPrice,
  formatValue,
  isPositionSizeMasked,
}: {
  trade: ReviewTrade;
  currency: string;
  formatPrice: (value: unknown, fillPrices?: readonly number[]) => string;
  formatValue: ReturnType<typeof useDisplayFormatter>['formatValue'];
  isPositionSizeMasked: boolean;
}): Partial<Record<TradeReviewCardField, string>> {
  const fillPrices = getExecutionFillPrices(trade);
  return {
    entry: formatPrice(
      trade.entryPrice ?? trade.entries?.[0]?.price,
      fillPrices.entry
    ),
    exit: formatPrice(
      trade.exitPrice ?? trade.exits?.[trade.exits.length - 1]?.price,
      fillPrices.exit
    ),
    duration: formatDuration(trade),
    risk: formatValue({
      kind: 'risk',
      value: toFiniteNumber(trade.riskAmount),
      currencyCode: currency,
      fallback: t('common.na'),
    }),
    positionSize: formatPositionSize({
      trade,
      currency,
      formatValue,
      isMasked: isPositionSizeMasked,
    }),
    stopLoss: formatTargetPrices(trade.stopLosses, formatPrice, t('common.na')),
    takeProfit: formatTargetPrices(trade.takeProfits, formatPrice),
    fees: formatValue({
      kind: 'fee',
      value: toFiniteNumber(trade.fees),
      currencyCode: currency,
      fallback: t('common.na'),
    }),
    commission: formatValue({
      kind: 'fee',
      value: toFiniteNumber(trade.commission),
      currencyCode: currency,
      fallback: t('common.na'),
    }),
    mae: formatValue({
      kind: 'money',
      value: toFiniteNumber(trade.mae),
      currencyCode: currency,
      fallback: t('common.na'),
    }),
    mfe: formatValue({
      kind: 'money',
      value: toFiniteNumber(trade.mfe),
      currencyCode: currency,
      fallback: t('common.na'),
    }),
  };
}

const TradeReviewQuestionInput = React.memo(function TradeReviewQuestionInput({
  question,
  labelId,
  persistedValue,
  onDraftChange,
  onFocusLeave,
}: {
  question: TradeReviewQuestionConfig;
  labelId: string;
  persistedValue: string;
  onDraftChange: (question: TradeReviewQuestionConfig, value: string) => void;
  
  onFocusLeave: () => void;
}) {
  const readOnly = useReviewReadOnly();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const hasLocalDraftRef = useRef(false);
  const isFocusedRef = useRef(false);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    if (textarea.value === persistedValue) {
      hasLocalDraftRef.current = false;
      return;
    }

    if (isFocusedRef.current || hasLocalDraftRef.current) return;
    textarea.value = persistedValue;
  }, [persistedValue]);

  return (
    <TextArea
      ref={textareaRef}
      className="journalit-trade-review-textarea"
      aria-labelledby={labelId}
      defaultValue={persistedValue}
      readOnly={readOnly}
      spellCheck={false}
      placeholder={
        question.placeholder || t('widget.trade-review.placeholder.default')
      }
      rows={3}
      onFocus={() => {
        isFocusedRef.current = true;
      }}
      onChange={(value) => {
        if (readOnly) return;
        hasLocalDraftRef.current = true;
        onDraftChange(question, value);
      }}
      onKeyDownCapture={(event) => {
        if (event.key !== 'Tab') return;

        const focusedAdjacentTextarea = focusAdjacentReviewTextarea(
          event.currentTarget,
          event.shiftKey ? -1 : 1
        );
        if (focusedAdjacentTextarea) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onBlur={(event) => {
        isFocusedRef.current = false;
        
        if (
          event.relatedTarget?.classList.contains(
            'journalit-trade-review-textarea'
          )
        ) {
          return;
        }
        onFocusLeave();
      }}
    />
  );
});

function TradeReviewChoiceOptions({
  question,
  labelId,
  isSelected,
  onPick,
}: {
  question: TradeReviewQuestionConfig;
  labelId: string;
  isSelected: (option: TradeReviewChoiceOption) => boolean;
  onPick: (option: TradeReviewChoiceOption) => void;
}) {
  const readOnly = useReviewReadOnly();
  return (
    <div
      className="journalit-trade-review-step-options"
      role="radiogroup"
      aria-labelledby={labelId}
    >
      {pickableTradeReviewOptions(question).map((option, index) => {
        const selected = isSelected(option);
        return (
          <Button
            key={option.id}
            variant="secondary"
            role="radio"
            aria-checked={selected}
            disabled={readOnly}
            className={`journalit-trade-review-step-option${selected ? ' is-selected' : ''}`}
            onClick={() => onPick(option)}
          >
            <kbd className="journalit-trade-review-step-key">
              {String.fromCharCode(65 + index)}
            </kbd>
            <span className="journalit-trade-review-step-option-text">
              {option.label}
            </span>
          </Button>
        );
      })}
    </div>
  );
}

function pickableTradeReviewOptions(
  question: TradeReviewQuestionConfig
): TradeReviewChoiceOption[] {
  return (question.options ?? []).filter((option) => option.label.trim());
}

function shouldRetainTradeReviewChoiceDraft({
  review,
  question,
  questions,
  draft,
  saveInFlight,
}: {
  review: TradeReviewData | undefined;
  question: TradeReviewQuestionConfig;
  questions: TradeReviewQuestionConfig[];
  draft: { value: string; optionId?: string };
  saveInFlight: boolean;
}): boolean {
  if (saveInFlight) return true;
  const persistedOptionId = getTradeReviewAnswerOptionId(review, question);
  const persistedValue = getTradeReviewAnswerText(review, question, questions);
  const persistedMatches = draft.optionId
    ? persistedOptionId === draft.optionId
    : persistedOptionId === undefined &&
      persistedValue.trim() === draft.value.trim();
  return !persistedMatches;
}

type ChoiceDrafts = Record<string, { value: string; optionId?: string }>;

function pruneSettledChoiceDrafts(
  current: ChoiceDrafts,
  review: TradeReviewData | undefined,
  questions: TradeReviewQuestionConfig[],
  inFlightSaveCounts: Map<string, number>
): ChoiceDrafts {
  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  const entries = Object.entries(current).filter(([questionId, draft]) => {
    const question = questionsById.get(questionId);
    if (!question) return false;
    return shouldRetainTradeReviewChoiceDraft({
      review,
      question,
      questions,
      draft,
      saveInFlight: inFlightSaveCounts.has(questionId),
    });
  });
  return entries.length === Object.keys(current).length
    ? current
    : Object.fromEntries(entries);
}

function useTradeReviewChoiceDrafts({
  review,
  questions,
  commitQuestionSave,
}: {
  review: TradeReviewData | undefined;
  questions: TradeReviewQuestionConfig[];
  commitQuestionSave: (
    question: TradeReviewQuestionConfig,
    value: string
  ) => Promise<void>;
}): {
  choiceDrafts: ChoiceDrafts;
  handleChoiceSelect: (
    question: TradeReviewQuestionConfig,
    value: string
  ) => void;
} {
  const [choiceDrafts, setChoiceDrafts] = useState<ChoiceDrafts>({});
  const inFlightSaveCountsRef = useRef<Map<string, number>>(new Map());
  const latestPersistedRef = useRef({ review, questions });

  const handleChoiceSelect = useCallback(
    (question: TradeReviewQuestionConfig, value: string) => {
      const optionId = question.options?.find(
        (option) => option.label.trim() === value.trim()
      )?.id;
      setChoiceDrafts((current) => ({
        ...current,
        [question.id]: { value, optionId },
      }));
      const counts = inFlightSaveCountsRef.current;
      counts.set(question.id, (counts.get(question.id) ?? 0) + 1);
      const finishSave = (failed: boolean): void => {
        const remaining = (counts.get(question.id) ?? 1) - 1;
        if (remaining <= 0) {
          counts.delete(question.id);
          if (failed) {
            setChoiceDrafts((current) => {
              const next = { ...current };
              delete next[question.id];
              return next;
            });
            return;
          }
          
          
          setChoiceDrafts((current) =>
            pruneSettledChoiceDrafts(
              current,
              latestPersistedRef.current.review,
              latestPersistedRef.current.questions,
              counts
            )
          );
        } else {
          counts.set(question.id, remaining);
        }
      };
      void commitQuestionSave(question, value).then(
        () => finishSave(false),
        () => finishSave(true)
      );
    },
    [commitQuestionSave]
  );

  useEffect(() => {
    latestPersistedRef.current = { review, questions };
    setChoiceDrafts((current) =>
      pruneSettledChoiceDrafts(
        current,
        review,
        questions,
        inFlightSaveCountsRef.current
      )
    );
  }, [questions, review]);

  return { choiceDrafts, handleChoiceSelect };
}

function useFocusStepOnOpen(
  position: TradeReviewPosition | null,
  stepRef: React.RefObject<HTMLDivElement | null>,
  focusOnOpenRef: React.RefObject<boolean>,
  lastEditedRef: React.RefObject<string | null>
) {
  useEffect(() => {
    if (!focusOnOpenRef.current) return;
    focusOnOpenRef.current = false;
    const step = stepRef.current;
    const edited = position?.kind === 'summary' ? lastEditedRef.current : null;
    if (position?.kind !== 'question') lastEditedRef.current = null;
    const entry = edited
      ? Array.from(
          step?.querySelectorAll<HTMLElement>('[data-question-id]') ?? []
        ).find((element) => element.dataset.questionId === edited)
      : undefined;
    (
      entry ??
      step?.querySelector<HTMLElement>(
        'textarea, button[role="radio"], .journalit-trade-review-summary-finish'
      )
    )?.focus({ preventScroll: true });
  }, [position, stepRef, focusOnOpenRef, lastEditedRef]);
}

function groupTradeReviewThreads(
  visibleQuestions: TradeReviewQuestionConfig[],
  questionDepths: Map<string, number>
): TradeReviewQuestionConfig[][] {
  const threads: TradeReviewQuestionConfig[][] = [];
  for (const question of visibleQuestions) {
    if ((questionDepths.get(question.id) ?? 0) === 0 || threads.length === 0) {
      threads.push([question]);
    } else {
      threads[threads.length - 1].push(question);
    }
  }
  return threads;
}

function resolveShownTradeReviewStep(
  position: TradeReviewPosition | null,
  visibleQuestions: TradeReviewQuestionConfig[],
  isAnswered: (question: TradeReviewQuestionConfig) => boolean
): {
  shown: TradeReviewPosition;
  active: TradeReviewQuestionConfig | undefined;
} {
  const firstOpen = visibleQuestions.find((question) => !isAnswered(question));
  const shown: TradeReviewPosition =
    position ??
    (firstOpen ? { kind: 'question', id: firstOpen.id } : { kind: 'done' });
  const active =
    shown.kind === 'question'
      ? (visibleQuestions.find((question) => question.id === shown.id) ??
        firstOpen)
      : undefined;
  return { shown, active };
}

function useTradeReviewQuestionSaves({
  plugin,
  tradePath,
  orderedQuestions,
  ref,
}: {
  plugin: JournalitPlugin;
  tradePath?: string;
  orderedQuestions: TradeReviewQuestionConfig[];
  ref?: React.Ref<TradeReviewQuestionSaveHandle>;
}) {
  const readOnly = useReviewReadOnly();
  const saveTimersRef = useRef<Record<string, number>>({});
  const pendingSavesRef = useRef<
    Record<
      string,
      {
        question: TradeReviewQuestionConfig;
        value: string;
      }
    >
  >({});
  const saveQueueRef = useRef<Promise<void>>(RESOLVED_SAVE_PROMISE);
  const inFlightSaveCountsRef = useRef<Map<string, number>>(new Map());
  const [settledSaveCount, setSettledSaveCount] = useState(0);
  const isSaving = useCallback(
    (questionId: string) =>
      pendingSavesRef.current[questionId] !== undefined ||
      inFlightSaveCountsRef.current.has(questionId),
    []
  );
  const questionOrder = useMemo(
    () => getTradeReviewQuestionOrder(orderedQuestions),
    [orderedQuestions]
  );

  const commitQuestionSave = useCallback(
    (question: TradeReviewQuestionConfig, value: string) => {
      if (readOnly || !tradePath) return saveQueueRef.current;

      const commit = async () => {
        await plugin.tradeService.updateTradeReviewQuestion(
          tradePath,
          question.id,
          question.label,
          value,
          'user-input',
          questionOrder,
          getTradeReviewSelectedOptionId(question, value)
        );
      };

      const save = saveQueueRef.current.catch(() => undefined).then(commit);
      saveQueueRef.current = save;
      const counts = inFlightSaveCountsRef.current;
      counts.set(question.id, (counts.get(question.id) ?? 0) + 1);
      const settle = () => {
        const remaining = (counts.get(question.id) ?? 1) - 1;
        if (remaining <= 0) counts.delete(question.id);
        else counts.set(question.id, remaining);
        setSettledSaveCount((count) => count + 1);
      };
      void save.then(settle, settle);
      return save;
    },
    [questionOrder, plugin.tradeService, tradePath, readOnly]
  );

  const flushPendingSaves = useCallback(async () => {
    Object.values(saveTimersRef.current).forEach((timerId) => {
      window.clearTimeout(timerId);
    });
    saveTimersRef.current = {};

    Object.values(pendingSavesRef.current).forEach(({ question, value }) => {
      void commitQuestionSave(question, value);
    });
    pendingSavesRef.current = {};

    await saveQueueRef.current;
  }, [commitQuestionSave]);

  useImperativeHandle(
    ref,
    () => ({
      flushPendingSaves,
    }),
    [flushPendingSaves]
  );

  
  
  const saveOnFocusLeave = useCallback(() => {
    void flushPendingSaves();
  }, [flushPendingSaves]);

  
  
  
  
  const flushPendingSavesRef = useRef(flushPendingSaves);
  useEffect(() => {
    flushPendingSavesRef.current = flushPendingSaves;
  }, [flushPendingSaves]);
  useEffect(() => {
    const flushOnUnmount = flushPendingSavesRef;
    return () => {
      void flushOnUnmount.current();
    };
  }, []);

  const flushQuestionSave = useCallback(
    (questionId: string) => {
      const timerId = saveTimersRef.current[questionId];
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
        delete saveTimersRef.current[questionId];
      }

      const pendingSave = pendingSavesRef.current[questionId];
      if (!pendingSave) return;
      delete pendingSavesRef.current[questionId];
      void commitQuestionSave(pendingSave.question, pendingSave.value);
    },
    [commitQuestionSave]
  );

  const scheduleQuestionSave = useCallback(
    (question: TradeReviewQuestionConfig, value: string) => {
      const existingTimerId = saveTimersRef.current[question.id];
      if (existingTimerId !== undefined) {
        window.clearTimeout(existingTimerId);
      }

      pendingSavesRef.current[question.id] = { question, value };
      saveTimersRef.current[question.id] = window.setTimeout(() => {
        if (isTradeReviewTextareaFocused()) {
          scheduleQuestionSave(question, value);
          return;
        }

        flushQuestionSave(question.id);
      }, 500);
    },
    [flushQuestionSave]
  );

  return {
    commitQuestionSave,
    flushPendingSaves,
    isSaving,
    saveOnFocusLeave,
    scheduleQuestionSave,
    settledSaveCount,
  };
}

type TextDrafts = Record<string, string>;

function pruneSettledTextDrafts(
  current: TextDrafts,
  review: TradeReviewData | undefined,
  questions: TradeReviewQuestionConfig[],
  isSaving: (questionId: string) => boolean
): TextDrafts {
  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  const entries = Object.entries(current).filter(([questionId, draft]) => {
    const question = questionsById.get(questionId);
    if (!question) return false;
    if (isSaving(questionId)) return true;
    return (
      getTradeReviewAnswerText(review, question, questions).trim() !==
      draft.trim()
    );
  });
  return entries.length === Object.keys(current).length
    ? current
    : Object.fromEntries(entries);
}

function useTradeReviewTextDrafts({
  review,
  questions,
  isSaving,
  settledSaveCount,
}: {
  review: TradeReviewData | undefined;
  questions: TradeReviewQuestionConfig[];
  isSaving: (questionId: string) => boolean;
  settledSaveCount: number;
}): {
  textDrafts: TextDrafts;
  setTextDraft: (questionId: string, value: string) => void;
} {
  const [textDrafts, setTextDrafts] = useState<TextDrafts>({});
  const setTextDraft = useCallback((questionId: string, value: string) => {
    setTextDrafts((current) => ({ ...current, [questionId]: value }));
  }, []);
  useEffect(() => {
    setTextDrafts((current) =>
      pruneSettledTextDrafts(current, review, questions, isSaving)
    );
  }, [isSaving, questions, review, settledSaveCount]);
  return { textDrafts, setTextDraft };
}

export function TradeReviewQuestions({
  plugin,
  tradePath,
  questions,
  review,
  ref,
}: {
  plugin: JournalitPlugin;
  tradePath?: string;
  questions: TradeReviewQuestionConfig[];
  review: TradeReviewData | undefined;
  ref?: React.Ref<TradeReviewQuestionSaveHandle>;
}) {
  const readOnly = useReviewReadOnly();
  const shareCardRender = useShareCardRender();
  const pdfExportRender = usePdfExportRender();
  const capture = shareCardRender || pdfExportRender;
  const orderedQuestions = useMemo(
    () => orderTradeReviewQuestionsByHierarchy(questions),
    [questions]
  );
  const questionDepths = useMemo(
    () => resolveTradeReviewQuestionDepths(orderedQuestions),
    [orderedQuestions]
  );

  const {
    commitQuestionSave,
    flushPendingSaves,
    isSaving,
    saveOnFocusLeave,
    scheduleQuestionSave,
    settledSaveCount,
  } = useTradeReviewQuestionSaves({
    plugin,
    tradePath,
    orderedQuestions,
    ref,
  });

  const { choiceDrafts, handleChoiceSelect } = useTradeReviewChoiceDrafts({
    review,
    questions: orderedQuestions,
    commitQuestionSave,
  });

  const { textDrafts, setTextDraft } = useTradeReviewTextDrafts({
    review,
    questions,
    isSaving,
    settledSaveCount,
  });
  const [position, setPosition] = useState<TradeReviewPosition | null>(null);
  const [editing, setEditing] = useState(false);
  const pickTimerRef = useRef<number | undefined>(undefined);
  const focusOnOpenRef = useRef(false);
  const lastEditedRef = useRef<string | null>(null);
  const stepRef = useRef<HTMLDivElement | null>(null);
  const labelId = useId();
  const handleTextDraftChange = useCallback(
    (question: TradeReviewQuestionConfig, value: string) => {
      setPosition(
        (current) => current ?? { kind: 'question', id: question.id }
      );
      setTextDraft(question.id, value);
      scheduleQuestionSave(question, value);
    },
    [scheduleQuestionSave, setTextDraft]
  );

  useEffect(() => () => window.clearTimeout(pickTimerRef.current), []);

  useFocusStepOnOpen(position, stepRef, focusOnOpenRef, lastEditedRef);

  if (questions.length === 0) {
    return null;
  }

  const getEffectiveAnswer = (question: TradeReviewQuestionConfig): string =>
    choiceDrafts[question.id]?.value ??
    textDrafts[question.id] ??
    getTradeReviewAnswerText(review, question, questions);

  const getEffectiveOptionId = (
    question: TradeReviewQuestionConfig
  ): string | undefined => {
    const draft = choiceDrafts[question.id];
    return draft
      ? draft.optionId
      : getTradeReviewAnswerOptionId(review, question);
  };

  const isAnswered = (question: TradeReviewQuestionConfig): boolean =>
    getEffectiveAnswer(question).trim() !== '';

  const visibleQuestions = resolveVisibleTradeReviewQuestions(
    orderedQuestions,
    getEffectiveAnswer,
    getEffectiveOptionId
  );

  const moveTo = (next: TradeReviewPosition) => {
    window.clearTimeout(pickTimerRef.current);
    void flushPendingSaves();
    focusOnOpenRef.current = next.kind !== 'done';
    if (next.kind !== 'question') setEditing(false);
    setPosition(next);
  };
  const openQuestion = (id: string) => moveTo({ kind: 'question', id });
  const showSummary = () => moveTo({ kind: 'summary' });
  const editQuestion = (id: string) => {
    setEditing(true);
    lastEditedRef.current = id;
    openQuestion(id);
  };

  const { shown, active } = resolveShownTradeReviewStep(
    readOnly || capture ? { kind: 'done' } : position,
    visibleQuestions,
    isAnswered
  );

  const threads = groupTradeReviewThreads(visibleQuestions, questionDepths);

  if (shown.kind === 'done' || visibleQuestions.length === 0) {
    return (
      <TradeReviewAnsweredDigest
        threads={threads}
        readOnly={readOnly || capture}
        getAnswer={getEffectiveAnswer}
        onEdit={editQuestion}
      />
    );
  }

  if (!active) {
    return (
      <TradeReviewSummary
        stepRef={stepRef}
        threads={threads}
        getAnswer={getEffectiveAnswer}
        onBack={() =>
          openQuestion(visibleQuestions[visibleQuestions.length - 1].id)
        }
        onForward={() => openQuestion(visibleQuestions[0].id)}
        onEdit={editQuestion}
        onFinish={() => moveTo({ kind: 'done' })}
      />
    );
  }

  return (
    <TradeReviewQuestionStep
      app={plugin.app}
      stepRef={stepRef}
      labelId={labelId}
      active={active}
      threads={threads}
      visibleQuestions={visibleQuestions}
      editing={editing}
      persistedText={
        textDrafts[active.id] ??
        getTradeReviewAnswerText(review, active, questions)
      }
      pickTimerRef={pickTimerRef}
      isAnswered={isAnswered}
      getEffectiveAnswer={getEffectiveAnswer}
      getEffectiveOptionId={getEffectiveOptionId}
      onOpenQuestion={openQuestion}
      onShowSummary={showSummary}
      onPin={() => {
        if (position === null) setPosition({ kind: 'question', id: active.id });
      }}
      onChoiceSelect={handleChoiceSelect}
      onTextDraftChange={handleTextDraftChange}
      onFocusLeave={saveOnFocusLeave}
    />
  );
}

function useAdvanceShortcutWhileTyping(
  app: App,
  stepRef: React.RefObject<HTMLDivElement | null>,
  onAdvance: () => void
): {
  onFocus: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur: () => void;
} {
  const [typing, setTyping] = useState(false);
  const advance = useEffectEvent(onAdvance);
  useEffect(() => {
    if (!typing) return;
    const scope = new Scope(app.scope);
    scope.register(['Mod'], 'Enter', () => {
      const step = stepRef.current;
      const focused = step?.ownerDocument.activeElement;
      if (!step || !focused || focused.tagName !== 'TEXTAREA') return true;
      if (!step.contains(focused)) return true;
      advance();
      return false;
    });
    app.keymap.pushScope(scope);
    return () => app.keymap.popScope(scope);
  }, [app, stepRef, typing]);
  return {
    onFocus: (event) => setTyping(event.target.tagName === 'TEXTAREA'),
    onBlur: () => setTyping(false),
  };
}

function TradeReviewQuestionStep({
  app,
  stepRef,
  labelId,
  active,
  threads,
  visibleQuestions,
  editing,
  persistedText,
  pickTimerRef,
  isAnswered,
  getEffectiveAnswer,
  getEffectiveOptionId,
  onOpenQuestion,
  onShowSummary,
  onPin,
  onChoiceSelect,
  onTextDraftChange,
  onFocusLeave,
}: {
  app: App;
  stepRef: React.RefObject<HTMLDivElement | null>;
  labelId: string;
  active: TradeReviewQuestionConfig;
  threads: TradeReviewQuestionConfig[][];
  visibleQuestions: TradeReviewQuestionConfig[];
  editing: boolean;
  persistedText: string;
  pickTimerRef: React.RefObject<number | undefined>;
  isAnswered: (question: TradeReviewQuestionConfig) => boolean;
  getEffectiveAnswer: (question: TradeReviewQuestionConfig) => string;
  getEffectiveOptionId: (
    question: TradeReviewQuestionConfig
  ) => string | undefined;
  onOpenQuestion: (id: string) => void;
  onShowSummary: () => void;
  onPin: () => void;
  onChoiceSelect: (question: TradeReviewQuestionConfig, value: string) => void;
  onTextDraftChange: (
    question: TradeReviewQuestionConfig,
    value: string
  ) => void;
  onFocusLeave: () => void;
}) {
  const advanceRef = useRef<() => void>(() => undefined);
  const index = visibleQuestions.indexOf(active);
  const threadIndex = threads.findIndex((thread) => thread.includes(active));
  const isFollowUp = threads[threadIndex][0] !== active;

  const thread = threads[threadIndex];
  const next = editing
    ? thread.slice(thread.indexOf(active) + 1).find((q) => !isAnswered(q))
    : visibleQuestions[index + 1];
  const advance = () => {
    if (next) onOpenQuestion(next.id);
    else onShowSummary();
  };
  const back = () => {
    const previous = visibleQuestions[index - 1];
    if (previous) onOpenQuestion(previous.id);
    else onShowSummary();
  };
  useEffect(() => {
    advanceRef.current = advance;
  });

  const pin = onPin;

  const pick = (option: TradeReviewChoiceOption) => {
    pin();
    onChoiceSelect(active, option.label.trim());
    window.clearTimeout(pickTimerRef.current);
    pickTimerRef.current = window.setTimeout(
      () => advanceRef.current(),
      TRADE_REVIEW_PICK_ADVANCE_MS
    );
  };

  const selectedOptionId = getEffectiveOptionId(active);
  const selectedLabel = getEffectiveAnswer(active).trim();
  const isSelected = (option: TradeReviewChoiceOption) =>
    selectedOptionId
      ? selectedOptionId === option.id
      : selectedLabel === option.label.trim();

  const typingShortcut = useAdvanceShortcutWhileTyping(app, stepRef, advance);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      active.type !== 'choice' ||
      event.key.length !== 1 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    ) {
      return;
    }
    const option =
      pickableTradeReviewOptions(active)[
        event.key.toUpperCase().charCodeAt(0) - 65
      ];
    if (option) {
      event.preventDefault();
      pick(option);
    }
  };

  return (
    <div
      ref={stepRef}
      className="journalit-trade-review-step"
      onKeyDown={onKeyDown}
      onFocus={typingShortcut.onFocus}
      onBlur={typingShortcut.onBlur}
    >
      <TradeReviewStepProgress
        threads={threads}
        isAnswered={isAnswered}
        currentThread={threadIndex}
        count={`${t('widget.trade-review.step-count', {
          current: String(threadIndex + 1),
          total: String(threads.length),
        })}${isFollowUp ? ` · ${t('widget.trade-review.step-follow-up')}` : ''}`}
        onBack={back}
        onForward={advance}
        forwardIsDone={!next}
        forwardLabel={
          next
            ? t('widget.trade-review.next-question')
            : editing
              ? t('widget.trade-review.back-to-summary')
              : t('widget.trade-review.done-answering')
        }
      />

      <h3 id={labelId} className="journalit-trade-review-step-label">
        {active.label}
      </h3>

      {active.type === 'choice' ? (
        <TradeReviewChoiceOptions
          question={active}
          labelId={labelId}
          isSelected={isSelected}
          onPick={pick}
        />
      ) : (
        <div
          className="journalit-trade-review-step-field"
          {...(isAnswered(active) ? {} : shareCaptureExcludeProps)}
        >
          <TradeReviewQuestionInput
            key={active.id}
            question={active}
            labelId={labelId}
            persistedValue={persistedText}
            onDraftChange={onTextDraftChange}
            onFocusLeave={onFocusLeave}
          />
        </div>
      )}
    </div>
  );
}

function answerParagraphs(answer: string): { offset: number; text: string }[] {
  const paragraphs: { offset: number; text: string }[] = [];
  const separator = /\n\s*\n/g;
  let offset = 0;
  for (const match of answer.matchAll(separator)) {
    paragraphs.push({ offset, text: answer.slice(offset, match.index) });
    offset = match.index + match[0].length;
  }
  paragraphs.push({ offset, text: answer.slice(offset) });
  return paragraphs;
}

function TradeReviewStepProgress({
  threads,
  isAnswered,
  currentThread,
  count,
  onBack,
  onForward,
  forwardLabel,
  forwardIsDone = false,
}: {
  threads: TradeReviewQuestionConfig[][];
  isAnswered: (question: TradeReviewQuestionConfig) => boolean;
  currentThread: number;
  count: string;
  onBack: () => void;
  onForward: () => void;
  forwardLabel: string;
  forwardIsDone?: boolean;
}) {
  return (
    <div className="journalit-trade-review-step-progress">
      <IconButton
        ariaLabel={t('widget.trade-review.previous-question')}
        tooltip={false}
        className="journalit-trade-review-step-nav is-back"
        onClick={onBack}
        {...shareCaptureExcludeProps}
      >
        <ChevronLeft size={16} />
      </IconButton>
      <span className="journalit-trade-review-step-count">{count}</span>
      <SegmentedProgress
        className="journalit-trade-review-step-bar"
        steps={threads.map((thread, i) => ({
          key: thread[0].id,
          met: thread.every(isAnswered),
          current: i === currentThread,
        }))}
      />
      <IconButton
        ariaLabel={forwardLabel}
        tooltip={false}
        className={`journalit-trade-review-step-nav is-forward${forwardIsDone ? ' is-done' : ''}`}
        onClick={onForward}
        {...shareCaptureExcludeProps}
      >
        {forwardIsDone ? <Check size={16} /> : <ChevronRight size={16} />}
      </IconButton>
    </div>
  );
}

function TradeReviewSummary({
  stepRef,
  threads,
  getAnswer,
  onBack,
  onForward,
  onEdit,
  onFinish,
}: {
  stepRef: React.Ref<HTMLDivElement>;
  threads: TradeReviewQuestionConfig[][];
  getAnswer: (question: TradeReviewQuestionConfig) => string;
  onBack: () => void;
  onForward: () => void;
  onEdit: (id: string) => void;
  onFinish: () => void;
}) {
  const isAnswered = (question: TradeReviewQuestionConfig) =>
    getAnswer(question).trim() !== '';
  const openCount = threads.flat().filter((q) => !isAnswered(q)).length;
  const { footerRef, edgeOffset, statusBarClearance } =
    useStickyFooterEdgeOffset();
  return (
    <div
      ref={stepRef}
      className="journalit-trade-review-step journalit-trade-review-summary"
    >
      <TradeReviewStepProgress
        threads={threads}
        isAnswered={isAnswered}
        currentThread={-1}
        count={t('widget.trade-review.summary')}
        onBack={onBack}
        onForward={onForward}
        forwardLabel={t('widget.trade-review.next-question')}
      />
      <ol className="journalit-trade-review-summary-list">
        {threads.map((thread, i) => (
          <li
            key={thread[0].id}
            className="journalit-trade-review-summary-thread"
          >
            <span
              className="journalit-trade-review-summary-number"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="journalit-trade-review-summary-items">
              {thread.map((question, k) => {
                const answer = getAnswer(question).trim();
                return (
                  <Button
                    key={question.id}
                    variant="plain"
                    data-question-id={question.id}
                    className={`journalit-trade-review-summary-entry${k > 0 ? ' is-follow-up' : ''}${answer ? '' : ' is-empty'}`}
                    onClick={() => onEdit(question.id)}
                    {...(answer ? {} : shareCaptureExcludeProps)}
                  >
                    <span className="journalit-trade-review-summary-question">
                      {question.label}
                    </span>
                    <span className="journalit-trade-review-summary-answer">
                      {answer
                        ? answerParagraphs(answer).map((paragraph) => (
                            <span key={paragraph.offset}>{paragraph.text}</span>
                          ))
                        : t('widget.trade-review.no-answer')}
                    </span>
                    <Pencil
                      size={14}
                      className="journalit-trade-review-summary-edit"
                      {...shareCaptureExcludeProps}
                    />
                  </Button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      <div
        ref={footerRef}
        className="journalit-trade-review-summary-footer"
        style={cssVars({
          '--journalit-trade-review-summary-footer-edge-offset': `${edgeOffset}px`,
          '--journalit-trade-review-summary-footer-status-bar': `${statusBarClearance}px`,
        })}
        {...shareCaptureExcludeProps}
      >
        <span className="journalit-trade-review-summary-open">
          {openCount === 0
            ? t('widget.trade-review.all-answered')
            : t('widget.trade-review.not-answered-count', {
                count: String(openCount),
              })}
        </span>
        <Button
          variant="primary"
          className="journalit-trade-review-summary-finish"
          onClick={onFinish}
        >
          {t('widget.trade-review.finish')}
        </Button>
      </div>
    </div>
  );
}

type TradeReviewPosition =
  | { kind: 'question'; id: string }
  | { kind: 'summary' }
  | { kind: 'done' };

const TRADE_REVIEW_PICK_ADVANCE_MS = 220;

function TradeReviewAnsweredDigest({
  threads,
  readOnly,
  getAnswer,
  onEdit,
}: {
  threads: TradeReviewQuestionConfig[][];
  readOnly: boolean;
  getAnswer: (question: TradeReviewQuestionConfig) => string;
  onEdit: (id: string) => void;
}) {
  const shown = threads.flatMap((thread) => {
    const kept = readOnly
      ? thread.filter((question) => getAnswer(question).trim())
      : thread;
    return kept.length > 0 ? [kept] : [];
  });
  if (shown.length === 0) return null;

  const entry = (question: TradeReviewQuestionConfig) => {
    const answer = getAnswer(question).trim();
    const empty = (
      <span className="journalit-trade-review-digest-empty">
        {t('widget.trade-review.no-answer')}
      </span>
    );
    return (
      <div
        key={question.id}
        className="journalit-trade-review-digest-entry"
        {...(answer ? {} : shareCaptureExcludeProps)}
      >
        <div className="journalit-trade-review-digest-head">
          <p className="journalit-trade-review-digest-question">
            {question.label}
          </p>
          {readOnly ? null : (
            <IconButton
              ariaLabel={t('widget.trade-review.edit-answer', {
                question: question.label,
              })}
              tooltip={false}
              className="journalit-trade-review-digest-edit"
              onClick={() => onEdit(question.id)}
              {...shareCaptureExcludeProps}
            >
              <Pencil size={14} />
            </IconButton>
          )}
        </div>
        {question.type === 'choice' ? (
          <div className="journalit-trade-review-digest-branch">
            <span
              className="journalit-trade-review-digest-elbow"
              aria-hidden="true"
            />
            {answer ? (
              <span className="journalit-trade-review-digest-pick">
                {answer}
              </span>
            ) : (
              empty
            )}
          </div>
        ) : (
          <div className="journalit-trade-review-digest-answer">
            {answer
              ? answerParagraphs(answer).map((paragraph) => (
                  <p key={paragraph.offset}>{paragraph.text}</p>
                ))
              : empty}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="journalit-trade-review-digest">
      {shown.map((thread) => (
        <div
          key={thread[0].id}
          className="journalit-trade-review-digest-thread"
        >
          {thread.map(entry)}
        </div>
      ))}
    </div>
  );
}

TradeReviewQuestions.displayName = 'TradeReviewQuestions';

const TradeReviewCardBody: React.FC<{
  images: string[];
  readOnly: boolean;
  showMedia: boolean;
  trade: ReviewTrade;
  filePath: string;
  plugin: JournalitPlugin;
  cardItems: TradeReviewFieldDisplay[];
  visibleItems: TradeReviewFieldDisplay[];
  moreContextItems: TradeReviewFieldDisplay[];
  questions: TradeReviewQuestionConfig[];
  review: TradeReviewData | undefined;
  questionSaveRef: React.RefObject<TradeReviewQuestionSaveHandle | null>;
  journalSaveRef: React.RefObject<TradeReviewJournalSaveHandle | null>;
  canEditJournal: boolean;
}> = ({
  images,
  readOnly,
  showMedia,
  trade,
  filePath,
  plugin,
  cardItems,
  visibleItems,
  moreContextItems,
  questions,
  review,
  questionSaveRef,
  journalSaveRef,
  canEditJournal,
}) => {
  const canUpload =
    canEditJournal && Boolean(getTradeMediaOwner(trade.path, trade.instrument));
  const editing = useTradeReviewJournalEditing(
    plugin,
    trade.path,
    canEditJournal,
    journalSaveRef
  );
  const renderMedia = (thumbnailActions?: React.ReactNode) =>
    images.length > 0 ? (
      <div className="journalit-trade-review-media journalit-images-widget journalit-media-carousel-surface">
        <ImageCarousel
          images={images}
          thumbnailActions={thumbnailActions}
          altPrefix={t('widget.trade-review.image-alt-prefix')}
          displayOptions={{
            showThumbnails: true,
            showCounter: images.length > 1,
            enableFullscreen: true,
          }}
          deleteOptions={{ enabled: false }}
          fullscreenAnnotationOptions={{ enabled: !readOnly }}
          useResolveMediaPath={true}
          sourcePath={trade.path || filePath}
        />
      </div>
    ) : null;
  return (
    <div className="journalit-trade-review-card-body">
      {showMedia &&
        (canUpload && trade.path ? (
          <TradeEditableMedia
            plugin={plugin}
            tradePath={trade.path}
            trackUpload={editing.trackUpload}
            empty={images.length === 0}
          >
            {renderMedia}
          </TradeEditableMedia>
        ) : (
          (renderMedia() ?? (
            <div
              className="journalit-trade-review-empty-media"
              {...shareCaptureExcludeProps}
            >
              {t('widget.trade-review.no-image')}
            </div>
          ))
        ))}

      <TradeReviewMetrics items={cardItems} editing={editing} />

      <TradeReviewContext
        items={visibleItems}
        editing={editing}
        plugin={plugin}
      />

      <TradeReviewMoreContext
        items={moreContextItems}
        editing={editing}
        plugin={plugin}
      />

      <TradeReviewQuestions
        ref={questionSaveRef}
        plugin={plugin}
        tradePath={trade.path}
        questions={questions}
        review={review}
      />
    </div>
  );
};

TradeReviewCardBody.displayName = 'TradeReviewCardBody';

function TradeReviewCardHeader({
  headerRef,
  index,
  isExpanded,
  isReviewed,
  onToggleExpanded,
  onToggleReviewed,
  onOpenNote,
  outcomeClass,
  preferredOutcome,
  title,
  trade,
}: {
  headerRef?: React.Ref<HTMLDivElement>;
  index: number;
  isExpanded: boolean;
  isReviewed: boolean;
  onToggleExpanded: () => void;
  onToggleReviewed: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onOpenNote?: () => void;
  outcomeClass: string;
  preferredOutcome: string;
  title: string;
  trade: ReviewTrade;
}) {
  const readOnly = useReviewReadOnly();
  const labelId = useId();
  return (
    <div
      ref={headerRef}
      className="journalit-trade-review-card-header"
      data-expanded={isExpanded ? 'true' : 'false'}
    >
      <button
        type="button"
        className="journalit-native-button journalit-native-button--unstyled journalit-trade-review-card-header-toggle"
        aria-expanded={isExpanded}
        aria-labelledby={`${labelId}-title ${labelId}-time ${labelId}-outcome`}
        onClick={onToggleExpanded}
      />
      <span
        className="journalit-weekly-drc-accordion-indicator journalit-trade-review-card-chevron"
        aria-hidden="true"
      >
        <ChevronDown size={16} />
      </span>
      <span
        id={`${labelId}-title`}
        className="journalit-trade-review-card-title"
      >
        {title ||
          t('widget.trade-review.fallback-title', {
            index: String(index + 1),
          })}
      </span>
      <span id={`${labelId}-time`} className="journalit-trade-review-card-time">
        <TradeTimeRange trade={trade} />
      </span>
      <span
        id={`${labelId}-outcome`}
        className={`journalit-trade-review-card-outcome ${outcomeClass}`}
      >
        {preferredOutcome}
      </span>
      {onOpenNote ? (
        <IconButton
          ariaLabel={t('widget.trade-review.open-trade-note')}
          className="journalit-trade-review-open-note"
          onClick={onOpenNote}
          onKeyDown={(event) => event.stopPropagation()}
          {...shareCaptureExcludeProps}
        >
          <ArrowUpRightFromSquare size={13} aria-hidden="true" />
        </IconButton>
      ) : null}
      <span className="journalit-trade-review-card-header-spacer" />
      <button
        type="button"
        className={`journalit-weekly-drc-mark-reviewed-button ${isReviewed ? 'journalit-weekly-drc-mark-reviewed-button--reviewed' : ''}`}
        onClick={onToggleReviewed}
        onKeyDown={(event) => event.stopPropagation()}
        aria-pressed={isReviewed}
        disabled={readOnly}
        {...shareCaptureExcludeProps}
      >
        <span
          className={`journalit-weekly-drc-mark-reviewed-icon ${isReviewed ? 'journalit-weekly-drc-mark-reviewed-icon--reviewed' : ''}`}
          aria-hidden="true"
        >
          {isReviewed && <ReviewedCheckmark />}
        </span>
        {isReviewed
          ? t('widget.trade-review.status.reviewed')
          : t('widget.trade-review.status.pending')}
      </button>
    </div>
  );
}

async function updateTradeReviewStatusForTrade(
  plugin: JournalitPlugin,
  trade: ReviewTrade,
  reviewed: boolean
): Promise<void> {
  if (!trade.path) return;

  const reviewedAt = reviewed ? new Date().toISOString() : '';
  if (trade.isMissedTrade === true) {
    const missedTradeService = plugin.serviceManager
      ? await plugin.serviceManager.getMissedTradeService()
      : plugin.missedTradeService;
    await missedTradeService.updateMissedTradeReviewStatus(
      trade.path,
      reviewed,
      reviewedAt
    );
    return;
  }

  if (trade.isBacktestTrade === true) {
    const backtestTradeService = plugin.serviceManager
      ? await plugin.serviceManager.getBacktestTradeService()
      : plugin.backtestTradeService;
    await backtestTradeService.updateBacktestTradeReviewStatus(
      trade.path,
      reviewed,
      reviewedAt
    );
    return;
  }

  await plugin.tradeService.updateTradeReviewStatus(
    trade.path,
    reviewed,
    reviewedAt,
    'user-input'
  );
}

const REVIEW_STATUS_WRITE_QUEUE_BY_TRADE = new Map<string, Promise<void>>();
const LATEST_REVIEW_STATUS_BY_TRADE = new Map<
  string,
  { plugin: JournalitPlugin; trade: ReviewTrade; reviewed: boolean }
>();

async function processNextTradeReviewStatusWrite(
  tradePath: string
): Promise<void> {
  const nextWrite = LATEST_REVIEW_STATUS_BY_TRADE.get(tradePath);
  if (!nextWrite) return;

  LATEST_REVIEW_STATUS_BY_TRADE.delete(tradePath);
  await updateTradeReviewStatusForTrade(
    nextWrite.plugin,
    nextWrite.trade,
    nextWrite.reviewed
  );

  if (LATEST_REVIEW_STATUS_BY_TRADE.has(tradePath)) {
    await processNextTradeReviewStatusWrite(tradePath);
  }
}

async function queueTradeReviewStatusUpdate(
  plugin: JournalitPlugin,
  trade: ReviewTrade,
  reviewed: boolean
): Promise<void> {
  if (!trade.path) return;

  const tradePath = trade.path;
  LATEST_REVIEW_STATUS_BY_TRADE.set(tradePath, { plugin, trade, reviewed });

  const existingWrite = REVIEW_STATUS_WRITE_QUEUE_BY_TRADE.get(tradePath);
  if (existingWrite) {
    await existingWrite;
    return;
  }

  const writeQueue = processNextTradeReviewStatusWrite(tradePath);

  REVIEW_STATUS_WRITE_QUEUE_BY_TRADE.set(tradePath, writeQueue);
  try {
    await writeQueue;
  } finally {
    if (REVIEW_STATUS_WRITE_QUEUE_BY_TRADE.get(tradePath) === writeQueue) {
      REVIEW_STATUS_WRITE_QUEUE_BY_TRADE.delete(tradePath);
    }
  }
}


function createTradeReviewPriceFormatter({
  currency,
  formatValue,
  isPriceMasked,
}: {
  currency: string;
  formatValue: ReturnType<typeof useDisplayFormatter>['formatValue'];
  isPriceMasked: boolean;
}): (value: unknown, fillPrices?: readonly number[]) => string {
  const { locale } = getCurrencyConfig(currency);
  return (value, fillPrices) => {
    const numericValue = toFiniteNumber(value);
    if (numericValue === null) return t('common.na');
    if (fillPrices) {
      return formatValue({
        kind: 'price',
        value: numericValue,
        currencyCode: currency,
        priceStyle: 'decimal',
        fillPrices,
        fallback: t('common.na'),
      });
    }
    if (isPriceMasked) {
      return formatValue({
        kind: 'price',
        value: numericValue,
        currencyCode: currency,
        fallback: t('common.na'),
      });
    }
    return numericValue.toLocaleString(locale, {
      minimumFractionDigits: numericValue < 10 ? 4 : 2,
      maximumFractionDigits: numericValue < 10 ? 5 : 2,
    });
  };
}

function resolveCardFieldConfig(config: TradeReviewWidgetConfig) {
  return {
    fieldLayout: resolveTradeReviewFieldLayout(config),
    showMedia: config.showImages !== false,
  };
}

function outcomeClassName(outcome: TradeReviewTradeOutcome): string {
  if (outcome === 'open') return '';
  if (outcome === 'win') return 'journalit-trade-review-card-outcome--positive';
  if (outcome === 'loss')
    return 'journalit-trade-review-card-outcome--negative';
  return 'journalit-trade-review-card-outcome--muted';
}


function canEditTradeJournal(trade: ReviewTrade, readOnly: boolean): boolean {
  return Boolean(trade.path) && !readOnly && trade.isCopiedTrade !== true;
}

function tradeReviewCardTitle(
  trade: ReviewTrade,
  showInstrument: boolean
): string {
  return [
    showInstrument && trade.instrument ? trade.instrument : null,
    formatDirectionLabel(trade),
  ]
    .filter(Boolean)
    .join(' · ');
}


function useOptimisticReviewed(
  trade: ReviewTrade
): [boolean, (reviewed: boolean | undefined) => void] {
  const savedState = `${String(trade.reviewed)}|${String(trade.reviewedAt)}`;
  const [local, setLocal] = useState<boolean | undefined>();
  const [localSavedState, setLocalSavedState] = useState(savedState);
  if (localSavedState !== savedState) {
    setLocalSavedState(savedState);
    setLocal(undefined);
  }
  return [local ?? trade.reviewed === true, setLocal];
}


function useCardExpansion(
  filePath: string,
  cardKey: string,
  isInitiallyExpanded: boolean
): [boolean, (expanded: boolean) => void] {
  const [override, setOverride] = useState<boolean | undefined>(() =>
    getStoredCardExpansion(filePath, cardKey)
  );
  const setExpanded = (expanded: boolean) => {
    setOverride(expanded);
    setStoredCardExpansion(filePath, cardKey, expanded);
  };
  return [override ?? isInitiallyExpanded, setExpanded];
}

const TradeReviewCard: React.FC<{
  trade: ReviewTrade;
  index: number;
  filePath: string;
  plugin: JournalitPlugin;
  config: TradeReviewWidgetConfig;
  showInstrument: boolean;
  isInitiallyExpanded: boolean;
  enableStickyHeader: boolean;
  preview: boolean;
  onSessionVisibilityChange: (filePath: string, keepVisible: boolean) => void;
}> = ({
  trade,
  index,
  filePath,
  plugin,
  config,
  showInstrument,
  isInitiallyExpanded,
  enableStickyHeader,
  preview,
  onSessionVisibilityChange,
}) => {
  const readOnly = useReviewReadOnly();
  const cardKey = getTradeKey(trade, index);
  const cardRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const questionSaveRef = useRef<TradeReviewQuestionSaveHandle | null>(null);
  const journalSaveRef = useRef<TradeReviewJournalSaveHandle | null>(null);
  const journalTransitionRef = useRef(false);
  const [isExpanded, setExpanded] = useCardExpansion(
    filePath,
    cardKey,
    isInitiallyExpanded
  );
  const [isReviewed, setLocalReviewed] = useOptimisticReviewed(trade);

  const { currency: globalCurrency } = useCurrency();
  const { formatValue, shouldMask } = useDisplayFormatter();
  const isPnlMasked = shouldMask('pnl');
  const isRMasked = shouldMask('rMultiple');
  const isPriceMasked = shouldMask('price');
  const currency =
    typeof trade.currency === 'string' ? trade.currency : globalCurrency;
  const outcome = getTradeReviewOutcome(trade, plugin.settings.trade);
  const review = trade.tradeReview;
  const isOutcomeMasked = isPnlMasked || isRMasked;
  const questions = includeLegacyAnsweredTradeReviewQuestions(
    getDisplayQuestions(config, outcome, isOutcomeMasked),
    isOutcomeMasked ? undefined : review
  );
  const { fieldLayout, showMedia } = resolveCardFieldConfig(config);
  const customFieldDefinitions = plugin.customFieldsService?.getFields() ?? [];
  const images = showMedia ? normalizeImages(trade.images) : [];
  const pnl = getEffectivePnL(trade);
  const effectiveR = calculateEffectiveRMultiple(
    pnl ?? undefined,
    toFiniteNumber(trade.rMultiple) ?? undefined,
    toFiniteNumber(trade.riskAmount) ?? undefined,
    plugin.settings.trade.defaultRiskAmount
  );
  const preferredOutcome = getPreferredOutcomeLabel({
    outcome,
    displayRMultiples: plugin.settings.trade.displayRMultiples === true,
    effectiveR,
    pnl,
    currency,
    formatValue,
  });
  const outcomeClass = isOutcomeMasked ? '' : outcomeClassName(outcome);

  const formatPrice = createTradeReviewPriceFormatter({
    currency,
    formatValue,
    isPriceMasked,
  });

  const handleToggleReviewed = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (readOnly || !trade.path) return;
    const tradePath = trade.path;
    if (journalTransitionRef.current) return;
    journalTransitionRef.current = true;
    void (async () => {
      await journalSaveRef.current?.flushPendingSaves();
      const nextReviewed = !isReviewed;
      
      
      const pendingAnswerSaves =
        questionSaveRef.current?.flushPendingSaves() ?? Promise.resolve();
      
      
      pendingAnswerSaves.catch(() => undefined);
      setLocalReviewed(nextReviewed);
      if (nextReviewed && isExpanded) {
        keepReviewItemHeaderInPlaceOnCollapse(cardRef.current);
        setExpanded(false);
      }
      plugin.reviewDataCache?.setSessionReviewedTradeVisibility(
        filePath,
        tradePath,
        nextReviewed
      );
      onSessionVisibilityChange(tradePath, nextReviewed);
      window.setTimeout(() => {
        void (async () => {
          await pendingAnswerSaves;
          await queueTradeReviewStatusUpdate(plugin, trade, nextReviewed);
        })().catch((error: unknown) => {
          console.error(
            '[TradeReviewWidget] Error updating review status:',
            error
          );
          plugin.reviewDataCache?.setSessionReviewedTradeVisibility(
            filePath,
            tradePath,
            false
          );
          setLocalReviewed(undefined);
          onSessionVisibilityChange(tradePath, false);
        });
      }, 0);
    })()
      .catch((error: unknown) => {
        notifyError(error instanceof Error ? error.message : String(error));
      })
      .finally(() => {
        journalTransitionRef.current = false;
      });
  };

  const toggleExpansion = () => {
    const applyExpansion = () => {
      const nextExpanded = !isExpanded;
      if (!nextExpanded) {
        keepReviewItemHeaderInPlaceOnCollapse(cardRef.current);
      }
      setExpanded(nextExpanded);
    };
    if (!isExpanded || !journalSaveRef.current || readOnly || preview) {
      applyExpansion();
      return;
    }
    if (journalTransitionRef.current) return;
    journalTransitionRef.current = true;
    void journalSaveRef.current
      .flushPendingSaves()
      .then(applyExpansion)
      .catch((error: unknown) => {
        notifyError(error instanceof Error ? error.message : String(error));
      })
      .finally(() => {
        journalTransitionRef.current = false;
      });
  };

  const canEditJournal = canEditTradeJournal(trade, readOnly || preview);
  const fieldValueSources: TradeReviewFieldValueSources = {
    trade,
    factValues: buildFactValues({
      trade,
      currency,
      formatPrice,
      formatValue,
      isPositionSizeMasked: shouldMask('positionSize'),
    }),
    customFieldDefinitions,
    formatCustomFieldValue: (value) =>
      shouldMask('metric')
        ? formatValue({ kind: 'metric', value: 0, precision: 0 })
        : formatContextScalar(value),
    notesSections: config.notesSections,
    notesSourcePath: trade.path || filePath,
  };
  const fieldGroups = expandTradeReviewFieldGroups(
    fieldLayout,
    customFieldDefinitions.map((definition) => definition.id)
  );
  const cardItems = buildFieldDisplays(fieldGroups.cards, fieldValueSources);
  const visibleItems = buildFieldDisplays(
    fieldGroups.visible,
    fieldValueSources
  );
  const moreContextItems = buildFieldDisplays(
    fieldGroups.collapsed,
    fieldValueSources
  );

  const title = tradeReviewCardTitle(trade, showInstrument);
  const tradePath = trade.path;
  const openNote = tradePath
    ? () => void openReviewWidgetFile(plugin, tradePath)
    : undefined;
  const stickyHeader = useStickyHeader({
    containerRef: cardRef,
    enabled: enableStickyHeader && isExpanded,
    headerRef,
  });

  return (
    <article ref={cardRef} className="journalit-trade-review-card">
      <TradeReviewCardHeader
        headerRef={headerRef}
        index={index}
        isExpanded={isExpanded}
        isReviewed={isReviewed}
        onToggleExpanded={toggleExpansion}
        onToggleReviewed={handleToggleReviewed}
        onOpenNote={openNote}
        outcomeClass={outcomeClass}
        preferredOutcome={preferredOutcome}
        title={title}
        trade={trade}
      />

      <StickyHeaderPortal
        className="journalit-trade-review-card-header--sticky-clone"
        metrics={stickyHeader}
      >
        <TradeReviewCardHeader
          index={index}
          isExpanded={isExpanded}
          isReviewed={isReviewed}
          onToggleExpanded={toggleExpansion}
          onToggleReviewed={handleToggleReviewed}
          onOpenNote={openNote}
          outcomeClass={outcomeClass}
          preferredOutcome={preferredOutcome}
          title={title}
          trade={trade}
        />
      </StickyHeaderPortal>

      {isExpanded && (
        <TradeReviewCardBody
          images={images}
          readOnly={readOnly}
          showMedia={showMedia}
          trade={trade}
          filePath={filePath}
          plugin={plugin}
          cardItems={cardItems}
          visibleItems={visibleItems}
          moreContextItems={moreContextItems}
          questions={questions}
          review={review}
          questionSaveRef={questionSaveRef}
          journalSaveRef={journalSaveRef}
          canEditJournal={canEditJournal}
        />
      )}
    </article>
  );
};

export const TradeReviewWidget: React.FC<TradeReviewWidgetProps> = React.memo(
  ({ filePath, plugin, config = {}, preview = false, previewData }) => {
    const [sessionVisibleReviewedPaths, setSessionVisibleReviewedPaths] =
      useState<Set<string>>(() => getSessionVisibleReviewedPaths(filePath));
    const { trades: cachedTrades, loading } = useReviewTrades(filePath, plugin);
    const baseTrades = useMemo(
      () =>
        asReviewTrades(
          preview && previewData ? previewData.trades : cachedTrades
        ),
      [cachedTrades, preview, previewData]
    );
    const baseTradesKey = useMemo(
      () =>
        baseTrades
          .map(
            (trade, index) =>
              `${typeof trade.path === 'string' ? trade.path : index}:${String(trade.reviewed)}:${String(trade.reviewedAt ?? '')}`
          )
          .join('\u0000'),
      [baseTrades]
    );
    const [markdownReviewState, setMarkdownReviewState] = useState<{
      key: string;
      contexts: Array<Pick<ReviewTrade, 'tradeReview' | 'notes'>>;
    } | null>(null);
    const markdownContexts =
      markdownReviewState?.key === baseTradesKey
        ? markdownReviewState.contexts
        : null;
    
    
    const trades = useMemo(
      () =>
        markdownContexts
          ? baseTrades.map((trade, index) => ({
              ...trade,
              ...markdownContexts[index],
            }))
          : baseTrades,
      [baseTrades, markdownContexts]
    );

    useEffect(() => {
      if (preview) return;

      let cancelled = false;

      if (baseTrades.length === 0) return;

      void plugin.reviewDataCache
        ?.attachMarkdownTradeReviews(baseTrades)
        .then((hydratedTrades) => {
          if (!cancelled) {
            setMarkdownReviewState({
              key: baseTradesKey,
              contexts: asReviewTrades(hydratedTrades).map(
                ({ tradeReview, notes }) => ({ tradeReview, notes })
              ),
            });
          }
        })
        .catch((error: unknown) => {
          if (!cancelled) {
            console.error(
              '[TradeReviewWidget] Error loading markdown review answers:',
              error
            );
          }
        });

      return () => {
        cancelled = true;
      };
    }, [baseTrades, baseTradesKey, plugin.reviewDataCache, preview]);

    const displayTrades = useMemo(() => {
      const sessionVisiblePaths = getSessionVisibleReviewedPaths(filePath);
      const withOpenFilter =
        config.showOpenTrades === false
          ? trades.filter(
              (trade) =>
                getTradeReviewOutcome(trade, plugin.settings.trade) !== 'open'
            )
          : trades;
      return config.showReviewedTrades === false
        ? withOpenFilter.filter(
            (trade) =>
              trade.reviewed !== true ||
              trade.reviewSessionVisible === true ||
              (typeof trade.path === 'string' &&
                (hasRecentReviewToggle(filePath, trade.path) ||
                  sessionVisibleReviewedPaths.has(trade.path) ||
                  sessionVisiblePaths.has(trade.path)))
          )
        : withOpenFilter;
    }, [
      config.showOpenTrades,
      config.showReviewedTrades,
      filePath,
      plugin.settings.trade,
      sessionVisibleReviewedPaths,
      trades,
    ]);
    const stableDisplayTrades = getStableDisplayTrades(
      filePath,
      displayTrades,
      { isTransientRefresh: loading }
    );

    const handleSessionVisibilityChange = useCallback(
      (tradeFilePath: string, keepVisible: boolean) => {
        setSessionVisibleReviewedPaths(
          setSessionVisibleReviewedPath(filePath, tradeFilePath, keepVisible)
        );
      },
      [filePath]
    );

    const instruments = useMemo(
      () => uniqueInstruments(stableDisplayTrades),
      [stableDisplayTrades]
    );
    const showInstrument = instruments.size > 1;

    if (loading && !preview && trades.length === 0) {
      return <ReviewWidgetSkeleton variant="trade-review" />;
    }

    if (stableDisplayTrades.length === 0) {
      return (
        <div className="journalit-trade-review-widget journalit-weekly-drc-context">
          <div className="journalit-reviewv2-chart-title">
            {t('widget.trade-review.name')}
          </div>
          <div className="journalit-reviewv2-empty">
            {t('widget.trade-review.no-trades')}
          </div>
        </div>
      );
    }

    return (
      <div className="journalit-trade-review-widget journalit-weekly-drc-context">
        <div className="journalit-reviewv2-chart-title">
          {t('widget.trade-review.name')}
        </div>
        <div className="journalit-trade-review-card-list">
          {stableDisplayTrades.map((trade, index) => (
            <TradeReviewCard
              key={getTradeKey(trade, index)}
              trade={trade}
              index={index}
              filePath={filePath}
              plugin={plugin}
              config={config}
              showInstrument={showInstrument}
              isInitiallyExpanded={
                config.defaultExpanded !== false && index === 0
              }
              enableStickyHeader={!preview}
              preview={preview}
              onSessionVisibilityChange={handleSessionVisibilityChange}
            />
          ))}
        </div>
      </div>
    );
  }
);

TradeReviewWidget.displayName = 'TradeReviewWidget';
