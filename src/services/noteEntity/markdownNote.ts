import { parseYaml, type TFile } from 'obsidian';

const FRONTMATTER_BLOCK_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---/;
const FRONTMATTER_TAGS_KEY_PATTERN = /^(?:tags|'tags'|"tags")\s*:/;

interface MarkdownSection {
  heading: string;
  level: number;
  startLine: number;
  contentStartLine: number;
  endLine: number;
}

export function matchFrontmatterBlock(
  content: string
): RegExpMatchArray | null {
  return content.match(FRONTMATTER_BLOCK_PATTERN);
}

function markerLinePattern(markerKey: string): RegExp {
  return new RegExp(`^${markerKey}:\\s*true\\s*$`, 'm');
}

function markerKeyPattern(markerKey: string): RegExp {
  return new RegExp(`^${markerKey}\\s*:`);
}

export function hasFrontmatterMarker(
  content: string,
  markerKey: string
): boolean {
  const match = matchFrontmatterBlock(content);
  return Boolean(match?.[1].match(markerLinePattern(markerKey)));
}

export function stripFrontmatter(content: string): string {
  const match = matchFrontmatterBlock(content);
  return match
    ? content
        .slice(match[0].length)
        .replace(/^\r?\n?/, '')
        .trim()
    : content.trim();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function parseFrontmatterMapping(
  content: string,
  entityLabel: string
): Record<string, unknown> {
  const match = matchFrontmatterBlock(content);
  if (!match) return {};

  const parsed: unknown = parseYaml(match[1]);
  if (!isRecord(parsed)) {
    throw new Error(
      `Invalid ${entityLabel} frontmatter: expected a YAML mapping`
    );
  }
  return parsed;
}

interface FlowCollectionScan {
  endIndex?: number;
  nodeProperties: string[];
}

function scanFlowCollection(
  lines: string[],
  keyLineIndex: number
): FlowCollectionScan {
  let squareDepth = 0;
  let curlyDepth = 0;
  let quote: 'single' | 'double' | undefined;
  let collectionStarted = false;
  const nodeProperties: string[] = [];
  const keyValueStartIndex = lines[keyLineIndex].indexOf(':') + 1;

  for (let lineIndex = keyLineIndex; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex];
    const startIndex = lineIndex === keyLineIndex ? keyValueStartIndex : 0;

    for (let index = startIndex; index < line.length; index += 1) {
      const character = line[index];
      if (!collectionStarted) {
        if (/\s/.test(character)) continue;
        if (character === '#') break;
        if (character === '&' || character === '!') {
          const propertyStart = index;
          while (index + 1 < line.length && !/\s/.test(line[index + 1])) {
            index += 1;
          }
          nodeProperties.push(line.slice(propertyStart, index + 1));
          continue;
        }
        if (character !== '[' && character !== '{') {
          return { nodeProperties };
        }
      }
      if (quote === 'single') {
        if (character === "'") {
          if (line[index + 1] === "'") index += 1;
          else quote = undefined;
        }
        continue;
      }
      if (quote === 'double') {
        if (character === '\\') index += 1;
        else if (character === '"') quote = undefined;
        continue;
      }
      if (character === '#') break;
      if (character === "'") {
        quote = 'single';
        continue;
      }
      if (character === '"') {
        quote = 'double';
        continue;
      }
      if (character === '[') {
        squareDepth += 1;
        collectionStarted = true;
      } else if (character === ']') {
        squareDepth -= 1;
      } else if (character === '{') {
        curlyDepth += 1;
        collectionStarted = true;
      } else if (character === '}') {
        curlyDepth -= 1;
      }

      if (collectionStarted && squareDepth === 0 && curlyDepth === 0) {
        return { endIndex: lineIndex, nodeProperties };
      }
    }
  }

  return { nodeProperties };
}

