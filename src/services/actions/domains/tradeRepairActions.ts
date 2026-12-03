import { parseYaml, TFile, type App } from 'obsidian';
import type { AgentTradeIdentityService } from '../../agent/identity/AgentTradeIdentityService';
import {
  PropertyRepairError,
  repairTradeNoteProperties,
} from '../../agent/identity/repairTradeNoteProperties';
import type { UnreadableTradeNoteTracker } from '../../agent/identity/unreadableTradeNotes';
import { MISSED_TRADE_AGENT_ID_KEY } from '../../agent/identity/missedTradeIdentityStore';
import { readFileContentFromDisk } from '../../../utils/dataRefresh';
import { saveOpenSourceEditors } from '../../../utils/fileMutation';
import { isStrictTradeId } from '../../../utils/tradeIdentity';
import { t } from '../../../lang/helpers';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type {
  ActionDefinition,
  ActionInput,
  ActionPlan,
  ActionPlanContext,
  ActionResult,
} from '../ActionTypes';
import { throwIfAborted } from './tradeActionSupport';

interface TradeRepairDependencies {
  app: App;
  tradeIdentityService: Pick<
    AgentTradeIdentityService,
    'listTradeIdentitiesStrict'
  >;
  unreadableNotes: Pick<UnreadableTradeNoteTracker, 'current'>;
}

class ContentChangedError extends Error {}

function repairedTradeId(content: string): string | undefined {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(content)?.[1];
  const parsed: unknown = block === undefined ? null : parseYaml(block);
  if (typeof parsed !== 'object' || parsed === null) return undefined;
  const id: unknown =
    Reflect.get(parsed, 'tradeId') ??
    Reflect.get(parsed, MISSED_TRADE_AGENT_ID_KEY);
  return isStrictTradeId(id) ? id : undefined;
}

class TradeRepairPropertiesAction implements ActionDefinition<'trade.repair_properties'> {
  constructor(private readonly deps: TradeRepairDependencies) {}

  async plan(
    input: ActionInput<'trade.repair_properties'>,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.repair_properties'>> {
    const { signal } = context;
    throwIfAborted(signal);
    await this.deps.tradeIdentityService.listTradeIdentitiesStrict();
    throwIfAborted(signal);
    const file = this.deps.app.vault.getAbstractFileByPath(input.path);
    if (
      !(file instanceof TFile) ||
      !this.deps.unreadableNotes
        .current()
        .some((note) => note.path === input.path)
    ) {
      throw new ActionPlanError('not_found', 'path');
    }
    const content = await readFileContentFromDisk(this.deps.app, file);
    throwIfAborted(signal);
    let repair: ReturnType<typeof repairTradeNoteProperties>;
    try {
      repair = repairTradeNoteProperties(content, input.properties);
    } catch (error) {
      if (!(error instanceof PropertyRepairError)) throw error;
      switch (error.reason) {
        case 'readable':
          throw new ActionPlanError('conflict', 'path');
        case 'missing_property':
          throw new ActionPlanError('not_found', 'properties');
        case 'too_long':
          throw new ActionPlanError('limit_exceeded', 'properties');
        case 'still_invalid':
          throw new ActionPlanError('invalid_request', 'properties');
      }
    }
    return {
      target: `trade-note:${input.path}`,
      summary: { path: input.path, properties: repair.changes },
      affectedNotes: 1,
      display: {
        target: file.basename,
        changes: repair.changes.map((change) =>
          t('actions.trade.repair-property', { name: change.name })
        ),
      },
      execute: (executionSignal) =>
        this.execute(file, content, repair.content, executionSignal),
    };
  }

  private async execute(
    file: TFile,
    planned: string,
    repaired: string,
    signal: AbortSignal
  ): Promise<ActionResult<'trade.repair_properties'>> {
    throwIfAborted(signal);
    try {
      await saveOpenSourceEditors(this.deps.app, file);
      await this.deps.app.vault.process(file, (current) => {
        if (current !== planned) throw new ContentChangedError();
        return repaired;
      });
    } catch (error) {
      if (error instanceof ContentChangedError) {
        throw new ActionExecutionError('conflict', false);
      }
      throw new ActionExecutionError('write_failed', true);
    }
    const tradeId = repairedTradeId(repaired);
    return {
      path: file.path,
      ...(tradeId === undefined ? {} : { trade_id: tradeId }),
    };
  }
}

export function createTradeRepairActions(deps: TradeRepairDependencies): {
  'trade.repair_properties': ActionDefinition<'trade.repair_properties'>;
} {
  return {
    'trade.repair_properties': new TradeRepairPropertiesAction(deps),
  };
}
