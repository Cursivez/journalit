import { getTranslationsAcrossLocales, t } from '../../../lang/helpers';
import type { TranslationKey } from '../../../lang/locale/en';

export type TradeReviewCardField =
  | 'entry'
  | 'exit'
  | 'duration'
  | 'risk'
  | 'positionSize'
  | 'stopLoss'
  | 'takeProfit'
  | 'fees'
  | 'commission'
  | 'mae'
  | 'mfe'
  | 'account'
  | 'setup'
  | 'mistakes'
  | 'tags'
  | 'thesis'
  | 'notes'
  | 'customFields';

export type TradeReviewCustomFieldRef = `custom:${string}`;

export type TradeReviewFieldId =
  | TradeReviewCardField
  | TradeReviewCustomFieldRef;

export type TradeReviewFieldPlacement = 'cards' | 'visible' | 'collapsed';

export type TradeReviewFieldLayout = Record<
  TradeReviewFieldPlacement,
  TradeReviewFieldId[]
> & {
  hidden: TradeReviewCustomFieldRef[];
};

export type TradeReviewFieldGroup = TradeReviewFieldPlacement | 'hidden';

export type TradeReviewFieldGroups = Record<
  TradeReviewFieldGroup,
  TradeReviewFieldId[]
>;

export const TRADE_REVIEW_FIELD_PLACEMENTS: readonly TradeReviewFieldPlacement[] =
  ['cards', 'visible', 'collapsed'];

export const TRADE_REVIEW_FIELD_PLACEMENT_CONFIG_KEYS = {
  cards: 'primaryMetrics',
  visible: 'classificationFields',
  collapsed: 'moreContextFields',
} as const satisfies Record<
  TradeReviewFieldPlacement,
  keyof TradeReviewWidgetConfig
>;

const TRADE_REVIEW_METRIC_FIELDS: readonly TradeReviewCardField[] = [
  'entry',
  'exit',
  'duration',
  'risk',
  'positionSize',
  'stopLoss',
  'takeProfit',
  'fees',
  'commission',
  'mae',
  'mfe',
];

const TRADE_REVIEW_CHIP_FIELDS: readonly TradeReviewCardField[] = [
  'account',
  'setup',
  'mistakes',
  'tags',
];

export const TRADE_REVIEW_BUILT_IN_FIELDS: readonly TradeReviewCardField[] = [
  ...TRADE_REVIEW_METRIC_FIELDS,
  ...TRADE_REVIEW_CHIP_FIELDS,
  'thesis',
  'notes',
  'customFields',
];

const TRADE_REVIEW_BUILT_IN_FIELD_SET: ReadonlySet<string> = new Set(
  TRADE_REVIEW_BUILT_IN_FIELDS
);
const TRADE_REVIEW_METRIC_FIELD_SET: ReadonlySet<string> = new Set(
  TRADE_REVIEW_METRIC_FIELDS
);
const TRADE_REVIEW_CUSTOM_FIELD_PREFIX = 'custom:';

const DEFAULT_TRADE_REVIEW_FIELD_LAYOUT: Record<
  TradeReviewFieldPlacement,
  readonly TradeReviewFieldId[]
> = {
  cards: ['entry', 'exit', 'duration', 'risk'],
  visible: ['account', 'setup', 'mistakes', 'tags'],
  collapsed: ['thesis', 'notes', 'customFields'],
};

const LEGACY_FIELDS_PLACEMENT_SETS: Record<
  TradeReviewFieldPlacement,
  ReadonlySet<string>
> = {
  cards: TRADE_REVIEW_METRIC_FIELD_SET,
  visible: new Set(TRADE_REVIEW_CHIP_FIELDS),
  collapsed: new Set<string>([
    'positionSize',
    'stopLoss',
    'takeProfit',
    'fees',
    'commission',
    'mae',
    'mfe',
    'thesis',
    'notes',
    'customFields',
  ]),
};

