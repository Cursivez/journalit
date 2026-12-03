

import {
  TakeProfitTarget,
  TradeFormData,
  TradeFormErrors,
  shouldShowTradeDividends,
} from './types';
import { isTradeOpenWithContext } from '../../../utils/tradeStatusUtils';
import { isOpenDirectResultTrade } from './directResultStatus';
import type { TradeFormInputMode } from '../../../settings/types';
import {
  validateCustomFieldValue,
  CustomFieldDefinition,
  CustomFieldValues,
} from '../../../types/customFields';
import { CustomFieldsService } from '../../../services/CustomFieldsService';
import { isValidDate, safeGetTime } from '../../../utils/dateUtils';
import { t } from '../../../lang/helpers';
import { findPlanLevelSideErrors } from '../../../services/plannedTrade/plannedTradeModel';
import {
  hasUnconvertibleRMultipleEntry,
  isRMultipleEntryStopUnpriced,
} from './rMultipleEntry';
import { normalizeTradeExecution } from '../../../services/trade/core/TradeExecutionNormalization';
import { isUnrealizedSnapshotExecutionValid } from '../../../utils/unrealizedPnl';
import {
  hasBlankExitPrice,
  isEmptyExitPlaceholder,
  resolveFormExitExplicitness,
} from './exitExplicitness';
import { resolveForexQuoteCurrency } from '../../../utils/forexCurrency';


import {
  calculatePnL,
  calculateActualCommission,
  calculateDirectionalPriceDiff,
} from '../../../utils/pnlCalculation';
import {
  calculateStopLossRiskAmount,
  canCalculateStopLossRiskAmount,
  resolveEffectiveRiskAmount,
  resolveTradeStopLossCoverage,
} from '../../../utils/riskCalculation';
import {
  hasStopLossAmount,
  isPricedStopLoss,
} from '../../../services/trade/core/StopLossTargets';

type StopLossRowErrors = NonNullable<TradeFormErrors['stopLosses']>[number];

const isPresent = (value: unknown): boolean =>
  value !== undefined && value !== null;


function validateStopLosses(
  data: Partial<TradeFormData>
): StopLossRowErrors[] | undefined {
  const stopLosses = data.stopLosses;
  if (!stopLosses?.length) return undefined;

  const rowErrors = stopLosses.map((target) => {
    const targetErrors: StopLossRowErrors = {};
    const hasPrice = isPresent(target.price);

    if (hasPrice) {
      if (typeof target.price !== 'number') {
        targetErrors.price = t('trade.validation.stop-loss-number');
      } else if (!Number.isFinite(target.price)) {
        targetErrors.price = t('trade.validation.stop-loss-valid-number');
      }
    } else if (isPresent(target.closePercent) || isPresent(target.size)) {
      targetErrors.price = t('trade.validation.stop-loss-price-required');
    }

    if (isPresent(target.closePercent)) {
      if (
        typeof target.closePercent !== 'number' ||
        !Number.isFinite(target.closePercent)
      ) {
        targetErrors.closePercent = t(
          'trade.validation.stop-loss-close-percent-number'
        );
      } else if (target.closePercent <= 0 || target.closePercent > 100) {
        targetErrors.closePercent = t(
          'trade.validation.stop-loss-close-percent-range'
        );
      }
    }

    if (isPresent(target.size)) {
      if (typeof target.size !== 'number' || !Number.isFinite(target.size)) {
        targetErrors.size = t('trade.validation.stop-loss-size-number');
      } else if (target.size <= 0) {
        targetErrors.size = t('trade.validation.stop-loss-size-positive');
      }
    }

    return targetErrors;
  });

  
  
  const blankAmountIndexes = stopLosses.flatMap((target, index) =>
    isPricedStopLoss(target) && !hasStopLossAmount(target) ? [index] : []
  );
  const singleBlankMessage = t(
    'trade.validation.stop-loss-single-blank-amount'
  );
  for (const index of blankAmountIndexes.slice(1)) {
    rowErrors[index].closePercent ??= singleBlankMessage;
    rowErrors[index].size ??= singleBlankMessage;
  }

  return rowErrors.some(
    (targetErrors) =>
      targetErrors.price || targetErrors.closePercent || targetErrors.size
  )
    ? rowErrors
    : undefined;
}


