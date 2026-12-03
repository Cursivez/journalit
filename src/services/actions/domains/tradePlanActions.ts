import type { AgentTradeIdentityRecord } from '../../agent/identity/AgentTradeIdentityService';
import {
  planStatusFromWire,
  planStatusToWire,
} from '../../agent/trades/planWire';
import { PlanRevisionConflictError } from '../../plannedTrade/PlannedTradeService';
import type { PlannedTradeFields } from '../../plannedTrade/plannedTradeModel';
import { t } from '../../../lang/helpers';
import { planStatusLabel } from '../../plannedTrade/planStatusLabel';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type {
  ActionDefinition,
  ActionInput,
  ActionPlan,
  ActionPlanContext,
  ActionResult,
} from '../ActionTypes';
import { catalogTags, throwIfAborted } from './tradeActionSupport';
import { parseTargetList } from './tradePlannedTargets';
import { INSTRUMENT_PATTERN } from './tradeUpdateChanges';
import {
  PLAN_ONLY_FIELDS,
  checkPlanDate,
  checkPlanSides,
  checkPlanTargets,
  checkPlanStill,
  directionToPlan,
  findPlan,
  planResult,
  planWriteError,
  positive,
  previewPlan,
  resolveNames,
  withCatalogSpecs,
  type PreviewedPlan,
  type ResolvedNames,
  type TradePlanActionDependencies,
  type UpdateInput,
  type UpdateSet,
} from './tradePlanSupport';
import { PlanUpdateAction } from './tradePlanUpdateAction';

export type { TradePlanActionDependencies } from './tradePlanSupport';

class PlanCreateAction implements ActionDefinition<'trade.create_plan'> {
  constructor(private readonly deps: TradePlanActionDependencies) {}

  async plan(
    input: ActionInput<'trade.create_plan'>,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.create_plan'>> {
    const { signal } = context;
    throwIfAborted(signal);
    if (!INSTRUMENT_PATTERN.test(input.instrument)) {
      throw new ActionPlanError('invalid_request', 'instrument');
    }
    checkPlanDate(input.plan_date, 'plan_date');
    if (input.planned_entry !== undefined && !positive(input.planned_entry)) {
      throw new ActionPlanError('invalid_request', 'planned_entry');
    }
    if (input.planned_size !== undefined && !positive(input.planned_size)) {
      throw new ActionPlanError('invalid_request', 'planned_size');
    }
    const trigger = input.trigger?.trim();
    if (input.trigger !== undefined && !trigger) {
      throw new ActionPlanError('invalid_request', 'trigger');
    }
    const tags =
      input.tags === undefined
        ? []
        : catalogTags(input.tags, this.deps.getAvailableTags(), 'tags');
    const names = await resolveNames(this.deps, input, (field) => {
      throw new ActionPlanError('not_found', field);
    });
    throwIfAborted(signal);
    const fields: PlannedTradeFields = {
      date: input.plan_date,
      instrument: input.instrument,
      assetType: input.asset_type,
      direction: directionToPlan(input.direction),
      account: names.account ? [names.account] : [],
      setup: names.setup ? [names.setup] : [],
      tags,
      stopLosses:
        input.stop_losses === undefined
          ? []
          : parseTargetList(input.stop_losses, 'stop_losses'),
      takeProfits:
        input.take_profits === undefined
          ? []
          : parseTargetList(input.take_profits, 'take_profits'),
      images: [],
      ...(input.planned_entry === undefined
        ? {}
        : { entryPrice: input.planned_entry }),
      ...(input.planned_size === undefined
        ? {}
        : { positionSize: input.planned_size }),
      ...(trigger ? { trigger } : {}),
    };
    withCatalogSpecs(fields, this.deps.instruments);
    checkPlanTargets(
      fields,
      {
        stopLosses: input.stop_losses !== undefined,
        takeProfits: input.take_profits !== undefined,
      },
      'planned_size'
    );
    checkPlanSides(fields, {
      stopLosses: 'stop_losses',
      takeProfits: 'take_profits',
    });
    const addsInstrument = !this.deps.instruments.has(
      input.instrument,
      input.asset_type
    );
    const changes = [
      t('actions.trade.create-plan', {
        direction: input.direction,
        instrument: input.instrument,
        date: input.plan_date,
      }),
    ];
    if (addsInstrument) {
      changes.push(
        t('actions.trade.create.new-instrument', {
          instrument: input.instrument,
        })
      );
    }
    return {
      target: `trade:new-plan:${JSON.stringify(input)}`,
      summary: {
        instrument: input.instrument,
        asset_type: input.asset_type,
        direction: input.direction,
        plan_date: input.plan_date,
      },
      affectedNotes: 1,
      display: { target: input.instrument, changes },
      execute: (executionSignal) =>
        this.execute(input, fields, names, executionSignal),
    };
  }

