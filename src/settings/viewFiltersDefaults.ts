import { normalizeTradeBiasFilters } from '../services/marketBias/tradeMarketBias';
import { FilterState } from '../components/dashboard/DashboardView';
import {
  normalizeDatePresetSelection,
  type DatePresetSelection,
} from '../utils/datePresets';
import {
  normalizeRecentPeriod,
  type RecentPeriod,
} from '../components/shared/filters/recentPeriod';
import type {
  AccountPhaseScope,
  UnifiedFilters,
} from '../components/shared/filters/types';
import type {
  PlanLinkFilter,
  TradeLogFilters,
  TradeStatus,
  TradeType,
} from '../services/tradelog/types';
import {
  isPlanStatus,
  type PlanStatus,
} from '../services/plannedTrade/plannedTradeModel';
import {
  cloneFilterExclusions,
  createFilterExclusions,
  normalizeFilterExclusions,
} from '../components/shared/filters/filterExclusions';
import {
  cloneFilterMatchModes,
  createFilterMatchModes,
  normalizeFilterMatchModes,
} from '../components/shared/filters/filterMatchModes';
import { isRatingFilter, type RatingFilter } from '../utils/tradeRating';

const CONCRETE_TRADE_TYPES = ['regular', 'missed', 'backtest'] as const;
const CONCRETE_TRADE_TYPE_SET = new Set<TradeType>(CONCRETE_TRADE_TYPES);
const LEGACY_ALL_STATUSES: TradeStatus[] = ['open', 'win', 'loss', 'breakeven'];
const ALL_STATUSES: TradeStatus[] = [...LEGACY_ALL_STATUSES, 'cancelled'];

export const DEFAULT_REGULAR_ONLY_TRADE_TYPES: TradeType[] = ['regular'];
const DEFAULT_ALL_TRADE_TYPES: TradeType[] = ['regular', 'missed', 'backtest'];

const sanitizeTradeTypes = (tradeTypes?: TradeType[]): TradeType[] => {
  if (!tradeTypes || tradeTypes.length === 0) {
    return [];
  }

  if (tradeTypes.includes('all')) {
    return [...DEFAULT_ALL_TRADE_TYPES];
  }

  const deduped = new Set<TradeType>();

  for (const tradeType of tradeTypes) {
    if (CONCRETE_TRADE_TYPE_SET.has(tradeType)) {
      deduped.add(tradeType);
    }
  }

  return CONCRETE_TRADE_TYPES.filter((tradeType) => deduped.has(tradeType));
};

export const migrateLegacyAllStatusSelection = (
  statuses?: TradeStatus[]
): TradeStatus[] => {
  if (!statuses || statuses.length === 0) return [];
  const selected = new Set(statuses);
  const isLegacyAll =
    selected.size === LEGACY_ALL_STATUSES.length &&
    LEGACY_ALL_STATUSES.every((status) => selected.has(status));
  return isLegacyAll ? [] : [...statuses];
};

const normalizeStatuses = (statuses?: TradeStatus[]): TradeStatus[] => {
  if (!statuses || statuses.length === 0) return [];
  const selected = new Set(statuses);
  const isCurrentAll =
    selected.size === ALL_STATUSES.length &&
    ALL_STATUSES.every((status) => selected.has(status));
  return isCurrentAll ? [] : [...statuses];
};

const resolveEffectiveTradeTypes = (
  tradeTypes: TradeType[] | undefined,
  defaultTradeTypes: TradeType[]
): TradeType[] => {
  const sanitized = sanitizeTradeTypes(tradeTypes);

  if (sanitized.length === 0) {
    return defaultTradeTypes.length > 0
      ? sanitizeTradeTypes(defaultTradeTypes)
      : [...DEFAULT_ALL_TRADE_TYPES];
  }

  if (sanitized.length === DEFAULT_ALL_TRADE_TYPES.length) {
    return [...DEFAULT_ALL_TRADE_TYPES];
  }

  return sanitized;
};

const areTradeTypeSelectionsEqual = (
  first: TradeType[] | undefined,
  second: TradeType[] | undefined,
  defaultTradeTypes: TradeType[]
): boolean => {
  const left = resolveEffectiveTradeTypes(first, defaultTradeTypes);
  const right = resolveEffectiveTradeTypes(second, defaultTradeTypes);

  return (
    left.length === right.length &&
    left.every((tradeType, index) => tradeType === right[index])
  );
};

