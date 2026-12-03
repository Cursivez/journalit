import React, { useCallback, useContext, useId, useRef, useState } from 'react';
import { NumberInput } from '../../../core/NumberInput';
import { FastDateTimeInput } from '../../../core/FastDateTimeInput';
import { Button } from '../../../ui/Button';
import { Tooltip } from '../../../shared/Tooltip';
import { Info } from '../../../shared/icons/ObsidianIcon';
import ToggleSwitch from '../../../ui/ToggleSwitch';
import {
  AssetType,
  DividendTransaction,
  EntryTransaction,
  ExitTransaction,
  IdealExitTransaction,
  TradeFormData,
  TradeFormErrors,
  TradeFormValue,
  shouldShowTradeDividends,
} from '../types';
import {
  isEmptyExitPlaceholder,
  isEnteredExitPrice,
  resolveFormExitExplicitness,
  resolveFormHasExplicitExitPrice,
} from '../exitExplicitness';
import {
  getPricePrecision,
  getSizePrecision,
  roundToPrecision,
} from '../utils';
import { usePlugin } from '../../../../hooks/usePlugin';
import { useCalendarToday } from '../../../../hooks/useCalendarToday';
import { t } from '../../../../lang/helpers';
import { normalizeTradeExecution } from '../../../../services/trade/core/TradeExecutionNormalization';
import { TradeFormInputMode } from '../../../../settings/types';
import { calculateUnrealizedPnL } from '../../../../utils/unrealizedPnl';
import { formatDateDisplay } from '../../../../utils/dateUtils';
import { isTradeOpenWithContext } from '../../../../utils/tradeStatusUtils';
import { resolveEffectiveRiskAmount } from '../validation';
import {
  applyExecutionDayEdit,
  BacktestSessionDayContext,
  blankTimeDateFor,
  blankTimeDateForNewRow,
  isSameCalendarDay,
  moveExecutionsOnDay,
  resolveExecutionDay,
  type ExecutionRows,
} from '../executionDates';
import { PnLValue } from '../../../shared/display/DisplayValue';
import { RMultipleEntryInput } from './RMultipleEntryInput';
import { SegmentedControl } from '../../../shared/SegmentedControl';
import {
  canChooseDirectResultStatus,
  directResultStatusOf,
  type DirectResultStatus,
} from '../directResultStatus';
import { useDisplayPolicy } from '../../../../hooks/useDisplayPolicy';
import { IconButton } from '../../../ui/IconButton';

type TransactionFieldValue = number | Date | string | undefined | boolean;
type IdealExitFieldValue = number | string | undefined;

let nextTransactionRowKey = 0;

const createTransactionRowKey = (prefix: string): string =>
  `${prefix}-${nextTransactionRowKey++}`;

const getTransactionRowKeys = (
  keys: string[],
  prefix: string,
  count: number
): string[] => {
  while (keys.length < count) {
    keys.push(createTransactionRowKey(prefix));
  }
  if (keys.length > count) {
    keys.length = count;
  }
  return keys;
};

const normalizeTransactionFieldValue = (
  field: string,
  value: TransactionFieldValue
): TransactionFieldValue => {
  if (field !== 'time' || typeof value !== 'string') {
    return value;
  }

  const parsedDate = new Date(value);
  return isNaN(parsedDate.getTime()) ? undefined : parsedDate;
};

const toOptionalTransactionNumber = (
  value: TransactionFieldValue
): number | undefined => {
  if (value === undefined || value === '') return undefined;
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : undefined;
};

const toOptionalIdealExitNumber = (
  value: IdealExitFieldValue
): number | undefined => {
  if (value === undefined || value === '' || Array.isArray(value)) {
    return undefined;
  }

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : undefined;
};

const hasPersistableIdealExitPrice = (exit: IdealExitTransaction): boolean =>
  exit.price !== undefined && exit.price > 0;

const hasCopyableActualExitValues = (exit: ExitTransaction): boolean =>
  exit.price !== undefined &&
  exit.price > 0 &&
  exit.size !== undefined &&
  exit.size > 0;

interface EntryExitFieldsProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  inputMode: TradeFormInputMode;
  visibility: EntryExitVisibility;
  pnlCurrency?: string;
}

interface EntryExitVisibility {
  idealExits: boolean;
  unrealizedSnapshot: boolean;
  dividends: boolean;
  tradeStatus: boolean;
  directPnlToggle: boolean;
}

interface PnLModeToggleProps {
  useDirectPnLInput?: boolean;
  onToggle: (useDirectPnL: boolean) => void;
}

function PnLModeToggle({ useDirectPnLInput, onToggle }: PnLModeToggleProps) {
  return (
    <div className="journalit-pnl-mode-toggle">
      <div className="journalit-pnl-toggle-container">
        <ToggleSwitch
          checked={useDirectPnLInput || false}
          onChange={onToggle}
          id="use-direct-pnl"
          ariaLabel={t('form.entry-exit.direct-pnl')}
        />
        <label htmlFor="use-direct-pnl" className="journalit-pnl-toggle-label">
          {t('form.entry-exit.direct-pnl')}
        </label>
      </div>
    </div>
  );
}

function DirectResultStatusField({
  data,
  onChange,
  inputMode,
}: {
  data: Partial<TradeFormData>;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  inputMode: TradeFormInputMode;
}) {
  const labelId = useId();
  return (
    <div className="field journalit-direct-result-status-field">
      <div className="label" id={labelId}>
        {t('form.field.trade-status')}
      </div>
      <SegmentedControl<DirectResultStatus>
        options={[
          { value: 'CLOSED', label: t('form.field.trade-status.closed') },
          { value: 'OPEN', label: t('form.field.trade-status.open') },
        ]}
        value={directResultStatusOf(data, inputMode)}
        onChange={(status) => onChange('tradeStatus', status)}
        groupRole="radiogroup"
        ariaLabelledBy={labelId}
      />
    </div>
  );
}

interface DirectPnLSectionProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  inputMode: TradeFormInputMode;
  showSeconds: boolean;
  showStatus: boolean;
}

function DirectPnLSection({
  data,
  errors,
  onChange,
  inputMode,
  showSeconds,
  showStatus,
}: DirectPnLSectionProps) {
  const plugin = usePlugin();
  const { displayRMultiples } = useDisplayPolicy();
  if (!data.useDirectPnLInput) return null;
  const defaultRiskAmount = plugin?.settings.trade.defaultRiskAmount;
  const canChooseStatus =
    showStatus && canChooseDirectResultStatus(data, inputMode);
  const showResult = directResultStatusOf(data, inputMode) === 'CLOSED';

  return (
    <div className="journalit-direct-pnl-section">
      {inputMode === 'pnl-risk' && (
        <div className="field journalit-direct-pnl-time-field">
          <FastDateTimeInput
            label={t('form.layout.entry-time')}
            value={data.entryTime}
            onChange={(value) => onChange('entryTime', value)}
            error={errors.entryTime}
            includeTime={true}
            showSeconds={showSeconds}
            className={`journalit-direct-pnl-time-input${showSeconds ? ' journalit-direct-pnl-time-input--seconds' : ''}`}
          />
        </div>
      )}
      {canChooseStatus && (
        <DirectResultStatusField
          data={data}
          onChange={onChange}
          inputMode={inputMode}
        />
      )}
      {showResult && (
        <div className="field journalit-direct-pnl-value-field">
          {displayRMultiples ? (
            <RMultipleEntryInput
              field="directPnL"
              data={data}
              label={t('form.field.total-pnl-r')}
              placeholder={t('form.field.direct-pnl-r-placeholder')}
              error={errors.directPnL}
              required={!data.isMissedTrade}
              currencyCode={data.currency || undefined}
              defaultRiskAmount={defaultRiskAmount}
              onChange={onChange}
            />
          ) : (
            <NumberInput
              label={t('form.field.total-pnl')}
              value={data.directPnL}
              onChange={(value) => onChange('directPnL', value)}
              error={errors.directPnL}
              allowDecimal={true}
              precision={2}
              required={!data.isMissedTrade}
              placeholder={t('form.field.direct-pnl-placeholder')}
            />
          )}
        </div>
      )}
    </div>
  );
}