export function mergeFrontmatter(
  content: string,
  body: string,
  options: { markerKey: string; tags?: string[] }
): string {
  const { markerKey, tags } = options;
  const keyPattern = markerKeyPattern(markerKey);
  const match = matchFrontmatterBlock(content);
  let frontmatterLines = match ? match[1].split(/\r?\n/) : [];
  const markerIndexes = frontmatterLines.flatMap((line, index) =>
    keyPattern.test(line) ? [index] : []
  );

  if (markerIndexes.length === 0) {
    frontmatterLines.push(`${markerKey}: true`);
  } else {
    frontmatterLines[markerIndexes[0]] = `${markerKey}: true`;
    for (const index of markerIndexes.slice(1).reverse()) {
      frontmatterLines.splice(index, 1);
    }
  }

  if (tags !== undefined) {
    const linesWithoutTags: string[] = [];
    let firstTagPosition: number | undefined;
    let firstTagNodeProperties: string[] | undefined;
    for (let index = 0; index < frontmatterLines.length; index += 1) {
      if (!FRONTMATTER_TAGS_KEY_PATTERN.test(frontmatterLines[index])) {
        linesWithoutTags.push(frontmatterLines[index]);
        continue;
      }

      firstTagPosition ??= linesWithoutTags.length;
      const flowCollection = scanFlowCollection(frontmatterLines, index);
      firstTagNodeProperties ??= flowCollection.nodeProperties;
      if (flowCollection.endIndex !== undefined) {
        index = flowCollection.endIndex;
      } else {
        while (
          index + 1 < frontmatterLines.length &&
          /^(?:\s+|-\s)/.test(frontmatterLines[index + 1])
        ) {
          index += 1;
        }
      }
    }

    const nodeProperties = firstTagNodeProperties?.join(' ');
    const serializedTags = `tags: ${nodeProperties ? `${nodeProperties} ` : ''}${JSON.stringify(tags)}`;
    const markerIndex = linesWithoutTags.findIndex((line) =>
      keyPattern.test(line)
    );
    linesWithoutTags.splice(
      firstTagPosition ?? markerIndex + 1,
      0,
      serializedTags
    );
    frontmatterLines = linesWithoutTags;
  }

  return ['---', ...frontmatterLines, '---', '', body.trim(), ''].join('\n');
}