export function toTradeReviewCustomFieldRef(
  customFieldId: string
): TradeReviewCustomFieldRef {
  return `${TRADE_REVIEW_CUSTOM_FIELD_PREFIX}${customFieldId}`;
}

export function isTradeReviewCustomFieldRef(
  field: TradeReviewFieldId
): field is TradeReviewCustomFieldRef {
  return field.startsWith(TRADE_REVIEW_CUSTOM_FIELD_PREFIX);
}

export function getTradeReviewCustomFieldId(
  field: TradeReviewCustomFieldRef
): string {
  return field.slice(TRADE_REVIEW_CUSTOM_FIELD_PREFIX.length);
}

function isTradeReviewFieldId(value: unknown): value is TradeReviewFieldId {
  if (typeof value !== 'string') return false;
  if (TRADE_REVIEW_BUILT_IN_FIELD_SET.has(value)) return true;
  return (
    value.startsWith(TRADE_REVIEW_CUSTOM_FIELD_PREFIX) &&
    value.length > TRADE_REVIEW_CUSTOM_FIELD_PREFIX.length &&
    !/[\s,]/.test(value)
  );
}

export function canPlaceTradeReviewField(
  field: TradeReviewFieldId,
  placement: TradeReviewFieldPlacement
): boolean {
  if (placement !== 'cards') return true;
  return (
    TRADE_REVIEW_METRIC_FIELD_SET.has(field) ||
    isTradeReviewCustomFieldRef(field)
  );
}

export function parseTradeReviewFieldList(value: string): TradeReviewFieldId[] {
  return value.split(',').flatMap((field): TradeReviewFieldId[] => {
    const normalizedField = field
      .trim()
      .replaceAll('[', '')
      .replaceAll(']', '')
      .replaceAll('"', '')
      .replaceAll("'", '');
    return isTradeReviewFieldId(normalizedField) ? [normalizedField] : [];
  });
}

export function resolveTradeReviewFieldLayout(
  config: TradeReviewWidgetConfig
): TradeReviewFieldLayout {
  const placed = new Set<TradeReviewFieldId>();
  const resolvePlacement = (
    placement: TradeReviewFieldPlacement
  ): TradeReviewFieldId[] => {
    const configured: unknown =
      config[TRADE_REVIEW_FIELD_PLACEMENT_CONFIG_KEYS[placement]];
    const source: readonly unknown[] = Array.isArray(configured)
      ? configured
      : Array.isArray(config.fields)
        ? config.fields.filter((field) =>
            LEGACY_FIELDS_PLACEMENT_SETS[placement].has(field)
          )
        : DEFAULT_TRADE_REVIEW_FIELD_LAYOUT[placement];
    const fields: TradeReviewFieldId[] = [];
    for (const field of source) {
      if (
        !isTradeReviewFieldId(field) ||
        placed.has(field) ||
        !canPlaceTradeReviewField(field, placement)
      ) {
        continue;
      }
      placed.add(field);
      fields.push(field);
    }
    return fields;
  };
  const cards = resolvePlacement('cards');
  const visible = resolvePlacement('visible');
  const collapsed = resolvePlacement('collapsed');
  const hidden: TradeReviewCustomFieldRef[] = [];
  for (const field of Array.isArray(config.hiddenFields)
    ? config.hiddenFields
    : []) {
    if (
      isTradeReviewFieldId(field) &&
      isTradeReviewCustomFieldRef(field) &&
      !placed.has(field)
    ) {
      placed.add(field);
      hidden.push(field);
    }
  }
  return { cards, visible, collapsed, hidden };
}

