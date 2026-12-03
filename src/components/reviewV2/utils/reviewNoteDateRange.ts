import type JournalitPlugin from '../../../main';
import { getTradingDayRange } from '../../../utils/tradingDayUtils';
import {
  getWeekStartDaySetting,
  parseLocalDateSafe,
} from '../../../utils/dateUtils';
import { getWeeklyReviewDateRange } from '../../../utils/weeklyReviewDateRange';
import { resolveYearlyReviewYear } from '../../../utils/yearlyReviewYear';

export type PeriodReviewNoteType =
  | 'drc'
  | 'weekly-review'
  | 'monthly-review'
  | 'quarterly-review'
  | 'yearly-review';

const frontmatterString = (
  record: Record<string, unknown>,
  key: string
): string | undefined => {
  const value = record[key];
  return typeof value === 'string' ||
    typeof value === 'number' ||
    value instanceof Date
    ? String(value)
    : undefined;
};

const explicitDayRange = (
  frontmatter: Record<string, unknown>,
  startKey: string,
  endKey: string
): { start: Date; end: Date } | null => {
  const startValue = frontmatterString(frontmatter, startKey);
  const endValue = frontmatterString(frontmatter, endKey);
  const start = startValue ? parseLocalDateSafe(startValue) : null;
  const end = endValue ? parseLocalDateSafe(endValue) : null;
  if (!start || !end) return null;
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

export function reviewNoteDate(
  frontmatter: Record<string, unknown>
): Date | null {
  return parseLocalDateSafe(frontmatterString(frontmatter, 'date'));
}

export function reviewNoteDateRange(
  noteType: PeriodReviewNoteType,
  date: Date,
  frontmatter: Record<string, unknown>,
  plugin: JournalitPlugin
): { start: Date; end: Date } {
  switch (noteType) {
    case 'drc': {
      const tradingDayAnchor = new Date(date);
      tradingDayAnchor.setHours(12, 0, 0, 0);
      const range = getTradingDayRange(tradingDayAnchor, plugin);
      return { start: range.start, end: new Date(range.end.getTime() - 1) };
    }
    case 'weekly-review':
      return getWeeklyReviewDateRange(
        date,
        getWeekStartDaySetting(plugin),
        frontmatter
      );
    case 'monthly-review':
      return {
        start: new Date(date.getFullYear(), date.getMonth(), 1),
        end: new Date(
          date.getFullYear(),
          date.getMonth() + 1,
          0,
          23,
          59,
          59,
          999
        ),
      };
    case 'quarterly-review': {
      const explicit = explicitDayRange(
        frontmatter,
        'quarterStart',
        'quarterEnd'
      );
      if (explicit) return explicit;
      const startMonth = Math.floor(date.getMonth() / 3) * 3;
      return {
        start: new Date(date.getFullYear(), startMonth, 1),
        end: new Date(date.getFullYear(), startMonth + 3, 0, 23, 59, 59, 999),
      };
    }
    case 'yearly-review': {
      const explicit = explicitDayRange(frontmatter, 'yearStart', 'yearEnd');
      if (explicit) return explicit;
      const year = resolveYearlyReviewYear(frontmatter, date.getFullYear());
      return {
        start: new Date(year, 0, 1, 0, 0, 0, 0),
        end: new Date(year, 11, 31, 23, 59, 59, 999),
      };
    }
  }
}
