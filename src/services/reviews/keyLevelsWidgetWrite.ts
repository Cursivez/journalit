import {
  App,
  TFile,
  getFrontMatterInfo,
  parseYaml,
  stringifyYaml,
} from 'obsidian';
import { getSourceEditor } from '../../utils/fileMutation';
import type { KeyLevelsGroupKey } from './keyLevelGroups';
import {
  findKeyLevelsBlocks,
  isSameKeyLevelsSource,
  withKeyLevelsBlockGroups,
  type KeyLevelsBlock,
} from './keyLevelsWidgetBlocks';

export class KeyLevelsWidgetChangedError extends Error {
  constructor() {
    super('The Key Levels widget changed in the note.');
    this.name = 'KeyLevelsWidgetChangedError';
  }
}

export class KeyLevelsGroupNameTakenError extends Error {
  constructor(readonly groupName: string) {
    super('A Key Levels group with that name exists.');
    this.name = 'KeyLevelsGroupNameTakenError';
  }
}

export interface KeyLevelsWidgetWrite {
  readonly blockIndex: number;
  readonly source: string;
  readonly lists: (
    blocks: readonly KeyLevelsBlock[]
  ) => ReadonlyMap<number, readonly KeyLevelsGroupKey[]>;
  readonly frontmatter?: (
    frontmatter: Readonly<Record<string, unknown>>,
    blocks: readonly KeyLevelsBlock[]
  ) => Partial<Record<string, unknown>>;
}

interface TextEdit {
  from: number;
  to: number;
  text: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function frontmatterEdit(
  content: string,
  newline: string,
  updates: (
    frontmatter: Readonly<Record<string, unknown>>
  ) => Partial<Record<string, unknown>>
): TextEdit | null {
  const info = getFrontMatterInfo(content);
  if (!info.exists) throw new KeyLevelsWidgetChangedError();
  const parsed: unknown = parseYaml(info.frontmatter);
  if (!isRecord(parsed)) throw new KeyLevelsWidgetChangedError();
  const changes = updates(parsed);
  const keys = Object.keys(changes);
  if (keys.length === 0) return null;
  const next: Record<string, unknown> = { ...parsed };
  for (const key of keys) {
    const value = changes[key];
    if (value === undefined) delete next[key];
    else next[key] = value;
  }
  let yaml = stringifyYaml(next).replace(/\r?\n/g, newline);
  if (!content.startsWith('---', info.to)) {
    yaml = yaml.replace(/(\r?\n)+$/, '');
  } else if (!yaml.endsWith(newline)) {
    yaml += newline;
  }
  return { from: info.from, to: info.to, text: yaml };
}

export function planKeyLevelsWidgetWrite(
  content: string,
  write: KeyLevelsWidgetWrite
): TextEdit[] {
  const newline = content.includes('\r\n') ? '\r\n' : '\n';
  const lines = content.split(newline);
  const blocks = findKeyLevelsBlocks(lines);
  const own = blocks[write.blockIndex];
  if (!own || !isSameKeyLevelsSource(own.source, write.source)) {
    throw new KeyLevelsWidgetChangedError();
  }

  const lineOffsets: number[] = [];
  let offset = 0;
  for (const line of lines) {
    lineOffsets.push(offset);
    offset += line.length + newline.length;
  }

  const edits: TextEdit[] = [];
  for (const [index, groups] of write.lists(blocks)) {
    const block = blocks[index];
    const next = withKeyLevelsBlockGroups(lines, block, groups);
    const innerEnd = block.end + next.length - lines.length;
    const text = next
      .slice(block.start + 1, innerEnd)
      .map((line) => line + newline)
      .join('');
    const from = lineOffsets[block.start + 1];
    const to = lineOffsets[block.end];
    if (content.slice(from, to) !== text) edits.push({ from, to, text });
  }

  const { frontmatter } = write;
  const frontmatterChange = frontmatter
    ? frontmatterEdit(content, newline, (current) =>
        frontmatter(current, blocks)
      )
    : null;
  if (frontmatterChange) edits.push(frontmatterChange);
  return edits.sort((a, b) => a.from - b.from);
}

export function applyTextEdits(
  content: string,
  edits: readonly TextEdit[]
): string {
  let result = content;
  for (const edit of [...edits].sort((a, b) => b.from - a.from)) {
    result = result.slice(0, edit.from) + edit.text + result.slice(edit.to);
  }
  return result;
}

export async function writeKeyLevelsWidget(
  app: App,
  file: TFile,
  write: KeyLevelsWidgetWrite
): Promise<void> {
  const editorContext = getSourceEditor(app, file.path);
  if (editorContext) {
    const { editor } = editorContext;
    const edits = planKeyLevelsWidgetWrite(editor.getValue(), write);
    if (edits.length === 0) return;
    editor.transaction({
      changes: edits.map((edit) => ({
        from: editor.offsetToPos(edit.from),
        to: editor.offsetToPos(edit.to),
        text: edit.text,
      })),
    });
    return;
  }
  await app.vault.process(file, (content) =>
    applyTextEdits(content, planKeyLevelsWidgetWrite(content, write))
  );
}
