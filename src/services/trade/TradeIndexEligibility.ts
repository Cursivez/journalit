import type { TFile } from 'obsidian';
import type { FolderPathService } from '../core/FolderPathService';
import { isPlanNoteFileName } from '../plannedTrade/planNotePath';


export function isTradeIndexEligible(
  file: Pick<TFile, 'path'>,
  frontmatter: Record<string, unknown> | null | undefined,
  folderPathService: Pick<FolderPathService, 'isJournalPath'>
): boolean {
  if (
    !file.path.endsWith('.md') ||
    !folderPathService.isJournalPath(file.path)
  ) {
    return false;
  }

  if (
    frontmatter?.isMissedTrade ||
    frontmatter?.type === 'missed-trade' ||
    frontmatter?.type === 'planned-trade'
  ) {
    return false;
  }

  if (frontmatter?.type === 'trade' || frontmatter?.type === 'backtest-trade') {
    return true;
  }

  return /\/trades\//.test(file.path) && !isPlanNoteFileName(file.path);
}


export function isMissedTradeNote(
  file: Pick<TFile, 'path'>,
  frontmatter: Record<string, unknown> | null | undefined,
  folderPathService: Pick<FolderPathService, 'isJournalPath'>
): boolean {
  return (
    file.path.endsWith('.md') &&
    /\/trades\//.test(file.path) &&
    folderPathService.isJournalPath(file.path) &&
    (frontmatter?.type === 'missed-trade' ||
      Boolean(frontmatter?.isMissedTrade))
  );
}

export function isManagedMissedTradeNote(
  file: Pick<TFile, 'path'>,
  frontmatter: Readonly<Record<string, unknown>> | null | undefined,
  folderPathService: Pick<FolderPathService, 'isJournalPath'>
): boolean {
  return (
    folderPathService.isJournalPath(file.path) &&
    file.path.includes('/trades/') &&
    (frontmatter?.type === 'missed-trade' ||
      Boolean(frontmatter?.isMissedTrade) ||
      /-M\d+\.md$/.test(file.path))
  );
}
