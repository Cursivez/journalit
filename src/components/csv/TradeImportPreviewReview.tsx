import React from 'react';
import { AlertTriangle, BadgeCheck } from '../shared/icons/ObsidianIcon';
import { Accordion } from '../shared/Accordion';
import { t, tPlural } from '../../lang/helpers';
import { formatLocalizedMonth } from '../../utils/localizedDateTime';
import {
  canImportTradeAnyway,
  isTradeImportCommitEligible,
  isTradeImportDuplicate,
  needsTradeImportAttention,
} from '../../services/tradeImport/commitEligibility';
import {
  type ClassifiedPreviewTrade,
  type TradeImportDiagnostic,
  type TradeImportPreviewResponse,
} from '../../services/tradeImport/types';
import { getTradeImportTimeZone } from '../../services/tradeImport/timeZone';
import type { SubscriptionTierRefreshStatus } from '../../services/backend/SubscriptionTierService';
import {
  resolveBrokerImportRecovery,
  type BrokerImportRecovery,
  type BrokerImportRecoveryContext,
} from './brokerImportRecovery';
import { BrokerImportRecoveryNotice } from './BrokerImportRecoveryNotice';
import { formatTradeImportPreviewDateTime } from './tradeImportPreviewDate';
import { workbookImageCountForImport } from '../../services/tradeImport/workbookImages';
import { tradeImportClassificationLabel } from '../../services/tradeImport/classificationLabels';
import { TradeImportProGate } from './TradeImportProGate';
import { TradeImportFreeImportOffer } from './TradeImportFreeImportOffer';
import { TradeImportPnlCell } from './TradeImportPnlCell';
import { TradeImportDateOrderQuestion } from './TradeImportDateOrderQuestion';
import {
  DATE_FORMAT_DIAGNOSTIC_CODES,
  DATE_ORDER_DIAGNOSTIC_CODES,
} from './dateOrderQuestion';
import type { BreakEvenRangeSettings } from '../../utils/breakEvenRange';
import { Button } from '../ui/Button';
import Checkbox from '../ui/Checkbox';

interface GroupedTradeImportDiagnostic {
  affectedRowCount?: number;
  code: string;
  field?: string;
  key: string;
  message: string;
  rows: number[];
  severity: NonNullable<TradeImportDiagnostic['severity']>;
}

export interface TradeImportDiagnosticMappingActions {
  columnsForField: (field: string) => readonly string[];
  isRequiredField: (field: string) => boolean;
  onUnmapField: (field: string) => void;
  onEditMapping: () => void;
}

interface TradeImportDiagnosticsProps {
  className?: string;
  defaultOpen: boolean;
  diagnostics: TradeImportDiagnostic[];
  mappingActions?: TradeImportDiagnosticMappingActions;
}

function groupTradeImportDiagnostics(
  diagnostics: TradeImportDiagnostic[]
): GroupedTradeImportDiagnostic[] {
  const groups = new Map<
    string,
    {
      code: string;
      field?: string;
      message: string;
      rows: Map<number, number>;
      severity: NonNullable<TradeImportDiagnostic['severity']>;
    }
  >();

  for (const diagnostic of diagnostics) {
    const key = JSON.stringify([
      diagnostic.severity ?? '',
      diagnostic.kind ?? '',
      diagnostic.code,
      diagnostic.field ?? '',
      diagnostic.message,
    ]);
    const group = groups.get(key) ?? {
      code: diagnostic.code,
      field: diagnostic.field,
      message: diagnostic.message,
      rows: new Map<number, number>(),
      severity: diagnostic.severity ?? 'info',
    };
    const reportedCount = Math.max(1, diagnostic.count ?? 1);

    const row = diagnostic.sheetRow ?? diagnostic.row;
    if (typeof row === 'number') {
      group.rows.set(row, Math.max(group.rows.get(row) ?? 0, reportedCount));
    }
    groups.set(key, group);
  }

  return Array.from(groups, ([key, group]) => ({
    affectedRowCount:
      group.rows.size > 0
        ? Array.from(group.rows.values()).reduce(
            (total, count) => total + count,
            0
          )
        : undefined,
    code: group.code,
    field: group.field,
    key,
    message: group.message,
    rows: Array.from(group.rows.keys()).sort((left, right) => left - right),
    severity: group.severity,
  }));
}

function diagnosticSeverityLabel(
  severity: NonNullable<TradeImportDiagnostic['severity']>
): string {
  switch (severity) {
    case 'error':
      return t('common.error');
    case 'warning':
      return t('common.warning');
    case 'info':
      return t('common.info');
  }
}

const MAP_FIELD_DIAGNOSTIC_CODES: ReadonlySet<string> = new Set([
  'missing_required_mapping',
  'pnl_requires_mapping',
]);

