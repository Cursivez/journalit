import type { TradeFormData } from './types';
import { parseLocalDateSafe } from '../../../utils/dateUtils';
import {
  pickPlanForexConversion,
  type PlannedTrade,
  type PlannedTradeFields,
} from '../../../services/plannedTrade/plannedTradeModel';

const positiveOrUndefined = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : undefined;

export function planToFormData(plan: PlannedTrade): Partial<TradeFormData> {
  return {
    filePath: plan.path,
    isPlannedTrade: true,
    isMissedTrade: false,
    isBacktestTrade: false,
    planDate: plan.date,
    trigger: plan.trigger ?? '',
    instrument: plan.instrument,
    assetType: plan.assetType,
    direction: plan.direction.toLowerCase(),
    account: plan.account,
    setup: plan.setup,
    tags: plan.tags,
    entryPrice: plan.entryPrice,
    positionSize: plan.positionSize,
    stopLosses: plan.stopLosses,
    takeProfits: plan.takeProfits,
    images: plan.images,
    imageAnnotations: plan.imageAnnotations ?? {},
    currency: plan.currency,
    dollarPerPoint: plan.dollarPerPoint,
    tickSize: plan.tickSize,
    tickValue: plan.tickValue,
    contractSize: plan.contractSize,
    lotSize: plan.lotSize,
    pipValue: plan.pipValue,
    pipSize: plan.pipSize,
    ...pickPlanForexConversion(plan),
    entries: [],
    exits: [],
  };
}

export function planToTakenTradeFormData(
  plan: PlannedTrade
): Partial<TradeFormData> {
  return {
    isMissedTrade: false,
    isPlannedTrade: false,
    isBacktestTrade: false,
    planPath: plan.path,
    instrument: plan.instrument,
    assetType: plan.assetType,
    direction: plan.direction.toLowerCase(),
    account: plan.account,
    setup: plan.setup,
    tags: plan.tags,
    currency: plan.currency,
    dollarPerPoint: plan.dollarPerPoint,
    tickSize: plan.tickSize,
    tickValue: plan.tickValue,
    contractSize: plan.contractSize,
    lotSize: plan.lotSize,
    pipValue: plan.pipValue,
    pipSize: plan.pipSize,
  };
}

export function planToMissedTradeFormData(
  plan: PlannedTrade,
  day: string
): Partial<TradeFormData> {
  const planDay = parseLocalDateSafe(day) ?? new Date();
  planDay.setHours(0, 0, 0, 0);
  const size = plan.positionSize ?? 0;
  return {
    isMissedTrade: true,
    isPlannedTrade: false,
    isBacktestTrade: false,
    planPath: plan.path,
    instrument: plan.instrument,
    assetType: plan.assetType,
    direction: plan.direction.toLowerCase(),
    account: plan.account,
    setup: plan.setup,
    tags: plan.tags,
    stopLosses: plan.stopLosses,
    images: plan.images,
    imageAnnotations: plan.imageAnnotations ?? {},
    currency: plan.currency,
    dollarPerPoint: plan.dollarPerPoint,
    tickSize: plan.tickSize,
    tickValue: plan.tickValue,
    contractSize: plan.contractSize,
    lotSize: plan.lotSize,
    pipValue: plan.pipValue,
    pipSize: plan.pipSize,
    entryTime: new Date(planDay),
    entryPrice: plan.entryPrice ?? 0,
    positionSize: size,
    entries: [
      {
        time: undefined,
        blankTimeDate: planDay,
        price: plan.entryPrice ?? 0,
        size,
      },
    ],
    exits: [
      { time: undefined, blankTimeDate: new Date(planDay), price: 0, size: 0 },
    ],
  };
}

export function newPlanFormData(date: string): Partial<TradeFormData> {
  return {
    isPlannedTrade: true,
    isMissedTrade: false,
    isBacktestTrade: false,
    planDate: date,
  };
}

export function formDataToPlanFields(
  data: Partial<TradeFormData>,
  tags: string[]
): PlannedTradeFields {
  if (!data.planDate || !data.instrument || !data.direction) {
    throw new Error('A plan needs a date, an instrument and a direction.');
  }
  const direction = data.direction.toLowerCase() === 'short' ? 'Short' : 'Long';
  const assetType = data.assetType || undefined;
  const fields: PlannedTradeFields = {
    date: data.planDate,
    instrument: data.instrument.trim(),
    direction,
    account: Array.isArray(data.account) ? data.account : [],
    setup: Array.isArray(data.setup) ? data.setup : [],
    tags,
    stopLosses: data.stopLosses ?? [],
    takeProfits: data.takeProfits ?? [],
    images: Array.isArray(data.images) ? data.images : [],
    ...(data.imageAnnotations && Object.keys(data.imageAnnotations).length > 0
      ? { imageAnnotations: data.imageAnnotations }
      : {}),
    ...(assetType ? { assetType } : {}),
    ...(data.trigger?.trim() ? { trigger: data.trigger.trim() } : {}),
    ...(data.currency ? { currency: data.currency } : {}),
    ...(assetType === 'forex' ? pickPlanForexConversion(data) : {}),
  };
  const entryPrice = positiveOrUndefined(data.entryPrice);
  const positionSize = positiveOrUndefined(data.positionSize);
  if (entryPrice !== undefined) fields.entryPrice = entryPrice;
  if (positionSize !== undefined) fields.positionSize = positionSize;
  const specs =
    assetType === 'futures'
      ? (['dollarPerPoint', 'tickSize', 'tickValue'] as const)
      : assetType === 'forex'
        ? (['lotSize', 'pipValue', 'pipSize'] as const)
        : assetType === 'options' || assetType === 'cfd'
          ? (['contractSize'] as const)
          : [];
  for (const key of specs) {
    const value = positiveOrUndefined(data[key]);
    if (value !== undefined) fields[key] = value;
  }
  return fields;
}
