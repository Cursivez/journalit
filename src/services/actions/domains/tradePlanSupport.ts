import type { AgentEntityIdentityService } from '../../agent/identity/AgentEntityIdentityService';
import type { AgentTradeIdentityService } from '../../agent/identity/AgentTradeIdentityService';
import {
  PlanMoveIncompleteError,
  PlanRevisionConflictError,
  type PlannedTradeService,
} from '../../plannedTrade/PlannedTradeService';
import {
  findPlanLevelSideErrors,
  isPlanDate,
  type PlannedTrade,
  type PlannedTradeFields,
} from '../../plannedTrade/plannedTradeModel';
import type { InstrumentContractFields } from '../../trade/instrumentContractDefaults';
import type { TradeService } from '../../trade/TradeService';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type { ActionInput, ActionSummary } from '../ActionTypes';
import { throwIfAborted } from './tradeActionSupport';
import { validateTargetTotals } from './tradePlannedTargets';

type PlanService = Pick<
  PlannedTradeService,
  | 'getAgentPlans'
  | 'getLinkedPlan'
  | 'createPlan'
  | 'updatePlan'
  | 'setOutcome'
  | 'linkTrade'
  | 'deletePlan'
  | 'readPlanRevision'
  | 'readPlanSnapshot'
  | 'getLinkedTrades'
  | 'hasPlanLink'
>;

export interface PlanInstrumentCatalog {
  has(instrument: string, assetType: string): boolean;
  add(instrument: string, assetType: string): Promise<void>;
  contractDefaults(
    instrument: string,
    assetType: string
  ): InstrumentContractFields;
  currency(instrument: string, assetType: string): string | undefined;
}

export interface TradePlanActionDependencies {
  getPlannedTradeService: () => Promise<PlanService>;
  tradeIdentityService: Pick<
    AgentTradeIdentityService,
    'listTradeIdentitiesStrict'
  >;
  entityIdentityService: Pick<
    AgentEntityIdentityService,
    'resolveAccountId' | 'resolveSetupId'
  >;
  tradeService: Pick<TradeService, 'getCurrentTradeMutationRevision'>;
  instruments: PlanInstrumentCatalog;
  getAvailableTags: () => readonly string[];
}

export type UpdateInput = ActionInput<'trade.update'>;
export type UpdateSet = NonNullable<UpdateInput['set']>;
export type UpdateSummary = ActionSummary<'trade.update'>;
export type WireTargetList = NonNullable<UpdateInput['stop_losses']>;

export const PLAN_SET_FIELDS = [
  'instrument',
  'asset_type',
  'direction',
  'setup_id',
  'account_id',
  'stop_loss',
  'take_profit',
  'plan_date',
  'trigger',
  'planned_entry',
  'planned_size',
] as const satisfies readonly (keyof UpdateSet)[];
export type PlanSetField = (typeof PLAN_SET_FIELDS)[number];

export const PLAN_UPDATE_KEYS: ReadonlySet<string> = new Set([
  'trade_id',
  'set',
  'stop_losses',
  'take_profits',
  'add_tags',
  'remove_tags',
]);

export const PLAN_ONLY_FIELDS = [
  'plan_date',
  'trigger',
  'planned_entry',
  'planned_size',
] as const satisfies readonly (keyof UpdateSet)[];

function specKeysFor(
  assetType: string | undefined
): readonly (keyof InstrumentContractFields)[] {
  switch (assetType) {
    case 'futures':
      return ['dollarPerPoint', 'tickSize', 'tickValue'];
    case 'forex':
      return ['lotSize', 'pipValue', 'pipSize'];
    case 'options':
    case 'cfd':
      return ['contractSize'];
    default:
      return [];
  }
}

const SPEC_KEYS = [
  'dollarPerPoint',
  'tickSize',
  'tickValue',
  'lotSize',
  'pipValue',
  'pipSize',
  'contractSize',
] as const;

export const directionToPlan = (
  direction: 'long' | 'short'
): 'Long' | 'Short' => (direction === 'short' ? 'Short' : 'Long');
export const directionToWire = (
  direction: 'Long' | 'Short'
): 'long' | 'short' => (direction === 'Short' ? 'short' : 'long');

const MAX_VALUE = 1_000_000_000;
export const positive = (value: number): boolean =>
  Number.isFinite(value) && value > 0 && value <= MAX_VALUE;

export function planFields(plan: PlannedTrade): PlannedTradeFields {
  const {
    path: _path,
    basename: _basename,
    status: _status,
    tradeId: _tradeId,
    tradeRevision: _tradeRevision,
    ...fields
  } = plan;
  return structuredClone(fields);
}

export function withCatalogSpecs(
  fields: PlannedTradeFields,
  instruments: PlanInstrumentCatalog
): void {
  for (const key of SPEC_KEYS) delete fields[key];
  if (!fields.assetType) return;
  const defaults = instruments.contractDefaults(
    fields.instrument,
    fields.assetType
  );
  for (const key of specKeysFor(fields.assetType)) {
    const value = defaults[key];
    if (value !== undefined && value > 0) fields[key] = value;
  }
  const currency =
    fields.assetType === 'cfd'
      ? instruments.currency(fields.instrument, 'cfd')
      : undefined;
  if (currency) fields.currency = currency;
  else delete fields.currency;
}