interface EntriesSectionProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  useDollarValue: boolean;
  showSeconds: boolean;
  pricePrecision: number;
  sizePrecision: number;
  totalEntrySize: number;
  entryRowKeys: string[];
  blankTimeDefaultDate: Date;
  backtestDayLabel?: string;
  onUseToday: () => void;
  getPositionSizeLabel: () => string;
  onAddEntry: () => void;
  onRemoveEntry: (index: number) => void;
  onEntryChange: (
    index: number,
    field: keyof EntryTransaction,
    value: unknown
  ) => void;
  onEntryDollarChange: (index: number, value: number | undefined) => void;
  onEntryPriceChangeWithDollar: (
    index: number,
    value: number | undefined
  ) => void;
}

function EntriesSection({
  data,
  errors,
  useDollarValue,
  showSeconds,
  pricePrecision,
  sizePrecision,
  totalEntrySize,
  entryRowKeys,
  blankTimeDefaultDate,
  backtestDayLabel,
  onUseToday,
  getPositionSizeLabel,
  onAddEntry,
  onRemoveEntry,
  onEntryChange,
  onEntryDollarChange,
  onEntryPriceChangeWithDollar,
}: EntriesSectionProps) {
  return (
    <div className="entries-section">
      <h4 className="section-title">
        {t('form.field.entries')}{' '}
        {data.useDirectPnLInput ? t('form.field.optional') : ''}{' '}
        <span className="badge">{data.entries?.length || 0}</span>
      </h4>

      {backtestDayLabel && (
        <div className="journalit-backtest-day-hint">
          <span>
            {t('form.entry-exit.backtest-day', { date: backtestDayLabel })}
          </span>
          <Button variant="plain" size="small" onClick={onUseToday}>
            {t('form.entry-exit.use-today')}
          </Button>
        </div>
      )}

      {(data.entries || []).map((entry, index) => (
        <div key={entryRowKeys[index]} className="entry-row">
          <div className="entry-index">{index + 1}</div>
          <div className="entry-fields">
            <div
              className="time-field-wrapper"
              data-has-seconds={showSeconds ? 'true' : 'false'}
            >
              <div className="time-field-header">
                <label className="time-field-label">
                  {t('form.field.time')}
                  {!data.isMissedTrade && !data.useDirectPnLInput && (
                    <span className="required-star">*</span>
                  )}
                </label>
                {(data.entries?.length || 0) > 1 && (
                  <IconButton
                    className="remove-button-inline"
                    onClick={() => onRemoveEntry(index)}
                    ariaLabel={t('form.entry-exit.remove-entry')}
                  >
                    ×
                  </IconButton>
                )}
              </div>
              <FastDateTimeInput
                value={entry.time}
                onChange={(value) => onEntryChange(index, 'time', value)}
                onBlankTimeDateChange={(date) =>
                  onEntryChange(index, 'blankTimeDate', date)
                }
                error={errors.entries?.[index]?.time}
                includeTime={true}
                showSeconds={showSeconds}
                defaultDateWhenEmpty={
                  entry.blankTimeDate ?? blankTimeDefaultDate
                }
                className="time-field"
              />
            </div>

            <NumberInput
              label={t('form.field.price')}
              value={entry.price}
              onChange={(value) =>
                useDollarValue
                  ? onEntryPriceChangeWithDollar(index, value)
                  : onEntryChange(index, 'price', value)
              }
              error={errors.entries?.[index]?.price}
              min={0}
              precision={pricePrecision}
              allowDecimal={true}
              required={!data.isMissedTrade && !data.useDirectPnLInput}
              className="price-field"
            />

            {useDollarValue ? (
              <>
                <NumberInput
                  label={t('form.field.value-dollar')}
                  value={
                    entry.notional ??
                    (entry.size && entry.price
                      ? entry.size * entry.price
                      : undefined)
                  }
                  onChange={(value) => onEntryDollarChange(index, value)}
                  error={errors.entries?.[index]?.size}
                  min={0}
                  precision={2}
                  allowDecimal={true}
                  required={!data.isMissedTrade && !data.useDirectPnLInput}
                  placeholder={t('form.field.dollar-amount-placeholder')}
                  className="size-field"
                />
                {entry.price !== undefined &&
                  entry.size !== undefined &&
                  entry.price > 0 &&
                  entry.size > 0 && (
                    <div className="calculated-size">
                      = {entry.size.toFixed(sizePrecision)}{' '}
                      {getPositionSizeLabel().toLowerCase()}
                    </div>
                  )}
              </>
            ) : (
              <NumberInput
                label={getPositionSizeLabel()}
                value={entry.size}
                onChange={(value) => onEntryChange(index, 'size', value)}
                error={errors.entries?.[index]?.size}
                min={0}
                precision={sizePrecision}
                required={!data.isMissedTrade && !data.useDirectPnLInput}
                className="size-field"
              />
            )}
          </div>
        </div>
      ))}

      <div className="journalit-entry-exit-actions">
        <Button
          variant="secondary"
          className="add-button clickable-icon"
          onClick={onAddEntry}
        >
          {t('form.entry-exit.add-entry')}
        </Button>
        <div className="total-size">
          {t('form.entry-exit.total-entry-size')}{' '}
          {totalEntrySize.toFixed(sizePrecision)}
        </div>
      </div>
    </div>
  );
}

type TradeSettings = NonNullable<
  ReturnType<typeof usePlugin>
>['settings']['trade'];

const entryExitSettings = (trade: TradeSettings | undefined) => ({
  useDollarValue: trade?.useDollarValueInput ?? false,
  showSeconds: trade?.showSeconds ?? false,
  dateFormat: trade?.dateFormat ?? 'DDMMYY',
});

const backtestDayLabelFor = ({
  backtestSessionDay,
  today,
  data,
  blankTimeDefaultDate,
  dateFormat,
}: {
  backtestSessionDay: Date | undefined;
  today: Date;
  data: Partial<TradeFormData>;
  blankTimeDefaultDate: Date;
  dateFormat: string;
}): string | undefined => {
  if (!backtestSessionDay || isSameCalendarDay(backtestSessionDay, today)) {
    return undefined;
  }
  const rows = [...(data.entries ?? []), ...(data.exits ?? [])];
  const hasRowOnBacktestDay = rows.some((row) =>
    isSameCalendarDay(
      resolveExecutionDay(row, blankTimeDefaultDate),
      backtestSessionDay
    )
  );
  return hasRowOnBacktestDay
    ? formatDateDisplay(backtestSessionDay, dateFormat)
    : undefined;
};

