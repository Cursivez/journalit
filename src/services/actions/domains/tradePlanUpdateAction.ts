import { planNoteMoves } from '../../plannedTrade/PlannedTradeService';
import type {
  PlannedTrade,
  PlannedTradeFields,
} from '../../plannedTrade/plannedTradeModel';
import { t } from '../../../lang/helpers';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type {
  ActionExecuted,
  ActionPlan,
  ActionPlanContext,
} from '../ActionTypes';
import { catalogTags, throwIfAborted } from './tradeActionSupport';
import {
  parseTargetList,
  targetListKey,
  wireTargets,
} from './tradePlannedTargets';
import { INSTRUMENT_PATTERN } from './tradeUpdateChanges';
import {
  PLAN_SET_FIELDS,
  PLAN_UPDATE_KEYS,
  checkPlanDate,
  checkPlanSides,
  checkPlanTargets,
  checkPlanStill,
  directionToPlan,
  directionToWire,
  planFields,
  planResult,
  planWriteError,
  positive,
  previewPlan,
  resolveNames,
  sameLabel,
  withCatalogSpecs,
  type PlanSetField,
  type ResolvedNames,
  type TradePlanActionDependencies,
  type UpdateInput,
  type UpdateSet,
  type UpdateSummary,
  type WireTargetList,
} from './tradePlanSupport';

interface FieldChange {
  readonly field: PlanSetField;
  readonly shown: string;
}

export class PlanUpdateAction {
  constructor(private readonly deps: TradePlanActionDependencies) {}

  async plan(
    input: UpdateInput,
    found: PlannedTrade,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.update'>> {
    const { signal } = context;
    const previewed = await previewPlan(this.deps, found, 'trade_id');
    const { plan } = previewed;
    for (const key of Object.keys(input)) {
      if (!PLAN_UPDATE_KEYS.has(key)) {
        throw new ActionPlanError('unsupported_capability', key);
      }
    }
    const set: UpdateSet = input.set ?? {};
    for (const key of Object.keys(set)) {
      if (!(PLAN_SET_FIELDS as readonly string[]).includes(key)) {
        throw new ActionPlanError('unsupported_capability', `set.${key}`);
      }
    }
    if (input.stop_losses !== undefined && set.stop_loss !== undefined) {
      throw new ActionPlanError('invalid_request', 'stop_losses');
    }
    if (input.take_profits !== undefined && set.take_profit !== undefined) {
      throw new ActionPlanError('invalid_request', 'take_profits');
    }
    const names = await resolveNames(this.deps, set, (field) => {
      throw new ActionPlanError('not_found', `set.${field}`);
    });
    throwIfAborted(signal);
    const before = planFields(plan);
    const next = this.apply(before, input, names);
    if (next.date !== before.date) {
      checkPlanDate(next.date, 'set.plan_date');
    }
    const sizeChanged = next.positionSize !== before.positionSize;
    checkPlanTargets(
      next,
      {
        stopLosses:
          sizeChanged ||
          input.stop_losses !== undefined ||
          set.stop_loss !== undefined,
        takeProfits:
          sizeChanged ||
          input.take_profits !== undefined ||
          set.take_profit !== undefined,
      },
      'set.planned_size'
    );
    const levelsMoved =
      next.entryPrice !== before.entryPrice
        ? 'set.planned_entry'
        : next.direction !== before.direction
          ? 'set.direction'
          : undefined;
    checkPlanSides(next, {
      stopLosses:
        input.stop_losses !== undefined
          ? 'stop_losses'
          : set.stop_loss !== undefined
            ? 'set.stop_loss'
            : levelsMoved,
      takeProfits:
        input.take_profits !== undefined
          ? 'take_profits'
          : set.take_profit !== undefined
            ? 'set.take_profit'
            : levelsMoved,
    });
    const changes = this.fieldChanges(set, before, next, names);
    const summary = this.summary(input, plan, before, next, changes);
    const lines = changes.map(({ field, shown }) =>
      t(`actions.trade.set.${field}`, { value: shown })
    );
    const targets = (list: WireTargetList | undefined) =>
      list
        ?.map((target) =>
          target.close_percent !== undefined
            ? `${target.price} (${target.close_percent}%)`
            : target.size !== undefined
              ? `${target.price} (${target.size})`
              : String(target.price)
        )
        .join(', ');
    if (summary.stop_losses) {
      lines.push(
        summary.stop_losses.length === 0
          ? t('actions.trade.stop-losses.clear')
          : t('actions.trade.stop-losses', {
              value: targets(summary.stop_losses) ?? '',
            })
      );
    }
    if (summary.take_profits) {
      lines.push(
        summary.take_profits.length === 0
          ? t('actions.trade.take-profits.clear')
          : t('actions.trade.take-profits', {
              value: targets(summary.take_profits) ?? '',
            })
      );
    }
    if (summary.add_tags) {
      lines.push(
        t('actions.trade.add-tags', { labels: summary.add_tags.join(', ') })
      );
    }
    if (summary.remove_tags) {
      lines.push(
        t('actions.trade.remove-tags', {
          labels: summary.remove_tags.join(', '),
        })
      );
    }
    const relinked = planNoteMoves(before, next)
      ? await this.linkedTradeIds(plan.path)
      : [];
    throwIfAborted(signal);
    return {
      target: `trade:${plan.tradeId}`,
      writes: [`note:${plan.path}`, ...relinked.map((id) => `trade:${id}`)],
      summary,
      affectedNotes: summary.effective ? 1 + relinked.length : 0,
      display: {
        target: plan.basename,
        changes: lines,
        titleKey: 'agent-action.title.trade.update-plan',
      },
      execute: async (
        executionSignal
      ): Promise<ActionExecuted<'trade.update'>> => {
        await checkPlanStill(this.deps, previewed, executionSignal);
        if (summary.effective) {
          const now = await resolveNames(this.deps, set, () => {
            throw new ActionExecutionError('conflict', false);
          });
          if (now.account !== names.account || now.setup !== names.setup) {
            throw new ActionExecutionError('conflict', false);
          }
          const { instruments } = this.deps;
          if (
            next.assetType &&
            (set.instrument !== undefined || set.asset_type !== undefined) &&
            !instruments.has(next.instrument, next.assetType)
          ) {
            try {
              await instruments.add(next.instrument, next.assetType);
            } catch {
              throw new ActionExecutionError('write_failed', true);
            }
          }
          let unlinkedTrades: string[];
          try {
            ({ unlinkedTrades } = await (
              await this.deps.getPlannedTradeService()
            ).updatePlan(plan.path, next, previewed.revision));
          } catch (error) {
            throw await planWriteError(this.deps, previewed, error);
          }
          if (unlinkedTrades.length > 0) {
            throw new ActionExecutionError('outcome_unknown', false);
          }
        }
        return planResult(this.deps, input.trade_id);
      },
    };
  }

