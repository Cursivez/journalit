import { planRiskFromBalance } from './tradeRiskFromBalance';
import type { RiskBalanceAccount } from '../../trade/core/TradeRiskBalance';
import type { AgentEntityIdentityService } from '../../agent/identity/AgentEntityIdentityService';
import type {
  AgentTradeIdentityRecord,
  AgentTradeIdentityService,
} from '../../agent/identity/AgentTradeIdentityService';
import type { TradeData, TradeService } from '../../trade/TradeService';
import { TradeRevisionConflictError } from '../../trade/core/TradeCommandService';
import {
  TradeNoteConflictError,
  type TradeNoteType,
  type TradeNoteWriter,
} from '../../trade/TradeNoteWriter';
import { isTradeOpenWithContext } from '../../../utils/tradeStatusUtils';
import { isTradeExecutionOwnedBySync } from '../../agent/trades/tradeExecutionOwnership';
import type { InstrumentCommissionCalculator } from '../../trade/autoCommission';
import { normalizeOptionKey } from '../../../utils/stringNormalization';
import { t, tPlural } from '../../../lang/helpers';
import {
  resolveCustomFieldChanges,
  type CustomFieldCatalog,
  type CustomFieldChange,
} from './tradeCustomFieldValues';
import {
  catalogMistakes,
  catalogTags,
  executionsKey,
  normalizeExtractedTradeData,
  throwIfAborted,
  tradeEditState,
} from './tradeActionSupport';
import {
  affectsForexConversion,
  applyChanges,
  currentTags,
  resultOnlyTimes,
  type TradeChangeContext,
  fieldValue,
  FIELD_ORDER,
  MAX_TEXT,
  normalizeInput,
  prepareWrite,
  requireResolved,
  textLength,
  ratingValue,
  thesisValue,
  userNotes,
  type EntityLookup,
  type FieldChanges,
  type FieldName,
  type ResolvedEntities,
  type TradeChanges,
  type TradeUpdateInput,
} from './tradeUpdateChanges';
import { captureRestore } from './tradeUpdateRestore';
import {
  planTradeReviewAnswers,
  type TradeReviewAnswerPlan,
  type TradeReviewAnswerSource,
  type WireReviewAnswers,
} from './tradeReviewAnswerPlan';
import { targetListKey, validateTargetTotals } from './tradePlannedTargets';
import {
  normalizeUserOwnedTradeNotes,
  replaceUserOwnedTradeNotes,
} from '../../trade/core/TradeNoteDocumentCodec';
import {
  TradeJournalPartialWriteError,
  type TradeJournalEntryEdit,
} from '../../trade/TradeService';
import { formatActionMoney } from './actionDisplayFormat';
import type { InstrumentContractFields } from '../../trade/instrumentContractDefaults';
import {
  checkDetailFields,
  checkDividendsAllowed,
  resolveForexConversion,
  SPEC_FIELD_NAMES,
  type ForexRateLookup,
} from './tradeDetailFields';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import {
  ActionExecution,
  type ActionDefinition,
  type ActionPlan,
  type ActionPlanContext,
  type ActionSummary,
} from '../ActionTypes';

type TradeUpdateSummary = ActionSummary<'trade.update'>;
const MANUAL_ONLY_FIELDS: readonly FieldName[] = [
  'instrument',
  'asset_type',
  'option',
  'entry_time',
  'exit_time',
  'direct_pnl',
  'commission',
  'commission_type',
  'fees',
  'swap',
  'rebate',
  'currency',
  'forex_conversion_rate',
  'exchange',
  ...SPEC_FIELD_NAMES,
];

interface TradeUpdateActionDependencies {
  tradeIdentityService: Pick<
    AgentTradeIdentityService,
    'resolveTradeId' | 'readTradeSource'
  >;
  entityIdentityService: Pick<
    AgentEntityIdentityService,
    | 'resolveAccountId'
    | 'resolveSetupId'
    | 'getOrCreateAccountId'
    | 'getOrCreateSetupIds'
  >;
  tradeService: Pick<
    TradeService,
    | 'getCurrentTradeMutationRevision'
    | 'getTradeEditRevision'
    | 'extractTradeDataFromDisk'
    | 'createTradeCommitEventBatch'
    | 'readTradeContent'
    | 'updateTradeJournalEntry'
  >;
  writer: Pick<TradeNoteWriter, 'update'>;
  getAvailableTags: () => readonly string[];
  getAvailableMistakes: () => readonly string[];
  customFields: CustomFieldCatalog & {
    addFieldOption(fieldId: string, option: string): Promise<boolean>;
  };
  calculateCommission?: InstrumentCommissionCalculator;
  instruments: {
    has(instrument: string, assetType: string): boolean;
    add(instrument: string, assetType: string): Promise<void>;
    contractDefaults(
      instrument: string,
      assetType: string
    ): InstrumentContractFields;
    currency(instrument: string, assetType: string): string | undefined;
  };
  getGlobalCurrency: () => string;
  forexRates: ForexRateLookup;
  getRiskAccounts?: () => Promise<readonly RiskBalanceAccount[]>;
  tradeReview: TradeReviewAnswerSource;
}

