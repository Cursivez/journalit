import { t } from '../../../lang/helpers';
import { isLabelColor } from '../../../types/labelColor';
import { normalizeEntityKey } from '../../noteEntity/entityKey';
import type { MistakeService } from '../../mistake/MistakeService';
import type {
  Mistake,
  MistakeData,
  MistakePlanItem,
} from '../../mistake/types';
import { mistakeRevision } from '../../agent/configuration/mistakeConfiguration';
import {
  SetupLinkError,
  type SetupLinkCodec,
} from '../../agent/setups/setupLinks';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import { getSectionContent } from '../../noteEntity/markdownNote';
import {
  MISTAKE_NOTES_BOUNDS,
  MISTAKE_SECTION_NOTES,
} from '../../mistake/constants';
import {
  ActionExecution,
  type ActionDefinition,
  type ActionDefinitions,
  type ActionInput,
  type ActionPlanContext,
  type ActionSummary,
} from '../ActionTypes';

type UpdateInput = ActionInput<'mistake.update'>;
type UpdateFields = UpdateInput['fields'];
type ChangedField = ActionSummary<'mistake.update'>['changed_fields'][number];

const CHANGED_FIELD_ORDER: readonly ChangedField[] = [
  'status',
  'color',
  'tags',
  'plan_items',
  'notes',
  'linked_notes',
];

interface MistakeActionDependencies {
  readMistakes(): Promise<readonly Mistake[]>;
  mistakeService: Pick<MistakeService, 'updateMistake'>;
  links: Pick<SetupLinkCodec, 'resolve' | 'describe'>;
  getTagCatalog(): readonly string[];
}

function throwIfAborted(signal: AbortSignal): void {
  if (signal.aborted) throw signal.reason;
}

function sameList(left: readonly string[], right: readonly string[]): boolean {
  return (
    left.length === right.length &&
    left.every((value, index) => value === right[index])
  );
}

function planKey(
  items: ReadonlyArray<Pick<MistakePlanItem, 'label' | 'done'>>
) {
  return JSON.stringify(items.map((item) => [item.label, item.done]));
}

class MistakePlanner {
  constructor(private readonly deps: MistakeActionDependencies) {}

  async find(name: string, signal: AbortSignal): Promise<Mistake | undefined> {
    const key = normalizeEntityKey(name);
    const mistakes = await this.deps.readMistakes();
    throwIfAborted(signal);
    return mistakes.find((mistake) => normalizeEntityKey(mistake.name) === key);
  }

  tags(requested: readonly string[]): string[] {
    const catalog = this.deps.getTagCatalog();
    return requested.map((tag) => {
      const match = catalog.find(
        (candidate) => candidate.toLowerCase() === tag.toLowerCase()
      );
      if (match === undefined)
        throw new ActionPlanError('not_found', 'fields.tags');
      return match;
    });
  }

  async links(
    fields: UpdateFields,
    current: Mistake,
    signal: AbortSignal
  ): Promise<string[] | undefined> {
    if (fields.linked_notes === undefined) return undefined;
    try {
      return await this.deps.links.resolve(
        fields.linked_notes,
        current,
        current.filePath,
        'fields.linked_notes',
        signal
      );
    } catch (error) {
      throwIfAborted(signal);
      if (error instanceof SetupLinkError)
        throw new ActionPlanError(error.code, error.field);
      throw error;
    }
  }

  describeLinks(mistake: Mistake, signal: AbortSignal) {
    return this.deps.links.describe(mistake, signal);
  }

  get service() {
    return this.deps.mistakeService;
  }
}

async function mistakePatch(
  planner: MistakePlanner,
  current: Mistake,
  fields: UpdateFields,
  signal: AbortSignal
): Promise<{ patch: Partial<MistakeData>; changed: ChangedField[] }> {
  const patch: Partial<MistakeData> = {};
  const changed = new Set<ChangedField>();
  if (fields.status !== undefined && fields.status !== current.status) {
    patch.status = fields.status;
    changed.add('status');
  }
  if (fields.color !== undefined) {
    if (fields.color !== null && !isLabelColor(fields.color))
      throw new ActionPlanError('invalid_request', 'fields.color');
    if (
      (fields.color ?? '').toLowerCase() !== (current.color ?? '').toLowerCase()
    ) {
      patch.color = fields.color;
      changed.add('color');
    }
  }
  if (fields.tags !== undefined) {
    const next = planner.tags(fields.tags);
    if (!sameList(next, current.tags)) {
      patch.tags = next;
      changed.add('tags');
    }
  }
  if (
    fields.plan_items !== undefined &&
    planKey(fields.plan_items) !== planKey(current.planItems)
  ) {
    patch.planItems = fields.plan_items.map((item, index) => ({
      id: `plan_${index}`,
      label: item.label,
      done: item.done,
      order: index,
    }));
    changed.add('plan_items');
  }
  if (fields.notes !== undefined) {
    const next = fields.notes.trim();
    if (!mistakeNotesRoundTrip(next))
      throw new ActionPlanError('invalid_request', 'fields.notes');
    if (next !== current.notesMarkdown) {
      patch.notesMarkdown = next;
      changed.add('notes');
    }
  }
  const linkedNotes = await planner.links(fields, current, signal);
  if (
    linkedNotes !== undefined &&
    !sameList(linkedNotes, current.linkedNotes)
  ) {
    patch.linkedNotes = linkedNotes;
    changed.add('linked_notes');
  }
  return {
    patch,
    changed: CHANGED_FIELD_ORDER.filter((field) => changed.has(field)),
  };
}

