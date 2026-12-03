

import { TradeType, TradeStatus } from '../../../services/tradelog/types';
import type {
  DirectionFilter,
  ImageAnnotationStatusFilter,
  ReviewStatusFilter,
} from '../../../services/tradelog/types';
import {
  CustomFieldDefinition,
  CustomFieldFilterSelections,
  DropdownOption,
} from '../../../types/customFields';
import type { FilterExclusions } from './filterExclusions';
import type { FilterMatchModes } from './filterMatchModes';
import type { RatingFilter } from '../../../utils/tradeRating';
import type { TradeBiasAlignment } from '../../../services/marketBias/tradeMarketBias';
import type { PlanLinkFilter } from '../../../services/tradelog/types';
import type { PlanStatus } from '../../../services/plannedTrade/plannedTradeModel';


export interface UnifiedFilters {
  
  accounts: string[];

  
  accountPhases: AccountPhaseScope[];

  
  tickers: string[];

  
  setups: string[];

  
  tags: string[];

  
  mistakes: string[];

  
  tradeTypes: TradeType[];

  
  statuses: TradeStatus[];

  
  reviewStatus: ReviewStatusFilter[];

  
  ratings: RatingFilter[];

  
  directions: DirectionFilter[];

  
  marketBias: TradeBiasAlignment[];

  
  sessionLogTags?: string[];

  planLinks?: PlanLinkFilter[];
  planStatuses?: PlanStatus[];

  
  customFieldFilters: CustomFieldFilterSelections;

  
  exclusions: FilterExclusions;

  
  matchModes: FilterMatchModes;

  
  imageAnnotationStatus?: ImageAnnotationStatusFilter[];
  imageTags?: string[];
}

export interface AccountPhaseScope {
  account: string;
  phaseId: string;
}

export interface AvailableImageFilterOptions {
  tags: DropdownOption[];
}

export interface AvailableCustomFieldFilter {
  field: CustomFieldDefinition;
  options: DropdownOption[];
}