function effectiveJournalEdit(
  changes: TradeChanges,
  current: TradeData,
  currentNotes: string | undefined,
  reviewedAt: string
): TradeJournalEntryEdit {
  const { thesis, reviewed, review_skipped, rating, notes } = changes.journal;
  const edit: TradeJournalEntryEdit = {};
  if (thesis !== undefined && thesis !== thesisValue(current)) {
    edit.thesis = thesis ?? '';
  }
  if (reviewed !== undefined && reviewed !== (current.reviewed === true)) {
    edit.reviewed = { reviewed, reviewedAt };
  }
  if (review_skipped !== undefined) {
    const reviewedAfter = reviewed ?? current.reviewed === true;
    if (review_skipped && reviewedAfter) {
      throw new ActionPlanError('invalid_request', 'set.review_skipped');
    }
    if (review_skipped !== (current.reviewSkipped === true)) {
      edit.reviewSkipped = review_skipped;
    }
  }
  if (rating !== undefined && rating !== ratingValue(current)) {
    edit.tradeRating = rating;
  }
  if (
    notes !== undefined &&
    normalizeUserOwnedTradeNotes(notes) !== currentNotes
  ) {
    edit.notes = notes;
  }
  return edit;
}

function hasJournalEdit(edit: TradeJournalEntryEdit): boolean {
  return (
    edit.thesis !== undefined ||
    edit.reviewed !== undefined ||
    edit.reviewSkipped !== undefined ||
    edit.tradeRating !== undefined ||
    edit.notes !== undefined ||
    edit.reviewAnswers !== undefined
  );
}

function effectiveSummary(
  tradeId: string,
  baseRevision: number,
  changes: TradeChanges,
  input: TradeUpdateInput,
  current: TradeData,
  next: TradeData,
  journal: TradeJournalEntryEdit
): TradeUpdateSummary {
  const executions = input.executions;
  const set: FieldChanges = {};
  if (journal.thesis !== undefined) {
    set.thesis = journal.thesis === '' ? null : journal.thesis;
  }
  if (journal.reviewed !== undefined) set.reviewed = journal.reviewed.reviewed;
  if (journal.reviewSkipped !== undefined) {
    set.review_skipped = journal.reviewSkipped;
  }
  if (journal.tradeRating !== undefined) set.rating = journal.tradeRating;
  if (journal.notes !== undefined) set.notes = journal.notes;
  for (const field of FIELD_ORDER) {
    const value = changes.set[field];
    if (value === undefined) continue;
    if (
      JSON.stringify(fieldValue(current, field)) !==
      JSON.stringify(fieldValue(next, field))
    ) {
      Object.assign(set, { [field]: value });
    }
  }
  const before = new Set(currentTags(current).map((tag) => tag.toLowerCase()));
  const after = new Set(currentTags(next).map((tag) => tag.toLowerCase()));
  const addTags = changes.addTags.filter(
    (tag) => !before.has(tag.toLowerCase()) && after.has(tag.toLowerCase())
  );
  const removeTags = changes.removeTags.filter(
    (tag) => before.has(tag.toLowerCase()) && !after.has(tag.toLowerCase())
  );
  const mistakesBefore = new Set(
    (current.mistake ?? []).map(normalizeOptionKey)
  );
  const mistakesAfter = new Set((next.mistake ?? []).map(normalizeOptionKey));
  const addMistakes = changes.addMistakes.filter(
    (label) =>
      !mistakesBefore.has(normalizeOptionKey(label)) &&
      mistakesAfter.has(normalizeOptionKey(label))
  );
  const removeMistakes = changes.removeMistakes.filter(
    (label) =>
      mistakesBefore.has(normalizeOptionKey(label)) &&
      !mistakesAfter.has(normalizeOptionKey(label))
  );
  const summary: TradeUpdateSummary = {
    trade_id: tradeId,
    base_revision: baseRevision,
    effective: false,
  };
  if (Object.keys(set).length > 0) summary.set = set;
  if (
    input.stop_losses !== undefined &&
    targetListKey(current.stopLosses) !== targetListKey(next.stopLosses)
  ) {
    summary.stop_losses = structuredClone(input.stop_losses);
  }
  if (
    input.take_profits !== undefined &&
    targetListKey(current.takeProfits) !== targetListKey(next.takeProfits)
  ) {
    summary.take_profits = structuredClone(input.take_profits);
  }
  if (
    executions !== undefined &&
    executionsKey(current.entries, current.exits) !==
      executionsKey(next.entries, next.exits)
  ) {
    summary.executions = structuredClone(executions);
  }
  if (
    input.remove_executions === true &&
    executionsKey(current.entries, current.exits) !==
      executionsKey(next.entries, next.exits)
  ) {
    summary.remove_executions = true;
  }
  if (
    input.ideal_exits !== undefined &&
    JSON.stringify(current.idealExits ?? []) !==
      JSON.stringify(next.idealExits ?? [])
  ) {
    summary.ideal_exits = structuredClone(input.ideal_exits);
  }
  if (
    input.dividends !== undefined &&
    JSON.stringify(current.dividends ?? []) !==
      JSON.stringify(next.dividends ?? [])
  ) {
    summary.dividends = structuredClone(input.dividends);
  }
  const customFields = (input.custom_fields ?? []).filter((change, index) => {
    const id = changes.customFields[index].field.id;
    return (
      JSON.stringify(current.customFields?.[id] ?? null) !==
      JSON.stringify(next.customFields?.[id] ?? null)
    );
  });
  if (customFields.length > 0) summary.custom_fields = customFields;
  if (addTags.length > 0) summary.add_tags = addTags;
  if (removeTags.length > 0) summary.remove_tags = removeTags;
  if (addMistakes.length > 0) summary.add_mistakes = addMistakes;
  if (removeMistakes.length > 0) summary.remove_mistakes = removeMistakes;
  summary.effective =
    summary.set !== undefined ||
    summary.stop_losses !== undefined ||
    summary.take_profits !== undefined ||
    summary.executions !== undefined ||
    summary.remove_executions !== undefined ||
    summary.ideal_exits !== undefined ||
    summary.dividends !== undefined ||
    summary.custom_fields !== undefined ||
    summary.add_tags !== undefined ||
    summary.remove_tags !== undefined ||
    summary.add_mistakes !== undefined ||
    summary.remove_mistakes !== undefined;
  return summary;
}

