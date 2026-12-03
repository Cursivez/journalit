import {
  parseFiniteNumber,
  parseStopLossTargets,
  resolveStopLossCoverage,
  calculateStopLossPriceDistance,
  type StopLossTarget,
} from '../trade/core/StopLossTargets';
import { parseTakeProfitTargets } from '../trade/core/TakeProfitTargets';
import type { TakeProfitTarget } from '../../components/forms/trade/types';
import {
  calculateAssetAdjustedPriceMoveValue,
  type PriceMoveValueInput,
} from '../../utils/priceMoveValue';
import { isStrictTradeId } from '../../utils/tradeIdentity';
import {
  parseImageAnnotations,
  serializeImageAnnotationsForFrontmatter,
} from '../../utils/imageAnnotations';
import type { ImageAnnotations } from '../../types/imageAnnotations';
import { normalizeImagePath } from '../imageGallery/ImageGalleryInternal';

import { isTradesFolderNotePath } from './planNotePath';

export const PLANNED_TRADE_NOTE_TYPE = 'planned-trade';

const PLAN_STATUSES = [
  'open',
  'taken',
  'missed',
  'not-triggered',
  'cancelled',
] as const;
export type PlanStatus = (typeof PLAN_STATUSES)[number];
export type PlanOutcome = Exclude<PlanStatus, 'open'>;

type PlanDirection = 'Long' | 'Short';

interface PlanContractSpecs {
  dollarPerPoint?: number;
  tickSize?: number;
  tickValue?: number;
  contractSize?: number;
  lotSize?: number;
  pipValue?: number;
  pipSize?: number;
}

const CONTRACT_SPEC_KEYS = [
  'dollarPerPoint',
  'tickSize',
  'tickValue',
  'contractSize',
  'lotSize',
  'pipValue',
  'pipSize',
] as const satisfies readonly (keyof PlanContractSpecs)[];

export interface PlannedTradeFields
  extends PlanContractSpecs, PlanForexConversion {
  date: string;
  instrument: string;
  assetType?: string;
  direction: PlanDirection;
  account: string[];
  setup: string[];
  tags: string[];
  entryPrice?: number;
  positionSize?: number;
  stopLosses: StopLossTarget[];
  takeProfits: TakeProfitTarget[];
  trigger?: string;
  images: string[];
  imageAnnotations?: ImageAnnotations;
  currency?: string;
}

export interface PlannedTrade extends PlannedTradeFields {
  path: string;
  basename: string;
  status: PlanStatus;
  tradeId?: string;
  tradeRevision?: number;
}

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isPlanDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;
  const [, y, m, d] = match.map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}

function parsePlanDate(value: unknown): string | null {
  if (isPlanDate(value)) return value;
  return null;
}

export const isPlanStatus = (value: unknown): value is PlanStatus =>
  typeof value === 'string' &&
  (PLAN_STATUSES as readonly string[]).includes(value);

export interface PlanForexConversion {
  forexQuoteCurrency?: string;
  forexPnlConversionRate?: number;
  forexPnlConversionBaseCurrency?: string;
  forexPnlConversionRateDate?: string;
  forexPnlConversionRateSource?: 'automatic' | 'manual';
}

export function pickPlanForexConversion(
  value: Readonly<{ [K in keyof PlanForexConversion]?: unknown }>
): PlanForexConversion {
  const rate = positive(value.forexPnlConversionRate);
  if (rate === undefined) return {};
  const quote = parseOptionalString(value.forexQuoteCurrency);
  const base = parseOptionalString(value.forexPnlConversionBaseCurrency);
  const date = parseOptionalString(value.forexPnlConversionRateDate);
  const rateSource = value.forexPnlConversionRateSource;
  return {
    forexPnlConversionRate: rate,
    ...(quote ? { forexQuoteCurrency: quote } : {}),
    ...(base ? { forexPnlConversionBaseCurrency: base } : {}),
    ...(date ? { forexPnlConversionRateDate: date } : {}),
    ...(rateSource === 'automatic' || rateSource === 'manual'
      ? { forexPnlConversionRateSource: rateSource }
      : {}),
  };
}

function parseDirection(value: unknown): PlanDirection | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'long') return 'Long';
  if (normalized === 'short') return 'Short';
  return null;
}

function parseStringList(value: unknown): string[] {
  const items = Array.isArray(value) ? value : value == null ? [] : [value];
  return items.flatMap((item) =>
    typeof item === 'string' && item.trim() !== '' ? [item.trim()] : []
  );
}

function parseOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined;
}

function positive(value: unknown): number | undefined {
  const parsed = parseFiniteNumber(value);
  return parsed !== undefined && parsed > 0 ? parsed : undefined;
}

