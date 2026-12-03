import {
  type HomePeriodSelection,
  isHomeRecentSelection,
  normalizeHomeCustomRange,
} from '../../../settings/homePeriod';
import type { HomePeriod } from '../../../settings/types';
import type { NavigateJournalitRequest } from '../protocol/generated/navigate_journalit.request.generated';

export type WireHomePeriod = NonNullable<
  Extract<NavigateJournalitRequest['target'], { kind: 'home' }>['period']
>;
type WireHomePreset = Extract<WireHomePeriod, { preset: unknown }>['preset'];

const PRESETS: Record<WireHomePreset, Exclude<HomePeriod, 'custom'>> = {
  this_week: 'week',
  this_month: 'month',
  this_quarter: 'quarter',
  this_year: 'year',
  all_time: 'lifetime',
};

const WIRE_PRESETS: Record<Exclude<HomePeriod, 'custom'>, WireHomePreset> = {
  week: 'this_week',
  month: 'this_month',
  quarter: 'this_quarter',
  year: 'this_year',
  lifetime: 'all_time',
};

export function homePeriodFromWire(
  wire: WireHomePeriod
): HomePeriodSelection | null {
  if ('preset' in wire) return { period: PRESETS[wire.preset] };
  if ('recent' in wire) {
    return {
      period: 'custom',
      recent: { unit: wire.recent.unit, count: wire.recent.count },
    };
  }
  const range = normalizeHomeCustomRange({
    start: wire.date.from,
    end: wire.date.to,
  });
  return range ? { period: 'custom', range } : null;
}

export function homePeriodToWire(
  selection: HomePeriodSelection
): WireHomePeriod {
  if (selection.period !== 'custom') {
    return { preset: WIRE_PRESETS[selection.period] };
  }
  if (isHomeRecentSelection(selection)) {
    return {
      recent: { unit: selection.recent.unit, count: selection.recent.count },
    };
  }
  return { date: { from: selection.range.start, to: selection.range.end } };
}