  private async execute(
    input: ActionInput<'trade.create_plan'>,
    fields: PlannedTradeFields,
    names: ResolvedNames,
    signal: AbortSignal
  ): Promise<ActionResult<'trade.create_plan'>> {
    throwIfAborted(signal);
    const now = await resolveNames(this.deps, input, () => {
      throw new ActionExecutionError('conflict', false);
    });
    if (now.account !== names.account || now.setup !== names.setup) {
      throw new ActionExecutionError('conflict', false);
    }
    const { instruments } = this.deps;
    if (!instruments.has(input.instrument, input.asset_type)) {
      try {
        await instruments.add(input.instrument, input.asset_type);
      } catch {
        throw new ActionExecutionError('write_failed', true);
      }
    }
    const service = await this.deps.getPlannedTradeService();
    let path: string;
    try {
      path = await service.createPlan(fields, { open: false });
    } catch {
      throw new ActionExecutionError('outcome_unknown', false);
    }
    const created = [...service.getAgentPlans().values()].find(
      (plan) => plan.path === path
    );
    if (!created?.tradeId) {
      throw new ActionExecutionError('outcome_unknown', false);
    }
    return {
      trade_id: created.tradeId,
      trade_revision: created.tradeRevision ?? 0,
    };
  }
}

class PlanOutcomeAction implements ActionDefinition<'trade.set_plan_outcome'> {
  constructor(private readonly deps: TradePlanActionDependencies) {}

  async plan(
    input: ActionInput<'trade.set_plan_outcome'>,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.set_plan_outcome'>> {
    throwIfAborted(context.signal);
    const found = await findPlan(this.deps, input.trade_id);
    if (!found) {
      throw (await findTradeRecord(this.deps, input.trade_id))
        ? new ActionPlanError('unsupported_capability', 'trade_id')
        : new ActionPlanError('not_found', 'trade_id');
    }
    const previewed = await previewPlan(this.deps, found, 'trade_id');
    const { plan } = previewed;
    const target = planStatusFromWire(input.outcome);
    return {
      target: `trade:${input.trade_id}`,
      writes: [`note:${plan.path}`],
      summary: {
        trade_id: input.trade_id,
        base_revision: plan.tradeRevision ?? 0,
        source_outcome: planStatusToWire(plan.status),
        target_outcome: input.outcome,
      },
      affectedNotes: plan.status === target ? 0 : 1,
      display: {
        target: plan.basename,
        changes:
          plan.status === target
            ? []
            : [
                t('actions.trade.plan-outcome', {
                  outcome: planStatusLabel(target),
                }),
              ],
      },
      execute: async (signal) => {
        await checkPlanStill(this.deps, previewed, signal);
        if (plan.status !== target) {
          try {
            await (
              await this.deps.getPlannedTradeService()
            ).setOutcome(plan.path, target, previewed.revision);
          } catch (error) {
            throw await planWriteError(this.deps, previewed, error);
          }
        }
        return planResult(this.deps, input.trade_id);
      },
    };
  }
}

class TradePlanLinkAction {
  constructor(private readonly deps: TradePlanActionDependencies) {}

