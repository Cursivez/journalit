import type { HomePeriod } from './types';
import { parseLocalDateSafe } from '../utils/dateUtils';
import {
  normalizeRecentPeriod,
  type RecentPeriod,
} from '../components/shared/filters/recentPeriod';

export interface HomeCustomRange {
  start: string;
  end: string;
}

export type HomePeriodSelection =
  | { period: Exclude<HomePeriod, 'custom'> }
  | { period: 'custom'; range: HomeCustomRange }
  | { period: 'custom'; recent: RecentPeriod };

export type HomeDatePeriodSelection = Exclude<
  HomePeriodSelection,
  { recent: RecentPeriod }
>;

export const isHomeRecentSelection = (
  selection: HomePeriodSelection
): selection is { period: 'custom'; recent: RecentPeriod } =>
  'recent' in selection;

export function normalizeHomeCustomRange(
  value: unknown
): HomeCustomRange | undefined {
  if (
    !value ||
    typeof value !== 'object' ||
    !('start' in value) ||
    !('end' in value)
  )
    return undefined;
  const { start, end } = value;
  if (
    typeof start !== 'string' ||
    typeof end !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(start) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(end) ||
    !parseLocalDateSafe(start) ||
    !parseLocalDateSafe(end) ||
    start > end
  )
    return undefined;
  return { start, end };
}

export function resolveHomePeriodSelection(
  period: unknown,
  range: unknown,
  recent?: unknown
): HomePeriodSelection {
  switch (period) {
    case 'week':
    case 'month':
    case 'quarter':
    case 'year':
    case 'lifetime':
      return { period };
    case 'custom': {
      const recentPeriod = normalizeRecentPeriod(recent);
      if (recentPeriod) return { period, recent: recentPeriod };
      const normalized = normalizeHomeCustomRange(range);
      return normalized
        ? { period, range: normalized }
        : { period: 'lifetime' };
    }
    default:
      return { period: 'lifetime' };
  }
}

export interface HomePeriodUIState {
  selectedPeriod?: HomePeriod;
  selectedHomeCustomRange?: HomeCustomRange;
  selectedHomeRecentPeriod?: RecentPeriod;
}

export const readHomePeriodSelection = (
  state: HomePeriodUIState
): HomePeriodSelection =>
  resolveHomePeriodSelection(
    state.selectedPeriod,
    state.selectedHomeCustomRange,
    state.selectedHomeRecentPeriod
  );

export const homePeriodUIState = (
  selection: HomePeriodSelection
): Required<Pick<HomePeriodUIState, 'selectedPeriod'>> & HomePeriodUIState => ({
  selectedPeriod: selection.period,
  selectedHomeCustomRange: 'range' in selection ? selection.range : undefined,
  selectedHomeRecentPeriod: isHomeRecentSelection(selection)
    ? selection.recent
    : undefined,
});

export const normalizeHomePeriodSelection = (
  value: unknown
): HomePeriodSelection =>
  typeof value === 'object' && value !== null
    ? resolveHomePeriodSelection(
        Reflect.get(value, 'period'),
        Reflect.get(value, 'range'),
        Reflect.get(value, 'recent')
      )
    : { period: 'lifetime' };