function validateStopLossTotal(
  data: Partial<TradeFormData>
): string | undefined {
  const stopLosses = data.stopLosses;
  if (!stopLosses?.length) return undefined;

  const coverage = resolveTradeStopLossCoverage(data);
  const percentTotal = stopLosses.reduce(
    (total, target) =>
      isPricedStopLoss(target) &&
      typeof target.closePercent === 'number' &&
      Number.isFinite(target.closePercent)
        ? total + target.closePercent
        : total,
    0
  );
  return coverage.status === 'over' ||
    (coverage.status === 'no-position-size' && percentTotal > 100)
    ? t('trade.validation.stop-loss-total-over-position')
    : undefined;
}

function addEntriesExitsError(errors: TradeFormErrors, message: string): void {
  errors.entriesExits = errors.entriesExits
    ? `${errors.entriesExits} ${message}`
    : message;
}
export {
  calculatePnL,
  calculateStopLossRiskAmount,
  canCalculateStopLossRiskAmount,
  resolveEffectiveRiskAmount,
};


const TAKE_PROFIT_SIZE_TOLERANCE = 1e-9;


export const resolveTakeProfitCloseSize = (
  target: TakeProfitTarget,
  positionSize: number | undefined
): number => {
  if (typeof target.size === 'number' && Number.isFinite(target.size)) {
    return Math.max(target.size, 0);
  }

  if (
    positionSize !== undefined &&
    typeof target.closePercent === 'number' &&
    Number.isFinite(target.closePercent)
  ) {
    return Math.max((target.closePercent / 100) * positionSize, 0);
  }

  return 0;
};


export const resolveTakeProfitClosePercent = (
  target: TakeProfitTarget,
  positionSize: number | undefined
): number => {
  if (
    typeof target.closePercent === 'number' &&
    Number.isFinite(target.closePercent)
  ) {
    return Math.max(target.closePercent, 0);
  }

  if (
    positionSize !== undefined &&
    typeof target.size === 'number' &&
    Number.isFinite(target.size)
  ) {
    return Math.max((target.size / positionSize) * 100, 0);
  }

  return 0;
};

function applyTakeProfitErrors(
  data: Partial<TradeFormData>,
  errors: TradeFormErrors
): void {
  if (!data.takeProfits?.length) return;
  const takeProfitErrors = data.takeProfits.map((target) => {
    const targetErrors: {
      price?: string;
      closePercent?: string;
      size?: string;
    } = {};
    const hasPrice = target.price !== undefined && target.price !== null;
    const hasClosePercent =
      target.closePercent !== undefined && target.closePercent !== null;
    const hasSize = target.size !== undefined && target.size !== null;

    if (hasPrice) {
      if (typeof target.price !== 'number') {
        targetErrors.price = t('trade.validation.take-profit-price-number');
      } else if (!Number.isFinite(target.price)) {
        targetErrors.price = t(
          'trade.validation.take-profit-price-valid-number'
        );
      }
    } else if (hasClosePercent || hasSize) {
      targetErrors.price = t('trade.validation.take-profit-price-required');
    }

    if (hasClosePercent) {
      if (typeof target.closePercent !== 'number') {
        targetErrors.closePercent = t(
          'trade.validation.take-profit-close-percent-number'
        );
      } else if (!Number.isFinite(target.closePercent)) {
        targetErrors.closePercent = t(
          'trade.validation.take-profit-close-percent-valid-number'
        );
      } else if (target.closePercent <= 0 || target.closePercent > 100) {
        targetErrors.closePercent = t(
          'trade.validation.take-profit-close-percent-range'
        );
      }
    }

    if (hasSize) {
      if (typeof target.size !== 'number' || !Number.isFinite(target.size)) {
        targetErrors.size = t('trade.validation.take-profit-size-number');
      } else if (target.size <= 0) {
        targetErrors.size = t('trade.validation.take-profit-size-positive');
      }
    }

    return targetErrors;
  });
  
  
  const hasRowAmountError = takeProfitErrors.some(
    (targetErrors) => targetErrors.closePercent || targetErrors.size
  );
  if (!hasRowAmountError) {
    const totalClosePercent = data.takeProfits.reduce(
      (total, target) => total + (target.closePercent || 0),
      0
    );

    if (totalClosePercent > 100) {
      errors.takeProfitsTotal = t(
        'trade.validation.take-profit-total-close-percent-range'
      );
    }

    const totalPositionSize =
      typeof data.positionSize === 'number' &&
      Number.isFinite(data.positionSize) &&
      data.positionSize > 0
        ? data.positionSize
        : undefined;
    const hasSizeTarget = data.takeProfits.some(
      (target) =>
        typeof target.size === 'number' && Number.isFinite(target.size)
    );

    
    
    
    
    if (hasSizeTarget && totalPositionSize !== undefined) {
      const totalCloseSize = data.takeProfits.reduce(
        (total, target) =>
          total + resolveTakeProfitCloseSize(target, totalPositionSize),
        0
      );

      if (totalCloseSize - totalPositionSize > TAKE_PROFIT_SIZE_TOLERANCE) {
        errors.takeProfitsTotal = t(
          'trade.validation.take-profit-total-size-range'
        );
      }
    }
  }

  if (
    takeProfitErrors.some(
      (targetErrors) =>
        targetErrors.price || targetErrors.closePercent || targetErrors.size
    )
  ) {
    errors.takeProfits = takeProfitErrors;
  }
}