const MONEY_FIELDS = new Set<string>([
  'risk_amount',
  'direct_pnl',
  'commission',
  'fees',
  'swap',
  'rebate',
  'mae',
  'mfe',
]);

type DisplayedValue = FieldChanges[FieldName];

function displayValue(
  field: string,
  value: DisplayedValue,
  trade: Pick<TradeData, 'currency' | 'commissionType'>
): string {
  const { currency } = trade;
  if (value === null || value === undefined) return t('actions.value.cleared');
  if (
    field === 'commission' &&
    typeof value === 'number' &&
    trade.commissionType === 'percentage'
  ) {
    return `${value}%`;
  }
  if (typeof value === 'number' && currency && MONEY_FIELDS.has(field))
    return formatActionMoney(value, currency);
  if (field === 'commission_type' && typeof value === 'string') {
    return t(
      value === 'percentage'
        ? 'form.field.commission-type.percentage'
        : 'form.field.commission-type.fixed'
    );
  }
  if (Array.isArray(value)) {
    return value.length === 0 ? t('actions.value.cleared') : value.join(', ');
  }
  if (typeof value === 'object') {
    return 'strike' in value
      ? `${value.type.toUpperCase()} ${value.strike} ${value.expiration}`
      : value.time === undefined
        ? String(value.price)
        : `${value.price} (${value.time})`;
  }
  return String(value);
}

function describeChanges(
  summary: TradeUpdateSummary,
  entities: ResolvedEntities,
  customFieldLabels: ReadonlyMap<string, string>,
  trade: { readonly current: TradeData; readonly next: TradeData }
): string[] {
  const { next } = trade;
  const lines: string[] = [];
  const set = summary.set ?? {};
  if (set.thesis !== undefined) {
    lines.push(
      t(
        set.thesis === null
          ? 'actions.trade.thesis.clear'
          : 'actions.trade.thesis.set'
      )
    );
  }
  if (set.reviewed !== undefined) {
    lines.push(
      t(
        set.reviewed
          ? 'actions.trade.reviewed.mark'
          : 'actions.trade.reviewed.unmark'
      )
    );
  }
  if (set.review_skipped !== undefined) {
    lines.push(
      t(
        set.review_skipped
          ? 'actions.trade.review-skipped.skip'
          : 'actions.trade.review-skipped.unskip'
      )
    );
  }
  if (set.rating !== undefined) {
    lines.push(
      set.rating === null
        ? t('actions.trade.rating.clear')
        : t('actions.trade.rating.set', { value: String(set.rating) })
    );
  }
  if (set.notes !== undefined) lines.push(t('actions.trade.notes.set'));
  for (const field of FIELD_ORDER) {
    const value = set[field];
    if (value === undefined) continue;
    const shown =
      field === 'account_id' && value !== null
        ? (entities.account ?? value)
        : field === 'setup_id' && value !== null
          ? (entities.setups?.[0] ?? value)
          : field === 'setup_ids'
            ? entities.setups
              ? [...entities.setups]
              : value
            : value;
    lines.push(
      t(`actions.trade.set.${field}`, {
        value: displayValue(field, shown, next),
      })
    );
  }
  if (set.currency === undefined && next.currency !== trade.current.currency) {
    lines.push(
      t('actions.trade.set.currency', {
        value: displayValue('currency', next.currency ?? null, next),
      })
    );
  }
  const targets = (
    list: TradeUpdateSummary['stop_losses'],
    key: 'actions.trade.stop-losses' | 'actions.trade.take-profits',
    clearKey:
      | 'actions.trade.stop-losses.clear'
      | 'actions.trade.take-profits.clear'
  ) => {
    if (list === undefined) return;
    if (list.length === 0) {
      lines.push(t(clearKey));
      return;
    }
    const value = list
      .map((target) =>
        target.close_percent !== undefined
          ? `${target.price} (${target.close_percent}%)`
          : target.size !== undefined
            ? `${target.price} (${target.size})`
            : String(target.price)
      )
      .join(', ');
    lines.push(t(key, { value }));
  };
  targets(
    summary.stop_losses,
    'actions.trade.stop-losses',
    'actions.trade.stop-losses.clear'
  );
  targets(
    summary.take_profits,
    'actions.trade.take-profits',
    'actions.trade.take-profits.clear'
  );
  if (summary.custom_fields) {
    const labels = summary.custom_fields.map(
      (change) => customFieldLabels.get(change.field_id) ?? change.field_id
    );
    lines.push(t('actions.trade.custom-fields', { labels: labels.join(', ') }));
  }
  const hindsight = (
    list: TradeUpdateSummary['ideal_exits'] | TradeUpdateSummary['dividends'],
    key: 'actions.trade.ideal-exits' | 'actions.trade.dividends',
    clearKey:
      | 'actions.trade.ideal-exits.clear'
      | 'actions.trade.dividends.clear'
  ) => {
    if (list === undefined) return;
    if (list.length === 0) {
      lines.push(t(clearKey));
      return;
    }
    const value = list
      .map((item) =>
        'amount' in item
          ? next.currency
            ? formatActionMoney(item.amount, next.currency)
            : String(item.amount)
          : item.size !== undefined
            ? `${item.price} (${item.size})`
            : String(item.price)
      )
      .join(', ');
    lines.push(t(key, { value }));
  };
  hindsight(
    summary.ideal_exits,
    'actions.trade.ideal-exits',
    'actions.trade.ideal-exits.clear'
  );
  hindsight(
    summary.dividends,
    'actions.trade.dividends',
    'actions.trade.dividends.clear'
  );
  if (summary.remove_executions) {
    lines.push(t('actions.trade.remove-executions'));
  }
  if (summary.executions) {
    lines.push(
      t('actions.trade.executions', {
        entries: tPlural(
          'actions.trade.entries',
          summary.executions.entries.length
        ),
        exits: tPlural('actions.trade.exits', summary.executions.exits.length),
      })
    );
  }
  const labels = (values: readonly string[] | undefined): string | undefined =>
    values && values.length > 0 ? values.join(', ') : undefined;
  const addTags = labels(summary.add_tags);
  if (addTags) lines.push(t('actions.trade.add-tags', { labels: addTags }));
  const removeTags = labels(summary.remove_tags);
  if (removeTags) {
    lines.push(t('actions.trade.remove-tags', { labels: removeTags }));
  }
  const addMistakes = labels(summary.add_mistakes);
  if (addMistakes) {
    lines.push(t('actions.trade.add-mistakes', { labels: addMistakes }));
  }
  const removeMistakes = labels(summary.remove_mistakes);
  if (removeMistakes) {
    lines.push(t('actions.trade.remove-mistakes', { labels: removeMistakes }));
  }
  return lines;
}

