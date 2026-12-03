import { setIcon, type App, type TFile } from 'obsidian';
import {
  mountBottomLeftNotification,
  removeBottomLeftNotification,
} from '../../../components/notifications/BottomLeftNotificationHost';
import {
  createDomButton,
  createDomIconButton,
} from '../../../components/ui/domControls';
import { t, tPlural } from '../../../lang/helpers';
import { saveOpenSourceEditors } from '../../../utils/fileMutation';
import {
  findFrontmatterProblem,
  type FrontmatterProblem,
} from '../../../utils/frontmatterProblems';
import { repairDuplicateProperties } from './repairTradeNoteProperties';

interface BrokenNote {
  readonly file: TFile;
  readonly problem: FrontmatterProblem;
  fixing: boolean;
  fixFailed: boolean;
}

const FIX_ALL_FOCUS_KEY = 'fix-all';
const CLOSE_FOCUS_KEY = 'close';
const broken = new Map<string, BrokenNote>();
const dismissed = new Set<string>();
let card: HTMLElement | null = null;
let cardApp: App | null = null;

const isFixable = (note: BrokenNote): boolean =>
  note.problem.duplicateKeys !== undefined &&
  note.problem.field !== undefined &&
  !note.fixFailed;

async function repairDuplicatePropertiesInNote(
  app: App,
  file: TFile
): Promise<void> {
  await saveOpenSourceEditors(app, file);
  await app.vault.process(file, (content) =>
    findFrontmatterProblem(content) === null
      ? content
      : repairDuplicateProperties(content)
  );
}

function problemSummary(note: BrokenNote): string {
  const { problem } = note;
  if (note.fixFailed) return t('agent.notice.trade-note-problems.fix-failed');
  if (problem.duplicateKeys !== undefined && problem.field !== undefined) {
    return t('agent.notice.trade-note-problems.duplicate', {
      field: problem.field,
    });
  }
  return problem.line === undefined
    ? t('agent.notice.trade-note-problems.unreadable')
    : t('agent.notice.trade-note-problems.unreadable-at', {
        line: String(problem.line),
      });
}

function problemDetail(note: BrokenNote): string {
  const { file, problem } = note;
  if (problem.duplicateKeys !== undefined && problem.field !== undefined) {
    return t('agent.notice.duplicate-trade-property', {
      note: file.basename,
      field: problem.field,
      line: String(problem.line),
    });
  }
  return problem.line !== undefined && problem.field
    ? t('agent.notice.unreadable-trade-note-at', {
        note: file.basename,
        line: String(problem.line),
        field: problem.field,
      })
    : t('agent.notice.unreadable-trade-note', { note: file.basename });
}

function openNote(app: App, file: TFile): void {
  void app.workspace.getLeaf(false).openFile(file);
}

async function fixNote(app: App, note: BrokenNote): Promise<void> {
  note.fixing = true;
  render();
  try {
    await repairDuplicatePropertiesInNote(app, note.file);
    broken.delete(note.file.path);
  } catch (error: unknown) {
    note.fixFailed = true;
    console.error(
      `Journalit: could not repair the duplicate "${note.problem.field}" property in "${note.file.path}"`,
      error
    );
  } finally {
    note.fixing = false;
    render();
  }
}

function fixAll(app: App): void {
  for (const note of [...broken.values()]) {
    if (isFixable(note) && !note.fixing) void fixNote(app, note);
  }
}

function dismiss(): void {
  for (const path of broken.keys()) dismissed.add(path);
  broken.clear();
  render();
}

function renderRow(app: App, list: HTMLElement, note: BrokenNote): void {
  const row = list.createEl('li', {
    cls: 'journalit-trade-note-problems__row',
    attr: { title: problemDetail(note) },
  });
  const text = row.createDiv({ cls: 'journalit-trade-note-problems__text' });
  text.createSpan({
    cls: 'journalit-trade-note-problems__name',
    text: note.file.basename,
  });
  text.createSpan({
    cls: 'journalit-trade-note-problems__problem',
    text: problemSummary(note),
  });
  const fixable = isFixable(note);
  const action = createDomButton(row, {
    text: fixable
      ? t('agent.notice.trade-note-problems.fix')
      : t('agent.notice.trade-note-problems.open'),
    variant: 'plain',
    size: 'small',
    cls: 'journalit-trade-note-problems__action',
    disabled: note.fixing,
    ariaLabel: fixable
      ? t('agent.notice.trade-note-problems.fix-aria', {
          note: note.file.basename,
        })
      : t('agent.notice.trade-note-problems.open-aria', {
          note: note.file.basename,
        }),
    onClick: () => {
      if (fixable) void fixNote(app, note);
      else openNote(app, note.file);
    },
  });
  action.dataset.focusKey = note.file.path;
}