export function checkPlanSides(
  plan: PlannedTradeFields,
  fields: { stopLosses?: string; takeProfits?: string }
): void {
  const wrong = findPlanLevelSideErrors(plan);
  if (fields.stopLosses && wrong.stopLosses.length) {
    throw new ActionPlanError('invalid_request', fields.stopLosses);
  }
  if (fields.takeProfits && wrong.takeProfits.length) {
    throw new ActionPlanError('invalid_request', fields.takeProfits);
  }
}

export function checkPlanTargets(
  fields: PlannedTradeFields,
  requested: { stopLosses: boolean; takeProfits: boolean },
  sizeField: string
): void {
  const usesSize = [...fields.stopLosses, ...fields.takeProfits].some(
    (target) => target.size !== undefined
  );
  if (usesSize && fields.positionSize === undefined) {
    throw new ActionPlanError('invalid_request', sizeField);
  }
  const broken = validateTargetTotals(
    {
      positionSize: fields.positionSize ?? 0,
      stopLosses: fields.stopLosses,
      takeProfits: fields.takeProfits,
    },
    requested
  );
  if (broken) throw new ActionPlanError('invalid_request', broken);
}

export interface ResolvedNames {
  readonly account?: string | null;
  readonly setup?: string | null;
}

export async function resolveNames(
  deps: TradePlanActionDependencies,
  ids: { account_id?: string | null; setup_id?: string | null },
  fail: (field: 'account_id' | 'setup_id') => never
): Promise<ResolvedNames> {
  const resolve = async (
    id: string | null | undefined,
    lookup: (id: string) => Promise<string | null>,
    field: 'account_id' | 'setup_id'
  ): Promise<string | null | undefined> => {
    if (id === undefined || id === null) return id;
    return (await lookup(id)) ?? fail(field);
  };
  const { entityIdentityService } = deps;
  return {
    account: await resolve(
      ids.account_id,
      (id) => entityIdentityService.resolveAccountId(id),
      'account_id'
    ),
    setup: await resolve(
      ids.setup_id,
      (id) => entityIdentityService.resolveSetupId(id),
      'setup_id'
    ),
  };
}

export function checkPlanDate(date: string, field: string): void {
  if (!isPlanDate(date)) {
    throw new ActionPlanError('invalid_request', field);
  }
}

export interface PlanLookup {
  getPlannedTradeService: () => Promise<
    Pick<
      PlannedTradeService,
      'getAgentPlans' | 'readPlanRevision' | 'readPlanSnapshot'
    >
  >;
  tradeIdentityService: Pick<
    AgentTradeIdentityService,
    'listTradeIdentitiesStrict'
  >;
}

export async function findPlan(
  deps: PlanLookup,
  tradeId: string
): Promise<PlannedTrade | undefined> {
  const plan = (await deps.getPlannedTradeService())
    .getAgentPlans()
    .get(tradeId);
  if (!plan) return undefined;
  const trades = await deps.tradeIdentityService.listTradeIdentitiesStrict();
  return trades.some((record) => record.tradeId === tradeId) ? undefined : plan;
}

export interface PreviewedPlan {
  readonly plan: PlannedTrade;
  readonly revision: string;
}

export async function previewPlan(
  deps: Pick<PlanLookup, 'getPlannedTradeService'>,
  plan: PlannedTrade,
  field: string
): Promise<PreviewedPlan> {
  const snapshot = await (
    await deps.getPlannedTradeService()
  ).readPlanSnapshot(plan.path);
  if (!snapshot) throw new ActionPlanError('not_found', field);
  return snapshot;
}

export async function checkPlanStill(
  deps: TradePlanActionDependencies,
  { plan: planned }: PreviewedPlan,
  signal: AbortSignal
): Promise<void> {
  throwIfAborted(signal);
  const plan = await findPlan(deps, planned.tradeId ?? '');
  if (!plan) throw new ActionExecutionError('not_found', false);
  if (plan.path !== planned.path) {
    throw new ActionExecutionError('conflict', false);
  }
}

export async function planWriteError(
  deps: Pick<PlanLookup, 'getPlannedTradeService'>,
  { plan, revision }: PreviewedPlan,
  error: unknown
): Promise<ActionExecutionError> {
  if (error instanceof PlanRevisionConflictError) {
    return new ActionExecutionError('conflict', false);
  }
  if (error instanceof PlanMoveIncompleteError) {
    return new ActionExecutionError('outcome_unknown', false);
  }
  let now: string | null;
  try {
    now = await (
      await deps.getPlannedTradeService()
    ).readPlanRevision(plan.path);
  } catch {
    return new ActionExecutionError('outcome_unknown', false);
  }
  return now === revision
    ? new ActionExecutionError('write_failed', true)
    : new ActionExecutionError('outcome_unknown', false);
}

export async function planResult(
  deps: TradePlanActionDependencies,
  tradeId: string
): Promise<{ trade_id: string; trade_revision: number }> {
  const plan = await findPlan(deps, tradeId).catch(() => undefined);
  if (!plan) throw new ActionExecutionError('outcome_unknown', false);
  return { trade_id: tradeId, trade_revision: plan.tradeRevision ?? 0 };
}

export const sameLabel = (left: string, right: string): boolean =>
  left.trim().toLocaleLowerCase() === right.trim().toLocaleLowerCase();