export const getActiveTradeTypeSelection = (
  tradeTypes: TradeType[] | undefined,
  defaultTradeTypes: TradeType[]
): TradeType[] => {
  if (
    areTradeTypeSelectionsEqual(
      tradeTypes,
      defaultTradeTypes,
      defaultTradeTypes
    )
  ) {
    return [];
  }

  return resolveEffectiveTradeTypes(tradeTypes, defaultTradeTypes);
};

export const getTradeTypeFilterActiveCount = (
  tradeTypes: TradeType[] | undefined,
  defaultTradeTypes: TradeType[]
): number => {
  if (tradeTypes?.length && sanitizeTradeTypes(tradeTypes).length === 0) {
    return 1;
  }
  const defaultSelectsPlanned = defaultTradeTypes.includes('planned');
  const selectsPlanned = tradeTypes?.length
    ? tradeTypes.includes('planned')
    : defaultSelectsPlanned;
  return (
    getActiveTradeTypeSelection(tradeTypes, defaultTradeTypes).length +
    (selectsPlanned === defaultSelectsPlanned ? 0 : 1)
  );
};

export const normalizeDashboardTradeTypes = (
  tradeTypes?: TradeType[]
): TradeType[] => {
  const sanitized = sanitizeTradeTypes(tradeTypes);
  return sanitized.length > 0
    ? sanitized
    : [...DEFAULT_REGULAR_ONLY_TRADE_TYPES];
};

const normalizeReviewTradeTypes = normalizeDashboardTradeTypes;

const DEFAULT_TRADELOG_TRADE_TYPES: TradeType[] = [
  ...DEFAULT_ALL_TRADE_TYPES,
  'planned',
];

export const normalizeTradeLogTradeTypes = (
  tradeTypes?: TradeType[]
): TradeType[] => {
  const sanitized = sanitizeTradeTypes(tradeTypes);
  const planned = tradeTypes?.includes('planned') === true;
  if (sanitized.length === 0) {
    return planned ? ['planned'] : [...DEFAULT_TRADELOG_TRADE_TYPES];
  }
  return planned ? [...sanitized, 'planned'] : sanitized;
};

export const migrateLegacyDefaultTradeLogTradeTypes = (
  tradeTypes: TradeType[]
): TradeType[] => {
  if (tradeTypes.includes('planned')) return tradeTypes;
  return sanitizeTradeTypes(tradeTypes).length ===
    DEFAULT_ALL_TRADE_TYPES.length
    ? [...DEFAULT_TRADELOG_TRADE_TYPES]
    : tradeTypes;
};

const PLAN_LINK_FILTERS: readonly PlanLinkFilter[] = ['linked', 'unlinked'];

const normalizePlanLinkFilters = (value: unknown): PlanLinkFilter[] => {
  if (!Array.isArray(value)) return [];
  const selected = PLAN_LINK_FILTERS.filter((filter) => value.includes(filter));
  return selected.length === PLAN_LINK_FILTERS.length ? [] : selected;
};

const normalizePlanStatusFilters = (value: unknown): PlanStatus[] =>
  Array.isArray(value)
    ? [...new Set(value.filter((status) => isPlanStatus(status)))]
    : [];

const normalizeAccountPhaseScopes = (
  accountPhases: unknown
): AccountPhaseScope[] => {
  if (!Array.isArray(accountPhases)) {
    return [];
  }

  const normalized: AccountPhaseScope[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < accountPhases.length; i++) {
    const entry: unknown = accountPhases[i];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      continue;
    }

    const scopeLike = entry as { account?: unknown; phaseId?: unknown };
    const account: unknown = scopeLike.account;
    const phaseId: unknown = scopeLike.phaseId;
    if (typeof account !== 'string' || typeof phaseId !== 'string') {
      continue;
    }
    if (account.length === 0 || phaseId.length === 0) {
      continue;
    }

    const dedupeKey = `${account}\0${phaseId}`;
    if (seen.has(dedupeKey)) {
      continue;
    }
    seen.add(dedupeKey);
    normalized.push({ account, phaseId });
  }

  return normalized;
};


const normalizeRatingFilters = (value: unknown): RatingFilter[] =>
  Array.isArray(value) ? [...new Set(value.filter(isRatingFilter))] : [];

const DEFAULT_DASHBOARD_FILTERS: FilterState = {
  dateRange: [null, null],
  accounts: [],
  accountPhases: [],
  tickers: [],
  setups: [],
  tags: [],
  mistakes: [],
  tradeTypes: [...DEFAULT_REGULAR_ONLY_TRADE_TYPES],
  statuses: [],
  reviewStatus: [],
  ratings: [],
  marketBias: [],
  directions: [],
  customFieldFilters: {},
  exclusions: createFilterExclusions(),
  matchModes: createFilterMatchModes(),
  imageAnnotationStatus: [],
  imageTags: [],
};