const positionTotals = (
  data: Partial<TradeFormData>,
  sizePrecision: number
) => {
  const totalEntrySize = (data.entries || []).reduce(
    (sum, entry) => sum + (entry.size || 0),
    0
  );
  const resolvedExits = (data.exits || []).map((exit) => ({
    ...exit,
    hasExplicitPrice: resolveFormExitExplicitness(exit),
  }));
  const normalizedExecution = normalizeTradeExecution(
    {
      ...data,
      exits: resolvedExits,
      hasExplicitExitPrice: resolveFormHasExplicitExitPrice(
        resolvedExits,
        data.hasExplicitExitPrice
      ),
    },
    { deriveMissingExplicitness: true }
  );
  const totalExitSize = normalizedExecution.exits.reduce(
    (sum, exit) =>
      exit.hasExplicitPrice === true && exit.size !== null && exit.size > 0
        ? sum + exit.size
        : sum,
    0
  );
  const totalIdealExitSize = (data.idealExits || []).reduce(
    (sum, exit) =>
      hasPersistableIdealExitPrice(exit) &&
      exit.size !== undefined &&
      exit.size > 0
        ? sum + exit.size
        : sum,
    0
  );
  return {
    totalEntrySize,
    remainingSize: roundToPrecision(
      totalEntrySize - totalExitSize,
      sizePrecision
    ),
    totalIdealExitSize,
    totalDividends: (data.dividends || []).reduce(
      (sum, dividend) => sum + (dividend.amount || 0),
      0
    ),
  };
};

const transactionRowCounts = (data: Partial<TradeFormData>) => ({
  entries: data.entries?.length ?? 0,
  exits: data.exits?.length ?? 0,
  idealExits: data.idealExits?.length ?? 0,
  dividends: data.dividends?.length ?? 0,
});