function hasPricedLegs(trade: TradeData): boolean {
  return [...(trade.entries ?? []), ...(trade.exits ?? [])].some(
    (leg) =>
      (typeof leg.size === 'number' && leg.size > 0) ||
      (typeof leg.price === 'number' && leg.price > 0)
  );
}

function checkAgainstTrade(
  changes: TradeChanges,
  current: TradeData,
  tradeType: TradeNoteType
): void {
  const { set } = changes;
  const assetType = set.asset_type ?? current.assetType;
  if (
    set.asset_type === 'options' &&
    current.assetType !== 'options' &&
    set.option === undefined
  ) {
    throw new ActionPlanError('invalid_request', 'set.option');
  }
  if (set.option !== undefined && assetType !== 'options') {
    throw new ActionPlanError('invalid_request', 'set.option');
  }
  checkDetailFields(
    {
      ...set,
      commission:
        set.commission === undefined && current.hasExplicitCommission
          ? current.commission
          : set.commission,
      commission_type:
        set.commission_type ??
        (current.hasExplicitCommission ? current.commissionType : undefined),
    },
    'set.',
    assetType,
    tradeType
  );
  if (changes.dividends) {
    checkDividendsAllowed(assetType, tradeType, 'dividends');
  }
  if (
    set.commission_type !== undefined &&
    typeof set.commission !== 'number' &&
    !(set.commission === undefined && current.hasExplicitCommission === true)
  ) {
    throw new ActionPlanError('invalid_request', 'set.commission_type');
  }
  const directPnl =
    set.direct_pnl === undefined
      ? current.useDirectPnLInput === true
      : set.direct_pnl !== null;
  if (changes.removeExecutions && !directPnl) {
    throw new ActionPlanError('invalid_request', 'remove_executions');
  }
  if (set.entry_time !== undefined || set.exit_time !== undefined) {
    const field =
      set.entry_time !== undefined ? 'set.entry_time' : 'set.exit_time';
    if (
      !directPnl ||
      changes.executions !== undefined ||
      (!changes.removeExecutions && hasPricedLegs(current))
    ) {
      throw new ActionPlanError('invalid_request', field);
    }
    const { entry, exit } = resultOnlyTimes(current, set);
    if (exit < entry) {
      throw new ActionPlanError('invalid_request', 'set.exit_time');
    }
  }
}

function addedInstrument(
  instruments: TradeUpdateActionDependencies['instruments'],
  changes: TradeChanges,
  next: TradeData
): { instrument: string; assetType: string } | undefined {
  if (
    (changes.set.instrument === undefined &&
      changes.set.asset_type === undefined) ||
    next.instrument === undefined ||
    next.assetType === undefined ||
    instruments.has(next.instrument, next.assetType)
  ) {
    return undefined;
  }
  return { instrument: next.instrument, assetType: next.assetType };
}

export class TradeUpdateAction implements ActionDefinition<'trade.update'> {
  constructor(private readonly deps: TradeUpdateActionDependencies) {}