const DEFAULT_TRADELOG_FILTERS: TradeLogFilters = {
  dateRange: [null, null],
  viewLevel: 'trades',
  tradeTypes: [...DEFAULT_TRADELOG_TRADE_TYPES],
  statuses: [],
  reviewStatus: [],
  ratings: [],
  marketBias: [],
  planLinks: [],
  planStatuses: [],
  accounts: [],
  accountPhases: [],
  directions: [],
  sessionLogTags: [],
  tickers: [],
  setups: [],
  tags: [],
  mistakes: [],
  customFieldFilters: {},
  exclusions: createFilterExclusions(),
  matchModes: createFilterMatchModes(),
  imageAnnotationStatus: [],
  imageTags: [],
};

const DEFAULT_REVIEW_FILTERS: UnifiedFilters = {
  accounts: [],
  accountPhases: [],
  tickers: [],
  setups: [],
  tags: [],
  mistakes: [],
  tradeTypes: [...DEFAULT_REGULAR_ONLY_TRADE_TYPES],
  statuses: [],
  reviewStatus: [],
  ratings: [],
  marketBias: [],
  directions: [],
  customFieldFilters: {},
  exclusions: createFilterExclusions(),
  matchModes: createFilterMatchModes(),
  imageAnnotationStatus: [],
  imageTags: [],
};

export const createDashboardFilters = (): FilterState => ({
  ...DEFAULT_DASHBOARD_FILTERS,
  dateRange: [...DEFAULT_DASHBOARD_FILTERS.dateRange],
  accounts: [...DEFAULT_DASHBOARD_FILTERS.accounts],
  accountPhases: DEFAULT_DASHBOARD_FILTERS.accountPhases.map((scope) => ({
    ...scope,
  })),
  tickers: [...DEFAULT_DASHBOARD_FILTERS.tickers],
  setups: [...DEFAULT_DASHBOARD_FILTERS.setups],
  tags: [...DEFAULT_DASHBOARD_FILTERS.tags],
  mistakes: [...DEFAULT_DASHBOARD_FILTERS.mistakes],
  tradeTypes: [...DEFAULT_DASHBOARD_FILTERS.tradeTypes],
  statuses: [...DEFAULT_DASHBOARD_FILTERS.statuses],
  reviewStatus: [...DEFAULT_DASHBOARD_FILTERS.reviewStatus],
  ratings: [...DEFAULT_DASHBOARD_FILTERS.ratings],
  marketBias: [...DEFAULT_DASHBOARD_FILTERS.marketBias],
  directions: [...DEFAULT_DASHBOARD_FILTERS.directions],
  customFieldFilters: { ...DEFAULT_DASHBOARD_FILTERS.customFieldFilters },
  exclusions: cloneFilterExclusions(DEFAULT_DASHBOARD_FILTERS.exclusions),
  matchModes: cloneFilterMatchModes(DEFAULT_DASHBOARD_FILTERS.matchModes),
  imageAnnotationStatus: [
    ...(DEFAULT_DASHBOARD_FILTERS.imageAnnotationStatus || []),
  ],
  imageTags: [...(DEFAULT_DASHBOARD_FILTERS.imageTags || [])],
});

export const createTradeLogFilters = (): TradeLogFilters => ({
  ...DEFAULT_TRADELOG_FILTERS,
  dateRange: [...DEFAULT_TRADELOG_FILTERS.dateRange],
  tradeTypes: [...DEFAULT_TRADELOG_FILTERS.tradeTypes],
  statuses: [...DEFAULT_TRADELOG_FILTERS.statuses],
  reviewStatus: [...DEFAULT_TRADELOG_FILTERS.reviewStatus],
  ratings: [...DEFAULT_TRADELOG_FILTERS.ratings],
  marketBias: [...DEFAULT_TRADELOG_FILTERS.marketBias],
  planLinks: [...DEFAULT_TRADELOG_FILTERS.planLinks],
  planStatuses: [...DEFAULT_TRADELOG_FILTERS.planStatuses],
  accounts: [...DEFAULT_TRADELOG_FILTERS.accounts],
  accountPhases: DEFAULT_TRADELOG_FILTERS.accountPhases.map((scope) => ({
    ...scope,
  })),
  directions: [...DEFAULT_TRADELOG_FILTERS.directions],
  sessionLogTags: [...DEFAULT_TRADELOG_FILTERS.sessionLogTags],
  tickers: [...DEFAULT_TRADELOG_FILTERS.tickers],
  setups: [...DEFAULT_TRADELOG_FILTERS.setups],
  tags: [...DEFAULT_TRADELOG_FILTERS.tags],
  mistakes: [...DEFAULT_TRADELOG_FILTERS.mistakes],
  customFieldFilters: { ...DEFAULT_TRADELOG_FILTERS.customFieldFilters },
  exclusions: cloneFilterExclusions(DEFAULT_TRADELOG_FILTERS.exclusions),
  matchModes: cloneFilterMatchModes(DEFAULT_TRADELOG_FILTERS.matchModes),
  imageAnnotationStatus: [...DEFAULT_TRADELOG_FILTERS.imageAnnotationStatus],
  imageTags: [...DEFAULT_TRADELOG_FILTERS.imageTags],
});