export function expandTradeReviewFieldGroups(
  layout: TradeReviewFieldLayout,
  customFieldIds: readonly string[]
): TradeReviewFieldGroups {
  const groups: TradeReviewFieldGroups = {
    cards: [...layout.cards],
    visible: [...layout.visible],
    collapsed: [...layout.collapsed],
    hidden: [...layout.hidden],
  };
  const grouped = new Set<TradeReviewFieldId>([
    ...groups.cards,
    ...groups.visible,
    ...groups.collapsed,
    ...groups.hidden,
  ]);
  const unassignedCustomFields = customFieldIds.flatMap((id) => {
    const field = toTradeReviewCustomFieldRef(id);
    return grouped.has(field) ? [] : [field];
  });
  const catchAllPlacement = TRADE_REVIEW_FIELD_PLACEMENTS.find((placement) =>
    groups[placement].includes('customFields')
  );
  if (catchAllPlacement) {
    const catchAll = groups[catchAllPlacement];
    catchAll.splice(
      catchAll.indexOf('customFields'),
      0,
      ...unassignedCustomFields
    );
  } else {
    groups.hidden.push(...unassignedCustomFields);
  }
  for (const field of TRADE_REVIEW_BUILT_IN_FIELDS) {
    if (!grouped.has(field)) groups.hidden.push(field);
  }
  return groups;
}

export function getTradeReviewBuiltInFieldLabel(
  field: TradeReviewCardField
): string {
  switch (field) {
    case 'entry':
      return t('widget.trade-review.field.entry');
    case 'exit':
      return t('widget.trade-review.field.exit');
    case 'duration':
      return t('widget.trade-review.field.duration');
    case 'risk':
      return t('widget.trade-review.field.risk');
    case 'positionSize':
      return t('widget.trade-review.field.position-size');
    case 'stopLoss':
      return t('widget.trade-review.field.stop-loss');
    case 'takeProfit':
      return t('widget.trade-review.field.take-profit');
    case 'fees':
      return t('widget.trade-review.field.fees');
    case 'commission':
      return t('widget.trade-review.field.commission');
    case 'mae':
      return t('widget.trade-review.field.mae');
    case 'mfe':
      return t('widget.trade-review.field.mfe');
    case 'account':
      return t('widget.trade-review.field.account');
    case 'setup':
      return t('widget.trade-review.field.setup');
    case 'mistakes':
      return t('widget.trade-review.field.mistakes');
    case 'tags':
      return t('widget.trade-review.field.tags');
    case 'thesis':
      return t('widget.trade-review.field.thesis');
    case 'notes':
      return t('widget.trade-review.field.notes');
    case 'customFields':
      return t('widget.trade-review.field.custom-fields');
  }
}

type TradeReviewQuestionType = 'text' | 'choice';

export interface TradeReviewChoiceOption {
  id: string;
  label: string;
}

interface TradeReviewQuestionCondition {
  questionId: string;
  optionId: string;
}

export interface TradeReviewQuestionConfig {
  id: string;
  label: string;
  placeholder?: string;
  type?: TradeReviewQuestionType;
  options?: TradeReviewChoiceOption[];
  visibleWhen?: TradeReviewQuestionCondition;
}

export interface TradeReviewWidgetConfig {
  defaultExpanded?: boolean;
  showReviewedTrades?: boolean;
  showOpenTrades?: boolean;
  fields?: TradeReviewFieldId[];
  primaryMetrics?: TradeReviewFieldId[];
  classificationFields?: TradeReviewFieldId[];
  moreContextFields?: TradeReviewFieldId[];
  hiddenFields?: TradeReviewCustomFieldRef[];
  showImages?: boolean;
  notesSections?: string[];
  winQuestions?: TradeReviewQuestionConfig[];
  lossQuestions?: TradeReviewQuestionConfig[];
  breakevenQuestions?: TradeReviewQuestionConfig[];
  openQuestions?: TradeReviewQuestionConfig[];
}

export type TradeReviewOutcome = 'win' | 'loss' | 'breakeven' | 'open';

export const TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST = [
  'winQuestions',
  'lossQuestions',
  'breakevenQuestions',
  'openQuestions',
] as const;

export type TradeReviewQuestionConfigKey =
  (typeof TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST)[number];

