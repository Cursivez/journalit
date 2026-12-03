import { type App, TFile, TFolder, normalizePath } from 'obsidian';
import type JournalitPlugin from '../../main';
import {
  extractTitle,
  hasFrontmatterMarker,
  stripFrontmatter,
} from './markdownNote';

async function ensureFolderPath(app: App, path: string): Promise<void> {
  const segments = normalizePath(path).split('/').filter(Boolean);
  let current = '';
  for (const segment of segments) {
    current = current ? `${current}/${segment}` : segment;
    if (!app.vault.getAbstractFileByPath(current)) {
      await app.vault.createFolder(current);
    }
  }
}

export async function ensureFolder(
  app: App,
  path: string,
  entityLabel: string
): Promise<TFolder> {
  await ensureFolderPath(app, path);
  const folder = app.vault.getAbstractFileByPath(path);
  if (!(folder instanceof TFolder)) {
    throw new Error(`Unable to create ${entityLabel} folder: ${path}`);
  }
  return folder;
}

export function resolveJournalFolderPath(
  plugin: JournalitPlugin | null,
  ...segments: string[]
): string {
  const folderPathService = plugin?.serviceManager?.getFolderPathService?.();
  if (folderPathService) return folderPathService.getPath(...segments);
  const configured = plugin?.settings?.general?.journalFolderPath;
  const root =
    configured && configured.trim() ? configured.trim() : '!Journalit';
  return normalizePath([root, ...segments].join('/'));
}

function sanitizeFileName(value: string): string {
  return value
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ');
}

export function getUniqueNotePath(
  app: App,
  folderPath: string,
  name: string,
  fallbackBaseName: string
): string {
  const baseName = sanitizeFileName(name) || fallbackBaseName;
  let candidate = normalizePath(`${folderPath}/${baseName}.md`);
  let counter = 2;
  while (app.vault.getAbstractFileByPath(candidate)) {
    candidate = normalizePath(`${folderPath}/${baseName} ${counter}.md`);
    counter += 1;
  }
  return candidate;
}

export function getRenamedNotePath(
  app: App,
  currentPath: string,
  name: string
): string {
  const folderPath = currentPath.split('/').slice(0, -1).join('/');
  const desired = normalizePath(`${folderPath}/${sanitizeFileName(name)}.md`);
  const existing = app.vault.getAbstractFileByPath(desired);
  if (!existing || existing.path === currentPath) return desired;
  return currentPath;
}

export function isPathInFolder(path: string, folderPath: string): boolean {
  const normalized = normalizePath(path);
  const folder = normalizePath(folderPath);
  return normalized === folder || normalized.startsWith(`${folder}/`);
}

export function pathsIntersect(path: string, folderPath: string): boolean {
  const candidate = normalizePath(path).replace(/\/$/, '');
  const folder = normalizePath(folderPath).replace(/\/$/, '');
  return (
    candidate === folder ||
    candidate.startsWith(`${folder}/`) ||
    folder.startsWith(`${candidate}/`)
  );
}

export async function isMarkedNoteFile(
  app: App,
  file: TFile,
  markerKey: string
): Promise<boolean> {
  const normalized = normalizePath(file.path);
  if (!normalized.endsWith('.md')) return false;

  const cache = app.metadataCache.getFileCache(file);
  if (cache?.frontmatter?.[markerKey]) return true;

  const content = await app.vault.cachedRead(file);
  return hasFrontmatterMarker(content, markerKey);
}

interface MarkedNoteRecord<T> {
  file: TFile;
  entity: T;
}

interface MarkedNoteDiscovery<T> {
  records: MarkedNoteRecord<T>[];
  errors: Array<{ filePath: string; message: string }>;
  rejectedNames: string[];
}

export async function discoverMarkedNotes<T>(
  app: App,
  options: {
    folderPath: string;
    markerKey: string;
    entityLabel: string;
    parseFile: (file: TFile) => Promise<T>;
  }
): Promise<MarkedNoteDiscovery<T>> {
  const { folderPath, markerKey, entityLabel, parseFile } = options;
  const files = app.vault
    .getMarkdownFiles()
    .filter((file) => isPathInFolder(file.path, folderPath));

  const results = await Promise.all(
    files.map(async (file) => {
      try {
        if (!(await isMarkedNoteFile(app, file, markerKey))) {
          return { record: null, error: undefined };
        }
        return {
          record: { file, entity: await parseFile(file) },
          error: undefined,
        };
      } catch (error) {
        console.warn(
          `Failed to parse ${entityLabel} file ${file.path}:`,
          error
        );
        const rejectedName = await app.vault.cachedRead(file).then(
          (content) => extractTitle(stripFrontmatter(content)) || file.basename,
          () => file.basename
        );
        return {
          record: null,
          error: {
            filePath: file.path,
            message: error instanceof Error ? error.message : String(error),
          },
          rejectedName,
        };
      }
    })
  );

  return {
    records: results.flatMap(({ record }) => (record ? [record] : [])),
    errors: results.flatMap(({ error }) => (error ? [error] : [])),
    rejectedNames: results.flatMap(({ rejectedName }) =>
      rejectedName ? [rejectedName] : []
    ),
  };
}