function isPlannedTradeNote(
  path: string,
  frontmatter: Readonly<Record<string, unknown>> | null | undefined
): boolean {
  return (
    isTradesFolderNotePath(path) &&
    frontmatter?.type === PLANNED_TRADE_NOTE_TYPE
  );
}

function namedImageAnnotations({
  images,
  imageAnnotations,
}: Pick<PlannedTradeFields, 'images' | 'imageAnnotations'>):
  | ImageAnnotations
  | undefined {
  if (!imageAnnotations) return undefined;
  const named = new Set(images.map(normalizeImagePath));
  return Object.fromEntries(
    Object.entries(imageAnnotations).filter(([image]) =>
      named.has(normalizeImagePath(image))
    )
  );
}

function annotationsOf(annotations: ImageAnnotations | undefined): {
  imageAnnotations?: ImageAnnotations;
} {
  return annotations && Object.keys(annotations).length > 0
    ? { imageAnnotations: annotations }
    : {};
}

export function parsePlannedTrade(
  path: string,
  frontmatter: Readonly<Record<string, unknown>> | null | undefined
): PlannedTrade | null {
  if (!frontmatter || !isPlannedTradeNote(path, frontmatter)) return null;
  const date = parsePlanDate(frontmatter.planDate);
  const instrument = parseOptionalString(frontmatter.instrument)?.trim();
  const direction = parseDirection(frontmatter.direction);
  if (!date || !instrument || !direction) return null;

  const specs: PlanContractSpecs = {};
  for (const key of CONTRACT_SPEC_KEYS) {
    const value = positive(frontmatter[key]);
    if (value !== undefined) specs[key] = value;
  }
  const basename = path.slice(path.lastIndexOf('/') + 1).replace(/\.md$/, '');
  const tradeId = frontmatter.tradeId;
  const entryPrice = positive(frontmatter.entryPrice);
  const positionSize = positive(frontmatter.positionSize);

  return {
    path,
    basename,
    status: isPlanStatus(frontmatter.planStatus)
      ? frontmatter.planStatus
      : 'open',
    ...(isStrictTradeId(tradeId) ? { tradeId } : {}),
    ...(typeof frontmatter.tradeRevision === 'number' &&
    Number.isSafeInteger(frontmatter.tradeRevision) &&
    frontmatter.tradeRevision >= 0
      ? { tradeRevision: frontmatter.tradeRevision }
      : {}),
    date,
    instrument,
    ...(parseOptionalString(frontmatter.assetType)
      ? { assetType: parseOptionalString(frontmatter.assetType) }
      : {}),
    direction,
    account: parseStringList(frontmatter.account),
    setup: parseStringList(frontmatter.setup),
    tags: parseStringList(frontmatter.tags),
    ...(entryPrice === undefined ? {} : { entryPrice }),
    ...(positionSize === undefined ? {} : { positionSize }),
    stopLosses: parseStopLossTargets(frontmatter.stopLosses),
    takeProfits: parseTakeProfitTargets(frontmatter.takeProfits),
    ...(parseOptionalString(frontmatter.trigger)
      ? { trigger: parseOptionalString(frontmatter.trigger) }
      : {}),
    images: parseStringList(frontmatter.images),
    ...annotationsOf(parseImageAnnotations(frontmatter.imageAnnotations)),
    ...(parseOptionalString(frontmatter.currency)
      ? { currency: parseOptionalString(frontmatter.currency) }
      : {}),
    ...specs,
    ...(parseOptionalString(frontmatter.assetType) === 'forex'
      ? pickPlanForexConversion(frontmatter)
      : {}),
  };
}

export function planFieldsToFrontmatter(
  fields: PlannedTradeFields
): Record<string, unknown> {
  const stopLosses = fields.stopLosses.flatMap((stop) =>
    typeof stop.price === 'number'
      ? [
          {
            price: stop.price,
            ...(stop.closePercent !== undefined && {
              closePercent: stop.closePercent,
            }),
            ...(stop.size !== undefined && { size: stop.size }),
          },
        ]
      : []
  );
  const takeProfits = fields.takeProfits.flatMap((target) =>
    typeof target.price === 'number'
      ? [
          {
            price: target.price,
            ...(target.closePercent !== undefined && {
              closePercent: target.closePercent,
            }),
            ...(target.size !== undefined && { size: target.size }),
          },
        ]
      : []
  );
  const frontmatter: Record<string, unknown> = {
    planDate: fields.date,
    instrument: fields.instrument,
    assetType: fields.assetType,
    direction: fields.direction,
    account: fields.account.length ? fields.account : undefined,
    setup: fields.setup.length ? fields.setup : undefined,
    entryPrice: fields.entryPrice,
    positionSize: fields.positionSize,
    stopLosses: stopLosses.length ? stopLosses : undefined,
    takeProfits: takeProfits.length ? takeProfits : undefined,
    trigger: fields.trigger?.trim() ? fields.trigger : undefined,
    images: fields.images.length ? fields.images : undefined,
    imageAnnotations: serializeImageAnnotationsForFrontmatter(
      namedImageAnnotations(fields)
    ),
    currency: fields.currency,
    tags: fields.tags,
  };
  for (const key of CONTRACT_SPEC_KEYS) frontmatter[key] = fields[key];
  const conversion =
    fields.assetType === 'forex' ? pickPlanForexConversion(fields) : {};
  frontmatter.forexQuoteCurrency = conversion.forexQuoteCurrency;
  frontmatter.forexPnlConversionRate = conversion.forexPnlConversionRate;
  frontmatter.forexPnlConversionBaseCurrency =
    conversion.forexPnlConversionBaseCurrency;
  frontmatter.forexPnlConversionRateDate =
    conversion.forexPnlConversionRateDate;
  frontmatter.forexPnlConversionRateSource =
    conversion.forexPnlConversionRateSource;
  return frontmatter;
}

