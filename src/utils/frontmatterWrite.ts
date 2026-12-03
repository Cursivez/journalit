import type { App, TFile } from 'obsidian';
import { saveOpenSourceEditors } from './fileMutation';
import {
  findFrontmatterProblem,
  noteBody,
  type FrontmatterProblem,
} from './frontmatterProblems';

export class FrontmatterWriteError extends Error {
  constructor(
    readonly path: string,
    readonly problem: FrontmatterProblem,
    readonly restored: boolean
  ) {
    super(
      `Journalit left the properties of "${path}" unreadable${problem.field ? ` at "${problem.field}"` : ''}; ${restored ? 'the previous content was restored' : 'the previous content was not restored'}.`
    );
    this.name = 'FrontmatterWriteError';
  }
}

export async function processFrontmatter(
  app: App,
  file: TFile,
  update: (frontmatter: Record<string, unknown>) => void
): Promise<void> {
  await saveOpenSourceEditors(app, file);
  const before = await app.vault.read(file);
  await app.fileManager.processFrontMatter(file, update);
  const after = await app.vault.read(file);
  if (after === before) return;
  const problem = findFrontmatterProblem(after);
  if (problem === null) return;
  let restored = false;
  if (canRestore(before, after)) {
    await app.vault.process(file, (current) => {
      if (current !== after) return current;
      restored = true;
      return before;
    });
  }
  const error = new FrontmatterWriteError(file.path, problem, restored);
  console.error(error.message);
  throw error;
}

function canRestore(before: string, after: string): boolean {
  return (
    findFrontmatterProblem(before) === null &&
    noteBody(before) === noteBody(after)
  );
}
