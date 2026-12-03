import { stringifyYaml } from 'obsidian';
import {
  findFrontmatterProblem,
  frontmatterKeyLines,
  type FrontmatterKeyLines,
} from '../../../utils/frontmatterProblems';

export interface PropertyRepair {
  readonly name: string;
  readonly value?: string | number | boolean | null;
}

export interface PropertyRepairChange {
  readonly name: string;
  readonly before: string;
  readonly after: string;
}

export type PropertyRepairFailure =
  | 'readable'
  | 'missing_property'
  | 'still_invalid'
  | 'too_long';

export class PropertyRepairError extends Error {
  constructor(readonly reason: PropertyRepairFailure) {
    super(`Trade note property repair failed: ${reason}`);
    this.name = 'PropertyRepairError';
  }
}

const FRONTMATTER_BLOCK = /^(---\r?\n)([\s\S]*?)(\r?\n---(?:\r?\n|$))/;
const MAX_CHANGE_TEXT = 40000;
const BLOCK_SCALAR_HEADER = /^[|>][+-]?\d?[+-]?$/;

function occurrencesByName(
  lines: readonly string[]
): Map<string, FrontmatterKeyLines[]> {
  const result = new Map<string, FrontmatterKeyLines[]>();
  for (const key of frontmatterKeyLines(lines)) {
    const occurrences = result.get(key.name);
    if (occurrences) occurrences.push(key);
    else result.set(key.name, [key]);
  }
  return result;
}

function currentText(
  lines: readonly string[],
  at: FrontmatterKeyLines
): string {
  const first = lines[at.start];
  const head = first.slice(first.indexOf(':') + 1).trim();
  const rest = lines.slice(at.start + 1, at.end).map((line) => line.trim());
  const parts = BLOCK_SCALAR_HEADER.test(head) ? rest : [head, ...rest];
  return parts.join('\n').trim();
}

function replacementLines(
  lines: readonly string[],
  repair: PropertyRepair,
  occurrences: readonly FrontmatterKeyLines[]
): string[] {
  const last = occurrences[occurrences.length - 1];
  if (repair.value !== undefined) {
    return stringifyYaml({ [repair.name]: repair.value })
      .replace(/\n+$/, '')
      .split('\n');
  }
  if (occurrences.length > 1) return lines.slice(last.start, last.end);
  return stringifyYaml({ [repair.name]: currentText(lines, last) })
    .replace(/\n+$/, '')
    .split('\n');
}

export function repairTradeNoteProperties(
  content: string,
  repairs: readonly PropertyRepair[]
): { content: string; changes: PropertyRepairChange[] } {
  const match = FRONTMATTER_BLOCK.exec(content);
  if (!match || findFrontmatterProblem(content) === null) {
    throw new PropertyRepairError('readable');
  }
  const [whole, open, block, close] = match;
  const newline = block.includes('\r\n') ? '\r\n' : '\n';
  const lines = block.split(/\r?\n/);
  const located = occurrencesByName(lines);

  const changes: PropertyRepairChange[] = [];
  const replacements: { start: number; end: number; lines: string[] }[] = [];
  for (const repair of repairs) {
    const occurrences = located.get(repair.name);
    if (occurrences === undefined) {
      throw new PropertyRepairError('missing_property');
    }
    const next = replacementLines(lines, repair, occurrences);
    const before = occurrences
      .map((at) => lines.slice(at.start, at.end).join('\n'))
      .join('\n');
    const after = next.join('\n');
    if (before.length > MAX_CHANGE_TEXT || after.length > MAX_CHANGE_TEXT) {
      throw new PropertyRepairError('too_long');
    }
    changes.push({ name: repair.name, before, after });
    occurrences.forEach((at, index) =>
      replacements.push({
        start: at.start,
        end: at.end,
        lines: index === occurrences.length - 1 ? next : [],
      })
    );
  }

  const repaired = [...lines];
  for (const { start, end, lines: next } of replacements.sort(
    (a, b) => b.start - a.start
  )) {
    repaired.splice(start, end - start, ...next);
  }
  const next = `${open}${repaired.join(newline)}${close}${content.slice(whole.length)}`;
  if (findFrontmatterProblem(next) !== null) {
    throw new PropertyRepairError('still_invalid');
  }
  return { content: next, changes };
}

export function repairDuplicateProperties(content: string): string {
  const duplicateKeys = findFrontmatterProblem(content)?.duplicateKeys;
  if (!duplicateKeys) throw new PropertyRepairError('readable');
  return repairTradeNoteProperties(
    content,
    duplicateKeys.map((name) => ({ name }))
  ).content;
}