const NO_COLUMN_FIX_DIAGNOSTIC_CODES: ReadonlySet<string> = new Set([
  'pnl_computed_currency_unverified',
]);

const DiagnosticColumnFix: React.FC<{
  code: string;
  field: string;
  mappingActions: TradeImportDiagnosticMappingActions;
}> = ({ code, field, mappingActions }) => {
  if (NO_COLUMN_FIX_DIAGNOSTIC_CODES.has(code)) return null;
  const columns = mappingActions.columnsForField(field);
  const mapFieldFix = MAP_FIELD_DIAGNOSTIC_CODES.has(code);
  if (columns.length === 0 && !mapFieldFix) return null;
  const dateFormatFix = DATE_FORMAT_DIAGNOSTIC_CODES.has(code);
  const required =
    dateFormatFix || mapFieldFix || mappingActions.isRequiredField(field);
  return (
    <span className="journalit-trade-import-diagnostic-column">
      {columns.length > 0 && (
        <span>
          {t('trade-import.diagnostic.column', { columns: columns.join(', ') })}
        </span>
      )}
      <Button
        variant="link"
        className="journalit-trade-import-inline-link"
        onClick={() =>
          required
            ? mappingActions.onEditMapping()
            : mappingActions.onUnmapField(field)
        }
      >
        {dateFormatFix
          ? t('trade-import.diagnostic.choose-date-format')
          : required
            ? t('trade-import.diagnostic.edit-mapping')
            : t('trade-import.diagnostic.unmap-column')}
      </Button>
    </span>
  );
};