  async plan(
    input: TradeUpdateInput,
    context: ActionPlanContext
  ): Promise<ActionPlan<'trade.update'>> {
    const { signal } = context;
    throwIfAborted(signal);
    const balanceRisk = input.set?.risk_from_balance;
    if (balanceRisk !== undefined && input.set?.risk_amount !== undefined) {
      throw new ActionPlanError('invalid_request', 'set.risk_from_balance');
    }
    let changes = this.resolveChanges(input);

    const record = await this.resolveTrade(input.trade_id, signal);
    if (!record) throw new ActionPlanError('not_found', 'trade_id');
    if (
      changes.set.missed_reason !== undefined &&
      record.tradeType !== 'missed'
    ) {
      throw new ActionPlanError('unsupported_capability', 'set.missed_reason');
    }
    if (
      changes.set.exit_reason !== undefined &&
      record.tradeType !== 'missed'
    ) {
      throw new ActionPlanError('unsupported_capability', 'set.exit_reason');
    }
    if (
      changes.set.take_profit !== undefined &&
      record.tradeType !== 'regular'
    ) {
      throw new ActionPlanError('unsupported_capability', 'set.take_profit');
    }
    if (changes.takeProfits !== undefined && record.tradeType !== 'regular') {
      throw new ActionPlanError('unsupported_capability', 'take_profits');
    }
    const lookup = await this.resolveEntities(changes, signal);
    if (lookup.account === null) {
      throw new ActionPlanError('not_found', 'set.account_id');
    }
    if (lookup.setups === null) {
      throw new ActionPlanError(
        'not_found',
        changes.set.setup_ids === undefined ? 'set.setup_id' : 'set.setup_ids'
      );
    }
    const entities: ResolvedEntities = {
      account: lookup.account,
      setups: lookup.setups,
    };
    if (changes.set.take_profit !== undefined) {
      await this.validateSingleTakeProfit(record, signal);
    }

    const revision =
      await this.deps.tradeService.getCurrentTradeMutationRevision(
        record.file.path
      );
    throwIfAborted(signal);
    const current = await this.readTrade(record, signal);
    if (!current) throw new ActionPlanError('not_found', 'trade_id');
    if (
      changes.set.stop_loss !== undefined &&
      (current.stopLosses?.length ?? 0) > 1
    ) {
      throw new ActionPlanError('unsupported_capability', 'set.stop_loss');
    }
    if (
      changes.set.setup_id !== undefined &&
      (current.setup?.length ?? 0) > 1
    ) {
      throw new ActionPlanError(
        'unsupported_capability',
        'set.setup_id',
        'trade_has_multiple_setups'
      );
    }
    if (isTradeExecutionOwnedBySync(current)) {
      if (changes.executions)
        throw new ActionPlanError('unsupported_capability', 'executions');
      const owned = MANUAL_ONLY_FIELDS.find(
        (field) => changes.set[field] !== undefined
      );
      if (owned)
        throw new ActionPlanError('unsupported_capability', `set.${owned}`);
      if (changes.removeExecutions) {
        throw new ActionPlanError(
          'unsupported_capability',
          'remove_executions'
        );
      }
      if (changes.dividends) {
        throw new ActionPlanError('unsupported_capability', 'dividends');
      }
    }
    checkAgainstTrade(changes, current, record.tradeType);
    const changeContext = this.changeContext();
    if (affectsForexConversion(changes)) {
      const unresolved = applyChanges(
        current,
        changes,
        entities,
        changeContext
      );
      if (unresolved) {
        changes = {
          ...changes,
          forex: await resolveForexConversion({
            trade: unresolved,
            type: record.tradeType,
            requested: changes.set.forex_conversion_rate,
            field: 'set.forex_conversion_rate',
            globalCurrency: changeContext.globalCurrency,
            lookup: this.deps.forexRates,
          }),
        };
        throwIfAborted(signal);
      }
    }
    const applied = applyChanges(current, changes, entities, changeContext);
    if (!applied)
      throw new ActionPlanError('unsupported_capability', 'set.take_profit');
    if (balanceRisk) {
      const amount = await planRiskFromBalance({
        trade: applied,
        input: balanceRisk,
        getAccounts: this.deps.getRiskAccounts,
        resolveAccountId: (id) =>
          this.deps.entityIdentityService.resolveAccountId(id),
        currency: changeContext.globalCurrency,
        field: 'set.risk_from_balance',
      });
      throwIfAborted(signal);
      changes.set.risk_amount = amount;
      applied.riskAmount = amount;
    }
    const next = prepareWrite(applied, changes, record.tradeType, current);
    if (!next) {
      throw new ActionPlanError(
        'invalid_request',
        changes.executions
          ? 'executions'
          : changes.removeExecutions
            ? 'remove_executions'
            : changes.set.direct_pnl !== undefined
              ? 'set.direct_pnl'
              : 'set.entry_time'
      );
    }
    if (
      changes.set.unrealized_price_snapshot !== undefined &&
      changes.set.unrealized_price_snapshot !== null &&
      !isTradeOpenWithContext(next)
    ) {
      throw new ActionPlanError(
        'invalid_request',
        'set.unrealized_price_snapshot'
      );
    }
    const brokenTotal = validateTargetTotals(next, {
      stopLosses: changes.stopLosses !== undefined,
      takeProfits: changes.takeProfits !== undefined,
    });
    if (brokenTotal) throw new ActionPlanError('invalid_request', brokenTotal);
    const currentNotes = await this.readNotesForEdit(
      record,
      changes.journal.notes,
      signal
    );
    const reviewAnswers =
      changes.reviewAnswers === undefined
        ? null
        : await planTradeReviewAnswers({
            requested: changes.reviewAnswers,
            file: record.file,
            content: await this.deps.tradeService.readTradeContent(record.file),
            source: this.deps.tradeReview,
            signal,
          });
    throwIfAborted(signal);
    const fieldsSummary = effectiveSummary(
      record.tradeId,
      revision.tradeRevision,
      changes,
      input,
      current,
      next,
      {}
    );
    const summary = effectiveSummary(
      record.tradeId,
      revision.tradeRevision,
      changes,
      input,
      current,
      next,
      effectiveJournalEdit(changes, current, currentNotes, '')
    );
    if (reviewAnswers) {
      summary.review_answers = structuredClone(reviewAnswers.requested);
      summary.effective = true;
    }

    return {
      target: `trade:${record.tradeId}`,
      writes: [`note:${record.file.path}`],
      dependsOn: changes.customFields.map(
        (change) => `custom_field:${change.field.id}`
      ),
      summary,
      affectedNotes: summary.effective ? 1 : 0,
      display: {
        target: record.file.basename,
        changes: describeChanges(
          summary,
          entities,
          new Map(
            changes.customFields.map((change) => [
              change.field.id,
              change.field.label,
            ])
          ),
          { current, next }
        ).concat(
          (reviewAnswers?.labels ?? []).map(({ label, cleared }) =>
            t(
              cleared
                ? 'actions.trade.review-answer.clear'
                : 'actions.trade.review-answer.set',
              { question: label }
            )
          )
        ),
      },
      baseContent:
        context.origin === 'ui'
          ? await tradeEditState(
              this.deps.tradeService,
              record.file.path,
              revision.contentRevision
            )
          : undefined,
      execute: (executionSignal) =>
        this.execute({
          record,
          changes,
          adds: addedInstrument(this.deps.instruments, changes, next),
          wireCustomFields: input.custom_fields ?? [],
          revision,
          effective: summary.effective,
          fieldsEffective: fieldsSummary.effective,
          reviewAnswers,
          origin: context.origin,
          signal: executionSignal,
        }),
    };
  }

