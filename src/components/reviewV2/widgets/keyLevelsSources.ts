import { TFile } from 'obsidian';
import type JournalitPlugin from '../../../main';
import type { KeyLevel, KeyLevels } from '../../drc/types';
import {
  getWeekAnchorDate,
  getWeekStartDaySetting,
  getWeekStringForDate,
  parseLocalDateSafe,
} from '../../../utils/dateUtils';
import { getCurrentLanguage } from '../../../lang/helpers';
import {
  readKeyLevelsForGroup,
  type KeyLevelsGroupKey,
} from '../../../services/reviews/keyLevelGroups';

export type ReviewMode = 'drc' | 'weekly-review' | 'monthly-review';
export type KeyLevelType = 'support' | 'resistance';

export const parseReviewMode = (value: unknown): ReviewMode | null => {
  switch (value) {
    case 'drc':
    case 'weekly-review':
    case 'monthly-review':
      return value;
    default:
      return null;
  }
};

export interface InheritedKeyLevelsSource {
  source: 'weekly' | 'monthly';
  path: string;
  label: string;
}

const getMonthAnchorDate = (
  frontmatter: Record<string, unknown>
): Date | null => {
  const year = Number(frontmatter.year);
  const month = Number(frontmatter.month);
  if (Number.isFinite(year) && Number.isFinite(month)) {
    return new Date(year, month - 1, 1);
  }

  return null;
};

const getDateFromFrontmatter = (
  frontmatter: Record<string, unknown>
): Date | null => {
  if (typeof frontmatter.date === 'string') {
    return parseLocalDateSafe(frontmatter.date);
  }

  return getMonthAnchorDate(frontmatter);
};

const getMonthLabel = (date: Date): string =>
  date.toLocaleString(getCurrentLanguage(), { month: 'short' });

export async function resolveInheritedKeyLevelsSources(
  plugin: JournalitPlugin,
  filePath: string,
  mode: ReviewMode,
  frontmatter: Record<string, unknown>
): Promise<InheritedKeyLevelsSource[]> {
  const date = getDateFromFrontmatter(frontmatter);
  const monthlyDate =
    mode === 'weekly-review' ? (getMonthAnchorDate(frontmatter) ?? date) : date;
  const sources: InheritedKeyLevelsSource[] = [];

  if (date && mode === 'drc') {
    const weeklyService = plugin.serviceManager
      ? await plugin.serviceManager.getWeeklyReviewService()
      : plugin.weeklyReviewService;
    const weeklyPath = weeklyService?.getWeeklyReviewPath(date);
    if (weeklyPath && weeklyPath !== filePath) {
      sources.push({
        source: 'weekly',
        path: weeklyPath,
        label: getWeekStringForDate(
          getWeekAnchorDate(date, getWeekStartDaySetting(plugin))
        ),
      });
    }
  }

  if (monthlyDate && mode !== 'monthly-review') {
    const monthlyService = plugin.serviceManager
      ? await plugin.serviceManager.getMonthlyReviewService()
      : plugin.monthlyReviewService;
    const monthlyPath = monthlyService?.getMonthlyReviewPath(monthlyDate);
    if (monthlyPath && monthlyPath !== filePath) {
      sources.push({
        source: 'monthly',
        path: monthlyPath,
        label: getMonthLabel(monthlyDate),
      });
    }
  }

  return sources;
}

export function readReviewFrontmatter(
  plugin: JournalitPlugin,
  path: string
): Record<string, unknown> | undefined {
  const file = plugin.app.vault.getAbstractFileByPath(path);
  if (!(file instanceof TFile)) return undefined;
  return plugin.app.metadataCache.getFileCache(file)?.frontmatter;
}

export function readKeyLevelsAtPath(
  plugin: JournalitPlugin,
  path: string,
  group: KeyLevelsGroupKey
): KeyLevels {
  return readKeyLevelsForGroup(readReviewFrontmatter(plugin, path), group);
}

export function countMergedKeyLevels(
  levelsByPrecedence: readonly KeyLevels[]
): number {
  let count = 0;
  for (const type of ['support', 'resistance'] as const) {
    const seen = new Set<string>();
    for (const levels of levelsByPrecedence) {
      const list: readonly KeyLevel[] = levels[type];
      for (const level of list) {
        const key = level.price.trim();
        if (key && !seen.has(key)) count++;
      }
      for (const level of list) seen.add(level.price.trim());
    }
  }
  return count;
}