export const TradeImportDiagnostics: React.FC<TradeImportDiagnosticsProps> = ({
  className,
  defaultOpen,
  diagnostics,
  mappingActions,
}) => {
  const groupedDiagnostics = groupTradeImportDiagnostics(diagnostics);
  if (groupedDiagnostics.length === 0) return null;

  return (
    <Accordion
      title={t('trade-import.preview.diagnostics')}
      badge={groupedDiagnostics.length}
      defaultExpanded={defaultOpen}
      className={className}
    >
      <ul className="journalit-trade-import-diagnostics">
        {groupedDiagnostics.map((diagnostic) => (
          <li key={diagnostic.key}>
            <div className="journalit-trade-import-diagnostic-summary">
              <span>
                <strong
                  className={`journalit-trade-import-diagnostic-severity journalit-trade-import-diagnostic-severity--${diagnostic.severity}`}
                >
                  {diagnosticSeverityLabel(diagnostic.severity)}
                </strong>
                {diagnostic.message}
              </span>
              {diagnostic.affectedRowCount !== undefined && (
                <strong>
                  {t('trade-import.preview.affected-rows', {
                    count: String(diagnostic.affectedRowCount),
                  })}
                </strong>
              )}
            </div>
            {mappingActions && diagnostic.field && (
              <DiagnosticColumnFix
                code={diagnostic.code}
                field={diagnostic.field}
                mappingActions={mappingActions}
              />
            )}
            {diagnostic.rows.length > 0 && (
              <span className="journalit-trade-import-diagnostic-rows">
                {t('csv.errors.rows', {
                  rows: diagnostic.rows.join(', '),
                })}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Accordion>
  );
};

interface OtherAccountGroup {
  accountId: string;
  accountDisplayName: string;
  count: number;
}

function groupOtherAccountMatches(
  classified: ClassifiedPreviewTrade[]
): OtherAccountGroup[] {
  const counts = new Map<string, OtherAccountGroup>();
  for (const { otherAccount } of classified) {
    if (!otherAccount) continue;
    const { accountId, accountDisplayName } = otherAccount;
    const group = counts.get(accountId) ?? {
      accountId,
      accountDisplayName,
      count: 0,
    };
    group.count += 1;
    counts.set(accountId, group);
  }
  return Array.from(counts.values());
}

export const TradeImportOtherAccountNotice: React.FC<{
  classified: ClassifiedPreviewTrade[];
  className?: string;
  localAccountNames: readonly string[];
  onImportIntoAccount: (accountName: string) => void;
  onManageImports: () => void;
}> = ({
  classified,
  className = 'journalit-trade-import-preview-partial',
  localAccountNames,
  onImportIntoAccount,
  onManageImports,
}) => {
  const groups = groupOtherAccountMatches(classified);
  if (groups.length === 0) return null;
  const switchableAccounts = new Set(localAccountNames);
  return (
    <>
      {groups.map((group) => (
        <p key={group.accountId} className={className}>
          <AlertTriangle size={15} />
          <span>
            {t('trade-import.preview.other-account.message', {
              count: String(group.count),
              account: group.accountDisplayName,
            })}
            <span className="journalit-trade-import-notice-actions">
              <span className="journalit-trade-import-notice-actions__row">
                {switchableAccounts.has(group.accountDisplayName) && (
                  <Button
                    variant="link"
                    className="journalit-trade-import-inline-link"
                    onClick={() =>
                      onImportIntoAccount(group.accountDisplayName)
                    }
                  >
                    {t('trade-import.preview.other-account.import-instead', {
                      account: group.accountDisplayName,
                    })}
                  </Button>
                )}
                <Button
                  variant="link"
                  className="journalit-trade-import-inline-link"
                  onClick={onManageImports}
                >
                  {t('trade-import.preview.other-account.undo-earlier')}
                </Button>
              </span>
            </span>
          </span>
        </p>
      ))}
    </>
  );
};

export function previewStatusLabel(
  status: ClassifiedPreviewTrade['preview']['status']
): string {
  switch (status) {
    case 'OPEN':
      return t('trade-import.status.open');
    case 'PARTIALLY_CLOSED':
      return t('trade-import.status.partially-closed');
    case 'CLOSED':
      return t('trade-import.status.closed');
    case 'CANCELLED':
      return t('trade-import.status.cancelled');
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

const MAX_ROW_THUMBNAILS = 3;
const NO_IMAGE_URLS: ReadonlyMap<string, string> = new Map();

const WorkbookImageThumbnails: React.FC<{
  item: ClassifiedPreviewTrade;
  urls: ReadonlyMap<string, string>;
}> = ({ item, urls }) => {
  const images = item.preview.embeddedImages ?? [];
  if (images.length === 0) return null;
  const hidden = images.length - MAX_ROW_THUMBNAILS;
  return (
    <span className="journalit-trade-import-thumbnails">
      {images.slice(0, MAX_ROW_THUMBNAILS).map((image) => {
        const key = `${image.row}:${image.column ?? ''}:${image.path}`;
        const url = urls.get(image.path);
        return url ? (
          <img
            key={key}
            src={url}
            alt={t('trade-import.preview.screenshot-alt', {
              symbol: item.preview.symbol,
              row: String(image.row),
            })}
            loading="lazy"
          />
        ) : (
          <span
            key={key}
            className="journalit-trade-import-thumbnails__placeholder"
            aria-hidden="true"
          />
        );
      })}
      {hidden > 0 && (
        <span className="journalit-trade-import-thumbnails__more">
          {t('trade-import.preview.screenshots-more', {
            count: String(hidden),
          })}
        </span>
      )}
    </span>
  );
};

const TradeImportPreviewTable: React.FC<{
  rows: ClassifiedPreviewTrade[];
  breakEven: BreakEvenRangeSettings;
  accountCurrency: string | undefined;
  dateFormat: string;
  use24HourTime: boolean;
  importAnywayItemIds?: ReadonlySet<string>;
  onToggleImportAnyway?: (
    itemIds: readonly string[],
    importAnyway: boolean
  ) => void;
  locked?: boolean;
  workbookImageUrls?: ReadonlyMap<string, string>;
}> = ({
  rows,
  breakEven,
  accountCurrency,
  dateFormat,
  use24HourTime,
  importAnywayItemIds,
  onToggleImportAnyway,
  locked = false,
  workbookImageUrls = NO_IMAGE_URLS,
}) => {
  if (rows.length === 0) return null;
  const hasMessages = rows.some((item) => item.message);
  const hasImages = rows.some(
    (item) => (item.preview.embeddedImages?.length ?? 0) > 0
  );
  return (
    <div className="csv-preview-table-wrapper">
      <table className="csv-preview-table">
        <thead>
          <tr>
            <th>{t('trade-import.table.status')}</th>
            <th>{t('trade-import.table.symbol')}</th>
            <th>{t('trade-import.table.direction')}</th>
            <th>{t('trade-import.table.entry-time')}</th>
            <th>{t('trade-import.table.quantity')}</th>
            <th>{t('trade-import.table.open-closed')}</th>
            <th>{t('chart.tooltip.pnl')}</th>
            {hasImages && <th>{t('trade-import.table.screenshots')}</th>}
            {hasMessages && <th>{t('trade-import.table.message')}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.itemId}>
              <td>
                {tradeImportClassificationLabel(item.classification)}
                {onToggleImportAnyway && canImportTradeAnyway(item) && (
                  <Checkbox
                    className="journalit-trade-import-import-anyway"
                    checked={importAnywayItemIds?.has(item.itemId) ?? false}
                    disabled={locked}
                    ariaLabel={t('trade-import.preview.import-anyway-aria', {
                      symbol: item.preview.symbol,
                      date: formatTradeImportPreviewDateTime(
                        item.preview.entryTime,
                        dateFormat,
                        use24HourTime
                      ),
                    })}
                    onChange={(checked) =>
                      onToggleImportAnyway([item.itemId], checked)
                    }
                    label={t('trade-import.preview.import-anyway')}
                  />
                )}
              </td>
              <td>{item.preview.symbol}</td>
              <td>{item.preview.direction}</td>
              <td>
                {formatTradeImportPreviewDateTime(
                  item.preview.entryTime,
                  dateFormat,
                  use24HourTime
                )}
              </td>
              <td>{item.preview.quantity}</td>
              <td>{previewStatusLabel(item.preview.status)}</td>
              <td>
                <TradeImportPnlCell
                  item={item}
                  breakEven={breakEven}
                  accountCurrency={accountCurrency}
                />
              </td>
              {hasImages && (
                <td>
                  <WorkbookImageThumbnails
                    item={item}
                    urls={workbookImageUrls}
                  />
                </td>
              )}
              {hasMessages && <td>{item.message ?? ''}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface TradeImportPreviewReviewProps {
  accountCurrency: string | undefined;
  breakEven: BreakEvenRangeSettings;
  busy: boolean;
  canCommit: boolean;
  classified: ClassifiedPreviewTrade[];
  dateFormat: string;
  entitlementStatus: SubscriptionTierRefreshStatus | null;
  freeImportOffer: boolean;
  importCompleted: boolean;
  importingAfterSignIn: boolean;
  isCheckingEntitlement: boolean;
  isRefreshingStatus: boolean;
  localAccountNames: readonly string[];
  mappingActions?: TradeImportDiagnosticMappingActions;
  onChooseDateFormat?: (format: string) => void;
  importAnywayItemIds?: ReadonlySet<string>;
  onToggleImportAnyway?: (
    itemIds: readonly string[],
    importAnyway: boolean
  ) => void;
  workbookImageUrls?: ReadonlyMap<string, string>;
  workbookImagesIncluded?: boolean;
  onToggleWorkbookImages?: (included: boolean) => void;
  onCancel: () => void;
  onChooseAnotherFile: () => void;
  onChangeSource: () => void;
  onImportAsSource: (source: string) => void;
  recoveryContext: BrokerImportRecoveryContext;
  onManageImports: () => void;
  onConfirm: () => void;
  onImportIntoAccount: (accountName: string) => void;
  onRefreshStatus: () => void;
  onSignIn: () => void;
  onUpgrade: () => void;
  preview: TradeImportPreviewResponse;
  signInRequired: boolean;
  trialEligible: boolean;
  use24HourTime: boolean;
}

interface TradeImportPreviewOverview {
  attentionCount: number;
  dateRange: string | null;
  duplicateCount: number;
  importableCount: number;
  symbolCount: number;
  tradeCount: number;
}

const MAX_RENDERED_PREVIEW_ROWS = 500;
const NO_ITEMS: ReadonlySet<string> = new Set();

function buildPreviewOverview(
  classified: ClassifiedPreviewTrade[],
  timeZone: string,
  importAnywayItemIds: ReadonlySet<string>
): TradeImportPreviewOverview {
  let attentionCount = 0;
  let duplicateCount = 0;
  let importableCount = 0;
  let firstTimestamp = Number.POSITIVE_INFINITY;
  let lastTimestamp = Number.NEGATIVE_INFINITY;
  const symbols = new Set<string>();

  for (const item of classified) {
    const importAnyway = importAnywayItemIds.has(item.itemId);
    if (isTradeImportCommitEligible(item.defaultAction) || importAnyway) {
      importableCount += 1;
    } else if (isTradeImportDuplicate(item)) {
      duplicateCount += 1;
    }
    if (needsTradeImportAttention(item)) attentionCount += 1;

    const timestamp = Date.parse(item.preview.entryTime);
    firstTimestamp = Math.min(firstTimestamp, timestamp);
    lastTimestamp = Math.max(lastTimestamp, timestamp);

    const symbol = item.preview.symbol.trim().toUpperCase();
    if (symbol) symbols.add(symbol);
  }

  let dateRange: string | null = null;

  if (Number.isFinite(firstTimestamp) && Number.isFinite(lastTimestamp)) {
    const start = formatLocalizedMonth(firstTimestamp, timeZone);
    const end = formatLocalizedMonth(lastTimestamp, timeZone);
    dateRange =
      start === end
        ? start
        : t('trade-import.preview.date-range', { start, end });
  }

  return {
    attentionCount,
    dateRange,
    duplicateCount,
    importableCount,
    symbolCount: symbols.size,
    tradeCount: classified.length,
  };
}

const TradeImportPreviewOutcome: React.FC<{
  preview: TradeImportPreviewResponse;
  overview: TradeImportPreviewOverview;
  hasOtherAccountMatches: boolean;
  onManageImports: () => void;
}> = ({ preview, overview, hasOtherAccountMatches, onManageImports }) => (
  <div
    className={`journalit-trade-import-outcome journalit-trade-import-outcome--${preview.outcome}`}
  >
    {preview.outcome === 'completed' ? (
      <BadgeCheck size={20} />
    ) : (
      <AlertTriangle size={20} />
    )}
    <div>
      <strong>
        {preview.outcome === 'failed'
          ? t('quick-import.summary.failed')
          : tPlural('trade-import.preview.found', overview.tradeCount)}
      </strong>
      {preview.outcome !== 'failed' && (
        <div className="journalit-trade-import-preview-overview-meta">
          {overview.dateRange && <span>{overview.dateRange}</span>}
          <span>
            {t('trade-import.preview.metric.symbols')}{' '}
            <strong>{String(overview.symbolCount)}</strong>
          </span>
        </div>
      )}
      {preview.outcome === 'partially_completed' && (
        <>
          <p>
            {t('trade-import.preview.partial.message', {
              count: String(overview.importableCount),
              failed: String(preview.summary.failedRowCount),
              incomplete: String(preview.summary.skippedIncompleteCount),
            })}
          </p>
          <p>{t('trade-import.preview.partial.guidance')}</p>
        </>
      )}
      {preview.outcome === 'failed' && (
        <>
          <p>{t('trade-import.preview.failed.message')}</p>
          {preview.broker === 'MANUAL' && (
            <p>{t('trade-import.preview.failed.guidance')}</p>
          )}
        </>
      )}
      {preview.outcome === 'completed' && overview.importableCount === 0 && (
        <p>
          {t('trade-import.preview.no-eligible')}
          {!hasOtherAccountMatches && (
            <>
              {' '}
              <Button
                variant="link"
                className="journalit-trade-import-inline-link"
                onClick={onManageImports}
              >
                {t('trade-import.action.manage-imports')}
              </Button>
            </>
          )}
        </p>
      )}
    </div>
  </div>
);

const ImportAllAnywayToggle: React.FC<{
  itemIds: readonly string[];
  selected: ReadonlySet<string>;
  disabled: boolean;
  onToggle: (itemIds: readonly string[], importAnyway: boolean) => void;
}> = ({ itemIds, selected, disabled, onToggle }) => (
  <Checkbox
    className="journalit-trade-import-import-all-anyway"
    checked={itemIds.every((itemId) => selected.has(itemId))}
    disabled={disabled}
    onChange={(checked) => onToggle(itemIds, checked)}
    label={t('trade-import.preview.import-all-anyway', {
      count: String(itemIds.length),
    })}
  />
);

const WorkbookImagesToggle: React.FC<{
  count: number;
  included: boolean;
  disabled: boolean;
  onToggle: (included: boolean) => void;
}> = ({ count, included, disabled, onToggle }) =>
  count > 0 ? (
    <Checkbox
      className="journalit-trade-import-workbook-images"
      checked={included}
      disabled={disabled}
      onChange={onToggle}
      label={t('trade-import.preview.include-screenshots', {
        count: String(count),
      })}
    />
  ) : null;

export const TradeImportPreviewReview: React.FC<
  TradeImportPreviewReviewProps
> = (props) => {
  const recovery = resolveBrokerImportRecovery(props.preview);
  if (recovery) {
    return (
      <TradeImportRecoveryReview
        recovery={recovery}
        diagnostics={props.preview.diagnostics}
        context={props.recoveryContext}
        busy={props.busy || props.importCompleted}
        onChangeSource={props.onChangeSource}
        onImportAsSource={props.onImportAsSource}
        onReviewHeader={props.onCancel}
        onChooseAnotherFile={props.onChooseAnotherFile}
      />
    );
  }
  return <TradeImportStandardPreviewReview {...props} />;
};

export function TradeImportRecoveryReview({
  recovery,
  diagnostics,
  context,
  busy,
  onChangeSource,
  onImportAsSource,
  onReviewHeader,
  onChooseAnotherFile,
}: {
  recovery: BrokerImportRecovery;
  diagnostics: TradeImportDiagnostic[];
  context: BrokerImportRecoveryContext;
  busy: boolean;
  onChangeSource: () => void;
  onImportAsSource: (source: string) => void;
  onReviewHeader?: () => void;
  onChooseAnotherFile: () => void;
}) {
  const { switchToSource } = recovery;
  return (
    <>
      <BrokerImportRecoveryNotice
        {...recovery.getNoticeProps(diagnostics, context)}
        className="journalit-trade-import-outcome journalit-trade-import-outcome--failed"
        disabled={busy}
        iconSize={20}
        onSwitchSource={
          switchToSource
            ? () => onImportAsSource(switchToSource(diagnostics, context))
            : recovery.canChangeSource
              ? onChangeSource
              : undefined
        }
      />
      <TradeImportDiagnostics
        diagnostics={diagnostics.filter(
          (diagnostic) => !recovery.suppressesDiagnostic(diagnostic)
        )}
        defaultOpen
        className="journalit-trade-import-preview-diagnostics"
      />
      <div className="journalit-trade-import-actions">
        {recovery.canReviewHeader && onReviewHeader && (
          <Button
            variant="secondary"
            size="small"
            className="journalit-trade-import-cancel-preview-button"
            disabled={busy}
            onClick={onReviewHeader}
          >
            {t('trade-import.step.analyse')}
          </Button>
        )}
        <Button
          variant="secondary"
          size="small"
          className="journalit-trade-import-confirm-button"
          disabled={busy}
          onClick={onChooseAnotherFile}
        >
          {t(recovery.anotherFileLabel ?? 'csv.button.import-another')}
        </Button>
      </div>
    </>
  );
}

type EntitlementStatus = TradeImportPreviewReviewProps['entitlementStatus'];

const isEntitlementUnverified = (
  isCheckingEntitlement: boolean,
  entitlementStatus: EntitlementStatus
): boolean =>
  isCheckingEntitlement ||
  entitlementStatus === null ||
  entitlementStatus === 'unverified';

const showsFreeTierPreview = ({
  canCommit,
  isCheckingEntitlement,
  entitlementStatus,
  preview,
  overview,
}: {
  canCommit: boolean;
  isCheckingEntitlement: boolean;
  entitlementStatus: EntitlementStatus;
  preview: TradeImportPreviewResponse;
  overview: TradeImportPreviewOverview;
}): boolean =>
  !canCommit &&
  !isCheckingEntitlement &&
  entitlementStatus === 'free' &&
  preview.outcome !== 'failed' &&
  overview.importableCount > 0;

const showsFreeImportOffer = (
  freeImportOffer: boolean,
  preview: TradeImportPreviewResponse
): boolean => freeImportOffer && preview.outcome !== 'failed';

function isConfirmDisabled({
  busy,
  isCheckingEntitlement,
  isRefreshingStatus,
  importCompleted,
  preview,
  overview,
  canCommit,
  importAnywayCandidateCount,
}: {
  busy: boolean;
  isCheckingEntitlement: boolean;
  isRefreshingStatus: boolean;
  importCompleted: boolean;
  preview: TradeImportPreviewResponse;
  overview: TradeImportPreviewOverview;
  canCommit: boolean;
  importAnywayCandidateCount: number;
}): boolean {
  if (busy || isCheckingEntitlement || isRefreshingStatus || importCompleted)
    return true;
  if (preview.outcome === 'failed') return true;
  return (
    overview.importableCount < 1 &&
    (canCommit || importAnywayCandidateCount === 0)
  );
}

function PartialPreviewNotice({
  preview,
  overview,
}: {
  preview: TradeImportPreviewResponse;
  overview: TradeImportPreviewOverview;
}) {
  if (preview.outcome !== 'partially_completed') return null;
  return (
    <p className="journalit-trade-import-preview-partial">
      <AlertTriangle size={15} />
      <span>
        {t('trade-import.preview.partial.message', {
          count: String(overview.importableCount),
          failed: String(preview.summary.failedRowCount),
          incomplete: String(preview.summary.skippedIncompleteCount),
        })}
      </span>
    </p>
  );
}

function previewConfirmAction({
  canCommit,
  entitlementIsUnverified,
  importableCount,
  importingAfterSignIn,
  onConfirm,
  onRefreshStatus,
  onSignIn,
  onUpgrade,
  signInRequired,
}: {
  canCommit: boolean;
  entitlementIsUnverified: boolean;
  importableCount: number;
  importingAfterSignIn: boolean;
  onConfirm: () => void;
  onRefreshStatus: () => void;
  onSignIn: () => void;
  onUpgrade: () => void;
  signInRequired: boolean;
}): { onClick: () => void; label: string } {
  if (importingAfterSignIn)
    return {
      onClick: () => undefined,
      label: tPlural('trade-import.action.importing-count', importableCount),
    };
  if (signInRequired)
    return {
      onClick: onSignIn,
      label: tPlural('trade-import.action.sign-in-to-import', importableCount),
    };
  if (canCommit)
    return { onClick: onConfirm, label: t('trade-import.action.confirm') };
  if (entitlementIsUnverified)
    return { onClick: onRefreshStatus, label: t('premium.gate.cta.refresh') };
  return {
    onClick: onUpgrade,
    label:
      importableCount > 0
        ? tPlural('trade-import.action.activate-pro', importableCount)
        : t('premium.gate.cta.continue-pro'),
  };
}

function PreviewConfirmButton({
  disabled,
  className,
  ...actionInput
}: Parameters<typeof previewConfirmAction>[0] & {
  disabled: boolean;
  className?: string;
}) {
  const action = previewConfirmAction(actionInput);
  return (
    <Button
      variant="primary"
      size="small"
      className={
        className
          ? `journalit-trade-import-confirm-button ${className}`
          : 'journalit-trade-import-confirm-button'
      }
      disabled={disabled}
      onClick={action.onClick}
    >
      {action.label}
    </Button>
  );
}

function previewImportActions({
  busy,
  canCommit,
  entitlementStatus,
  freeImportOffer,
  importAnywayCandidateCount,
  importCompleted,
  importingAfterSignIn,
  isCheckingEntitlement,
  isRefreshingStatus,
  onConfirm,
  onRefreshStatus,
  onSignIn,
  onUpgrade,
  overview,
  preview,
  signInRequired,
}: Pick<
  TradeImportPreviewReviewProps,
  | 'busy'
  | 'canCommit'
  | 'entitlementStatus'
  | 'freeImportOffer'
  | 'importCompleted'
  | 'importingAfterSignIn'
  | 'isCheckingEntitlement'
  | 'isRefreshingStatus'
  | 'onConfirm'
  | 'onRefreshStatus'
  | 'onSignIn'
  | 'onUpgrade'
  | 'preview'
  | 'signInRequired'
> & {
  importAnywayCandidateCount: number;
  overview: TradeImportPreviewOverview;
}): {
  showsOffer: boolean;
  banner: React.ReactNode;
  bottom: React.ReactNode;
} {
  const buttonProps = {
    canCommit,
    entitlementIsUnverified: isEntitlementUnverified(
      isCheckingEntitlement,
      entitlementStatus
    ),
    importableCount: overview.importableCount,
    importingAfterSignIn,
    disabled:
      importingAfterSignIn ||
      isConfirmDisabled({
        busy,
        isCheckingEntitlement,
        isRefreshingStatus,
        importCompleted,
        preview,
        overview,
        canCommit,
        importAnywayCandidateCount,
      }),
    onConfirm,
    onRefreshStatus,
    onSignIn,
    onUpgrade,
    signInRequired,
  };
  const showsOffer = showsFreeImportOffer(freeImportOffer, preview);
  if (showsOffer && (signInRequired || importingAfterSignIn))
    return {
      showsOffer,
      banner: (
        <PreviewConfirmButton
          {...buttonProps}
          className="journalit-trade-import-sync-suggestion__action"
        />
      ),
      bottom: null,
    };
  return {
    showsOffer,
    banner: undefined,
    bottom:
      canCommit || preview.outcome !== 'failed' ? (
        <PreviewConfirmButton {...buttonProps} />
      ) : null,
  };
}

const TradeImportStandardPreviewReview: React.FC<
  TradeImportPreviewReviewProps
> = ({
  accountCurrency,
  breakEven,
  busy,
  canCommit,
  classified,
  dateFormat,
  entitlementStatus,
  freeImportOffer,
  importCompleted,
  importingAfterSignIn,
  isCheckingEntitlement,
  isRefreshingStatus,
  localAccountNames,
  mappingActions,
  onChooseDateFormat,
  importAnywayItemIds = NO_ITEMS,
  onToggleImportAnyway,
  workbookImageUrls,
  workbookImagesIncluded = false,
  onToggleWorkbookImages,
  onCancel,
  onManageImports,
  onConfirm,
  onImportIntoAccount,
  onRefreshStatus,
  onSignIn,
  onUpgrade,
  preview,
  signInRequired,
  trialEligible,
  use24HourTime,
}) => {
  const timeZone = getTradeImportTimeZone();
  const overview = React.useMemo(
    () => buildPreviewOverview(classified, timeZone, importAnywayItemIds),
    [classified, importAnywayItemIds, timeZone]
  );
  const visibleClassified = classified.slice(0, MAX_RENDERED_PREVIEW_ROWS);
  const importAnywayCandidateIds = React.useMemo(
    () =>
      classified.flatMap((item) =>
        canImportTradeAnyway(item) ? [item.itemId] : []
      ),
    [classified]
  );
  const hasHiddenImportAnywayCandidates = classified
    .slice(MAX_RENDERED_PREVIEW_ROWS)
    .some(canImportTradeAnyway);
  const hasOtherAccountMatches = classified.some((item) => item.otherAccount);
  const workbookImageCount = workbookImageCountForImport(
    classified,
    importAnywayItemIds
  );
  const dateOrderDiagnostic = preview.diagnostics.find(
    (diagnostic) =>
      DATE_ORDER_DIAGNOSTIC_CODES.has(diagnostic.code) &&
      (diagnostic.candidateFormats?.length ?? 0) > 0
  );

  if (
    showsFreeTierPreview({
      canCommit,
      isCheckingEntitlement,
      entitlementStatus,
      preview,
      overview,
    })
  ) {
    return (
      <>
        <TradeImportProGate
          busy={busy}
          importableCount={overview.importableCount}
          isCheckingEntitlement={isCheckingEntitlement}
          isRefreshingStatus={isRefreshingStatus}
          onRefreshStatus={onRefreshStatus}
          onUpgrade={onUpgrade}
          trialEligible={trialEligible}
        />

        <div className="journalit-trade-import-preview-counts journalit-trade-import-preview-counts--inline">
          <span>
            {t('trade-import.preview.metric.ready')}{' '}
            <strong>{String(overview.importableCount)}</strong>
          </span>
          <span>
            {t('trade-import.preview.metric.duplicates')}{' '}
            <strong>{String(overview.duplicateCount)}</strong>
          </span>
          <span>
            {t('trade-import.preview.metric.attention')}{' '}
            <strong>{String(overview.attentionCount)}</strong>
          </span>
        </div>

        <PartialPreviewNotice preview={preview} overview={overview} />

        <TradeImportDiagnostics
          diagnostics={preview.diagnostics}
          defaultOpen={false}
          className="journalit-trade-import-preview-diagnostics"
          mappingActions={mappingActions}
        />

        <TradeImportOtherAccountNotice
          classified={classified}
          localAccountNames={localAccountNames}
          onImportIntoAccount={onImportIntoAccount}
          onManageImports={onManageImports}
        />

        <TradeImportPreviewTable
          rows={visibleClassified}
          breakEven={breakEven}
          accountCurrency={accountCurrency}
          dateFormat={dateFormat}
          use24HourTime={use24HourTime}
          workbookImageUrls={workbookImageUrls}
        />

        <div className="journalit-trade-import-actions">
          <Button
            variant="secondary"
            size="small"
            className="journalit-trade-import-cancel-preview-button"
            disabled={busy}
            onClick={onCancel}
          >
            {t('trade-import.action.cancel-preview')}
          </Button>
        </div>
      </>
    );
  }

  const locked = busy || importCompleted;
  const importActions = previewImportActions({
    busy,
    canCommit,
    entitlementStatus,
    freeImportOffer,
    importAnywayCandidateCount: importAnywayCandidateIds.length,
    importCompleted,
    importingAfterSignIn,
    isCheckingEntitlement,
    isRefreshingStatus,
    onConfirm,
    onRefreshStatus,
    onSignIn,
    onUpgrade,
    overview,
    preview,
    signInRequired,
  });
  return (
    <>
      {importActions.showsOffer && (
        <TradeImportFreeImportOffer action={importActions.banner} />
      )}
      <TradeImportPreviewOutcome
        preview={preview}
        overview={overview}
        hasOtherAccountMatches={hasOtherAccountMatches}
        onManageImports={onManageImports}
      />

      {preview.outcome !== 'failed' && (
        <div className="journalit-trade-import-preview-counts">
          <span>{t('trade-import.preview.metric.ready')}</span>
          <strong>{String(overview.importableCount)}</strong>
          <span>{t('trade-import.preview.metric.duplicates')}</span>
          <strong>{String(overview.duplicateCount)}</strong>
          <span>{t('trade-import.preview.metric.attention')}</span>
          <strong>{String(overview.attentionCount)}</strong>
        </div>
      )}
      {onChooseDateFormat && dateOrderDiagnostic && (
        <TradeImportDateOrderQuestion
          diagnostic={dateOrderDiagnostic}
          busy={busy}
          onChoose={onChooseDateFormat}
        />
      )}
      <TradeImportDiagnostics
        diagnostics={preview.diagnostics}
        defaultOpen={preview.outcome !== 'completed'}
        className="journalit-trade-import-preview-diagnostics"
        mappingActions={mappingActions}
      />
      <TradeImportOtherAccountNotice
        classified={classified}
        localAccountNames={localAccountNames}
        onImportIntoAccount={onImportIntoAccount}
        onManageImports={onManageImports}
      />
      {canCommit && onToggleImportAnyway && hasHiddenImportAnywayCandidates && (
        <ImportAllAnywayToggle
          itemIds={importAnywayCandidateIds}
          selected={importAnywayItemIds}
          disabled={locked}
          onToggle={onToggleImportAnyway}
        />
      )}
      {canCommit && onToggleWorkbookImages && (
        <WorkbookImagesToggle
          count={workbookImageCount}
          included={workbookImagesIncluded}
          disabled={locked}
          onToggle={onToggleWorkbookImages}
        />
      )}
      <TradeImportPreviewTable
        rows={visibleClassified}
        breakEven={breakEven}
        accountCurrency={accountCurrency}
        dateFormat={dateFormat}
        use24HourTime={use24HourTime}
        importAnywayItemIds={importAnywayItemIds}
        onToggleImportAnyway={canCommit ? onToggleImportAnyway : undefined}
        locked={locked}
        workbookImageUrls={workbookImageUrls}
      />

      <div className="journalit-trade-import-actions">
        <Button
          variant="secondary"
          size="small"
          className="journalit-trade-import-cancel-preview-button"
          disabled={locked}
          onClick={onCancel}
        >
          {t('trade-import.action.cancel-preview')}
        </Button>
        {importActions.bottom}
      </div>
    </>
  );
};