export function extractTitle(body: string): string | null {
  const line = body.split(/\r?\n/).find((current) => /^#\s+/.test(current));
  return line ? line.replace(/^#\s+/, '').trim() : null;
}

export function replaceTitle(body: string, name: string): string {
  const lines = body.split(/\r?\n/);
  const index = lines.findIndex((line) => /^#\s+/.test(line));
  if (index >= 0) {
    lines[index] = `# ${name}`;
    return lines.join('\n');
  }
  return [`# ${name}`, '', body].join('\n');
}

export function ensureWarningAfterTitle(
  body: string,
  warning: string,
  detectSubstring: string
): string {
  return body.includes(detectSubstring)
    ? body
    : body.replace(/^#\s+.*$/m, (title) => `${title}\n\n${warning}`);
}

function findSections(body: string): MarkdownSection[] {
  const lines = body.split(/\r?\n/);
  const sections: MarkdownSection[] = [];
  lines.forEach((line, index) => {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (!match) return;
    sections.push({
      heading: match[2].trim(),
      level: match[1].length,
      startLine: index,
      contentStartLine: index + 1,
      endLine: lines.length,
    });
  });
  sections.forEach((section, index) => {
    const next = sections
      .slice(index + 1)
      .find((candidate) => candidate.level <= section.level);
    section.endLine = next?.startLine ?? lines.length;
  });
  return sections;
}

export interface SectionBounds {
  structuralHeadings?: readonly string[];
}

function findLevelTwoSection(
  body: string,
  heading: string,
  bounds?: SectionBounds
): MarkdownSection | undefined {
  const sections = findSections(body);
  const index = sections.findIndex(
    (candidate) =>
      candidate.level === 2 &&
      candidate.heading.toLowerCase() === heading.toLowerCase()
  );
  if (index < 0) return undefined;
  const section = sections[index];
  if (!bounds?.structuralHeadings) return section;
  const structural = new Set(
    bounds.structuralHeadings.map((name) => name.toLowerCase())
  );
  const next = sections
    .slice(index + 1)
    .find(
      (candidate) =>
        candidate.level <= 2 && structural.has(candidate.heading.toLowerCase())
    );
  return { ...section, endLine: next?.startLine ?? body.split(/\r?\n/).length };
}

export function getSectionContent(
  body: string,
  heading: string,
  bounds?: SectionBounds
): string {
  const section = findLevelTwoSection(body, heading, bounds);
  if (!section) return '';
  return body
    .split(/\r?\n/)
    .slice(section.contentStartLine, section.endLine)
    .join('\n')
    .trim();
}

export function replaceSection(
  body: string,
  heading: string,
  content: string,
  bounds?: SectionBounds
): string {
  const lines = body.split(/\r?\n/);
  const section = findLevelTwoSection(body, heading, bounds);
  const trimmed = content.trim();
  const replacement = [`## ${heading}`, '', ...(trimmed ? [trimmed] : [])];
  if (!section) return [...lines, '', ...replacement].join('\n');
  if (trimmed && section.endLine < lines.length) replacement.push('');
  lines.splice(
    section.startLine,
    section.endLine - section.startLine,
    ...replacement
  );
  return lines.join('\n');
}

export function parseKeyValueList(content: string): Record<string, string> {
  const details: Record<string, string> = {};
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*-\s*([^:]+):\s*(.*)$/);
    if (match) details[match[1].trim().toLowerCase()] = match[2].trim();
  }
  return details;
}

interface KeyValueUpdate {
  key: string;
  value?: string;
}

export function mergeKeyValueList(
  content: string,
  updates: KeyValueUpdate[]
): string {
  const updatesByKey = new Map(
    updates.map((update) => [update.key.toLowerCase(), update])
  );
  const applied = new Set<string>();
  const lines = content.split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^\s*-\s*([^:]+):\s*(.*)$/);
    if (!match) return [line];
    const key = match[1].trim().toLowerCase();
    const update = updatesByKey.get(key);
    if (!update) return [line];
    applied.add(key);
    return update.value ? [`- ${update.key}: ${update.value}`] : [];
  });

  for (const update of updates) {
    const key = update.key.toLowerCase();
    if (!applied.has(key) && update.value) {
      lines.push(`- ${update.key}: ${update.value}`);
    }
  }

  return lines.join('\n').trim();
}

export function parseWikiLinks(content: string): string[] {
  return [...content.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?]]/g)].map(
    (match) => match[1]
  );
}

export function serializeWikiLinkLines(paths: readonly string[]): string[] {
  return paths.map((path) => `- [[${path.replace(/\.md$/i, '')}]]`);
}

export function serializeStringList(values: string[] | undefined): string {
  return values && values.length > 0 ? JSON.stringify(values) : '';
}

export function parseStringList(value: unknown): string[] {
  if (typeof value !== 'string') return [];

  if (value.trimStart().startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (!Array.isArray(parsed)) return [];
      return parsed.flatMap((item) => {
        if (typeof item !== 'string') return [];
        const trimmed = item.trim();
        return trimmed ? [trimmed] : [];
      });
    } catch {
      return [];
    }
  }

  return value.split(',').flatMap((item) => {
    const trimmed = item.trim();
    return trimmed ? [trimmed] : [];
  });
}

function formatDateTimeForDisplay(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
}

export function getNoteTimestamps(file: TFile): {
  createdAt: string;
  updatedAt: string;
} {
  const stat = file.stat as { ctime?: number; mtime?: number } | undefined;
  return {
    createdAt: formatDateTimeForDisplay(new Date(stat?.ctime ?? Date.now())),
    updatedAt: formatDateTimeForDisplay(new Date(stat?.mtime ?? Date.now())),
  };
}