function validatePlannedTradeForm(
  data: Partial<TradeFormData>
): TradeFormErrors {
  const errors: TradeFormErrors = {};
  if (!data.planDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.planDate)) {
    errors.planDate = t('planned-trade.validation.date-required');
  }
  if (!data.direction) {
    errors.direction = t('trade.validation.direction-required');
  }
  if (!data.assetType) {
    errors.assetType = t('trade.validation.asset-type-required');
  }
  if (!data.instrument) {
    errors.instrument = t('trade.validation.ticker-required');
  } else if (!/^[A-Z0-9.]+$/i.test(data.instrument)) {
    errors.instrument = t('trade.validation.ticker-invalid');
  }
  const hasSize =
    typeof data.positionSize === 'number' && data.positionSize > 0;
  const usesSizeAmounts = [
    ...(data.stopLosses ?? []),
    ...(data.takeProfits ?? []),
  ].some((level) => typeof level.size === 'number');
  if (usesSizeAmounts && !hasSize) {
    errors.positionSize = t('planned-trade.validation.size-needed');
  }
  const stopLossErrors = validateStopLosses(data);
  if (stopLossErrors) errors.stopLosses = stopLossErrors;
  const stopLossTotalError = stopLossErrors?.some(
    (row) => row.closePercent || row.size
  )
    ? undefined
    : validateStopLossTotal(data);
  if (stopLossTotalError) errors.stopLossesTotal = stopLossTotalError;
  applyTakeProfitErrors(data, errors);
  applyPlanLevelSideErrors(data, errors);
  return errors;
}

function applyPlanLevelSideErrors(
  data: Partial<TradeFormData>,
  errors: TradeFormErrors
): void {
  const side = data.direction?.toLowerCase();
  if (side !== 'long' && side !== 'short') return;
  const direction = side === 'short' ? 'Short' : 'Long';
  const entryPrice =
    typeof data.entryPrice === 'number' && data.entryPrice > 0
      ? data.entryPrice
      : undefined;
  const stopLosses = data.stopLosses ?? [];
  const takeProfits = data.takeProfits ?? [];
  const wrong = findPlanLevelSideErrors({
    direction,
    entryPrice,
    stopLosses,
    takeProfits,
  });
  const long = direction === 'Long';
  for (const index of wrong.stopLosses) {
    const rows = (errors.stopLosses ??= stopLosses.map(
      (): StopLossRowErrors => ({})
    ));
    rows[index].price ??= t(
      long
        ? 'planned-trade.validation.stop-below-entry'
        : 'planned-trade.validation.stop-above-entry'
    );
  }
  for (const index of wrong.takeProfits) {
    const rows = (errors.takeProfits ??= takeProfits.map(
      (): NonNullable<TradeFormErrors['takeProfits']>[number] => ({})
    ));
    rows[index].price ??= t(
      long
        ? 'planned-trade.validation.target-above-entry'
        : 'planned-trade.validation.target-below-entry'
    );
  }
}


