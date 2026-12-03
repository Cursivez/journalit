

import { ReactNode } from 'react';
import { DEFAULT_OPTION_CONTRACT_SIZE } from '../../../services/trade/instrumentContractDefaults';
import {
  LossReviewData,
  TradeReviewData,
} from '../../../services/backend/types';
import { CustomFieldValues } from '../../../types/customFields';
import type { ImageAnnotations } from '../../../types/imageAnnotations';
import type { TradeId } from '../../../utils/tradeIdentity';
import type { TradeFormLayoutSettings } from '../../../settings/types';
import type { StopLossTarget } from '../../../services/trade/core/StopLossTargets';


export type RMultipleEntryField = 'directPnL' | 'mae' | 'mfe';


export type TradeFormREntries = Partial<Record<RMultipleEntryField, number>>;


export enum AssetType {
  STOCK = 'stock',
  OPTIONS = 'options',
  FUTURES = 'futures',
  FOREX = 'forex',
  CRYPTO = 'crypto',
  CFD = 'cfd',
}

function supportsTradeDividends(assetType?: string): boolean {
  return assetType === AssetType.STOCK || assetType === AssetType.CFD;
}

export function shouldShowTradeDividends(data: {
  assetType?: string;
  isMissedTrade?: boolean;
  isBacktestTrade?: boolean;
}): boolean {
  return (
    !data.isMissedTrade &&
    !data.isBacktestTrade &&
    supportsTradeDividends(data.assetType)
  );
}


export interface EntryTransaction {
  
  time?: Date;
  
  blankTimeDate?: Date;
  
  price?: number;
  
  size?: number;
  
  notional?: number;
}


export interface ExitTransaction {
  
  time?: Date;
  
  blankTimeDate?: Date;
  
  price?: number;
  
  size?: number;
  
  notional?: number;
  
  hasExplicitPrice?: boolean;
}


export interface IdealExitTransaction {
  
  time?: Date;
  
  price?: number;
  
  size?: number;
}


export interface DividendTransaction {
  
  time: Date;
  
  amount: number;
}

export interface TakeProfitTarget {
  clientId?: string;
  price?: number;
  
  closePercent?: number;
  
  size?: number;
}


export interface TradeFormData {
  
  entries?: EntryTransaction[];
  
  exits?: ExitTransaction[];
  
  idealExits?: IdealExitTransaction[];
  
  dividends?: DividendTransaction[];

  
  entryTime: Date;
  
  exitTime: Date;
  
  entryPrice: number;
  
  exitPrice: number;
  
  hasExplicitExitPrice?: boolean;
  
  positionSize: number;
  
  direction: string;
  
  instrument: string;
  
  assetType: string;

  
  setupCreationLabels?: string[];
  
  thesis?: string;
  
  images?: string[];
  
  imageAnnotations?: ImageAnnotations;
  
  tags?: string[];
  
  setup?: string[];
  
  mistake?: string[];
  
  account?: string[];
  
  accountId?: string;
  
  canonicalAccountId?: string;
  
  canonicalAccountIdentity?: 'broker' | 'name';
  
  filePath?: string;
  
  journalitSampleInstance?: string;
  
  journalitSampleEntityId?: string;
  
  canonicalTradeId?: string;
  
  tradeRevision?: number;
  
  pnl?: number;
  
  _originalPnlWasNull?: boolean;
  
  currency?: string;
  
  fxRate?: number;
  
  fxRateBaseCurrency?: string;
  
  useDirectPnLInput?: boolean;
  
  directPnL?: number;
  
  rEntries?: TradeFormREntries;
  
  commission?: number;
  
  hasExplicitCommission?: boolean;
  
  commissionType?: 'fixed' | 'percentage';
  
  swap?: number;
  
  fees?: number;
  
  rebate?: number;
  
  stopLosses?: StopLossTarget[];
  
  takeProfits?: TakeProfitTarget[];
  
  riskAmount?: number;
  skipDefaultRiskAmount?: boolean;
  
  rMultiple?: number;
  
  mae?: number;
  
  mfe?: number;
  
  maePrice?: number;
  
  mfePrice?: number;
  
  unrealizedPriceSnapshot?: number;
  
  unrealizedPriceSnapshotTime?: Date;

  
  
  exchange?: string;

  
  
  expirationDate?: Date;
  
  strikePrice?: number;
  
  optionType?: 'call' | 'put';
  
  contractSize?: number;

  
  
  contractSymbol?: string;
  
  dollarPerPoint?: number;
  
  tickSize?: number;
  
  tickValue?: number;

  
  
  currencyPair?: string;
  
  lotSize?: number;
  
  pipValue?: number;
  
  pipSize?: number;
  
  forexQuoteCurrency?: string;
  
  forexPnlConversionRate?: number;
  
  forexPnlConversionBaseCurrency?: string;
  
  forexPnlConversionRateDate?: string;
  
  forexPnlConversionRateSource?: 'automatic' | 'manual';

  
  
  tradingPair?: string;
  
  cryptoExchange?: string;

  
  
  leverageRatio?: number;

  
  
  lossReview?: LossReviewData;
  tradeReview?: TradeReviewData;

  
  
  reviewed?: boolean;
  
  reviewedAt?: string;
  
  tradeRating?: number;
  
  clearTradeRating?: boolean;

  
  