export const createReviewFilters = (): UnifiedFilters => ({
  ...DEFAULT_REVIEW_FILTERS,
  accounts: [...DEFAULT_REVIEW_FILTERS.accounts],
  accountPhases: DEFAULT_REVIEW_FILTERS.accountPhases.map((scope) => ({
    ...scope,
  })),
  tickers: [...DEFAULT_REVIEW_FILTERS.tickers],
  setups: [...DEFAULT_REVIEW_FILTERS.setups],
  tags: [...DEFAULT_REVIEW_FILTERS.tags],
  mistakes: [...DEFAULT_REVIEW_FILTERS.mistakes],
  tradeTypes: [...DEFAULT_REVIEW_FILTERS.tradeTypes],
  statuses: [...DEFAULT_REVIEW_FILTERS.statuses],
  reviewStatus: [...DEFAULT_REVIEW_FILTERS.reviewStatus],
  ratings: [...DEFAULT_REVIEW_FILTERS.ratings],
  marketBias: [],
  directions: [...DEFAULT_REVIEW_FILTERS.directions],
  customFieldFilters: { ...DEFAULT_REVIEW_FILTERS.customFieldFilters },
  exclusions: cloneFilterExclusions(DEFAULT_REVIEW_FILTERS.exclusions),
  matchModes: cloneFilterMatchModes(DEFAULT_REVIEW_FILTERS.matchModes),
  imageAnnotationStatus: [
    ...(DEFAULT_REVIEW_FILTERS.imageAnnotationStatus || []),
  ],
  imageTags: [...(DEFAULT_REVIEW_FILTERS.imageTags || [])],
});



const normalizeDateFilter = (
  filters?: {
    dateRange?: [Date | null, Date | null];
    datePreset?: unknown;
    recentPeriod?: unknown;
  } | null
): {
  dateRange: [Date | null, Date | null];
  datePreset: DatePresetSelection | undefined;
  recentPeriod: RecentPeriod | undefined;
} => {
  const recentPeriod = normalizeRecentPeriod(filters?.recentPeriod);
  return recentPeriod
    ? { dateRange: [null, null], datePreset: undefined, recentPeriod }
    : {
        dateRange: filters?.dateRange ?? [null, null],
        datePreset: normalizeDatePresetSelection(filters?.datePreset),
        recentPeriod: undefined,
      };
};

export const normalizeDashboardFilters = (
  filters?: Partial<FilterState> | null
): FilterState => {
  const defaults = createDashboardFilters();

  return {
    ...defaults,
    ...filters,
    ...normalizeDateFilter(filters),
    accounts: filters?.accounts ? [...filters.accounts] : defaults.accounts,
    accountPhases: normalizeAccountPhaseScopes(filters?.accountPhases),
    tickers: filters?.tickers ? [...filters.tickers] : defaults.tickers,
    setups: filters?.setups ? [...filters.setups] : defaults.setups,
    tags: filters?.tags ? [...filters.tags] : defaults.tags,
    mistakes: filters?.mistakes ? [...filters.mistakes] : defaults.mistakes,
    tradeTypes: normalizeDashboardTradeTypes(filters?.tradeTypes),
    statuses: normalizeStatuses(filters?.statuses),
    reviewStatus: filters?.reviewStatus
      ? [...filters.reviewStatus]
      : defaults.reviewStatus,
    ratings: normalizeRatingFilters(filters?.ratings),
    marketBias: normalizeTradeBiasFilters(filters?.marketBias),
    directions: filters?.directions
      ? [...filters.directions]
      : defaults.directions,
    customFieldFilters: {
      ...(filters?.customFieldFilters || defaults.customFieldFilters),
    },
    exclusions: normalizeFilterExclusions(filters?.exclusions),
    matchModes: normalizeFilterMatchModes(filters?.matchModes),
    imageAnnotationStatus: filters?.imageAnnotationStatus
      ? [...filters.imageAnnotationStatus]
      : defaults.imageAnnotationStatus,
    imageTags: filters?.imageTags ? [...filters.imageTags] : defaults.imageTags,
  };
};