  private async linkedTradeIds(path: string): Promise<string[]> {
    const paths = new Set(
      (await this.deps.getPlannedTradeService())
        .getLinkedTrades(path)
        .map((trade) => trade.path)
    );
    if (paths.size === 0) return [];
    return (
      await this.deps.tradeIdentityService.listTradeIdentitiesStrict()
    ).flatMap((record) =>
      paths.has(record.file.path) ? [record.tradeId] : []
    );
  }

  private apply(
    before: PlannedTradeFields,
    input: UpdateInput,
    names: ResolvedNames
  ): PlannedTradeFields {
    const set: UpdateSet = input.set ?? {};
    const next = structuredClone(before);
    if (set.instrument !== undefined) {
      if (!INSTRUMENT_PATTERN.test(set.instrument)) {
        throw new ActionPlanError('invalid_request', 'set.instrument');
      }
      next.instrument = set.instrument;
    }
    if (set.asset_type !== undefined) next.assetType = set.asset_type;
    if (set.instrument !== undefined || set.asset_type !== undefined) {
      withCatalogSpecs(next, this.deps.instruments);
    }
    if (set.direction !== undefined) {
      next.direction = directionToPlan(set.direction);
    }
    if (names.account !== undefined) {
      next.account = names.account === null ? [] : [names.account];
    }
    if (names.setup !== undefined) {
      next.setup = names.setup === null ? [] : [names.setup];
    }
    if (set.plan_date !== undefined) next.date = set.plan_date;
    if (set.trigger !== undefined) {
      const trigger = set.trigger?.trim();
      if (set.trigger !== null && !trigger) {
        throw new ActionPlanError('invalid_request', 'set.trigger');
      }
      if (trigger) next.trigger = trigger;
      else delete next.trigger;
    }
    const number = (
      value: number | null | undefined,
      field: string,
      assign: (value: number | undefined) => void
    ) => {
      if (value === undefined) return;
      if (value !== null && !positive(value)) {
        throw new ActionPlanError('invalid_request', field);
      }
      assign(value ?? undefined);
    };
    number(set.planned_entry, 'set.planned_entry', (value) => {
      if (value === undefined) delete next.entryPrice;
      else next.entryPrice = value;
    });
    number(set.planned_size, 'set.planned_size', (value) => {
      if (value === undefined) delete next.positionSize;
      else next.positionSize = value;
    });
    if (set.stop_loss !== undefined) {
      if (before.stopLosses.length > 1) {
        throw new ActionPlanError('unsupported_capability', 'set.stop_loss');
      }
      next.stopLosses =
        set.stop_loss === null
          ? []
          : [{ ...before.stopLosses[0], price: set.stop_loss }];
    }
    if (set.take_profit !== undefined) {
      if (before.takeProfits.length > 1) {
        throw new ActionPlanError('unsupported_capability', 'set.take_profit');
      }
      next.takeProfits =
        set.take_profit === null
          ? []
          : [{ ...before.takeProfits[0], price: set.take_profit }];
    }
    if (input.stop_losses !== undefined) {
      next.stopLosses = parseTargetList(input.stop_losses, 'stop_losses');
    }
    if (input.take_profits !== undefined) {
      next.takeProfits = parseTargetList(input.take_profits, 'take_profits');
    }
    if (input.add_tags !== undefined) {
      const added = catalogTags(
        input.add_tags,
        this.deps.getAvailableTags(),
        'add_tags'
      );
      for (const tag of added) {
        if (!next.tags.some((existing) => sameLabel(existing, tag))) {
          next.tags.push(tag);
        }
      }
    }
    if (input.remove_tags !== undefined) {
      next.tags = next.tags.filter(
        (tag) => !input.remove_tags?.some((removed) => sameLabel(removed, tag))
      );
    }
    return next;
  }