export const TRADE_REVIEW_QUESTION_CONFIG_KEYS: Record<
  TradeReviewOutcome,
  TradeReviewQuestionConfigKey
> = {
  win: 'winQuestions',
  loss: 'lossQuestions',
  breakeven: 'breakevenQuestions',
  open: 'openQuestions',
};

const DEFAULT_WIN_QUESTIONS: TradeReviewQuestionConfig[] = [
  {
    id: 'win-what-worked',
    label: t('widget.trade-review.question.win-what-worked'),
    placeholder: t('widget.trade-review.placeholder.win-what-worked'),
  },
  {
    id: 'win-repeatable',
    label: t('widget.trade-review.question.win-repeatable'),
    placeholder: t('widget.trade-review.placeholder.win-repeatable'),
  },
  {
    id: 'win-key-lesson',
    label: t('widget.trade-review.question.key-lesson'),
    placeholder: t('widget.trade-review.placeholder.key-lesson'),
  },
];

const DEFAULT_LOSS_QUESTIONS: TradeReviewQuestionConfig[] = [
  {
    id: 'loss-what-went-wrong',
    label: t('widget.trade-review.question.loss-what-went-wrong'),
    placeholder: t('widget.trade-review.placeholder.loss-what-went-wrong'),
  },
  {
    id: 'loss-valid-or-mistake',
    label: t('widget.trade-review.question.loss-valid-or-mistake'),
    placeholder: t('widget.trade-review.placeholder.loss-valid-or-mistake'),
  },
  {
    id: 'loss-avoid-next-time',
    label: t('widget.trade-review.question.loss-avoid-next-time'),
    placeholder: t('widget.trade-review.placeholder.loss-avoid-next-time'),
  },
];

const DEFAULT_BREAKEVEN_QUESTIONS: TradeReviewQuestionConfig[] = [
  {
    id: 'be-managed-correctly',
    label: t('widget.trade-review.question.be-managed-correctly'),
    placeholder: t('widget.trade-review.placeholder.be-managed-correctly'),
  },
  {
    id: 'be-key-lesson',
    label: t('widget.trade-review.question.key-lesson'),
    placeholder: t('widget.trade-review.placeholder.key-lesson'),
  },
];

const DEFAULT_OPEN_QUESTIONS: TradeReviewQuestionConfig[] = [];
const DEFAULT_TRADE_REVIEW_QUESTION_LABEL_KEY_BY_ID = new Map<
  string,
  TranslationKey
>([
  ['win-what-worked', 'widget.trade-review.question.win-what-worked'],
  ['win-repeatable', 'widget.trade-review.question.win-repeatable'],
  ['win-key-lesson', 'widget.trade-review.question.key-lesson'],
  ['loss-what-went-wrong', 'widget.trade-review.question.loss-what-went-wrong'],
  [
    'loss-valid-or-mistake',
    'widget.trade-review.question.loss-valid-or-mistake',
  ],
  ['loss-avoid-next-time', 'widget.trade-review.question.loss-avoid-next-time'],
  ['be-managed-correctly', 'widget.trade-review.question.be-managed-correctly'],
  ['be-key-lesson', 'widget.trade-review.question.key-lesson'],
]);
let defaultTradeReviewQuestionLabelsById: Map<string, string[]> | null = null;

export function getAllLocalizedDefaultTradeReviewQuestionLabels(
  questionId: string
): string[] {
  if (!defaultTradeReviewQuestionLabelsById) {
    const translationsByKey = getTranslationsAcrossLocales(
      Array.from(
        new Set(DEFAULT_TRADE_REVIEW_QUESTION_LABEL_KEY_BY_ID.values())
      )
    );
    defaultTradeReviewQuestionLabelsById = new Map(
      Array.from(DEFAULT_TRADE_REVIEW_QUESTION_LABEL_KEY_BY_ID, ([id, key]) => [
        id,
        translationsByKey.get(key) ?? [],
      ])
    );
  }
  return defaultTradeReviewQuestionLabelsById.get(questionId) ?? [];
}