export const validateTradeForm = (
  data: Partial<TradeFormData>,
  inputMode?: TradeFormInputMode
): TradeFormErrors => {
  if (data.isPlannedTrade === true) return validatePlannedTradeForm(data);

  const errors: TradeFormErrors = {};

  
  const isDirectPnLMode = data.useDirectPnLInput === true;

  
  const isMissedTrade = data.isMissedTrade === true;

  
  const isBacktestTrade = data.isBacktestTrade === true;

  const isCancelledTrade = data.tradeStatus === 'CANCELLED';

  const shouldValidateDividends = shouldShowTradeDividends(data);

  
  const isOpenTrade = isTradeOpenWithContext({
    tradeStatus: data.tradeStatus,
    exitTime: data.exitTime,
    pnl: null,
    useDirectPnLInput: data.useDirectPnLInput,
    exits: data.exits,
    entries: data.entries,
  });

  
  
  if (isMissedTrade && !isDirectPnLMode) {
    
    const hasValidExitPrice =
      data.exitPrice !== undefined &&
      data.exitPrice !== null &&
      data.exitPrice !== 0;
    const hasValidExits =
      data.exits &&
      data.exits.length > 0 &&
      data.exits.some(
        (exit) =>
          (exit.price !== undefined &&
            exit.price !== null &&
            exit.price !== 0) ||
          (exit.size !== undefined && exit.size !== null && exit.size !== 0)
      );

    
    if (!hasValidExitPrice && !hasValidExits) {
      errors.form = t('validation.missed-trade-requires-exit');
      return errors; 
    }

    const exits = data.exits ?? [];
    if (exits.some(hasBlankExitPrice)) {
      errors.exits = exits.map((exit) =>
        hasBlankExitPrice(exit)
          ? { price: t('trade.validation.exit-price-required') }
          : {}
      );
    }
  }

  
  if (data.isBacktestTrade === true && isOpenTrade) {
    // intentional
    
    
  }

  
  if (!isDirectPnLMode && !isMissedTrade && !isCancelledTrade) {
    
    if (!data.entries || data.entries.length === 0) {
      errors.entriesExits = t('trade.validation.entry-required');
    } else {
      
      const entriesErrors: Array<{
        time?: string;
        price?: string;
        size?: string;
      }> = [];
      let hasEntryErrors = false;

      data.entries.forEach((entry, index) => {
        const entryErrors: { time?: string; price?: string; size?: string } =
          {};

        if (!entry.time) {
          entryErrors.time = t('trade.validation.entry-time-required');
          hasEntryErrors = true;
        }

        if (entry.price === undefined || entry.price === null) {
          entryErrors.price = t('trade.validation.entry-price-required');
          hasEntryErrors = true;
        }

        if (
          entry.size === undefined ||
          entry.size === null ||
          entry.size <= 0
        ) {
          entryErrors.size = t('trade.validation.entry-size-positive');
          hasEntryErrors = true;
        }

        entriesErrors[index] = entryErrors;
      });

      if (hasEntryErrors) {
        errors.entries = entriesErrors;
      }
    }
  }

  
  if (!isDirectPnLMode && !isMissedTrade && !isCancelledTrade) {
    
    if (!data.exits || data.exits.length === 0) {
      
      if (!isOpenTrade) {
        addEntriesExitsError(
          errors,
          t('trade.validation.exit-required-closed')
        );
      }
    } else {
      
      
      const meaningfulExits = data.exits.filter(
        (exit) => !isEmptyExitPlaceholder(exit)
      );

      
      if (meaningfulExits.length === 0 && isOpenTrade) {
        // intentional
      } else {
        
        const exitsErrors: Array<{
          time?: string;
          price?: string;
          size?: string;
        }> = [];
        let hasExitErrors = false;

        data.exits.forEach((exit, index) => {
          
          
          
          if (isEmptyExitPlaceholder(exit) && isOpenTrade) {
            exitsErrors[index] = {}; 
            return;
          }

          const exitErrors: { time?: string; price?: string; size?: string } =
            {};

          if (!exit.time) {
            exitErrors.time = t('trade.validation.exit-time-required');
            hasExitErrors = true;
          }

          if (
            exit.price === undefined ||
            exit.price === null ||
            hasBlankExitPrice(exit)
          ) {
            exitErrors.price = t('trade.validation.exit-price-required');
            hasExitErrors = true;
          }

          if (exit.size === undefined || exit.size === null || exit.size <= 0) {
            exitErrors.size = t('trade.validation.exit-size-positive');
            hasExitErrors = true;
          }

          exitsErrors[index] = exitErrors;
        });

        if (hasExitErrors) {
          errors.exits = exitsErrors;
        }
      }
    }
  }

  if (shouldValidateDividends && data.dividends && data.dividends.length > 0) {
    const dividendsErrors: Array<{ time?: string; amount?: string }> = [];
    let hasDividendErrors = false;

    data.dividends.forEach((dividend, index) => {
      const dividendErrors: { time?: string; amount?: string } = {};

      if (!isValidDate(dividend.time)) {
        dividendErrors.time = t('trade.validation.dividend-time-required');
        hasDividendErrors = true;
      }

      if (
        dividend.amount === undefined ||
        dividend.amount === null ||
        !Number.isFinite(dividend.amount) ||
        dividend.amount === 0
      ) {
        dividendErrors.amount = t('trade.validation.dividend-amount-nonzero');
        hasDividendErrors = true;
      }

      dividendsErrors[index] = dividendErrors;
    });

    if (hasDividendErrors) {
      errors.dividends = dividendsErrors;
    }
  }

  
  if (
    !isDirectPnLMode &&
    !isMissedTrade &&
    !isCancelledTrade &&
    data.entries &&
    data.entries.length > 0 &&
    data.exits &&
    data.exits.length > 0
  ) {
    
    
    
    
    const completeExits = data.exits.filter(
      (exit) =>
        resolveFormExitExplicitness(exit) &&
        exit.size !== undefined &&
        exit.size !== null &&
        exit.size !== 0
    );

    
    if (completeExits.length === 0 && isOpenTrade) {
      // intentional
    } else {
      
      
      const totalEntrySize = data.entries.reduce(
        (sum, entry) => sum + (entry.size || 0),
        0
      );

      const totalExitSize = completeExits.reduce(
        (sum, exit) => sum + (exit.size || 0),
        0
      );

      const sizeOverage = totalExitSize - totalEntrySize;
      const sizeComparisonTolerance = 1e-9;

      
      if (sizeOverage > sizeComparisonTolerance) {
        if (!errors.entriesExits) {
          errors.entriesExits = t('trade.validation.exit-size-exceeds-entry');
        } else {
          errors.entriesExits += ` ${t('trade.validation.exit-size-exceeds-entry')}`;
        }
      }

      
      const firstEntryTime =
        data.entries && data.entries.length > 0
          ? safeGetTime(data.entries[0].time)
          : null;
      if (
        firstEntryTime &&
        completeExits.some((exit) => {
          const exitTime = safeGetTime(exit.time);
          return exitTime && exitTime < firstEntryTime;
        })
      ) {
        if (!errors.entriesExits) {
          errors.entriesExits = t('trade.validation.exit-before-entry');
        } else {
          errors.entriesExits += ` ${t('trade.validation.exit-before-entry')}`;
        }
      }
    }
  }

  
  const requiresDirectResult =
    isDirectPnLMode && !isOpenDirectResultTrade(data, inputMode);
  if (requiresDirectResult && !isMissedTrade && !isCancelledTrade) {
    if (data.directPnL === undefined || data.directPnL === null) {
      errors.directPnL = t('trade.validation.direct-pnl-required');
    }
  }

  
  
  const rEntryError = isRMultipleEntryStopUnpriced(data)
    ? t('form.r-entry.stop-unpriced')
    : t('trade.validation.r-entry-needs-risk');
  if (
    requiresDirectResult &&
    hasUnconvertibleRMultipleEntry(data, 'directPnL')
  ) {
    errors.directPnL = rEntryError;
  }
  if (hasUnconvertibleRMultipleEntry(data, 'mae')) {
    errors.mae = rEntryError;
  }
  if (hasUnconvertibleRMultipleEntry(data, 'mfe')) {
    errors.mfe = rEntryError;
  }

  
  const hasValidEntries =
    data.entries &&
    data.entries.length > 0 &&
    data.entries.some(
      (entry) =>
        entry.time && entry.price !== undefined && entry.size !== undefined
    );

  if (!data.entryTime && (isDirectPnLMode || !hasValidEntries)) {
    errors.entryTime = t('trade.validation.entry-time-select');
  }

  
  if (!data.direction && data.assetType !== 'options') {
    errors.direction = t('trade.validation.direction-required');
  }

  if (!data.assetType) {
    errors.assetType = t('trade.validation.asset-type-required');
  }

  if (!data.instrument) {
    errors.instrument = t('trade.validation.ticker-required');
  } else {
    
    const tickerPattern = /^[A-Z0-9.]+$/i;
    if (!tickerPattern.test(data.instrument)) {
      errors.instrument = t('trade.validation.ticker-invalid');
    }
  }

  if (
    !isMissedTrade &&
    !isBacktestTrade &&
    (!data.account || data.account.length === 0)
  ) {
    errors.account = t('trade.validation.account-required');
  }

  
  
  
  
  
  
  
  
  const hasLegacyFields =
    (data.entryPrice !== undefined && data.entryPrice !== null) ||
    (data.exitPrice !== undefined && data.exitPrice !== null) ||
    (data.positionSize !== undefined && data.positionSize !== null);

  const hasStructuredTransactions =
    (Array.isArray(data.entries) && data.entries.length > 0) ||
    (Array.isArray(data.exits) && data.exits.length > 0);

  
  if (
    hasLegacyFields &&
    !hasStructuredTransactions &&
    !isDirectPnLMode &&
    !isMissedTrade &&
    !isCancelledTrade
  ) {
    

    
    if (!isOpenTrade && !data.exitTime) {
      errors.exitTime = t('trade.validation.exit-time-select');
    }

    
    if (
      data.entryPrice === undefined ||
      data.entryPrice === null ||
      data.entryPrice <= 0
    ) {
      errors.entryPrice = t('trade.validation.entry-price-invalid');
    }

    
    if (
      !isOpenTrade &&
      (data.exitPrice === undefined ||
        data.exitPrice === null ||
        data.exitPrice <= 0)
    ) {
      errors.exitPrice = t('trade.validation.exit-price-invalid');
    }

    
    if (
      data.positionSize === undefined ||
      data.positionSize === null ||
      data.positionSize <= 0
    ) {
      errors.positionSize = t('trade.validation.position-size-invalid');
    }

    
    const entryTime = safeGetTime(data.entryTime);
    const exitTime = safeGetTime(data.exitTime);
    if (entryTime && exitTime && exitTime < entryTime) {
      errors.exitTime = t('trade.validation.exit-time-after-entry');
    }
  }

  
  if (data.assetType) {
    switch (data.assetType) {
      case 'stock':
        
        
        break;

      case 'options':
        
        if (!data.expirationDate) {
          errors.expirationDate = t(
            'trade.validation.expiration-date-required'
          );
        }

        if (!data.strikePrice) {
          errors.strikePrice = t('trade.validation.strike-price-required');
        }

        if (!data.optionType) {
          errors.optionType = t('trade.validation.option-type-required');
        }

        if (data.contractSize !== undefined && data.contractSize <= 0) {
          errors.contractSize = t('trade.validation.contract-size-positive');
        }
        break;

      case 'futures':
        
        if (data.dollarPerPoint === undefined || data.dollarPerPoint < 0.01) {
          errors.dollarPerPoint = t('trade.validation.dollars-per-point-min');
        }
        break;

      case 'forex': {
        
        const hasPipValueFallback =
          typeof data.pipValue === 'number' &&
          Number.isFinite(data.pipValue) &&
          data.pipValue > 0 &&
          typeof data.pipSize === 'number' &&
          Number.isFinite(data.pipSize) &&
          data.pipSize > 0;
        if (
          data.lotSize !== undefined &&
          (data.lotSize < 0 || (data.lotSize === 0 && !hasPipValueFallback))
        ) {
          errors.lotSize = t('trade.validation.lot-size-nonnegative');
        }
        const resolvedQuoteCurrency = resolveForexQuoteCurrency(
          data.instrument
        );
        const conversionContextMismatch =
          (resolvedQuoteCurrency !== null &&
            data.forexQuoteCurrency !== resolvedQuoteCurrency) ||
          (typeof data.currency === 'string' &&
            data.forexPnlConversionBaseCurrency !== data.currency);
        const canCalculateForexPriceMove =
          (typeof data.lotSize === 'number' && data.lotSize > 0) ||
          hasPipValueFallback;
        if (
          data.useDirectPnLInput !== true &&
          canCalculateForexPriceMove &&
          data.forexQuoteCurrency &&
          data.forexPnlConversionBaseCurrency &&
          data.forexQuoteCurrency !== data.forexPnlConversionBaseCurrency &&
          (conversionContextMismatch ||
            typeof data.forexPnlConversionRate !== 'number' ||
            !Number.isFinite(data.forexPnlConversionRate) ||
            data.forexPnlConversionRate <= 0)
        ) {
          errors.forexPnlConversionRate = t(
            'trade.validation.fx-rate-positive'
          );
        }
        break;
      }

      case 'crypto':
        
        
        break;

      case 'cfd':
        
        if (data.contractSize !== undefined && data.contractSize <= 0) {
          errors.contractSize = t('trade.validation.contract-size-positive');
        }
        if (data.leverageRatio !== undefined && data.leverageRatio <= 0) {
          errors.leverageRatio = t('trade.validation.leverage-positive');
        }
        break;
    }
  }

  

  
  if (data.commissionType !== undefined && data.commissionType !== null) {
    if (
      data.commissionType !== 'fixed' &&
      data.commissionType !== 'percentage'
    ) {
      errors.commissionType = t('trade.validation.commission-type-invalid');
    }
  }

  
  if (data.commission !== undefined && data.commission !== null) {
    if (typeof data.commission !== 'number') {
      errors.commission = t('trade.validation.commission-number');
    } else {
      
      const commissionType = data.commissionType || 'fixed';

      if (commissionType === 'fixed') {
        // intentional
        
      } else if (commissionType === 'percentage') {
        
        if (data.commission < 0 || data.commission > 100) {
          errors.commission = t('trade.validation.commission-percentage-range');
        }
      }
    }
  }

  
  if (data.rebate !== undefined && data.rebate !== null) {
    
    if (data.assetType !== 'options') {
      if (data.rebate !== 0)
        errors.rebate = t('trade.validation.rebate-options-only');
    } else {
      
      if (typeof data.rebate !== 'number') {
        errors.rebate = t('trade.validation.rebate-number');
      } else if (data.rebate < 0) {
        errors.rebate = t('trade.validation.rebate-positive');
      }
    }
  }

  if (data.swap !== undefined && data.swap !== null) {
    if (typeof data.swap !== 'number') {
      errors.swap = t('trade.validation.swap-invalid');
    }
    
  }

  if (data.fees !== undefined && data.fees !== null) {
    if (typeof data.fees !== 'number') {
      errors.fees = t('trade.validation.fees-number');
    }
  }

  
  if (data.riskAmount !== undefined && data.riskAmount !== null) {
    if (typeof data.riskAmount !== 'number') {
      errors.riskAmount = t('trade.validation.risk-number');
    } else if (!Number.isFinite(data.riskAmount)) {
      errors.riskAmount = t('trade.validation.risk-valid-number');
    } else if (data.riskAmount <= 0) {
      errors.riskAmount = t('trade.validation.risk-positive');
    }
  }

  
  if (data.fxRate !== undefined && data.fxRate !== null) {
    if (typeof data.fxRate !== 'number' || !Number.isFinite(data.fxRate)) {
      errors.fxRate = t('trade.validation.fx-rate-number');
    } else if (data.fxRate <= 0) {
      errors.fxRate = t('trade.validation.fx-rate-positive');
    }
  }

  const stopLossErrors = validateStopLosses(data);
  if (stopLossErrors) {
    errors.stopLosses = stopLossErrors;
  }
  
  
  const hasStopLossRowAmountError = stopLossErrors?.some(
    (targetErrors) => targetErrors.closePercent || targetErrors.size
  );
  const stopLossTotalError = hasStopLossRowAmountError
    ? undefined
    : validateStopLossTotal(data);
  if (stopLossTotalError) {
    errors.stopLossesTotal = stopLossTotalError;
  }

  
  if (
    data.unrealizedPriceSnapshot !== undefined &&
    data.unrealizedPriceSnapshot !== null
  ) {
    if (
      typeof data.unrealizedPriceSnapshot !== 'number' ||
      !Number.isFinite(data.unrealizedPriceSnapshot) ||
      data.unrealizedPriceSnapshot < 0
    ) {
      errors.unrealizedPriceSnapshot = t(
        'trade.validation.unrealized-snapshot-price-non-negative'
      );
    } else if (!isUnrealizedSnapshotExecutionValid(data)) {
      errors.unrealizedPriceSnapshot = t(
        'trade.validation.unrealized-snapshot-open-position-required'
      );
    }
  }

  if (!isMissedTrade && !isBacktestTrade) {
    applyTakeProfitErrors(data, errors);
  }

  return errors;
};