  private resolveChanges(input: TradeUpdateInput): TradeChanges {
    return {
      ...this.canonicalizeAddedTags(
        this.canonicalizeAddedMistakes(normalizeInput(input))
      ),
      customFields: resolveCustomFieldChanges(
        input.custom_fields ?? [],
        this.deps.customFields,
        'custom_fields'
      ),
    };
  }

  private changeContext(): TradeChangeContext {
    return {
      calculateCommission: this.deps.calculateCommission,
      contractDefaults: (instrument, assetType) =>
        this.deps.instruments.contractDefaults(instrument, assetType),
      instrumentCurrency: (instrument, assetType) =>
        this.deps.instruments.currency(instrument, assetType),
      globalCurrency: this.deps.getGlobalCurrency(),
    };
  }

  private async execute(frozen: {
    record: AgentTradeIdentityRecord;
    changes: TradeChanges;
    adds?: { instrument: string; assetType: string };
    wireCustomFields: NonNullable<TradeUpdateInput['custom_fields']>;
    revision: { tradeRevision: number; contentRevision: string };
    effective: boolean;
    fieldsEffective: boolean;
    reviewAnswers: TradeReviewAnswerPlan | null;
    origin: ActionPlanContext['origin'];
    signal: AbortSignal;
  }): Promise<ActionExecution<'trade.update'>> {
    const { record, changes, revision, signal } = frozen;
    throwIfAborted(signal);
    const resolved = await this.resolveTrade(record.tradeId, signal);
    if (!resolved || resolved.file.path !== record.file.path) {
      throw new ActionExecutionError('not_found', false);
    }
    if (resolved.tradeType !== record.tradeType) {
      throw new ActionExecutionError('conflict', false);
    }
    if (!frozen.effective) {
      const current =
        await this.deps.tradeService.getCurrentTradeMutationRevision(
          record.file.path
        );
      if (
        current.tradeRevision !== revision.tradeRevision ||
        current.contentRevision !== revision.contentRevision
      ) {
        throw new ActionExecutionError('conflict', false);
      }
      return new ActionExecution(
        { trade_id: record.tradeId, trade_revision: revision.tradeRevision },
        { restoreInput: 'unchanged' }
      );
    }
    const entities = requireResolved(
      await this.resolveEntities(changes, signal)
    );
    if (!entities) throw new ActionExecutionError('not_found', false);
    let current: TradeData | null;
    try {
      current = await this.readTrade(record, signal);
    } catch {
      throwIfAborted(signal);
      throw new ActionExecutionError('internal_error', true);
    }
    if (!current) throw new ActionExecutionError('not_found', false);
    const applied = applyChanges(
      current,
      changes,
      entities,
      this.changeContext()
    );
    if (!applied)
      throw new ActionExecutionError('unsupported_operation', false);
    const next = prepareWrite(applied, changes, record.tradeType, current);
    if (!next) throw new ActionExecutionError('conflict', false);
    let previousContent: string | undefined;
    if (changes.journal.notes !== undefined || frozen.reviewAnswers) {
      try {
        previousContent = await this.deps.tradeService.readTradeContent(
          record.file
        );
      } catch {
        throwIfAborted(signal);
        throw new ActionExecutionError('internal_error', true);
      }
      throwIfAborted(signal);
    }
    const journal = effectiveJournalEdit(
      changes,
      current,
      previousContent === undefined ? undefined : userNotes(previousContent),
      new Date().toISOString()
    );
    if (frozen.reviewAnswers) journal.reviewAnswers = frozen.reviewAnswers.edit;
    const latest = await this.deps.tradeService.getCurrentTradeMutationRevision(
      record.file.path
    );
    throwIfAborted(signal);
    if (
      latest.tradeRevision !== revision.tradeRevision ||
      latest.contentRevision !== revision.contentRevision
    ) {
      throw new ActionExecutionError('conflict', false);
    }
    if (!frozen.fieldsEffective && !hasJournalEdit(journal)) {
      throw new ActionExecutionError('conflict', false);
    }
    await this.addCreatedOptions(frozen.wireCustomFields, changes);
    if (
      frozen.adds &&
      !this.deps.instruments.has(frozen.adds.instrument, frozen.adds.assetType)
    ) {
      try {
        await this.deps.instruments.add(
          frozen.adds.instrument,
          frozen.adds.assetType
        );
      } catch {
        throw new ActionExecutionError('write_failed', true);
      }
    }
    throwIfAborted(signal);

    let receipt: { path: string; revision: number } = {
      path: record.file.path,
      revision: revision.tradeRevision,
    };
    const journaled = hasJournalEdit(journal);
    let fieldsBase = { previous: current, next, expected: revision };
    if (journaled) {
      const written = await this.writeJournal(record, journal, revision);
      receipt = { path: record.file.path, revision: written.tradeRevision };
      if (frozen.fieldsEffective) {
        fieldsBase = await this.afterJournal(
          record,
          changes,
          entities,
          written,
          signal
        );
      }
    }
    if (frozen.fieldsEffective) {
      receipt = await this.writeTradeFields(
        record,
        fieldsBase,
        frozen.origin,
        journaled
      );
    }
    const result = {
      trade_id: record.tradeId,
      trade_revision: receipt.revision,
    };
    if (frozen.origin !== 'agent') {
      return new ActionExecution(result, { restoreInput: null });
    }
    return new ActionExecution(
      result,
      await this.captureUndo(
        record,
        receipt,
        {
          trade: current,
          content: previousContent,
          reviewAnswers: frozen.reviewAnswers?.previous,
        },
        changes,
        signal
      )
    );
  }