function withPatch(mistake: Mistake, patch: Partial<MistakeData>): Mistake {
  const { color, notesMarkdown, ...rest } = patch;
  return {
    ...mistake,
    ...rest,
    ...(color === undefined ? {} : { color: color ?? undefined }),
    ...(notesMarkdown === undefined ? {} : { notesMarkdown }),
  };
}

async function previousFields(
  previous: Mistake,
  changed: readonly ChangedField[],
  describeLinks: (mistake: Mistake) => Promise<UpdateFields['linked_notes']>
): Promise<UpdateFields> {
  const fields: UpdateFields = {};
  const linkedNotes = changed.includes('linked_notes')
    ? await describeLinks(previous)
    : undefined;
  for (const field of changed) {
    switch (field) {
      case 'status':
        fields.status = previous.status;
        break;
      case 'color':
        fields.color = previous.color ?? null;
        break;
      case 'tags':
        fields.tags = [...previous.tags];
        break;
      case 'plan_items':
        fields.plan_items = previous.planItems.map((item) => ({
          label: item.label,
          done: item.done,
        }));
        break;
      case 'notes':
        fields.notes = previous.notesMarkdown;
        break;
      case 'linked_notes':
        fields.linked_notes = linkedNotes;
        break;
    }
  }
  return fields;
}

async function restoringMistakeUpdate(
  planner: MistakePlanner,
  capture: {
    name: string;
    previous: Mistake;
    updated: Mistake;
    revision: string;
    changed: readonly ChangedField[];
    signal: AbortSignal;
  }
): Promise<UpdateInput | null> {
  const { previous, updated, revision, changed, signal } = capture;
  try {
    const fields = await previousFields(previous, changed, (mistake) =>
      planner.describeLinks(mistake, signal)
    );
    if (Object.keys(fields).length === 0) return null;
    const restored = withPatch(
      updated,
      (await mistakePatch(planner, updated, fields, signal)).patch
    );
    const [restoredRevision, expected] = await Promise.all([
      mistakeRevision(restored),
      mistakeRevision(previous),
    ]);
    return restoredRevision === expected
      ? { name: capture.name, expected_revision: revision, fields }
      : null;
  } catch (error) {
    if (!(error instanceof ActionPlanError) && !signal.aborted) {
      console.warn('[Journalit] Could not capture a mistake change:', error);
    }
    return null;
  }
}

function updateAction(
  planner: MistakePlanner
): ActionDefinition<'mistake.update'> {
  return {
    async plan(input, { signal, origin }: ActionPlanContext) {
      throwIfAborted(signal);
      const current = await planner.find(input.name, signal);
      if (!current) throw new ActionPlanError('not_found', 'name');
      const base = await mistakeRevision(current);
      if (base !== input.expected_revision)
        throw new ActionPlanError('conflict', 'expected_revision');
      const { patch, changed: changedFields } = await mistakePatch(
        planner,
        current,
        input.fields,
        signal
      );
      return {
        target: `mistake:${normalizeEntityKey(current.name)}`,
        writes: [`note:${current.filePath}`],
        summary: {
          name: current.name,
          base_revision: base,
          changed_fields: changedFields,
        },
        affectedNotes: changedFields.length === 0 ? 0 : 1,
        display: {
          target: t('actions.mistake.target', { name: current.name }),
          changes:
            changedFields.length === 0
              ? []
              : [
                  t('actions.mistake.update', {
                    fields: changedFields
                      .map((field) => t(`actions.mistake.field.${field}`))
                      .join(', '),
                  }),
                ],
        },
        execute: async (executionSignal) => {
          throwIfAborted(executionSignal);
          const latest = await planner.find(current.name, executionSignal);
          if (!latest) throw new ActionExecutionError('not_found', false);
          if (changedFields.length === 0) {
            if ((await mistakeRevision(latest)) !== base)
              throw new ActionExecutionError('conflict', false);
            return new ActionExecution(
              { name: latest.name, revision: base },
              { restoreInput: 'unchanged' }
            );
          }
          let previous: Mistake = latest;
          const updated = await planner.service.updateMistake(
            latest.id,
            structuredClone(patch),
            {
              expect: async (stored) => {
                if ((await mistakeRevision(stored)) !== base)
                  throw new ActionExecutionError('conflict', false);
                previous = stored;
              },
            }
          );
          const revision = await mistakeRevision(updated);
          const result = { name: updated.name, revision };
          if (origin !== 'agent') {
            return new ActionExecution(result, { restoreInput: null });
          }
          return new ActionExecution(result, {
            restoreInput: await restoringMistakeUpdate(planner, {
              name: updated.name,
              previous,
              updated,
              revision,
              changed: changedFields,
              signal: executionSignal,
            }),
          });
        },
      };
    },
  };
}

export function createMistakeActions(
  deps: MistakeActionDependencies
): Pick<ActionDefinitions, 'mistake.update'> {
  return { 'mistake.update': updateAction(new MistakePlanner(deps)) };
}

function mistakeNotesRoundTrip(notes: string): boolean {
  return (
    getSectionContent(
      `## ${MISTAKE_SECTION_NOTES}\n\n${notes}\n`,
      MISTAKE_SECTION_NOTES,
      MISTAKE_NOTES_BOUNDS
    ) === notes
  );
}