function useEntryExitFieldsModel({
  data,
  onChange,
  backtestSessionDay,
}: Pick<EntryExitFieldsProps, 'data' | 'onChange'> & {
  backtestSessionDay: Date | undefined;
}) {
  const plugin = usePlugin();

  const { useDollarValue, showSeconds, dateFormat } = entryExitSettings(
    plugin?.settings?.trade
  );

  const pricePrecision = getPricePrecision(data.assetType);
  const sizePrecision = getSizePrecision(data.assetType);
  const supportsDividends = shouldShowTradeDividends(data);
  const today = useCalendarToday();
  const blankTimeDefaultDate = backtestSessionDay ?? today;
  const entryRowKeysRef = useRef<string[]>([]);
  const exitRowKeysRef = useRef<string[]>([]);
  const idealExitRowKeysRef = useRef<string[]>([]);
  const dividendRowKeysRef = useRef<string[]>([]);

  const handleAddEntry = () => {
    const entries = [
      ...(data.entries || []),
      {
        time: undefined,
        blankTimeDate: blankTimeDateForNewRow(
          data.entries?.[data.entries.length - 1],
          blankTimeDefaultDate
        ),
        price: 0,
        size: 0,
      },
    ];
    onChange('entries', entries);

    updateAggregateFields(entries, data.exits || []);
  };

  const handleRemoveEntry = (index: number) => {
    const entries = [...(data.entries || [])];
    entries.splice(index, 1);
    entryRowKeysRef.current.splice(index, 1);
    onChange('entries', entries);

    updateAggregateFields(entries, data.exits || []);
  };

  const handleAddExit = () => {
    const exits = [
      ...(data.exits || []),
      {
        time: undefined,
        blankTimeDate: blankTimeDateForNewRow(
          data.exits?.[data.exits.length - 1] ??
            data.entries?.[data.entries.length - 1],
          blankTimeDefaultDate
        ),
        price: 0,
        size: 0,
      },
    ];
    onChange('exits', exits);

    updateAggregateFields(data.entries || [], exits);
  };

  const handleRemoveExit = (index: number) => {
    const exits = [...(data.exits || [])];
    exits.splice(index, 1);
    exitRowKeysRef.current.splice(index, 1);
    onChange('exits', exits);

    updateAggregateFields(data.entries || [], exits);
  };

  const handleAddIdealExit = () => {
    const currentActualExit = (data.exits || [])[data.idealExits?.length || 0];
    const defaultSize =
      currentActualExit?.size !== undefined && currentActualExit.size > 0
        ? currentActualExit.size
        : undefined;
    const idealExits = [
      ...(data.idealExits || []),
      {
        price: undefined,
        size: defaultSize,
      },
    ];
    onChange('idealExits', idealExits);
  };

  const handleCopyActualExitsToIdeal = () => {
    const idealExits = (data.exits || []).flatMap((exit) =>
      hasCopyableActualExitValues(exit)
        ? [
            {
              price: exit.price,
              size: exit.size,
            },
          ]
        : []
    );
    if (idealExits.length === 0) {
      return;
    }
    onChange('idealExits', idealExits);
  };

  const handleRemoveIdealExit = (index: number) => {
    const idealExits = [...(data.idealExits || [])];
    idealExits.splice(index, 1);
    idealExitRowKeysRef.current.splice(index, 1);
    onChange('idealExits', idealExits);
  };

  const handleAddDividend = () => {
    const dividends = [
      ...(data.dividends || []),
      {
        time: new Date(),
        amount: 0,
      },
    ];
    onChange('dividends', dividends);
  };

  const handleRemoveDividend = (index: number) => {
    const dividends = [...(data.dividends || [])];
    dividends.splice(index, 1);
    dividendRowKeysRef.current.splice(index, 1);
    onChange('dividends', dividends);
  };

  const updateAggregateFields = useCallback(
    (entries: EntryTransaction[], exits: ExitTransaction[]) => {
      if (!entries.length && !exits.length) {
        onChange('entryPrice', undefined);
        onChange('exitPrice', undefined);
        onChange('positionSize', undefined);
        onChange('entryTime', undefined);
        onChange('exitTime', undefined);
        return;
      }

      const resolvedExits = exits.map((exit) => ({
        ...exit,
        hasExplicitPrice: resolveFormExitExplicitness(exit),
      }));
      const normalizedExecution = normalizeTradeExecution(
        {
          entries,
          exits: resolvedExits,
          hasExplicitExitPrice: resolveFormHasExplicitExitPrice(resolvedExits),
        },
        { deriveMissingExplicitness: true }
      );

      const totalEntrySize = normalizedExecution.entries.reduce(
        (total, entry) =>
          entry.size !== null && entry.size > 0 ? total + entry.size : total,
        0
      );

      if (normalizedExecution.weightedEntryPrice !== null) {
        onChange('entryPrice', normalizedExecution.weightedEntryPrice);
      }
      if (totalEntrySize > 0) {
        onChange('positionSize', totalEntrySize);
      }

      if (normalizedExecution.firstEntryTime) {
        onChange('entryTime', normalizedExecution.firstEntryTime);
      }

      if (normalizedExecution.weightedExitPrice !== null) {
        onChange('exitPrice', normalizedExecution.weightedExitPrice);
      } else {
        onChange('exitPrice', undefined);
      }

      const hasOnlyPlaceholderExits =
        normalizedExecution.exits.length > 0 &&
        normalizedExecution.exits.every(
          (exit) => exit.price === 0 && exit.size !== null && exit.size <= 0
        );

      if (normalizedExecution.lastExitTime) {
        onChange('exitTime', normalizedExecution.lastExitTime);
      } else if (exits.length === 0 || hasOnlyPlaceholderExits) {
        onChange('exitTime', undefined);
      }
    },
    [onChange]
  );

  const commitRows = useCallback(
    (rows: ExecutionRows, changed: Record<keyof ExecutionRows, boolean>) => {
      if (changed.entries) onChange('entries', rows.entries);
      if (changed.exits) onChange('exits', rows.exits);
      updateAggregateFields(rows.entries, rows.exits);
    },
    [onChange, updateAggregateFields]
  );

  const commitExecutionRows = useCallback(
    (
      edited: ExecutionRows,
      list: keyof ExecutionRows,
      index: number,
      field: keyof EntryTransaction | keyof ExitTransaction,
      value: unknown
    ) => {
      const rows =
        (field === 'time' || field === 'blankTimeDate') && value instanceof Date
          ? applyExecutionDayEdit(
              edited,
              list,
              index,
              resolveExecutionDay(data[list]?.[index], blankTimeDefaultDate),
              value,
              blankTimeDefaultDate
            )
          : edited;
      commitRows(rows, {
        entries: list === 'entries' || rows.entries !== edited.entries,
        exits: list === 'exits' || rows.exits !== edited.exits,
      });
    },
    [blankTimeDefaultDate, commitRows, data]
  );

  const backtestDayLabel = backtestDayLabelFor({
    backtestSessionDay,
    today,
    data,
    blankTimeDefaultDate,
    dateFormat,
  });

  const handleUseToday = useCallback(() => {
    if (!backtestSessionDay) return;
    const rows = { entries: data.entries ?? [], exits: data.exits ?? [] };
    const moved = moveExecutionsOnDay(
      rows,
      backtestSessionDay,
      today,
      blankTimeDefaultDate
    );
    commitRows(moved, {
      entries: moved.entries !== rows.entries,
      exits: moved.exits !== rows.exits,
    });
  }, [
    backtestSessionDay,
    blankTimeDefaultDate,
    commitRows,
    data.entries,
    data.exits,
    today,
  ]);

  const handleEntryChange = useCallback(
    (
      index: number,
      field: keyof EntryTransaction,
      rawValue: TransactionFieldValue
    ) => {
      const entries = [...(data.entries || [])];
      const value = normalizeTransactionFieldValue(field, rawValue);

      if (field === 'size') {
        entries[index] = {
          ...entries[index],
          [field]: toOptionalTransactionNumber(value),
          notional: undefined,
        };
      } else if (field === 'time') {
        entries[index] = {
          ...entries[index],
          time: value instanceof Date ? value : undefined,
          blankTimeDate: value ? undefined : entries[index]?.blankTimeDate,
        };
      } else if (field === 'blankTimeDate') {
        entries[index] = {
          ...entries[index],
          time: undefined,
          blankTimeDate:
            value instanceof Date
              ? blankTimeDateFor(value, blankTimeDefaultDate)
              : undefined,
        };
      } else {
        entries[index] = {
          ...entries[index],
          [field]: toOptionalTransactionNumber(value),
        };
      }
      commitExecutionRows(
        { entries, exits: data.exits || [] },
        'entries',
        index,
        field,
        value
      );
    },
    [blankTimeDefaultDate, commitExecutionRows, data.entries, data.exits]
  );

  const handleExitChange = useCallback(
    (
      index: number,
      field: keyof ExitTransaction,
      rawValue: TransactionFieldValue
    ) => {
      const exits = [...(data.exits || [])];
      const value = normalizeTransactionFieldValue(field, rawValue);

      if (field === 'size') {
        exits[index] = {
          ...exits[index],
          [field]: toOptionalTransactionNumber(value),
          notional: undefined,
        };
      } else if (field === 'time') {
        exits[index] = {
          ...exits[index],
          time: value instanceof Date ? value : undefined,
          blankTimeDate: value ? undefined : exits[index]?.blankTimeDate,
        };
      } else if (field === 'blankTimeDate') {
        exits[index] = {
          ...exits[index],
          time: undefined,
          blankTimeDate:
            value instanceof Date
              ? blankTimeDateFor(value, blankTimeDefaultDate)
              : undefined,
        };
      } else if (field === 'hasExplicitPrice') {
        exits[index] = { ...exits[index], hasExplicitPrice: Boolean(value) };
      } else if (field === 'price') {
        const price = toOptionalTransactionNumber(value);
        exits[index] = {
          ...exits[index],
          price,
          hasExplicitPrice: isEnteredExitPrice(price, data.useDirectPnLInput),
        };
      } else {
        exits[index] = {
          ...exits[index],
          [field]: toOptionalTransactionNumber(value),
        };
      }
      commitExecutionRows(
        { entries: data.entries || [], exits },
        'exits',
        index,
        field,
        value
      );
    },
    [
      blankTimeDefaultDate,
      commitExecutionRows,
      data.entries,
      data.exits,
      data.useDirectPnLInput,
    ]
  );

  const handleDividendChange = useCallback(
    (
      index: number,
      field: keyof DividendTransaction,
      rawValue: TransactionFieldValue
    ) => {
      const dividends = [...(data.dividends || [])];
      const value = normalizeTransactionFieldValue(field, rawValue);

      dividends[index] = {
        ...dividends[index],
        [field]:
          field === 'time' && value instanceof Date
            ? value
            : toOptionalTransactionNumber(value),
      };
      onChange('dividends', dividends);
    },
    [data.dividends, onChange]
  );

  const handleIdealExitChange = useCallback(
    (
      index: number,
      field: keyof IdealExitTransaction,
      value: IdealExitFieldValue
    ) => {
      const idealExits = [...(data.idealExits || [])];
      const existing = idealExits[index] || {};

      if (field === 'price' || field === 'size') {
        idealExits[index] = {
          ...existing,
          [field]: toOptionalIdealExitNumber(value),
        };
      }

      onChange('idealExits', idealExits);
    },
    [data.idealExits, onChange]
  );

  const handlePnLModeToggle = async (useDirectPnL: boolean) => {
    onChange('useDirectPnLInput', useDirectPnL);

    try {
      if (plugin) {
        plugin.settings.trade = {
          ...plugin.settings.trade,
          useDirectPnLInput: useDirectPnL,
        };
        await plugin.saveSettings();
      }
    } catch (error) {
      console.error('Error saving PNL input mode preference:', error);
    }
  };

  const handleEntryDollarChange = useCallback(
    (index: number, dollarValue: number | undefined) => {
      const entries = [...(data.entries || [])];
      const entry = entries[index];

      if (dollarValue && entry?.price && entry.price > 0) {
        const calculatedSize = dollarValue / entry.price;
        const roundedSize = parseFloat(calculatedSize.toFixed(sizePrecision));
        entries[index] = { ...entry, size: roundedSize, notional: dollarValue };
        onChange('entries', entries);
        updateAggregateFields(entries, data.exits || []);
      } else if (entry) {
        entries[index] = { ...entry, size: 0, notional: dollarValue };
        onChange('entries', entries);
        updateAggregateFields(entries, data.exits || []);
      }
    },
    [data.entries, data.exits, sizePrecision, onChange, updateAggregateFields]
  );

  const handleExitDollarChange = useCallback(
    (index: number, dollarValue: number | undefined) => {
      const exits = [...(data.exits || [])];
      const exit = exits[index];

      if (dollarValue && exit?.price && exit.price > 0) {
        const calculatedSize = dollarValue / exit.price;
        const roundedSize = parseFloat(calculatedSize.toFixed(sizePrecision));
        exits[index] = { ...exit, size: roundedSize, notional: dollarValue };
        onChange('exits', exits);
        updateAggregateFields(data.entries || [], exits);
      } else if (exit) {
        exits[index] = { ...exit, size: 0, notional: dollarValue };
        onChange('exits', exits);
        updateAggregateFields(data.entries || [], exits);
      }
    },
    [data.entries, data.exits, sizePrecision, onChange, updateAggregateFields]
  );

  const handleEntryPriceChangeWithDollar = useCallback(
    (index: number, price: number | undefined) => {
      if (useDollarValue && price && price > 0) {
        const entry = (data.entries || [])[index];
        const dollarValue = entry?.notional;
        if (dollarValue) {
          const calculatedSize = dollarValue / price;
          const roundedSize = parseFloat(calculatedSize.toFixed(sizePrecision));

          const entries = [...(data.entries || [])];
          entries[index] = {
            ...entries[index],
            price,
            size: roundedSize,
            notional: dollarValue,
          };
          onChange('entries', entries);
          updateAggregateFields(entries, data.exits || []);
          return;
        }
      }
      handleEntryChange(index, 'price', price);
    },
    [
      useDollarValue,
      data.entries,
      data.exits,
      sizePrecision,
      onChange,
      updateAggregateFields,
      handleEntryChange,
    ]
  );

  const handleExitPriceChangeWithDollar = useCallback(
    (index: number, price: number | undefined) => {
      if (useDollarValue && price && price > 0) {
        const exit = (data.exits || [])[index];
        const dollarValue = exit?.notional;
        if (dollarValue) {
          const calculatedSize = dollarValue / price;
          const roundedSize = parseFloat(calculatedSize.toFixed(sizePrecision));

          const exits = [...(data.exits || [])];
          exits[index] = {
            ...exits[index],
            price,
            size: roundedSize,
            notional: dollarValue,
            hasExplicitPrice: isEnteredExitPrice(price, data.useDirectPnLInput),
          };
          onChange('exits', exits);
          updateAggregateFields(data.entries || [], exits);
          return;
        }
      }
      handleExitChange(index, 'price', price);
    },
    [
      useDollarValue,
      data.entries,
      data.exits,
      data.useDirectPnLInput,
      sizePrecision,
      onChange,
      updateAggregateFields,
      handleExitChange,
    ]
  );

  const getPositionSizeLabel = (): string => {
    switch (data.assetType) {
      case AssetType.STOCK:
        return t('form.field.position-size.shares');
      case AssetType.OPTIONS:
      case AssetType.FUTURES:
        return t('form.field.position-size.contracts');
      case AssetType.FOREX:
        return t('form.field.position-size.lots');
      case AssetType.CRYPTO:
        return t('form.field.position-size.amount');
      case AssetType.CFD:
        return t('form.field.position-size.cfd-units');
      default:
        return t('form.field.position-size');
    }
  };

  const { totalEntrySize, remainingSize, totalIdealExitSize, totalDividends } =
    positionTotals(data, sizePrecision);
  const rowCounts = transactionRowCounts(data);
  const entryRowKeys = getTransactionRowKeys(
    entryRowKeysRef.current,
    'entry',
    rowCounts.entries
  );
  const exitRowKeys = getTransactionRowKeys(
    exitRowKeysRef.current,
    'exit',
    rowCounts.exits
  );
  const idealExitRowKeys = getTransactionRowKeys(
    idealExitRowKeysRef.current,
    'ideal-exit',
    rowCounts.idealExits
  );
  const dividendRowKeys = getTransactionRowKeys(
    dividendRowKeysRef.current,
    'dividend',
    rowCounts.dividends
  );

  return {
    useDollarValue,
    showSeconds,
    pricePrecision,
    sizePrecision,
    supportsDividends,
    handleAddEntry,
    handleRemoveEntry,
    handleAddExit,
    handleRemoveExit,
    handleAddIdealExit,
    handleCopyActualExitsToIdeal,
    handleRemoveIdealExit,
    handleAddDividend,
    handleRemoveDividend,
    handleEntryChange,
    handleExitChange,
    handleIdealExitChange,
    handleDividendChange,
    handlePnLModeToggle,
    handleEntryDollarChange,
    handleExitDollarChange,
    handleEntryPriceChangeWithDollar,
    handleExitPriceChangeWithDollar,
    getPositionSizeLabel,
    blankTimeDefaultDate,
    backtestDayLabel,
    handleUseToday,
    entryRowKeys,
    exitRowKeys,
    idealExitRowKeys,
    dividendRowKeys,
    totalEntrySize,
    remainingSize,
    totalIdealExitSize,
    totalDividends,
  };
}