  private async afterJournal(
    record: AgentTradeIdentityRecord,
    changes: TradeChanges,
    entities: ResolvedEntities,
    expected: { tradeRevision: number; contentRevision: string },
    signal: AbortSignal
  ): Promise<{
    previous: TradeData;
    next: TradeData;
    expected: { tradeRevision: number; contentRevision: string };
  }> {
    let previous: TradeData | null;
    try {
      previous = await this.readTrade(record, signal);
    } catch {
      throwIfAborted(signal);
      previous = null;
    }
    const applied =
      previous &&
      applyChanges(previous, changes, entities, this.changeContext());
    const next =
      previous &&
      applied &&
      prepareWrite(applied, changes, record.tradeType, previous);
    if (!previous || !next) {
      throw new ActionExecutionError('outcome_unknown', false);
    }
    return { previous, next, expected };
  }

  private async writeTradeFields(
    record: AgentTradeIdentityRecord,
    base: {
      previous: TradeData;
      next: TradeData;
      expected: { tradeRevision: number; contentRevision: string };
    },
    origin: ActionPlanContext['origin'],
    afterJournalWrite: boolean
  ): Promise<{ path: string; revision: number }> {
    const commitEventBatch =
      this.deps.tradeService.createTradeCommitEventBatch();
    try {
      return await this.deps.writer.update({
        path: record.file.path,
        previous: base.previous,
        next: base.next,
        sourceType: record.tradeType,
        type: record.tradeType,
        expected: base.expected,
        source: origin,
        commitEventBatch,
      });
    } catch (error) {
      if (afterJournalWrite) {
        throw new ActionExecutionError('outcome_unknown', false);
      }
      if (
        error instanceof TradeRevisionConflictError ||
        error instanceof TradeNoteConflictError
      ) {
        throw new ActionExecutionError('conflict', false);
      }
      throw new ActionExecutionError('write_failed', true);
    } finally {
      commitEventBatch.flush();
    }
  }

  private async writeJournal(
    record: AgentTradeIdentityRecord,
    journal: TradeJournalEntryEdit,
    expected: { tradeRevision: number; contentRevision: string }
  ): Promise<{ tradeRevision: number; contentRevision: string }> {
    try {
      return await this.deps.tradeService.updateTradeJournalEntry(
        record.file.path,
        journal,
        expected
      );
    } catch (error) {
      if (error instanceof TradeJournalPartialWriteError) {
        throw new ActionExecutionError('outcome_unknown', false);
      }
      if (error instanceof TradeRevisionConflictError) {
        throw new ActionExecutionError('conflict', false);
      }
      throw new ActionExecutionError('write_failed', true);
    }
  }

  private async readNotesForEdit(
    record: AgentTradeIdentityRecord,
    notes: string | undefined,
    signal: AbortSignal
  ): Promise<string | undefined> {
    if (notes === undefined) return undefined;
    const content = await this.deps.tradeService.readTradeContent(record.file);
    throwIfAborted(signal);
    if (textLength(userNotes(content)) > MAX_TEXT) {
      throw new ActionPlanError('unsupported_capability', 'set.notes');
    }
    if (replaceUserOwnedTradeNotes(content, notes) === null) {
      throw new ActionPlanError(
        replaceUserOwnedTradeNotes(content, '') === null
          ? 'unsupported_capability'
          : 'invalid_request',
        'set.notes'
      );
    }
    return userNotes(content);
  }

