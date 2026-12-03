import type JournalitPlugin from '../../main';
import {
  reviewNoteDate,
  reviewNoteDateRange,
  type PeriodReviewNoteType,
} from '../../components/reviewV2/utils/reviewNoteDateRange';
import { formatLocalDateString } from '../../utils/dateUtils';
import { getTradingDayRange } from '../../utils/tradingDayUtils';
import { getAnalyticsDateBasis } from '../../utils/tradeAnalyticsDate';
import type {
  VerifiedReviewPeriod,
  VerifiedReviewPeriodKind,
} from './VerifiedShareClient';

const PERIOD_KINDS: Record<PeriodReviewNoteType, VerifiedReviewPeriodKind> = {
  drc: 'day',
  'weekly-review': 'week',
  'monthly-review': 'month',
  'quarterly-review': 'quarter',
  'yearly-review': 'year',
};

export function isPeriodReviewNoteType(
  value: unknown
): value is PeriodReviewNoteType {
  return typeof value === 'string' && value in PERIOD_KINDS;
}

const tradingDayWindow = (day: Date, plugin: JournalitPlugin) => {
  const anchor = new Date(day);
  anchor.setHours(0, 0, 0, 0);
  const range = getTradingDayRange(anchor, plugin);
  return { start: range.start, end: new Date(range.end.getTime() + 1) };
};

export function verifiedReviewPeriod(
  noteType: PeriodReviewNoteType,
  frontmatter: Record<string, unknown>,
  plugin: JournalitPlugin
): VerifiedReviewPeriod | null {
  const date = reviewNoteDate(frontmatter);
  if (!date) return null;
  const days =
    noteType === 'drc'
      ? { start: date, end: date }
      : reviewNoteDateRange(noteType, date, frontmatter, plugin);
  const start = tradingDayWindow(days.start, plugin).start;
  const end = tradingDayWindow(days.end, plugin).end;
  return {
    kind: PERIOD_KINDS[noteType],
    firstDay: formatLocalDateString(days.start),
    lastDay: formatLocalDateString(days.end),
    start: start.toISOString(),
    end: end.toISOString(),
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    dateBasis: getAnalyticsDateBasis(plugin.settings),
  };
}

export const VERIFIED_REVIEW_LINK_LABELS = {
  day: 'settings.general.verified-links-review-day',
  week: 'settings.general.verified-links-review-week',
  month: 'settings.general.verified-links-review-month',
  quarter: 'settings.general.verified-links-review-quarter',
  year: 'settings.general.verified-links-review-year',
} as const satisfies Record<VerifiedReviewPeriodKind, string>;