export const validateCustomFields = (
  customFields: CustomFieldValues | undefined,
  fieldDefinitions: CustomFieldDefinition[],
  customFieldsService?: CustomFieldsService
): { [fieldId: string]: string } => {
  const customFieldErrors: { [fieldId: string]: string } = {};

  if (!customFields || !fieldDefinitions || fieldDefinitions.length === 0) {
    return customFieldErrors;
  }

  
  fieldDefinitions.forEach((definition) => {
    const value = customFields[definition.id];

    
    const savedOptions = customFieldsService
      ? customFieldsService.getFieldOptions(definition.id)
      : undefined;

    const error = validateCustomFieldValue(value, definition, savedOptions);
    if (error) {
      customFieldErrors[definition.id] = error;
    }
  });

  return customFieldErrors;
};


export const hasFormErrors = (errors: TradeFormErrors): boolean => {
  return Object.keys(errors).length > 0;
};


const hasManualRiskBasis = (data: Partial<TradeFormData>): boolean => {
  return (
    typeof data.riskAmount === 'number' &&
    Number.isFinite(data.riskAmount) &&
    data.riskAmount > 0
  );
};

const hasAuthoritativeStopLossRiskBasis = (
  data: Partial<TradeFormData>
): boolean => {
  const stopLossRiskAmount = calculateStopLossRiskAmount(data);
  if (stopLossRiskAmount <= 0) {
    return false;
  }

  switch (data.assetType) {
    case 'options':
      return !!(data.contractSize && data.contractSize > 0);
    case 'futures':
      return !!(data.dollarPerPoint && data.dollarPerPoint > 0);
    case 'forex':
      return !!(
        (data.lotSize && data.lotSize > 0) ||
        (data.pipValue && data.pipValue > 0)
      );
    case 'cfd':
      return !!(data.contractSize && data.contractSize > 0);
    default:
      return true;
  }
};

