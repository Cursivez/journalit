import {
  DEFAULT_KEY_LEVELS_GROUPS,
  KEY_LEVELS_GROUPS_CONFIG_KEY,
  isDefaultKeyLevelsGroups,
  parseKeyLevelsGroupsConfig,
  serializeKeyLevelsGroupsConfig,
  type KeyLevelsGroupKey,
} from './keyLevelGroups';

const KEY_LEVELS_FENCE = /^```journalit-key-levels\s*$/;
const CLOSING_FENCE = /^```\s*$/;

export interface KeyLevelsBlock {
  readonly start: number;
  readonly end: number;
  readonly source: string;
  readonly groups: readonly KeyLevelsGroupKey[];
}

function configValue(line: string): string | null {
  const colonIndex = line.indexOf(':');
  if (colonIndex <= 0) return null;
  return line.substring(0, colonIndex).trim() === KEY_LEVELS_GROUPS_CONFIG_KEY
    ? line.substring(colonIndex + 1).trim()
    : null;
}

export function findKeyLevelsBlocks(
  lines: readonly string[]
): KeyLevelsBlock[] {
  const blocks: KeyLevelsBlock[] = [];
  for (let start = 0; start < lines.length; start++) {
    if (!KEY_LEVELS_FENCE.test(lines[start].trim())) continue;
    let end = start + 1;
    while (end < lines.length && !CLOSING_FENCE.test(lines[end].trim())) end++;
    if (end >= lines.length) break;
    const content = lines.slice(start + 1, end);
    let groups: KeyLevelsGroupKey[] | null = null;
    for (const line of content) {
      const value = configValue(line);
      if (value !== null) groups = parseKeyLevelsGroupsConfig(value);
    }
    blocks.push({
      start,
      end,
      source: content.join('\n'),
      groups: groups ?? [...DEFAULT_KEY_LEVELS_GROUPS],
    });
    start = end;
  }
  return blocks;
}

function comparableSource(source: string): string {
  return source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');
}

export function isSameKeyLevelsSource(a: string, b: string): boolean {
  return comparableSource(a) === comparableSource(b);
}

export function resolveKeyLevelsBlockIndex(
  blocks: readonly KeyLevelsBlock[],
  source: string,
  lineStart: number | undefined
): number | null {
  if (lineStart !== undefined) {
    const index = blocks.findIndex((block) => block.start === lineStart);
    if (index !== -1 && isSameKeyLevelsSource(blocks[index].source, source)) {
      return index;
    }
  }
  const matches = blocks.flatMap((block, index) =>
    isSameKeyLevelsSource(block.source, source) ? [index] : []
  );
  return matches.length === 1 ? matches[0] : null;
}

export function withKeyLevelsBlockGroups(
  lines: readonly string[],
  block: KeyLevelsBlock,
  groups: readonly KeyLevelsGroupKey[]
): string[] {
  const serialized = isDefaultKeyLevelsGroups(groups)
    ? undefined
    : serializeKeyLevelsGroupsConfig(groups);
  const next = [...lines];
  const configLines: number[] = [];
  for (let line = block.start + 1; line < block.end; line++) {
    if (configValue(next[line]) !== null) configLines.push(line);
  }
  for (const line of [...configLines].reverse()) next.splice(line, 1);
  if (serialized !== undefined) {
    next.splice(
      configLines[0] ?? block.start + 1,
      0,
      `${KEY_LEVELS_GROUPS_CONFIG_KEY}: ${serialized}`
    );
  }
  return next;
}

export interface ResolvedKeyLevelsBlock {
  readonly index: number | null;
  readonly blockCount: number;
}

export function resolveMountedKeyLevelsBlock(
  blocks: readonly KeyLevelsBlock[],
  codeblock: { readonly source: string; readonly lineStart?: number },
  previous: ResolvedKeyLevelsBlock | null
): number | null {
  if (!previous) {
    return resolveKeyLevelsBlockIndex(
      blocks,
      codeblock.source,
      codeblock.lineStart
    );
  }
  if (previous.index === null || previous.blockCount !== blocks.length) {
    return null;
  }
  return isSameKeyLevelsSource(blocks[previous.index].source, codeblock.source)
    ? previous.index
    : null;
}
