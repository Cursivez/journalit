import { parseYaml } from 'obsidian';

export interface FrontmatterProblem {
  line?: number;
  field?: string;
  duplicateKeys?: readonly string[];
}

export interface FrontmatterKeyLines {
  readonly name: string;
  readonly start: number;
  readonly end: number;
}

const FRONTMATTER_BLOCK = /^---\r?\n(?:([\s\S]*?)\r?\n)?---(?:\r?\n|$)/;
const TOP_LEVEL_KEY = /^([^\s#:-][^:]*?)\s*:(?:\s|$)/;

function frontmatterKeyName(line: string): string | undefined {
  const key = TOP_LEVEL_KEY.exec(line)?.[1]?.trim();
  return key === undefined ? undefined : key.replace(/^["']|["']$/g, '');
}

export function frontmatterKeyLines(
  lines: readonly string[]
): FrontmatterKeyLines[] {
  const keys: { name: string; start: number }[] = [];
  lines.forEach((line, index) => {
    const name = frontmatterKeyName(line);
    if (name !== undefined) keys.push({ name, start: index });
  });
  return keys.map((key, index) => ({
    ...key,
    end: keys[index + 1]?.start ?? lines.length,
  }));
}

function errorLine(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const linePos: unknown = Reflect.get(error, 'linePos');
  if (!Array.isArray(linePos)) return undefined;
  const start: unknown = linePos[0];
  if (typeof start !== 'object' || start === null) return undefined;
  const line: unknown = Reflect.get(start, 'line');
  return typeof line === 'number' && Number.isInteger(line) && line > 0
    ? line
    : undefined;
}

function fieldAtLine(yamlLines: readonly string[], line: number): string {
  for (let index = Math.min(line, yamlLines.length) - 1; index >= 0; index--) {
    const key = frontmatterKeyName(yamlLines[index]);
    if (key) return key;
  }
  return '';
}

function parsesAsProperties(block: string): boolean {
  try {
    const parsed: unknown = parseYaml(block);
    return (
      parsed === null ||
      parsed === undefined ||
      (typeof parsed === 'object' && !Array.isArray(parsed))
    );
  } catch {
    return false;
  }
}

function withoutEarlierDuplicates(
  lines: readonly string[],
  names: ReadonlySet<string>
): string[] {
  const keys = frontmatterKeyLines(lines);
  const last = new Map<string, number>();
  keys.forEach((key) => last.set(key.name, key.start));
  const dropped = new Set<number>();
  for (const key of keys) {
    if (!names.has(key.name) || last.get(key.name) === key.start) continue;
    for (let index = key.start; index < key.end; index++) dropped.add(index);
  }
  return lines.filter((_, index) => !dropped.has(index));
}

function findDuplicateKeyProblem(
  block: string
): FrontmatterProblem | undefined {
  const lines = block.split(/\r?\n/);
  const seen = new Set<string>();
  const duplicates: { name: string; start: number }[] = [];
  for (const key of frontmatterKeyLines(lines)) {
    if (seen.has(key.name)) duplicates.push(key);
    else seen.add(key.name);
  }
  if (duplicates.length === 0) return undefined;
  const names = new Set(duplicates.map((key) => key.name));
  if (!parsesAsProperties(withoutEarlierDuplicates(lines, names).join('\n'))) {
    return undefined;
  }
  return {
    line: duplicates[0].start + 2,
    field: duplicates[0].name,
    duplicateKeys: [...names],
  };
}

export function findFrontmatterProblem(
  content: string
): FrontmatterProblem | null {
  const match = FRONTMATTER_BLOCK.exec(content);
  if (!match) return null;
  const block = match[1] ?? '';
  let parsed: unknown;
  try {
    parsed = parseYaml(block);
  } catch (error) {
    const duplicate = findDuplicateKeyProblem(block);
    if (duplicate) return duplicate;
    const yamlLine = errorLine(error);
    if (yamlLine === undefined) return {};
    const field = fieldAtLine(block.split(/\r?\n/), yamlLine);
    return { line: yamlLine + 1, ...(field ? { field } : {}) };
  }
  if (parsed === null || parsed === undefined) return null;
  return typeof parsed === 'object' && !Array.isArray(parsed) ? null : {};
}

export function noteBody(content: string): string {
  return content.replace(FRONTMATTER_BLOCK, '');
}