function getDefaultTradeReviewQuestions(
  outcome: TradeReviewOutcome
): TradeReviewQuestionConfig[] {
  switch (outcome) {
    case 'win':
      return DEFAULT_WIN_QUESTIONS;
    case 'loss':
      return DEFAULT_LOSS_QUESTIONS;
    case 'breakeven':
      return DEFAULT_BREAKEVEN_QUESTIONS;
    case 'open':
      return DEFAULT_OPEN_QUESTIONS;
  }
}

export function resolveTradeReviewQuestions(
  config: TradeReviewWidgetConfig,
  outcome: TradeReviewOutcome
): TradeReviewQuestionConfig[] {
  return (
    config[TRADE_REVIEW_QUESTION_CONFIG_KEYS[outcome]] ??
    getDefaultTradeReviewQuestions(outcome)
  );
}

export function normalizeQuestionPart(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

export function hasWellFormedUnicode(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const codeUnit = value.charCodeAt(index);
    if (codeUnit >= 0xd800 && codeUnit <= 0xdbff) {
      if (index + 1 >= value.length) return false;
      const nextCodeUnit = value.charCodeAt(index + 1);
      if (nextCodeUnit < 0xdc00 || nextCodeUnit > 0xdfff) return false;
      index += 1;
    } else if (codeUnit >= 0xdc00 && codeUnit <= 0xdfff) {
      return false;
    }
  }
  return true;
}

function isTradeReviewChoiceOption(
  value: unknown
): value is TradeReviewChoiceOption {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'label' in value &&
    typeof value.label === 'string'
  );
}

function isTradeReviewQuestionCondition(
  value: unknown
): value is TradeReviewQuestionCondition {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  return (
    'questionId' in value &&
    typeof value.questionId === 'string' &&
    'optionId' in value &&
    typeof value.optionId === 'string'
  );
}

export function isTradeReviewQuestionConfig(
  value: unknown
): value is TradeReviewQuestionConfig {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'label' in value &&
    typeof value.label === 'string' &&
    (!('placeholder' in value) ||
      value.placeholder === undefined ||
      typeof value.placeholder === 'string') &&
    (!('type' in value) ||
      value.type === undefined ||
      value.type === 'text' ||
      value.type === 'choice') &&
    (!('options' in value) ||
      value.options === undefined ||
      (Array.isArray(value.options) &&
        value.options.every(isTradeReviewChoiceOption))) &&
    (!('visibleWhen' in value) ||
      value.visibleWhen === undefined ||
      isTradeReviewQuestionCondition(value.visibleWhen))
  );
}

export function hasUnambiguousChoiceOptions(
  question: TradeReviewQuestionConfig
): boolean {
  if (question.type !== 'choice') return true;
  if (!question.options || question.options.length === 0) return false;
  const optionIds = question.options.map((option) =>
    normalizeQuestionPart(option.id)
  );
  const optionLabels = question.options.map((option) =>
    normalizeQuestionPart(option.label)
  );
  return (
    optionIds.every(Boolean) &&
    optionIds.every(hasWellFormedUnicode) &&
    optionLabels.every(Boolean) &&
    new Set(optionIds).size === optionIds.length &&
    new Set(optionLabels).size === optionLabels.length
  );
}

export function isChoiceTradeReviewQuestion(
  question: TradeReviewQuestionConfig
): boolean {
  return (
    question.type === 'choice' &&
    (question.options?.some((option) => option.label.trim() !== '') ?? false)
  );
}

export function hasConditionalCycle(
  question: TradeReviewQuestionConfig,
  questionsById: Map<string, TradeReviewQuestionConfig>
): boolean {
  const visited = new Set<string>([question.id]);
  let current = question;
  while (current.visibleWhen) {
    const parent = questionsById.get(current.visibleWhen.questionId);
    if (!parent) return false;
    if (visited.has(parent.id)) return true;
    visited.add(parent.id);
    current = parent;
  }
  return false;
}