function render(): void {
  const app = cardApp;
  if (app !== null) {
    for (const [path, note] of broken) {
      if (app.vault.getAbstractFileByPath(path) !== note.file) {
        broken.delete(path);
      }
    }
  }
  if (broken.size === 0 || app === null) {
    if (card) removeBottomLeftNotification(card);
    card = null;
    return;
  }
  if (!card || !card.isConnected) {
    card = mountBottomLeftNotification('journalit-trade-note-problems');
  }
  const focused = card.querySelector<HTMLElement>('[data-focus-key]:focus')
    ?.dataset.focusKey;
  card.replaceChildren();
  const notes = [...broken.values()].sort((a, b) =>
    a.file.basename.localeCompare(b.file.basename)
  );

  const header = card.createDiv({
    cls: 'journalit-trade-note-problems__header',
  });
  setIcon(
    header.createSpan({
      cls: 'journalit-trade-note-problems__icon',
      attr: { 'aria-hidden': 'true' },
    }),
    'alert-triangle'
  );
  header.createSpan({
    cls: 'journalit-trade-note-problems__title',
    text: tPlural('agent.notice.trade-note-problems.title', notes.length, {
      count: String(notes.length),
    }),
  });
  if (notes.filter(isFixable).length > 1) {
    const fixAllButton = createDomButton(header, {
      text: t('agent.notice.trade-note-problems.fix-all'),
      variant: 'plain',
      size: 'small',
      cls: 'journalit-trade-note-problems__action',
      disabled: notes.some((note) => note.fixing),
      onClick: () => fixAll(app),
    });
    fixAllButton.dataset.focusKey = FIX_ALL_FOCUS_KEY;
  }
  const close = createDomIconButton(header, {
    icon: 'x',
    ariaLabel: t('button.close'),
    cls: 'journalit-trade-note-problems__close',
    onClick: dismiss,
  });
  close.dataset.focusKey = CLOSE_FOCUS_KEY;

  const list = card.createEl('ul', {
    cls: 'journalit-trade-note-problems__list',
  });
  for (const note of notes) renderRow(app, list, note);
  if (focused !== undefined) restoreFocus(card, focused, close);
}

function restoreFocus(
  container: HTMLElement,
  key: string,
  fallback: HTMLElement
): void {
  const buttons = [
    ...container.querySelectorAll<HTMLButtonElement>('button[data-focus-key]'),
  ].filter((button) => !button.disabled);
  (
    buttons.find((button) => button.dataset.focusKey === key) ??
    buttons.find(
      (button) =>
        button.dataset.focusKey !== FIX_ALL_FOCUS_KEY &&
        button.dataset.focusKey !== CLOSE_FOCUS_KEY
    ) ??
    fallback
  ).focus();
}

export function showTradeNoteProblemNotice(
  app: App,
  file: TFile,
  problem: FrontmatterProblem
): void {
  if (dismissed.has(file.path)) return;
  const current = broken.get(file.path);
  if (
    current &&
    current.problem.line === problem.line &&
    current.problem.field === problem.field &&
    (current.problem.duplicateKeys === undefined) ===
      (problem.duplicateKeys === undefined)
  ) {
    return;
  }
  cardApp = app;
  broken.set(file.path, {
    file,
    problem,
    fixing: false,
    fixFailed: false,
  });
  render();
}

export function clearTradeNoteProblemNotice(path: string): void {
  dismissed.delete(path);
  if (broken.delete(path)) render();
}

export function cleanupTradeNoteProblemNotices(): void {
  broken.clear();
  dismissed.clear();
  render();
  cardApp = null;
}
