import type { App, TFile } from 'obsidian';
import { readFileContentFromDisk } from '../../../utils/dataRefresh';
import {
  findFrontmatterProblem,
  type FrontmatterProblem,
} from '../../../utils/frontmatterProblems';
import {
  clearTradeNoteProblemNotice,
  showTradeNoteProblemNotice,
} from './tradeNoteProblemNotice';
import type { AgentWarning } from '../protocol/generated/query_trades.result.generated';

const reportedVersions = new Set<string>();

export function reportUnreadableTradeNote(
  app: App,
  file: TFile,
  problem: FrontmatterProblem
): void {
  const version = `${file.path}\u0000${file.stat.mtime}\u0000${file.stat.size}`;
  if (reportedVersions.has(version)) return;
  reportedVersions.add(version);
  const location =
    problem.line === undefined
      ? ''
      : ` at line ${problem.line}${problem.field ? ` ("${problem.field}")` : ''}`;
  console.warn(
    `Journalit: skipping trade note "${file.path}" for agent tools: its properties are not valid YAML${location}.`
  );
  showTradeNoteProblemNotice(app, file, problem);
}

export async function findUnreadableTradeNote(
  app: App,
  file: TFile,
  frontmatter: Readonly<Record<string, unknown>>
): Promise<FrontmatterProblem | null> {
  if (Object.keys(frontmatter).length > 0) {
    clearTradeNoteProblemNotice(file.path);
    return null;
  }
  return findUnreadableTradeNoteInContent(
    file,
    frontmatter,
    await readFileContentFromDisk(app, file)
  );
}

export function findUnreadableTradeNoteInContent(
  file: TFile,
  frontmatter: Readonly<Record<string, unknown>>,
  content: string
): FrontmatterProblem | null {
  const problem =
    Object.keys(frontmatter).length > 0
      ? null
      : findFrontmatterProblem(content);
  if (!problem) clearTradeNoteProblemNotice(file.path);
  return problem;
}

export interface UnreadableTradeNote extends FrontmatterProblem {
  readonly path: string;
}

export type UnreadableTradeNoteKind = 'core' | 'missed';

const MAX_WARNINGS = 50;
const MAX_WARNING_TEXT = 500;
const MAX_WARNING_PATH = 1024;
const MAX_WARNING_FIELD = 200;

function clampWarningText(text: string): string {
  return text.length <= MAX_WARNING_TEXT
    ? text
    : `${text.slice(0, MAX_WARNING_TEXT - 1)}\u2026`;
}

function noteName(path: string): string {
  const name = path.slice(path.lastIndexOf('/') + 1);
  return name.endsWith('.md') ? name.slice(0, -3) : name;
}

function unreadableTradeNoteWarning(note: UnreadableTradeNote): AgentWarning {
  const name = noteName(note.path);
  const field =
    note.field !== undefined && note.field.length <= MAX_WARNING_FIELD
      ? note.field
      : undefined;
  const where =
    note.line === undefined
      ? ''
      : field === undefined
        ? ` at line ${note.line}`
        : ` at line ${note.line} (${field})`;
  const hint =
    note.duplicateKeys !== undefined && field !== undefined
      ? `The ${field} property appears more than once${note.line === undefined ? '' : ` (line ${note.line})`}. Offer the user to repair it with apply_changes action trade.repair_properties, input {"path": <this path>, "properties": [{"name": ${JSON.stringify(field)}}]}: it keeps the last value and removes the earlier lines. Pass "value" to keep a different value.`
      : field === undefined
        ? 'Ask the user to open this note in Obsidian and fix its properties. trade.repair_properties can rewrite a property once you know which one is broken.'
        : `The ${field} property has invalid YAML${note.line === undefined ? '' : ` at line ${note.line}`}. Offer the user to repair it with apply_changes action trade.repair_properties, input {"path": <this path>, "properties": [{"name": ${JSON.stringify(field)}}]}: it keeps the current text as a quoted string, so the trade reads again.`;
  return {
    code: 'unreadable_trade_note',
    path: note.path,
    ...(note.line === undefined ? {} : { line: note.line }),
    ...(field === undefined ? {} : { field }),
    message: clampWarningText(
      `Trade note "${name}" is left out: its properties are not valid YAML${where}.`
    ),
    hint: clampWarningText(hint),
  };
}

export class UnreadableTradeNoteTracker {
  private scans = 0;
  private readonly notes = new Map<
    UnreadableTradeNoteKind,
    readonly UnreadableTradeNote[]
  >();

  record(
    kind: UnreadableTradeNoteKind,
    notes: readonly UnreadableTradeNote[]
  ): void {
    this.scans += 1;
    this.notes.set(kind, notes);
  }

  mark(): number {
    return this.scans;
  }

  current(): readonly UnreadableTradeNote[] {
    const byPath = new Map<string, UnreadableTradeNote>();
    for (const notes of this.notes.values()) {
      for (const note of notes) byPath.set(note.path, note);
    }
    return [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path));
  }

  warningsSince(mark: number): readonly AgentWarning[] {
    if (this.scans === mark) return [];
    return this.current()
      .filter((note) => note.path.length <= MAX_WARNING_PATH)
      .slice(0, MAX_WARNINGS)
      .map(unreadableTradeNoteWarning);
  }
}