export function wouldCreateTradeReviewQuestionCycle(
  questions: TradeReviewQuestionConfig[],
  questionId: string,
  candidateParentId: string
): boolean {
  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  const visited = new Set<string>();
  let current = questionsById.get(candidateParentId);
  while (current) {
    if (current.id === questionId) return true;
    if (visited.has(current.id)) return false;
    visited.add(current.id);
    current = current.visibleWhen
      ? questionsById.get(current.visibleWhen.questionId)
      : undefined;
  }
  return false;
}

export function resolveVisibleTradeReviewQuestions(
  questions: TradeReviewQuestionConfig[],
  getAnswer: (question: TradeReviewQuestionConfig) => string,
  getSelectedOptionId?: (
    question: TradeReviewQuestionConfig
  ) => string | undefined
): TradeReviewQuestionConfig[] {
  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  const visibility = new Map<string, boolean>();
  const resolveVisibility = (question: TradeReviewQuestionConfig): boolean => {
    const cached = visibility.get(question.id);
    if (cached !== undefined) return cached;
    if (hasConditionalCycle(question, questionsById)) return true;
    const condition = question.visibleWhen;
    if (!condition || condition.questionId === question.id) {
      visibility.set(question.id, true);
      return true;
    }
    const parent = questionsById.get(condition.questionId);
    if (!parent || !isChoiceTradeReviewQuestion(parent)) {
      visibility.set(question.id, true);
      return true;
    }
    const option = parent.options?.find(
      (candidate) => candidate.id === condition.optionId
    );
    if (!option) {
      visibility.set(question.id, true);
      return true;
    }
    const isVisible =
      resolveVisibility(parent) &&
      (getSelectedOptionId?.(parent) === condition.optionId ||
        (!getSelectedOptionId?.(parent) &&
          getAnswer(parent).trim() === option.label.trim()));
    visibility.set(question.id, isVisible);
    return isVisible;
  };
  return questions.filter(resolveVisibility);
}

export function resolveTradeReviewQuestionDepths(
  questions: TradeReviewQuestionConfig[]
): Map<string, number> {
  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  const depths = new Map<string, number>();

  questions.forEach((question) => {
    if (hasConditionalCycle(question, questionsById)) {
      depths.set(question.id, 0);
      return;
    }
    let depth = 0;
    let current = question;
    while (current.visibleWhen) {
      const parent = questionsById.get(current.visibleWhen.questionId);
      const hasReferencedOption = parent?.options?.some(
        (option) => option.id === current.visibleWhen?.optionId
      );
      if (
        !parent ||
        !isChoiceTradeReviewQuestion(parent) ||
        !hasReferencedOption
      ) {
        depth = 0;
        break;
      }
      depth += 1;
      current = parent;
    }
    depths.set(question.id, depth);
  });
  return depths;
}

export function orderTradeReviewQuestionsByHierarchy(
  questions: TradeReviewQuestionConfig[]
): TradeReviewQuestionConfig[] {
  const depths = resolveTradeReviewQuestionDepths(questions);
  const childrenByParentId = new Map<string, TradeReviewQuestionConfig[]>();
  const roots: TradeReviewQuestionConfig[] = [];
  for (const question of questions) {
    const parentId = question.visibleWhen?.questionId;
    if ((depths.get(question.id) ?? 0) === 0 || !parentId) {
      roots.push(question);
      continue;
    }
    const children = childrenByParentId.get(parentId) ?? [];
    children.push(question);
    childrenByParentId.set(parentId, children);
  }

  const ordered: TradeReviewQuestionConfig[] = [];
  const appendQuestion = (question: TradeReviewQuestionConfig): void => {
    ordered.push(question);
    (childrenByParentId.get(question.id) ?? []).forEach(appendQuestion);
  };
  roots.forEach(appendQuestion);
  return ordered;
}