  private async captureUndo(
    record: AgentTradeIdentityRecord,
    receipt: { path: string; revision: number },
    previous: {
      trade: TradeData;
      content?: string;
      reviewAnswers?: WireReviewAnswers;
    },
    requested: TradeChanges,
    signal: AbortSignal
  ): Promise<ActionExecution<'trade.update'>['undo']> {
    const { tradeService } = this.deps;
    try {
      const edit = await tradeService.getTradeEditRevision(receipt.path);
      const after = await tradeService.getCurrentTradeMutationRevision(
        receipt.path
      );
      if (after.tradeRevision !== receipt.revision) {
        return { restoreInput: null };
      }
      const tradeContent = {
        path: receipt.path,
        editRevision: edit.editRevision,
      };
      if (receipt.path !== record.file.path) {
        return { restoreInput: null, tradeContent };
      }
      const written = await this.readTrade(record, signal);
      const writtenContent =
        previous.content === undefined
          ? undefined
          : await tradeService.readTradeContent(record.file);
      const reread = await tradeService.getTradeEditRevision(receipt.path);
      if (!written || reread.editRevision !== edit.editRevision) {
        return { restoreInput: null };
      }
      const restoreInput = await captureRestore(
        {
          entityIdentityService: this.deps.entityIdentityService,
          resolveChanges: (input) => this.resolveChanges(input),
          resolveEntities: (changes, entitySignal) =>
            this.resolveEntities(changes, entitySignal),
          context: this.changeContext(),
        },
        {
          tradeId: record.tradeId,
          requested,
          previous: previous.trade,
          written,
          notes:
            previous.content === undefined || writtenContent === undefined
              ? undefined
              : { previous: previous.content, written: writtenContent },
          ...(previous.reviewAnswers
            ? { reviewAnswers: previous.reviewAnswers }
            : {}),
          signal,
        }
      );
      return { restoreInput, tradeContent };
    } catch (error) {
      if (!signal.aborted) {
        console.warn('[Journalit] Could not capture a trade change:', error);
      }
      return { restoreInput: null };
    }
  }

  private async resolveTrade(
    tradeId: string,
    signal: AbortSignal
  ): Promise<AgentTradeIdentityRecord | undefined> {
    const record = await this.deps.tradeIdentityService.resolveTradeId(tradeId);
    throwIfAborted(signal);
    return record ?? undefined;
  }

  private async readTrade(
    record: AgentTradeIdentityRecord,
    signal: AbortSignal
  ): Promise<TradeData | null> {
    const data = normalizeExtractedTradeData(
      await this.deps.tradeService.extractTradeDataFromDisk(record.file)
    );
    throwIfAborted(signal);
    return data;
  }

  private async resolveEntities(
    changes: TradeChanges,
    signal: AbortSignal
  ): Promise<EntityLookup> {
    const accountId = changes.set.account_id;
    const setupId = changes.set.setup_id;
    const setupIds =
      setupId === undefined || setupId === null
        ? changes.set.setup_ids
        : [setupId];
    let account: string | null | undefined;
    let setups: string[] | null | undefined;
    if (accountId !== undefined && accountId !== null) {
      account =
        await this.deps.entityIdentityService.resolveAccountId(accountId);
      throwIfAborted(signal);
    }
    if (setupIds !== undefined) {
      setups = [];
      for (const id of setupIds) {
        const name = await this.deps.entityIdentityService.resolveSetupId(id);
        throwIfAborted(signal);
        if (name === null) return { account, setups: null };
        setups.push(name);
      }
    }
    return { account, setups };
  }

  private async validateSingleTakeProfit(
    record: AgentTradeIdentityRecord,
    signal: AbortSignal
  ): Promise<void> {
    const row = await this.deps.tradeIdentityService.readTradeSource(record);
    throwIfAborted(signal);
    if (!row) throw new ActionPlanError('not_found', 'trade_id');
    if (Array.isArray(row.takeProfits) && row.takeProfits.length > 1) {
      throw new ActionPlanError('unsupported_capability', 'set.take_profit');
    }
  }

  private async addCreatedOptions(
    wire: NonNullable<TradeUpdateInput['custom_fields']>,
    changes: TradeChanges
  ): Promise<void> {
    if (wire.length === 0) return;
    let current: CustomFieldChange[];
    try {
      current = resolveCustomFieldChanges(
        wire,
        this.deps.customFields,
        'custom_fields'
      );
    } catch {
      throw new ActionExecutionError('conflict', false);
    }
    if (
      JSON.stringify(current.map((change) => change.value)) !==
      JSON.stringify(changes.customFields.map((change) => change.value))
    ) {
      throw new ActionExecutionError('conflict', false);
    }
    try {
      for (const change of current) {
        for (const option of change.createdOptions) {
          await this.deps.customFields.addFieldOption(change.field.id, option);
        }
      }
    } catch {
      throw new ActionExecutionError('write_failed', true);
    }
  }

  private canonicalizeAddedTags(changes: TradeChanges): TradeChanges {
    if (changes.addTags.length === 0) return changes;
    return {
      ...changes,
      addTags: catalogTags(
        changes.addTags,
        this.deps.getAvailableTags(),
        'add_tags'
      ),
    };
  }

  private canonicalizeAddedMistakes(changes: TradeChanges): TradeChanges {
    if (changes.addMistakes.length === 0) return changes;
    return {
      ...changes,
      addMistakes: catalogMistakes(
        changes.addMistakes,
        this.deps.getAvailableMistakes(),
        'add_mistakes'
      ),
    };
  }
}