const hasPersistableRiskBasis = (data: Partial<TradeFormData>): boolean => {
  return hasAuthoritativeStopLossRiskBasis(data) || hasManualRiskBasis(data);
};

export const calculateRMultiple = (data: Partial<TradeFormData>): number => {
  
  if (
    isTradeOpenWithContext({
      tradeStatus: data.tradeStatus,
      exitTime: data.exitTime,
      pnl: data._originalPnlWasNull ? null : data.pnl,
      useDirectPnLInput: data.useDirectPnLInput,
      exits: data.exits,
      entries: data.entries,
    })
  ) {
    return 0;
  }

  
  const pnl = calculatePnL(data);

  
  let riskAmount = calculateStopLossRiskAmount(data);

  
  if (
    riskAmount === 0 &&
    typeof data.riskAmount === 'number' &&
    Number.isFinite(data.riskAmount) &&
    data.riskAmount > 0
  ) {
    riskAmount = data.riskAmount;
  }

  
  if (riskAmount === 0) {
    return 0;
  }

  
  return pnl / riskAmount;
};

export const calculatePersistableRMultiple = (
  data: Partial<TradeFormData>
): number | undefined => {
  if (!hasPersistableRiskBasis(data)) {
    return undefined;
  }

  const pnl = calculatePnL(data);

  if (hasAuthoritativeStopLossRiskBasis(data)) {
    const stopLossRiskAmount = calculateStopLossRiskAmount(data);
    return stopLossRiskAmount > 0 ? pnl / stopLossRiskAmount : undefined;
  }

  return hasManualRiskBasis(data) && data.riskAmount
    ? pnl / data.riskAmount
    : undefined;
};


