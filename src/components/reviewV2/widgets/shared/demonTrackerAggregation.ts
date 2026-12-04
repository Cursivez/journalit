import type { PartialTradeFrontmatter } from '../../../../types/TradeFrontmatter';
import type {
  DemonTrackerStopThreshold,
  DemonTrackerTrackingMethod,
  DemonTrackerWidgetConfig,
} from '../../../../types/reviewV2';
import {
  DEFAULT_DEMON_TRACKER_TRACKING_METHOD,
  DEFAULT_DEMON_TRACKER_STOP_THRESHOLD,
  isDemonTrackerTrackingMethod,
  isDemonTrackerStopThreshold,
} from '../../../../types/reviewV2';
import {
  readMistakeOccurrences,
  type MistakeOccurrenceSource,
} from '../../../../services/mistake/mistakeOccurrences';
import { mistakeMatchKey } from '../../../../services/mistake/mistakeNameMatching';
import type { DemonTrackerEntry } from '../../../../services/monthly/types';
import {
  type FilterMatchMode,
  matchesSelectedValues,
} from '../../../shared/filters/filterMatchModes';

interface PluginWithTradeSettings {
  settings?: {
    trade?: {
      tradingDayCutoffTime?: string;
    };
  };
}

interface ResolvedDemonTrackerOptions {
  trackingMethod: DemonTrackerTrackingMethod;
  stopThreshold: DemonTrackerStopThreshold;
}

interface AggregateDemonTrackerInput {
  trades: PartialTradeFrontmatter[];
  sessionMistakesByTradingDay?: Record<string, string[]>;
  trackingMethod: DemonTrackerTrackingMethod;
  plugin?: PluginWithTradeSettings;
  mistakesFilter?: string[] | null;
  excludedMistakes?: string[];
  mistakesMatchMode?: FilterMatchMode;
}

const NO_MISTAKES_SENTINEL = '__NO_MISTAKES__';

function normalizeMistakeFilter(mistakesFilter?: string[] | null): {
  onlyNoMistakes: boolean;
  allowed: Set<string>;
} {
  const rawFilter = Array.isArray(mistakesFilter) ? mistakesFilter : [];

  const includesNoMistakes = rawFilter.includes(NO_MISTAKES_SENTINEL);
  const allowed = new Set<string>();

  for (const filterValue of rawFilter) {
    const normalized = filterValue.trim();
    if (!normalized || normalized === NO_MISTAKES_SENTINEL) continue;
    allowed.add(mistakeMatchKey(normalized));
  }

  return {
    onlyNoMistakes: includesNoMistakes && allowed.size === 0,
    allowed,
  };
}

function pushOccurrence(
  map: Map<string, DemonTrackerEntry>,
  lookupKey: string,
  mistake: string,
  dateRef: string
): void {
  const existing = map.get(lookupKey);
  if (existing) {
    existing.occurrences += 1;
    existing.dates.push(dateRef);
    return;
  }

  map.set(lookupKey, {
    mistake,
    occurrences: 1,
    dates: [dateRef],
  });
}

function isMistakeAllowed(key: string, allowed: Set<string>): boolean {
  return allowed.size === 0 || allowed.has(key);
}

export function resolveDemonTrackerOptions(
  config?: DemonTrackerWidgetConfig
): ResolvedDemonTrackerOptions {
  const configuredTrackingMethod = config?.trackingMethod;
  const configuredStopThreshold = config?.stopThreshold;

  const trackingMethod = isDemonTrackerTrackingMethod(configuredTrackingMethod)
    ? configuredTrackingMethod
    : DEFAULT_DEMON_TRACKER_TRACKING_METHOD;

  const stopThreshold = isDemonTrackerStopThreshold(configuredStopThreshold)
    ? configuredStopThreshold
    : DEFAULT_DEMON_TRACKER_STOP_THRESHOLD;

  return { trackingMethod, stopThreshold };
}

const DEMON_TRACKER_SOURCES: Record<
  DemonTrackerTrackingMethod,
  readonly MistakeOccurrenceSource[]
> = {
  'trade-occurrences': ['trade', 'missed', 'backtest', 'review'],
  'trading-days': ['trade', 'missed', 'backtest', 'review'],
  'daily-review-entries': ['review'],
};

export function aggregateDemonTrackerData({
  trades,
  sessionMistakesByTradingDay,
  trackingMethod,
  plugin,
  mistakesFilter,
  excludedMistakes = [],
  mistakesMatchMode = 'any',
}: AggregateDemonTrackerInput): DemonTrackerEntry[] {
  const { onlyNoMistakes, allowed } = normalizeMistakeFilter(mistakesFilter);
  const excluded = new Set(
    excludedMistakes.map((mistake) => mistakeMatchKey(mistake))
  );

  if (onlyNoMistakes) {
    return [];
  }

  const { reviews, occurrences } = readMistakeOccurrences(
    {
      trades,
      reviewMistakesByTradingDay: sessionMistakesByTradingDay ?? {},
      plugin,
    },
    { sources: DEMON_TRACKER_SOURCES[trackingMethod] }
  );
  const matchingReviewDays = new Set<string>();
  for (const { tradingDay, mistakes } of reviews) {
    if (
      mistakesMatchMode === 'any' ||
      matchesSelectedValues(
        mistakes.map((mistake) => mistakeMatchKey(mistake)),
        allowed,
        mistakesMatchMode,
        false
      )
    )
      matchingReviewDays.add(tradingDay);
  }

  const mistakeMap = new Map<string, DemonTrackerEntry>();
  const seenTradingDayMistakes = new Set<string>();

  for (const occurrence of occurrences) {
    if (!isMistakeAllowed(occurrence.key, allowed)) continue;
    if (excluded.has(occurrence.key)) continue;

    if (occurrence.source !== 'review' && trackingMethod !== 'trading-days') {
      pushOccurrence(
        mistakeMap,
        occurrence.key,
        occurrence.label,
        occurrence.trade.entryTime
      );
      continue;
    }
    if (
      occurrence.source === 'review' &&
      !matchingReviewDays.has(occurrence.tradingDay)
    )
      continue;

    const dedupeKey = `${occurrence.tradingDay}::${occurrence.key}`;
    if (seenTradingDayMistakes.has(dedupeKey)) continue;
    seenTradingDayMistakes.add(dedupeKey);
    pushOccurrence(
      mistakeMap,
      occurrence.key,
      occurrence.label,
      occurrence.tradingDay
    );
  }

  return Array.from(mistakeMap.values()).sort((a, b) => {
    if (b.occurrences !== a.occurrences) {
      return b.occurrences - a.occurrences;
    }

    return a.mistake.localeCompare(b.mistake);
  });
}