  isMissedTrade?: boolean;
  
  type?: string;
  
  missedReason?: string;
  
  exitReason?: string;

  
  
  isBacktestTrade?: boolean;

  isPlannedTrade?: boolean;
  planDate?: string;
  trigger?: string;
  planPath?: string;

  
  
  tradeId?: TradeId;
  
  schemaVersion?: number;
  
  backendTradeId?: number;
  
  originalPnl?: number;

  
  
  customFields?: CustomFieldValues;

  
  tradeStatus?: string;

  
  notes?: string;
  
  mtComment?: string;

  
  [key: string]: unknown;
}


export type TradeFormValue = TradeFormData[keyof TradeFormData];

export type TradeImageUrlResult =
  | { kind: 'added' | 'duplicate'; path: string }
  | { kind: 'invalid' };


export const DEFAULT_TRADE_FORM_DATA: TradeFormData = {
  entries: [
    {
      time: undefined,
      price: 0,
      size: 0,
    },
  ],
  exits: [
    {
      time: undefined,
      price: 0,
      size: 0,
    },
  ],
  dividends: [],
  idealExits: [],
  entryTime: new Date(),
  exitTime: new Date(),
  entryPrice: 0, 
  exitPrice: 0, 
  positionSize: 0, 
  direction: '', 
  instrument: '',
  assetType: '', 
  setupCreationLabels: [],
  thesis: '',
  images: [],
  imageAnnotations: {},
  tags: [],
  
  setup: [],
  mistake: [],
  account: [],
  filePath: '',
  pnl: 0, 
  useDirectPnLInput: false, 
  directPnL: 0, 
  commission: 0, 
  commissionType: 'fixed', 
  swap: 0, 
  fees: 0, 
  rebate: undefined, 
  stopLosses: [],
  takeProfits: [],
  riskAmount: undefined,
  rMultiple: undefined,

  
  exchange: '',

  
  expirationDate: new Date(),
  strikePrice: 0,
  optionType: 'call',
  contractSize: DEFAULT_OPTION_CONTRACT_SIZE,

  
  contractSymbol: '',
  dollarPerPoint: 0, 
  tickSize: 0,
  tickValue: 0,

  
  currencyPair: '',
  lotSize: 0,
  pipValue: 0,
  pipSize: 0,
  forexQuoteCurrency: undefined,
  forexPnlConversionRate: undefined,
  forexPnlConversionBaseCurrency: undefined,
  forexPnlConversionRateDate: undefined,
  forexPnlConversionRateSource: undefined,

  
  tradingPair: '',
  cryptoExchange: '',

  
  leverageRatio: 0,

  
  isMissedTrade: false,
  missedReason: '',
  exitReason: '',

  
  isBacktestTrade: false,

  
  customFields: {},
};


export interface TradeFormOpenOptions {
  initialTab?: 'basic' | 'details' | 'advanced';
}

export interface TradeFormProps {
  
  initialData?: Partial<TradeFormData>;
  
  initialTab?: 'basic' | 'details' | 'advanced';
  
  isSubmitting?: boolean;
  
  isEditMode?: boolean;
  
  onSubmit?: (data: TradeFormData) => Promise<boolean> | boolean;
  
  onCancel?: () => Promise<boolean> | boolean | void;
  
  onOpenCustomization?: (
    applyLayout: (layout: TradeFormLayoutSettings) => void
  ) => void;
  
  active?: boolean;
  
  dirtyStateRef?: { current: (() => boolean) | null };
}


export interface FormSectionProps {
  
  title: string;
  
  children: ReactNode;
  
  description?: string;
}


export interface TradeFormErrors {
  
  entries?: Array<{ time?: string; price?: string; size?: string }>;
  
  exits?: Array<{ time?: string; price?: string; size?: string }>;
  
  dividends?: Array<{ time?: string; amount?: string }>;
  
  entriesExits?: string;

  entryTime?: string;
  exitTime?: string;
  planDate?: string;
  entryPrice?: string;
  exitPrice?: string;
  positionSize?: string;
  direction?: string;
  instrument?: string;
  assetType?: string;
  setup?: string;
  account?: string;
  form?: string;
  directPnL?: string;
  commission?: string;
  commissionType?: string;
  swap?: string;
  fees?: string;
  rebate?: string;
  stopLosses?: Array<{
    price?: string;
    closePercent?: string;
    size?: string;
  }>;
  
  stopLossesTotal?: string;
  takeProfits?: Array<{
    price?: string;
    closePercent?: string;
    size?: string;
  }>;
  
  takeProfitsTotal?: string;
  riskAmount?: string;
  fxRate?: string;
  mae?: string;
  mfe?: string;
  maePrice?: string;
  mfePrice?: string;
  unrealizedPriceSnapshot?: string;

  
  exchange?: string;

  
  expirationDate?: string;
  strikePrice?: string;
  optionType?: string;
  contractSize?: string;

  
  contractSymbol?: string;
  dollarPerPoint?: string;
  tickSize?: string;
  tickValue?: string;

  
  currencyPair?: string;
  lotSize?: string;
  pipValue?: string;
  forexPnlConversionRate?: string;

  
  tradingPair?: string;
  cryptoExchange?: string;

  
  leverageRatio?: string;

  
  customFields?: { [fieldId: string]: string };
}