  async plan(
    input: UpdateInput,
    record: AgentTradeIdentityRecord,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.update'>> {
    const set: UpdateSet = input.set ?? {};
    const planTradeId = set.plan_trade_id;
    if (
      planTradeId === undefined ||
      Object.keys(set).length !== 1 ||
      Object.keys(input).length !== 2
    ) {
      throw new ActionPlanError('invalid_request', 'set.plan_trade_id');
    }
    if (record.tradeType === 'backtest') {
      throw new ActionPlanError('unsupported_capability', 'set.plan_trade_id');
    }
    const service = await this.deps.getPlannedTradeService();
    const found =
      planTradeId === null ? null : await findPlan(this.deps, planTradeId);
    if (found === undefined) {
      throw new ActionPlanError('not_found', 'set.plan_trade_id');
    }
    const target = found
      ? await previewPlan(this.deps, found, 'set.plan_trade_id')
      : null;
    const effective = target
      ? service.getLinkedPlan(record.file.path)?.path !== target.plan.path
      : service.hasPlanLink(record.file.path);
    const revision =
      await this.deps.tradeService.getCurrentTradeMutationRevision(
        record.file.path
      );
    throwIfAborted(context.signal);
    return {
      target: `trade:${record.tradeId}`,
      writes: [
        `note:${record.file.path}`,
        ...(target ? [`trade:${planTradeId}`, `note:${target.plan.path}`] : []),
      ],
      summary: {
        trade_id: record.tradeId,
        base_revision: revision.tradeRevision,
        effective,
        ...(effective ? { set: { plan_trade_id: planTradeId } } : {}),
      },
      affectedNotes: effective ? 1 : 0,
      display: {
        target: record.file.basename,
        changes: effective
          ? [
              t('actions.trade.set.plan_trade_id', {
                value: target?.plan.basename ?? '-',
              }),
            ]
          : [],
      },
      execute: async (signal) => {
        throwIfAborted(signal);
        if (!effective) {
          const now =
            await this.deps.tradeService.getCurrentTradeMutationRevision(
              record.file.path
            );
          if (
            now.tradeRevision !== revision.tradeRevision ||
            now.contentRevision !== revision.contentRevision
          ) {
            throw new ActionExecutionError('conflict', false);
          }
        } else {
          try {
            await service.linkTrade(
              record.file.path,
              target?.plan.path ?? null,
              { planRevision: target?.revision, trade: revision }
            );
          } catch (error) {
            throw error instanceof PlanRevisionConflictError
              ? new ActionExecutionError('conflict', false)
              : new ActionExecutionError('outcome_unknown', false);
          }
        }
        return {
          trade_id: record.tradeId,
          trade_revision: revision.tradeRevision,
        };
      },
    };
  }
}

class PlanDeleteAction {
  constructor(private readonly deps: TradePlanActionDependencies) {}

  plan(previewed: PreviewedPlan): ActionPlan<'trade.delete'> {
    const { plan } = previewed;
    const tradeId = plan.tradeId ?? '';
    return {
      target: `trade:${tradeId}`,
      writes: [`note:${plan.path}`],
      summary: {
        trade_id: tradeId,
        trade_type: 'planned',
        base_revision: plan.tradeRevision ?? 0,
      },
      affectedNotes: 1,
      display: {
        target: plan.basename,
        changes: [t('actions.trade.delete-plan')],
        titleKey: 'agent-action.title.trade.delete-plan',
      },
      execute: async (signal) => {
        await checkPlanStill(this.deps, previewed, signal);
        try {
          await (
            await this.deps.getPlannedTradeService()
          ).deletePlan(plan.path, previewed.revision);
        } catch (error) {
          throw await planWriteError(this.deps, previewed, error);
        }
        return { trade_id: tradeId };
      },
    };
  }
}

async function findTradeRecord(
  deps: Pick<TradePlanActionDependencies, 'tradeIdentityService'>,
  tradeId: string
) {
  const catalog = await deps.tradeIdentityService.listTradeIdentitiesStrict();
  return catalog.find((candidate) => candidate.tradeId === tradeId);
}

export function createTradePlanActions(deps: TradePlanActionDependencies) {
  const update = new PlanUpdateAction(deps);
  const link = new TradePlanLinkAction(deps);
  const remove = new PlanDeleteAction(deps);
  return {
    'trade.create_plan': new PlanCreateAction(deps),
    'trade.set_plan_outcome': new PlanOutcomeAction(deps),
    routeUpdate(
      trades: ActionDefinition<'trade.update'>
    ): ActionDefinition<'trade.update'> {
      return {
        plan: async (input, context) => {
          const plan = await findPlan(deps, input.trade_id);
          if (plan) return update.plan(input, plan, context);
          const linking = input.set?.plan_trade_id !== undefined;
          const planOnly = PLAN_ONLY_FIELDS.find(
            (field) => input.set?.[field] !== undefined
          );
          if (!linking && !planOnly) return trades.plan(input, context);
          const record = await findTradeRecord(deps, input.trade_id);
          if (!record) throw new ActionPlanError('not_found', 'trade_id');
          if (linking) return link.plan(input, record, context);
          throw new ActionPlanError(
            'unsupported_capability',
            `set.${planOnly}`
          );
        },
      };
    },
    routeDelete(
      trades: ActionDefinition<'trade.delete'>
    ): ActionDefinition<'trade.delete'> {
      return {
        plan: async (input, context) => {
          const plan = await findPlan(deps, input.trade_id);
          return plan
            ? remove.plan(await previewPlan(deps, plan, 'trade_id'))
            : trades.plan(input, context);
        },
      };
    },
    routeSetType(
      trades: ActionDefinition<'trade.set_type'>
    ): ActionDefinition<'trade.set_type'> {
      return {
        plan: async (input, context) => {
          if (await findPlan(deps, input.trade_id)) {
            throw new ActionPlanError('unsupported_capability', 'trade_id');
          }
          return trades.plan(input, context);
        },
      };
    },
  };
}