interface IdealExitsSectionProps {
  idealExits: IdealExitTransaction[];
  idealExitRowKeys: string[];
  pricePrecision: number;
  sizePrecision: number;
  totalEntrySize: number;
  totalIdealExitSize: number;
  onAddIdealExit: () => void;
  onCopyActualExitsToIdeal: () => void;
  onRemoveIdealExit: (index: number) => void;
  onIdealExitChange: (
    index: number,
    field: keyof IdealExitTransaction,
    value: IdealExitFieldValue
  ) => void;
}

function IdealExitsSection({
  idealExits,
  idealExitRowKeys,
  pricePrecision,
  sizePrecision,
  totalEntrySize,
  totalIdealExitSize,
  onAddIdealExit,
  onCopyActualExitsToIdeal,
  onRemoveIdealExit,
  onIdealExitChange,
}: IdealExitsSectionProps) {
  const persistableIdealExits = idealExits.filter(hasPersistableIdealExitPrice);
  const hasEntrySize = totalEntrySize > 0;
  const roundedIdealExitSize = roundToPrecision(
    totalIdealExitSize,
    sizePrecision
  );
  const roundedEntrySize = roundToPrecision(totalEntrySize, sizePrecision);
  const showCoverage =
    persistableIdealExits.length > 0 &&
    hasEntrySize &&
    roundedIdealExitSize !== roundedEntrySize;

  return (
    <div className="journalit-ideal-exits">
      <div className="journalit-ideal-exits__header">
        <div className="journalit-ideal-exits__title-group">
          <div className="journalit-ideal-exits__title">
            {t('form.ideal-exit.title')}{' '}
            <span className="journalit-ideal-exits__optional-text">
              {t('form.field.optional')}
            </span>
          </div>
          <Tooltip
            content={t('form.ideal-exit.tooltip')}
            className="trade-form-input-mode-tooltip"
            triggerClassName="journalit-trade-form-layout-editor__mode-info-trigger"
            preferredPosition="top"
          >
            <span
              className="journalit-dashboard-metric-info journalit-trade-form-layout-editor__mode-info journalit-ideal-exits__info"
              aria-label={t('form.ideal-exit.title')}
            >
              <Info size={10} aria-hidden="true" />
            </span>
          </Tooltip>
        </div>
        <div className="journalit-ideal-exits__header-actions">
          {showCoverage && (
            <div className="journalit-ideal-exits__coverage">
              {totalIdealExitSize.toFixed(sizePrecision)} /{' '}
              {totalEntrySize.toFixed(sizePrecision)}
            </div>
          )}
          <Button
            variant="plain"
            size="small"
            className="journalit-ideal-exits__add-button"
            onClick={onAddIdealExit}
          >
            + {t('button.add')}
          </Button>
        </div>
      </div>

      {idealExits.length === 0 && (
        <div className="journalit-ideal-exits__empty-state">
          <span>{t('form.ideal-exit.empty')}</span>
          {hasEntrySize ? (
            <Button
              variant="plain"
              size="small"
              className="journalit-ideal-exits__copy-button"
              onClick={onCopyActualExitsToIdeal}
            >
              {t('form.ideal-exit.copy-actual')}
            </Button>
          ) : null}
        </div>
      )}

      {idealExits.length > 0 && (
        <div className="journalit-ideal-exit-row journalit-ideal-exit-row--header">
          <span aria-hidden="true" />
          <span>{t('form.ideal-exit.price')}</span>
          <span>{t('form.ideal-exit.size')}</span>
          <span aria-hidden="true" />
        </div>
      )}

      {idealExits.map((idealExit, index) => (
        <div key={idealExitRowKeys[index]} className="journalit-ideal-exit-row">
          <span className="journalit-ideal-exit-index-label">{index + 1}</span>
          <div className="journalit-ideal-exit-field">
            <span className="journalit-ideal-exit-field-label">
              {t('form.ideal-exit.price')}
            </span>
            <NumberInput
              aria-label={`${t('form.ideal-exit.price')} ${index + 1}`}
              value={idealExit.price}
              onChange={(value) => onIdealExitChange(index, 'price', value)}
              min={0}
              precision={pricePrecision}
              allowDecimal={true}
              placeholder="112.00"
            />
          </div>
          <div className="journalit-ideal-exit-field">
            <span className="journalit-ideal-exit-field-label">
              {t('form.ideal-exit.size')}
            </span>
            <NumberInput
              aria-label={`${t('form.ideal-exit.size')} ${index + 1}`}
              value={idealExit.size}
              onChange={(value) => onIdealExitChange(index, 'size', value)}
              min={0}
              precision={sizePrecision}
              allowDecimal={true}
              placeholder="100"
            />
          </div>
          <Button
            type="button"
            variant="plain"
            size="small"
            className="journalit-ideal-exit-remove-button"
            onClick={() => onRemoveIdealExit(index)}
            aria-label={t('form.ideal-exit.remove')}
          >
            ×
          </Button>
        </div>
      ))}

      {idealExits.length > 0 && hasEntrySize && (
        <div className="journalit-ideal-exits__actions">
          <Button
            variant="plain"
            size="small"
            className="journalit-ideal-exits__copy-button"
            onClick={onCopyActualExitsToIdeal}
          >
            {t('form.ideal-exit.copy-actual')}
          </Button>
        </div>
      )}
    </div>
  );
}

interface UnrealizedSnapshotSectionProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  pricePrecision: number;
  pnlCurrency: string;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
}

const formatSnapshotCapturedTime = (
  time: Date,
  use24HourTime: boolean,
  dateFormat: string
): string => {
  const datePart = formatDateDisplay(time, dateFormat);
  const minutes = String(time.getMinutes()).padStart(2, '0');

  if (use24HourTime) {
    return `${datePart} ${String(time.getHours()).padStart(2, '0')}:${minutes}`;
  }

  const hours = time.getHours();
  const meridiem = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  return `${datePart} ${displayHours}:${minutes} ${meridiem}`;
};

function UnrealizedSnapshotSection({
  data,
  errors,
  pricePrecision,
  pnlCurrency,
  onChange,
}: UnrealizedSnapshotSectionProps) {
  const plugin = usePlugin();
  const [isEditingSnapshotTime, setIsEditingSnapshotTime] = useState(false);
  const unrealizedPnL = calculateUnrealizedPnL(data);
  const effectiveRiskAmount = resolveEffectiveRiskAmount(
    data,
    plugin?.settings?.trade?.defaultRiskAmount ?? 0
  );
  const unrealizedRMultiple =
    unrealizedPnL !== null && effectiveRiskAmount && effectiveRiskAmount > 0
      ? unrealizedPnL / effectiveRiskAmount
      : undefined;

  const handleSnapshotPriceChange = (value: number | undefined) => {
    if (value === undefined) {
      onChange('unrealizedPriceSnapshot', undefined);
      onChange('unrealizedPriceSnapshotTime', undefined);
      return;
    }

    onChange('unrealizedPriceSnapshot', value);
    onChange('unrealizedPriceSnapshotTime', new Date());
  };

  const snapshotTime = data.unrealizedPriceSnapshotTime;
  const hasSnapshotPrice = data.unrealizedPriceSnapshot !== undefined;
  const showTimeEditor =
    isEditingSnapshotTime || (hasSnapshotPrice && !snapshotTime);

  return (
    <div className="journalit-unrealized-snapshot">
      <div className="journalit-unrealized-snapshot__header">
        <div className="journalit-unrealized-snapshot__title-group">
          <div className="journalit-unrealized-snapshot__title">
            {t('form.unrealized.title')}{' '}
            <span className="journalit-unrealized-snapshot__optional-text">
              {t('form.field.optional')}
            </span>
          </div>
          <Tooltip
            content={t('form.unrealized.tooltip')}
            className="trade-form-input-mode-tooltip"
            triggerClassName="journalit-trade-form-layout-editor__mode-info-trigger"
            preferredPosition="top"
          >
            <span
              className="journalit-dashboard-metric-info journalit-trade-form-layout-editor__mode-info journalit-unrealized-snapshot__info"
              aria-label={t('form.unrealized.title')}
            >
              <Info size={10} aria-hidden="true" />
            </span>
          </Tooltip>
        </div>
        {unrealizedPnL !== null && (
          <div className="journalit-unrealized-snapshot__value-chip">
            <span className="journalit-unrealized-snapshot__value-label">
              {t('form.unrealized.preview')}
            </span>
            <PnLValue
              value={unrealizedPnL}
              currencyCode={pnlCurrency}
              showCents={true}
              rMultiple={unrealizedRMultiple}
            />
          </div>
        )}
      </div>

      <div className="journalit-unrealized-snapshot__fields">
        <div className="journalit-unrealized-snapshot__price-field">
          <NumberInput
            label={t('form.unrealized.price')}
            value={data.unrealizedPriceSnapshot}
            onChange={handleSnapshotPriceChange}
            error={errors.unrealizedPriceSnapshot}
            min={0}
            precision={pricePrecision}
            allowDecimal={true}
            placeholder="112.00"
          />
        </div>
        {showTimeEditor ? (
          <FastDateTimeInput
            label={t('form.unrealized.time')}
            value={snapshotTime}
            onChange={(value) => onChange('unrealizedPriceSnapshotTime', value)}
            includeTime={true}
            hidePickerButton={true}
            className="journalit-unrealized-snapshot__time-field"
          />
        ) : (
          snapshotTime && (
            <button
              type="button"
              className="journalit-unrealized-snapshot__captured"
              onClick={() => setIsEditingSnapshotTime(true)}
              aria-label={t('form.unrealized.time')}
            >
              {t('form.unrealized.captured', {
                time: formatSnapshotCapturedTime(
                  snapshotTime,
                  plugin?.settings?.trade?.use24HourTime ?? false,
                  plugin?.settings?.trade?.dateFormat ?? 'DDMMYY'
                ),
              })}
            </button>
          )
        )}
      </div>
    </div>
  );
}