  private fieldChanges(
    set: UpdateSet,
    before: PlannedTradeFields,
    next: PlannedTradeFields,
    names: ResolvedNames
  ): FieldChange[] {
    const changes: FieldChange[] = [];
    const add = (
      field: PlanSetField,
      changed: boolean,
      shown: string | number | null | undefined
    ) => {
      if (set[field] === undefined || !changed) return;
      changes.push({
        field,
        shown: shown === null || shown === undefined ? '-' : String(shown),
      });
    };
    add('instrument', next.instrument !== before.instrument, next.instrument);
    add('asset_type', next.assetType !== before.assetType, next.assetType);
    add(
      'direction',
      next.direction !== before.direction,
      directionToWire(next.direction)
    );
    add(
      'setup_id',
      JSON.stringify(next.setup) !== JSON.stringify(before.setup),
      names.setup
    );
    add(
      'account_id',
      JSON.stringify(next.account) !== JSON.stringify(before.account),
      names.account
    );
    add(
      'stop_loss',
      targetListKey(next.stopLosses) !== targetListKey(before.stopLosses),
      set.stop_loss
    );
    add(
      'take_profit',
      targetListKey(next.takeProfits) !== targetListKey(before.takeProfits),
      set.take_profit
    );
    add('plan_date', next.date !== before.date, next.date);
    add('trigger', next.trigger !== before.trigger, next.trigger);
    add(
      'planned_entry',
      next.entryPrice !== before.entryPrice,
      next.entryPrice
    );
    add(
      'planned_size',
      next.positionSize !== before.positionSize,
      next.positionSize
    );
    return changes;
  }

  private summary(
    input: UpdateInput,
    plan: PlannedTrade,
    before: PlannedTradeFields,
    next: PlannedTradeFields,
    changes: readonly FieldChange[]
  ): UpdateSummary {
    const set: UpdateSet = { ...input.set };
    const changed = new Set<string>(changes.map((change) => change.field));
    for (const field of PLAN_SET_FIELDS) {
      if (!changed.has(field)) delete set[field];
    }
    const stopLossesChanged =
      input.stop_losses !== undefined &&
      targetListKey(next.stopLosses) !== targetListKey(before.stopLosses);
    const takeProfitsChanged =
      input.take_profits !== undefined &&
      targetListKey(next.takeProfits) !== targetListKey(before.takeProfits);
    const addTags = next.tags.filter(
      (tag) => !before.tags.some((existing) => sameLabel(existing, tag))
    );
    const removeTags = before.tags.filter(
      (tag) => !next.tags.some((kept) => sameLabel(kept, tag))
    );
    const stopLosses = stopLossesChanged
      ? wireTargets(next.stopLosses, 'stop_losses')
      : null;
    const takeProfits = takeProfitsChanged
      ? wireTargets(next.takeProfits, 'take_profits')
      : null;
    const effective =
      changes.length > 0 ||
      stopLossesChanged ||
      takeProfitsChanged ||
      addTags.length > 0 ||
      removeTags.length > 0;
    return {
      trade_id: input.trade_id,
      base_revision: plan.tradeRevision ?? 0,
      effective,
      ...(changes.length > 0 ? { set } : {}),
      ...(stopLosses ? { stop_losses: stopLosses } : {}),
      ...(takeProfits ? { take_profits: takeProfits } : {}),
      ...(addTags.length > 0 ? { add_tags: addTags } : {}),
      ...(removeTags.length > 0 ? { remove_tags: removeTags } : {}),
    };
  }
}