export const normalizeTradeLogFilters = (
  filters?: Partial<TradeLogFilters> | null
): TradeLogFilters => {
  const defaults = createTradeLogFilters();
  const analyticsDateBasis =
    filters?.analyticsDateBasis === 'entry' ||
    filters?.analyticsDateBasis === 'exit'
      ? filters.analyticsDateBasis
      : undefined;

  return {
    ...defaults,
    ...filters,
    analyticsDateBasis,
    ...normalizeDateFilter(filters),
    tradeTypes: normalizeTradeLogTradeTypes(filters?.tradeTypes),
    statuses: normalizeStatuses(filters?.statuses),
    reviewStatus: filters?.reviewStatus
      ? [...filters.reviewStatus]
      : defaults.reviewStatus,
    ratings: normalizeRatingFilters(filters?.ratings),
    marketBias: normalizeTradeBiasFilters(filters?.marketBias),
    planLinks: normalizePlanLinkFilters(filters?.planLinks),
    planStatuses: normalizePlanStatusFilters(filters?.planStatuses),
    accounts: filters?.accounts ? [...filters.accounts] : defaults.accounts,
    accountPhases: normalizeAccountPhaseScopes(filters?.accountPhases),
    directions: filters?.directions
      ? [...filters.directions]
      : defaults.directions,
    sessionLogTags: Array.isArray(filters?.sessionLogTags)
      ? [
          ...new Set(
            filters.sessionLogTags.filter(
              (value): value is string => typeof value === 'string'
            )
          ),
        ]
      : defaults.sessionLogTags,
    tickers: filters?.tickers ? [...filters.tickers] : defaults.tickers,
    setups: filters?.setups ? [...filters.setups] : defaults.setups,
    tags: filters?.tags ? [...filters.tags] : defaults.tags,
    mistakes: filters?.mistakes ? [...filters.mistakes] : defaults.mistakes,
    customFieldFilters: {
      ...(filters?.customFieldFilters || defaults.customFieldFilters),
    },
    exclusions: normalizeFilterExclusions(filters?.exclusions),
    matchModes: normalizeFilterMatchModes(filters?.matchModes),
    imageAnnotationStatus: filters?.imageAnnotationStatus
      ? [...filters.imageAnnotationStatus]
      : defaults.imageAnnotationStatus,
    imageTags: filters?.imageTags ? [...filters.imageTags] : defaults.imageTags,
  };
};

export const normalizeReviewFilters = (
  filters?: Partial<UnifiedFilters> | null
): UnifiedFilters => {
  const defaults = createReviewFilters();

  return {
    ...defaults,
    ...filters,
    accounts: filters?.accounts ? [...filters.accounts] : defaults.accounts,
    accountPhases: normalizeAccountPhaseScopes(filters?.accountPhases),
    tickers: filters?.tickers ? [...filters.tickers] : defaults.tickers,
    setups: filters?.setups ? [...filters.setups] : defaults.setups,
    tags: filters?.tags ? [...filters.tags] : defaults.tags,
    mistakes: filters?.mistakes ? [...filters.mistakes] : defaults.mistakes,
    tradeTypes: normalizeReviewTradeTypes(filters?.tradeTypes),
    statuses: normalizeStatuses(filters?.statuses),
    reviewStatus: filters?.reviewStatus
      ? [...filters.reviewStatus]
      : defaults.reviewStatus,
    ratings: normalizeRatingFilters(filters?.ratings),
    
    marketBias: [],
    directions: filters?.directions
      ? [...filters.directions]
      : defaults.directions,
    customFieldFilters: {
      ...(filters?.customFieldFilters || defaults.customFieldFilters),
    },
    exclusions: normalizeFilterExclusions(filters?.exclusions),
    matchModes: normalizeFilterMatchModes(filters?.matchModes),
    imageAnnotationStatus: filters?.imageAnnotationStatus
      ? [...filters.imageAnnotationStatus]
      : defaults.imageAnnotationStatus,
    imageTags: filters?.imageTags ? [...filters.imageTags] : defaults.imageTags,
  };
};
