import type { App } from 'obsidian';
import { transformFileContent } from '../../utils/fileMutation';
import {
  formatTradeReviewQuestionConfigLines,
  parseTradeReviewWidgetConfig,
  readTradeReviewConfigLines,
  TRADE_REVIEW_SHARED_QUESTIONS_KEY,
  type TradeReviewConfigLine,
} from '../../components/reviewV2/widgets/tradeReviewCodeblock';
import type {
  TradeReviewQuestionConfig,
  TradeReviewQuestionConfigKey,
} from '../../components/reviewV2/widgets/tradeReviewConfig';

export const TRADE_REVIEW_QUESTION_STORAGE_VERSION =
  '2026-12-readable-questions';

const TRADE_REVIEW_FENCE = '```journalit-trade-review';

type BlockResult =
  | { status: 'unchanged' }
  | { status: 'skipped' }
  | { status: 'migrated'; lines: string[] };

type QuestionListEntry = Extract<
  TradeReviewConfigLine,
  { kind: 'questions' }
>['entry'];

function isEncodedEntry(entry: QuestionListEntry): boolean {
  return entry.format === 'inline' && entry.inlineValue !== '[]';
}

function readQuestionEntries(body: string[]): QuestionListEntry[] {
  return readTradeReviewConfigLines(body).flatMap((item) =>
    item.kind === 'questions' ? [item.entry] : []
  );
}

function readConfigSignature(body: string[]): string {
  const config: Record<string, unknown> = {
    ...parseTradeReviewWidgetConfig(body.join('\n')),
  };
  return JSON.stringify(
    Object.keys(config)
      .sort()
      .map((key) => [key, config[key]])
  );
}

function migrateBlockBody(body: string[]): BlockResult {
  const entries = readQuestionEntries(body);
  if (!entries.some(isEncodedEntry)) return { status: 'unchanged' };

  const questionsByKey: Partial<
    Record<TradeReviewQuestionConfigKey, TradeReviewQuestionConfig[]>
  > = {};
  for (const entry of entries) {
    if (
      entry.format !== 'inline' ||
      entry.key === TRADE_REVIEW_SHARED_QUESTIONS_KEY ||
      entry.questions === undefined ||
      questionsByKey[entry.key] !== undefined
    ) {
      return { status: 'skipped' };
    }
    questionsByKey[entry.key] = entry.questions;
  }

  const entryLines = new Set(entries.map((entry) => entry.start));
  const firstEntryLine = entries[0].start;
  const lines = body.flatMap((line, index) => {
    if (index === firstEntryLine) {
      return formatTradeReviewQuestionConfigLines(questionsByKey);
    }
    return entryLines.has(index) ? [] : [line];
  });
  return readConfigSignature(body) === readConfigSignature(lines)
    ? { status: 'migrated', lines }
    : { status: 'skipped' };
}

const FENCE_OPENER = /^ {0,3}(`{3,}|~{3,})(.*)$/;

function findFenceCloser(lines: string[], from: number, fence: string): number {
  const closer = new RegExp(`^ {0,3}${fence[0]}{${fence.length},}\\s*$`);
  return lines.findIndex(
    (candidate, candidateIndex) =>
      candidateIndex >= from && closer.test(candidate)
  );
}

export function migrateTradeReviewQuestionBlocks(content: string): {
  content: string;
  migrated: number;
  skipped: number;
} {
  const lines = content.split('\n');
  const output: string[] = [];
  let migrated = 0;
  let skipped = 0;
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    output.push(line);
    index += 1;
    const opener = FENCE_OPENER.exec(line);
    if (!opener || (opener[1][0] === '`' && opener[2].includes('`'))) continue;
    const end = findFenceCloser(lines, index, opener[1]);
    if (end < 0) {
      output.push(...lines.slice(index));
      break;
    }
    const body = lines.slice(index, end);
    if (line.trimEnd() !== TRADE_REVIEW_FENCE) {
      output.push(...body, lines[end]);
      index = end + 1;
      continue;
    }
    const result = migrateBlockBody(body);
    if (result.status === 'migrated') migrated += 1;
    if (result.status === 'skipped') skipped += 1;
    output.push(
      ...(result.status === 'migrated' ? result.lines : body),
      lines[end]
    );
    index = end + 1;
  }
  return { content: output.join('\n'), migrated, skipped };
}

export async function migrateTradeReviewQuestionStorage(app: App): Promise<{
  migratedNotes: number;
  skippedBlocks: number;
  failed: number;
}> {
  let migratedNotes = 0;
  let skippedBlocks = 0;
  let failed = 0;
  for (const file of app.vault.getMarkdownFiles()) {
    const sections = app.metadataCache.getFileCache(file)?.sections;
    if (sections && !sections.some((section) => section.type === 'code')) {
      continue;
    }
    try {
      const snapshot = await app.vault.cachedRead(file);
      if (!snapshot.includes(TRADE_REVIEW_FENCE)) continue;
      if (snapshot.includes('\r')) {
        skippedBlocks += 1;
        continue;
      }
      const preview = migrateTradeReviewQuestionBlocks(snapshot);
      if (preview.migrated === 0) {
        skippedBlocks += preview.skipped;
        continue;
      }
      let applied = { migrated: 0, skipped: 0 };
      await transformFileContent(app, file, (current) => {
        const result = migrateTradeReviewQuestionBlocks(current);
        applied = result;
        return result.content;
      });
      skippedBlocks += applied.skipped;
      if (applied.migrated > 0) migratedNotes += 1;
    } catch (error) {
      failed += 1;
      console.error(
        `[Journalit] Failed to migrate trade review questions in ${file.path}:`,
        error
      );
    }
  }
  return { migratedNotes, skippedBlocks, failed };
}