interface ExitsSectionProps {
  data: Partial<TradeFormData>;
  errors: TradeFormErrors;
  useDollarValue: boolean;
  showSeconds: boolean;
  pricePrecision: number;
  sizePrecision: number;
  showIdealExits: boolean;
  showUnrealizedSnapshot: boolean;
  pnlCurrency: string;
  totalEntrySize: number;
  remainingSize: number;
  totalIdealExitSize: number;
  exitRowKeys: string[];
  idealExitRowKeys: string[];
  blankTimeDefaultDate: Date;
  getPositionSizeLabel: () => string;
  onFieldChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
  onAddExit: () => void;
  onRemoveExit: (index: number) => void;
  onExitChange: (
    index: number,
    field: keyof ExitTransaction,
    value: TransactionFieldValue
  ) => void;
  onExitDollarChange: (index: number, value: number | undefined) => void;
  onExitPriceChangeWithDollar: (
    index: number,
    value: number | undefined
  ) => void;
  onAddIdealExit: () => void;
  onCopyActualExitsToIdeal: () => void;
  onRemoveIdealExit: (index: number) => void;
  onIdealExitChange: (
    index: number,
    field: keyof IdealExitTransaction,
    value: IdealExitFieldValue
  ) => void;
}

function RemainingPositionSummary({
  totalEntrySize,
  remainingSize,
  sizePrecision,
}: {
  totalEntrySize: number;
  remainingSize: number;
  sizePrecision: number;
}) {
  if (totalEntrySize <= 0) return null;
  const isOpen = remainingSize > 0;
  return (
    <div className={`remaining-size ${isOpen ? 'positive' : 'neutral'}`}>
      {t('form.entry-exit.remaining-position')}{' '}
      {remainingSize.toFixed(sizePrecision)}{' '}
      {isOpen ? t('form.entry-exit.open') : t('form.entry-exit.closed')}
    </div>
  );
}

const showsUnrealizedSnapshotEditor = (
  data: Partial<TradeFormData>,
  remainingSize: number
): boolean =>
  !data.isMissedTrade &&
  !data.isBacktestTrade &&
  !data.useDirectPnLInput &&
  remainingSize > 0 &&
  isTradeOpenWithContext({
    tradeStatus: data.tradeStatus,
    exitTime: data.exitTime,
    exitPrice: data.exitPrice,
    pnl: data._originalPnlWasNull ? null : data.pnl,
    useDirectPnLInput: data.useDirectPnLInput,
    exits: data.exits,
    entries: data.entries,
  });

function ExitsSection({
  data,
  errors,
  useDollarValue,
  showSeconds,
  pricePrecision,
  sizePrecision,
  showIdealExits,
  showUnrealizedSnapshot,
  pnlCurrency,
  totalEntrySize,
  remainingSize,
  totalIdealExitSize,
  exitRowKeys,
  idealExitRowKeys,
  blankTimeDefaultDate,
  getPositionSizeLabel,
  onFieldChange,
  onAddExit,
  onRemoveExit,
  onExitChange,
  onExitDollarChange,
  onExitPriceChangeWithDollar,
  onAddIdealExit,
  onCopyActualExitsToIdeal,
  onRemoveIdealExit,
  onIdealExitChange,
}: ExitsSectionProps) {
  const exits = data.exits ?? [];
  const isFormExecutionOpen = isTradeOpenWithContext({
    tradeStatus: data.tradeStatus,
    exitTime: data.exitTime,
    pnl: null,
    useDirectPnLInput: data.useDirectPnLInput,
    exits: data.exits,
    entries: data.entries,
  });
  const isExitRowRequired = (exit: ExitTransaction): boolean =>
    !data.isMissedTrade &&
    !data.useDirectPnLInput &&
    (!isFormExecutionOpen || !isEmptyExitPlaceholder(exit));

  return (
    <div className="exits-section">
      <h4 className="section-title">
        {t('form.field.exits')}{' '}
        {data.useDirectPnLInput ? t('form.field.optional') : ''}{' '}
        <span className="badge">{exits.length}</span>
      </h4>

      {exits.map((exit, index) => (
        <div key={exitRowKeys[index]} className="exit-row">
          <div className="exit-index">{index + 1}</div>

          <div className="exit-fields">
            <div
              className="time-field-wrapper"
              data-has-seconds={showSeconds ? 'true' : 'false'}
            >
              <div className="time-field-header">
                <label className="time-field-label">
                  {t('form.field.time')}
                  {isExitRowRequired(exit) && (
                    <span className="required-star">*</span>
                  )}
                </label>
                {exits.length > 1 && (
                  <IconButton
                    className="remove-button-inline"
                    onClick={() => onRemoveExit(index)}
                    ariaLabel={t('form.entry-exit.remove-exit')}
                  >
                    ×
                  </IconButton>
                )}
              </div>
              <FastDateTimeInput
                value={exit.time}
                onChange={(value) => onExitChange(index, 'time', value)}
                onBlankTimeDateChange={(date) =>
                  onExitChange(index, 'blankTimeDate', date)
                }
                error={errors.exits?.[index]?.time}
                includeTime={true}
                showSeconds={showSeconds}
                defaultDateWhenEmpty={
                  exit.blankTimeDate ?? blankTimeDefaultDate
                }
                className="time-field"
              />
            </div>

            <NumberInput
              label={t('form.field.price')}
              value={exit.price}
              onChange={(value) =>
                useDollarValue
                  ? onExitPriceChangeWithDollar(index, value)
                  : onExitChange(index, 'price', value)
              }
              error={errors.exits?.[index]?.price}
              min={0}
              precision={pricePrecision}
              allowDecimal={true}
              required={isExitRowRequired(exit)}
              className="price-field"
            />

            {useDollarValue ? (
              <>
                <NumberInput
                  label={t('form.field.value-dollar')}
                  value={
                    exit.notional ??
                    (exit.size && exit.price
                      ? exit.size * exit.price
                      : undefined)
                  }
                  onChange={(value) => onExitDollarChange(index, value)}
                  error={errors.exits?.[index]?.size}
                  min={0}
                  precision={2}
                  allowDecimal={true}
                  required={isExitRowRequired(exit)}
                  placeholder={t('form.field.dollar-amount-placeholder')}
                  className="size-field"
                />
                {exit.price !== undefined &&
                  exit.size !== undefined &&
                  exit.price > 0 &&
                  exit.size > 0 && (
                    <div className="calculated-size">
                      = {exit.size.toFixed(sizePrecision)}{' '}
                      {getPositionSizeLabel().toLowerCase()}
                    </div>
                  )}
              </>
            ) : (
              <NumberInput
                label={getPositionSizeLabel()}
                value={exit.size}
                onChange={(value) => onExitChange(index, 'size', value)}
                error={errors.exits?.[index]?.size}
                min={0}
                precision={sizePrecision}
                required={isExitRowRequired(exit)}
                className="size-field"
              />
            )}
          </div>
        </div>
      ))}

      <div className="journalit-entry-exit-actions">
        <Button
          variant="secondary"
          className="add-button clickable-icon"
          onClick={() => void onAddExit()}
        >
          {t('form.entry-exit.add-exit')}
        </Button>

        <RemainingPositionSummary
          totalEntrySize={totalEntrySize}
          remainingSize={remainingSize}
          sizePrecision={sizePrecision}
        />
      </div>

      {showUnrealizedSnapshot &&
        showsUnrealizedSnapshotEditor(data, remainingSize) && (
          <UnrealizedSnapshotSection
            data={data}
            errors={errors}
            pricePrecision={pricePrecision}
            pnlCurrency={pnlCurrency}
            onChange={onFieldChange}
          />
        )}

      {showIdealExits && (
        <IdealExitsSection
          idealExits={data.idealExits || []}
          idealExitRowKeys={idealExitRowKeys}
          pricePrecision={pricePrecision}
          sizePrecision={sizePrecision}
          totalEntrySize={totalEntrySize}
          totalIdealExitSize={totalIdealExitSize}
          onAddIdealExit={onAddIdealExit}
          onCopyActualExitsToIdeal={onCopyActualExitsToIdeal}
          onRemoveIdealExit={onRemoveIdealExit}
          onIdealExitChange={onIdealExitChange}
        />
      )}
    </div>
  );
}