export const calculatePercentageReturn = (
  data: Partial<TradeFormData>
): number => {
  
  if (
    isTradeOpenWithContext({
      tradeStatus: data.tradeStatus,
      exitTime: data.exitTime,
      pnl: data.pnl,
      useDirectPnLInput: data.useDirectPnLInput,
      exits: data.exits,
      entries: data.entries,
    })
  ) {
    return 0;
  }

  
  if (data.useDirectPnLInput) {
    return 0; 
  }

  const normalizedExecution = normalizeTradeExecution(data, {
    deriveMissingExplicitness: false,
  });
  const entryPrice = normalizedExecution.weightedEntryPrice;
  const exitPrice = normalizedExecution.resolvedExitPrice;

  const priceDiff = calculateDirectionalPriceDiff(data, entryPrice, exitPrice);
  if (priceDiff === null || entryPrice === null) {
    return 0;
  }

  
  let percentReturn = (priceDiff / entryPrice) * 100;

  
  if (
    data.assetType === 'cfd' &&
    data.leverageRatio &&
    data.leverageRatio > 0
  ) {
    
    percentReturn = percentReturn * data.leverageRatio;
  }

  return percentReturn;
};


export const calculateTotalCosts = (data: Partial<TradeFormData>): number => {
  const actualCommission = calculateActualCommission(data);
  const swap = data.swap || 0;
  const fees = data.fees || 0;

  return actualCommission + swap + fees;
};