export function planTradeDay(
  plan: Pick<PlannedTrade, 'date'>,
  today: string
): string {
  return today < plan.date ? plan.date : today;
}

export function planShowsInRange(
  plan: Pick<PlannedTrade, 'status' | 'date'>,
  start: string,
  end: string
): boolean {
  return plan.date <= end && (plan.date >= start || plan.status === 'open');
}

export interface PlanRiskReward {
  rMultiple?: number;
  risk?: number;
  reward?: number;
}

export interface PlanLevelSideErrors {
  stopLosses: number[];
  takeProfits: number[];
}

export function findPlanLevelSideErrors(plan: {
  direction: PlanDirection;
  entryPrice?: number;
  stopLosses: readonly { price?: number | null }[];
  takeProfits: readonly { price?: number | null }[];
}): PlanLevelSideErrors {
  const entry = plan.entryPrice;
  const errors: PlanLevelSideErrors = { stopLosses: [], takeProfits: [] };
  if (entry === undefined) return errors;
  const sign = plan.direction === 'Short' ? -1 : 1;
  const wrongSide = (
    levels: readonly { price?: number | null }[],
    profitSide: boolean
  ) =>
    levels.flatMap((level, index) => {
      if (typeof level.price !== 'number') return [];
      const move = sign * (level.price - entry);
      return (profitSide ? move > 0 : move < 0) ? [] : [index];
    });
  errors.stopLosses = wrongSide(plan.stopLosses, false);
  errors.takeProfits = wrongSide(plan.takeProfits, true);
  return errors;
}

const UNIT_SIZE = 1;

export function calculatePlanRiskReward(
  plan: PlannedTradeFields
): PlanRiskReward {
  const entry = plan.entryPrice;
  if (entry === undefined) return {};
  const size = plan.positionSize ?? UNIT_SIZE;
  const sign = plan.direction === 'Short' ? -1 : 1;

  const coverage = resolveStopLossCoverage(plan.stopLosses, size);
  const riskDistance =
    coverage.status === 'complete'
      ? calculateStopLossPriceDistance(coverage.legs, entry, {
          direction: plan.direction,
        }) * size
      : undefined;

  const priced = plan.takeProfits.filter(
    (target): target is TakeProfitTarget & { price: number } =>
      typeof target.price === 'number'
  );
  const legs = priced.map((target) => ({
    price: target.price,
    size:
      priced.length === 1 &&
      target.size === undefined &&
      target.closePercent === undefined
        ? size
        : target.size !== undefined
          ? target.size
          : target.closePercent !== undefined
            ? (target.closePercent / 100) * size
            : 0,
  }));
  const rewardDistance = legs.length
    ? legs.reduce(
        (total, leg) => total + sign * (leg.price - entry) * leg.size,
        0
      )
    : undefined;

  const result: PlanRiskReward = {};
  if (
    riskDistance !== undefined &&
    rewardDistance !== undefined &&
    riskDistance > 0
  ) {
    result.rMultiple = rewardDistance / riskDistance;
  }
  if (plan.positionSize !== undefined) {
    const specs: PriceMoveValueInput = { ...plan, assetType: plan.assetType };
    const toCents = (value: number) => Math.round(value * 100) / 100;
    if (riskDistance !== undefined) {
      result.risk = toCents(
        Math.abs(calculateAssetAdjustedPriceMoveValue(specs, riskDistance, 1))
      );
    }
    if (rewardDistance !== undefined) {
      result.reward = toCents(
        calculateAssetAdjustedPriceMoveValue(specs, rewardDistance, 1)
      );
    }
  }
  return result;
}