const EntryExitFieldsComponent: React.FC<EntryExitFieldsProps> = ({
  data,
  errors,
  onChange,
  inputMode,
  visibility,
  pnlCurrency = 'USD',
}) => {
  const backtestSessionDay = useContext(BacktestSessionDayContext);
  const {
    useDollarValue,
    showSeconds,
    pricePrecision,
    sizePrecision,
    supportsDividends,
    handleAddEntry,
    handleRemoveEntry,
    handleAddExit,
    handleRemoveExit,
    handleAddIdealExit,
    handleCopyActualExitsToIdeal,
    handleRemoveIdealExit,
    handleAddDividend,
    handleRemoveDividend,
    handleEntryChange,
    handleExitChange,
    handleIdealExitChange,
    handleDividendChange,
    handlePnLModeToggle,
    handleEntryDollarChange,
    handleExitDollarChange,
    handleEntryPriceChangeWithDollar,
    handleExitPriceChangeWithDollar,
    getPositionSizeLabel,
    blankTimeDefaultDate,
    backtestDayLabel,
    handleUseToday,
    entryRowKeys,
    exitRowKeys,
    idealExitRowKeys,
    dividendRowKeys,
    totalEntrySize,
    remainingSize,
    totalIdealExitSize,
    totalDividends,
  } = useEntryExitFieldsModel({ data, onChange, backtestSessionDay });

  const showPriceExecutionFields = inputMode !== 'pnl-risk';
  const hasDividendRows = (data.dividends?.length ?? 0) > 0;
  const showDividendsSection =
    supportsDividends &&
    (hasDividendRows || Boolean(errors.dividends) || visibility.dividends);

  return (
    <>
      {showPriceExecutionFields && visibility.directPnlToggle && (
        <PnLModeToggle
          useDirectPnLInput={data.useDirectPnLInput}
          onToggle={(value) => void handlePnLModeToggle(value)}
        />
      )}

      <DirectPnLSection
        data={data}
        errors={errors}
        onChange={onChange}
        inputMode={inputMode}
        showSeconds={showSeconds}
        showStatus={visibility.tradeStatus}
      />

      {showPriceExecutionFields && (
        <EntriesSection
          data={data}
          errors={errors}
          useDollarValue={useDollarValue}
          showSeconds={showSeconds}
          pricePrecision={pricePrecision}
          sizePrecision={sizePrecision}
          totalEntrySize={totalEntrySize}
          entryRowKeys={entryRowKeys}
          blankTimeDefaultDate={blankTimeDefaultDate}
          backtestDayLabel={backtestDayLabel}
          onUseToday={handleUseToday}
          getPositionSizeLabel={getPositionSizeLabel}
          onAddEntry={handleAddEntry}
          onRemoveEntry={handleRemoveEntry}
          onEntryChange={handleEntryChange}
          onEntryDollarChange={handleEntryDollarChange}
          onEntryPriceChangeWithDollar={handleEntryPriceChangeWithDollar}
        />
      )}

      {showPriceExecutionFields && (
        <ExitsSection
          data={data}
          errors={errors}
          useDollarValue={useDollarValue}
          showSeconds={showSeconds}
          pricePrecision={pricePrecision}
          sizePrecision={sizePrecision}
          showIdealExits={visibility.idealExits}
          showUnrealizedSnapshot={visibility.unrealizedSnapshot}
          pnlCurrency={pnlCurrency}
          totalEntrySize={totalEntrySize}
          remainingSize={remainingSize}
          totalIdealExitSize={totalIdealExitSize}
          exitRowKeys={exitRowKeys}
          idealExitRowKeys={idealExitRowKeys}
          blankTimeDefaultDate={blankTimeDefaultDate}
          getPositionSizeLabel={getPositionSizeLabel}
          onFieldChange={onChange}
          onAddExit={handleAddExit}
          onRemoveExit={handleRemoveExit}
          onExitChange={handleExitChange}
          onExitDollarChange={handleExitDollarChange}
          onExitPriceChangeWithDollar={handleExitPriceChangeWithDollar}
          onAddIdealExit={handleAddIdealExit}
          onCopyActualExitsToIdeal={handleCopyActualExitsToIdeal}
          onRemoveIdealExit={handleRemoveIdealExit}
          onIdealExitChange={handleIdealExitChange}
        />
      )}

      {showDividendsSection && (
        <div className="dividends-section">
          <h4 className="section-title">
            {t('form.field.dividends')}{' '}
            <span className="badge">{data.dividends?.length || 0}</span>
          </h4>

          {(data.dividends || []).map((dividend, index) => (
            <div key={dividendRowKeys[index]} className="dividend-row">
              <div className="dividend-index">{index + 1}</div>

              <div className="dividend-fields">
                <div className="time-field-wrapper">
                  <div className="time-field-header">
                    <div className="time-field-label">
                      {t('form.field.time')}
                      <span className="required-star">*</span>
                    </div>
                    {(data.dividends?.length || 0) > 0 && (
                      <IconButton
                        className="remove-button-inline"
                        onClick={() => handleRemoveDividend(index)}
                        ariaLabel={t('form.dividends.remove-dividend')}
                      >
                        ×
                      </IconButton>
                    )}
                  </div>
                  <FastDateTimeInput
                    ariaLabel={t('form.field.time')}
                    value={dividend.time}
                    onChange={(value) =>
                      handleDividendChange(index, 'time', value)
                    }
                    error={errors.dividends?.[index]?.time}
                    includeTime={true}
                    className="time-field"
                  />
                </div>

                <NumberInput
                  label={t('form.field.dividend-amount')}
                  value={dividend.amount}
                  onChange={(value) =>
                    handleDividendChange(index, 'amount', value)
                  }
                  error={errors.dividends?.[index]?.amount}
                  precision={2}
                  allowDecimal={true}
                  required={true}
                  placeholder={t('form.placeholder.dividend-amount')}
                  className="amount-field"
                />
              </div>
            </div>
          ))}

          <Button
            variant="secondary"
            className="add-button clickable-icon"
            onClick={() => void handleAddDividend()}
          >
            {t('form.dividends.add-dividend')}
          </Button>

          <div className="dividend-total">
            {t('form.dividends.total-dividends')} {totalDividends.toFixed(2)}
          </div>
        </div>
      )}

      {showPriceExecutionFields &&
        !data.useDirectPnLInput &&
        errors.entriesExits && (
          <div className="errorMessage" role="alert">
            {errors.entriesExits}
          </div>
        )}
    </>
  );
};

export const EntryExitFields = React.memo(EntryExitFieldsComponent);
