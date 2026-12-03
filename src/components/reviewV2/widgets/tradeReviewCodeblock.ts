import { parseYaml } from 'obsidian';
import {
  hasConditionalCycle,
  hasUnambiguousChoiceOptions,
  hasWellFormedUnicode,
  isChoiceTradeReviewQuestion,
  isTradeReviewCustomFieldRef,
  isTradeReviewQuestionConfig,
  normalizeQuestionPart,
  parseTradeReviewFieldList,
  TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST,
  type TradeReviewQuestionConfig,
  type TradeReviewQuestionConfigKey,
  type TradeReviewWidgetConfig,
} from './tradeReviewConfig';

function normalizeTradeReviewQuestionForSerialization(
  question: TradeReviewQuestionConfig
): TradeReviewQuestionConfig | undefined {
  const id = normalizeQuestionPart(question.id);
  const label = normalizeQuestionPart(question.label);
  if (!id || !label) return undefined;
  const normalized: TradeReviewQuestionConfig = { id, label };
  const placeholder = question.placeholder
    ? normalizeQuestionPart(question.placeholder)
    : '';
  if (placeholder) normalized.placeholder = placeholder;
  if (question.type === 'choice') {
    normalized.type = 'choice';
    normalized.options = (question.options ?? []).flatMap((option) => {
      const optionId = normalizeQuestionPart(option.id);
      const optionLabel = normalizeQuestionPart(option.label);
      return optionId && optionLabel
        ? [{ id: optionId, label: optionLabel }]
        : [];
    });
  }
  if (question.visibleWhen) {
    const questionId = normalizeQuestionPart(question.visibleWhen.questionId);
    const optionId = normalizeQuestionPart(question.visibleWhen.optionId);
    if (questionId && optionId && questionId !== id) {
      normalized.visibleWhen = { questionId, optionId };
    }
  }
  return normalized;
}

function normalizeTradeReviewQuestionsForWriting(
  value: unknown
): TradeReviewQuestionConfig[] | undefined {
  if (!Array.isArray(value)) return undefined;
  if (value.length === 0) return [];
  const questions = value.flatMap(
    (item: unknown): TradeReviewQuestionConfig[] => {
      if (!isTradeReviewQuestionConfig(item)) return [];
      const normalized = normalizeTradeReviewQuestionForSerialization(item);
      return normalized ? [normalized] : [];
    }
  );
  return questions.length > 0 ? questions : undefined;
}

function requiresStructuredEncoding(
  question: TradeReviewQuestionConfig
): boolean {
  return question.type !== undefined || question.visibleWhen !== undefined;
}

export function serializeTradeReviewQuestions(
  value: unknown
): string | undefined {
  const normalizedQuestions = normalizeTradeReviewQuestionsForWriting(value);
  if (normalizedQuestions === undefined) return undefined;
  if (normalizedQuestions.length === 0) return '[]';

  if (normalizedQuestions.some(requiresStructuredEncoding)) {
    return `v3:${encodeURIComponent(JSON.stringify(normalizedQuestions))}`;
  }

  const questions = normalizedQuestions.map((question) => [
    question.id,
    question.label,
    question.placeholder ?? '',
  ]);
  const requiresVersionedEncoding = questions.some((question) =>
    question.some((part) => /[|;\\]/.test(part))
  );
  const serialized = questions
    .map((question) =>
      question
        .map((part) =>
          requiresVersionedEncoding ? encodeURIComponent(part) : part
        )
        .join('|')
    )
    .join(';');
  return requiresVersionedEncoding ? `v2:${serialized}` : serialized;
}

function normalizeTradeReviewQuestionGraph(
  value: unknown,
  allowEmpty: boolean
): TradeReviewQuestionConfig[] | undefined {
  if (!Array.isArray(value) || (!allowEmpty && value.length === 0)) {
    return undefined;
  }
  const questions: TradeReviewQuestionConfig[] = [];
  const questionIds = new Set<string>();
  for (const question of value) {
    if (
      !isTradeReviewQuestionConfig(question) ||
      !hasUnambiguousChoiceOptions(question)
    ) {
      return undefined;
    }
    const questionId = normalizeQuestionPart(question.id);
    const questionLabel = normalizeQuestionPart(question.label);
    if (
      !questionId ||
      !hasWellFormedUnicode(questionId) ||
      !questionLabel ||
      questionIds.has(questionId)
    ) {
      return undefined;
    }
    if (question.visibleWhen) {
      const parentId = normalizeQuestionPart(question.visibleWhen.questionId);
      const optionId = normalizeQuestionPart(question.visibleWhen.optionId);
      if (
        !parentId ||
        !hasWellFormedUnicode(parentId) ||
        !optionId ||
        !hasWellFormedUnicode(optionId) ||
        parentId === questionId
      ) {
        return undefined;
      }
    }
    const normalized = normalizeTradeReviewQuestionForSerialization(question);
    if (!normalized) return undefined;
    questionIds.add(questionId);
    questions.push(normalized);
  }

  const questionsById = new Map(
    questions.map((question) => [question.id, question])
  );
  for (const question of questions) {
    const condition = question.visibleWhen;
    if (!condition) continue;
    const parent = questionsById.get(condition.questionId);
    if (!parent || !isChoiceTradeReviewQuestion(parent)) return undefined;
    if (!parent.options?.some((option) => option.id === condition.optionId)) {
      return undefined;
    }
    if (hasConditionalCycle(question, questionsById)) return undefined;
  }
  return questions;
}

export function isValidTradeReviewQuestionGraph(value: unknown): boolean {
  return normalizeTradeReviewQuestionGraph(value, true) !== undefined;
}

function parseStructuredTradeReviewQuestions(
  serialized: string
): TradeReviewQuestionConfig[] | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(decodeURIComponent(serialized));
  } catch {
    return undefined;
  }
  return normalizeTradeReviewQuestionGraph(parsed, false);
}

export function parseTradeReviewQuestions(
  value: string
): TradeReviewQuestionConfig[] | undefined {
  if (value.trim() === '[]') return [];
  if (value.startsWith('v3:')) {
    return parseStructuredTradeReviewQuestions(value.slice(3));
  }

  const isVersioned = value.startsWith('v2:');
  const serializedQuestions = isVersioned ? value.slice(3) : value;

  const questions = serializedQuestions
    .split(';')
    .flatMap((serializedQuestion): TradeReviewQuestionConfig[] => {
      let fields = serializedQuestion.split('|').map((part) => part.trim());
      if (isVersioned) {
        try {
          fields = fields.map((part) => decodeURIComponent(part));
        } catch {
          return [];
        }
      }
      const [id = '', label = '', placeholder = ''] = fields;
      if (!id || !label) return [];
      return [{ id, label, placeholder: placeholder || undefined }];
    });
  return questions.length > 0 ? questions : undefined;
}

function toNotesSectionHeadings(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const headings = value.filter(
    (item): item is string => typeof item === 'string' && item.trim() !== ''
  );
  return headings.length > 0 ? headings : undefined;
}

export function serializeTradeReviewNotesSections(
  value: unknown
): string | undefined {
  const headings = toNotesSectionHeadings(value);
  return headings ? JSON.stringify(headings) : undefined;
}

function parseTradeReviewNotesSections(value: string): string[] | undefined {
  try {
    return toNotesSectionHeadings(JSON.parse(value));
  } catch {
    return undefined;
  }
}

export const TRADE_REVIEW_SHARED_QUESTIONS_KEY = 'questions';

type TradeReviewQuestionListKey =
  | TradeReviewQuestionConfigKey
  | typeof TRADE_REVIEW_SHARED_QUESTIONS_KEY;

const TRADE_REVIEW_QUESTION_LIST_KEYS: ReadonlySet<string> = new Set<string>([
  TRADE_REVIEW_SHARED_QUESTIONS_KEY,
  ...TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST,
]);

function isTradeReviewQuestionListKey(
  key: string
): key is TradeReviewQuestionListKey {
  return TRADE_REVIEW_QUESTION_LIST_KEYS.has(key);
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function fromYamlQuestion(value: unknown): unknown {
  if (!isPlainRecord(value) || value.visibleWhen === undefined) return value;
  const { visibleWhen, ...question } = value;
  if (!isPlainRecord(visibleWhen)) return value;
  return {
    ...question,
    visibleWhen: {
      questionId: visibleWhen.question,
      optionId: visibleWhen.option,
    },
  };
}

function parseTradeReviewQuestionYaml(
  yaml: string
): TradeReviewQuestionConfig[] | undefined {
  let parsed: unknown;
  try {
    parsed = parseYaml(yaml);
  } catch {
    return undefined;
  }
  if (!Array.isArray(parsed)) return undefined;
  return normalizeTradeReviewQuestionGraph(parsed.map(fromYamlQuestion), false);
}

function findTradeReviewYamlListEnd(lines: string[], start: number): number {
  let end = start;
  while (end < lines.length && /^(\s|-|#|$)/.test(lines[end])) end += 1;
  return end;
}

function toYamlString(value: string): string {
  return JSON.stringify(value);
}

function formatTradeReviewQuestionYamlLines(
  questions: TradeReviewQuestionConfig[]
): string[] {
  return questions.flatMap((question) => {
    const lines = [`  - id: ${toYamlString(question.id)}`];
    if (question.type === 'choice') lines.push('    type: choice');
    lines.push(`    label: ${toYamlString(question.label)}`);
    if (question.placeholder) {
      lines.push(`    placeholder: ${toYamlString(question.placeholder)}`);
    }
    if (question.type === 'choice') {
      lines.push('    options:');
      for (const option of question.options ?? []) {
        lines.push(
          `      - {id: ${toYamlString(option.id)}, label: ${toYamlString(option.label)}}`
        );
      }
    }
    if (question.visibleWhen) {
      lines.push(
        `    visibleWhen: {question: ${toYamlString(question.visibleWhen.questionId)}, option: ${toYamlString(question.visibleWhen.optionId)}}`
      );
    }
    return lines;
  });
}

function formatTradeReviewQuestionList(
  key: TradeReviewQuestionListKey,
  questions: TradeReviewQuestionConfig[]
): string[] {
  return questions.length === 0
    ? [`${key}: []`]
    : [`${key}:`, ...formatTradeReviewQuestionYamlLines(questions)];
}

export function formatTradeReviewQuestionConfigLines(
  config: Partial<Record<TradeReviewQuestionConfigKey, unknown>>
): string[] {
  const entries = TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST.flatMap((key) => {
    const questions = normalizeTradeReviewQuestionsForWriting(config[key]);
    return questions ? [{ key, questions }] : [];
  });
  const [first] = entries;
  const sharesOneList =
    entries.length === TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST.length &&
    entries.every(
      (entry) =>
        JSON.stringify(entry.questions) === JSON.stringify(first.questions)
    );
  if (sharesOneList) {
    return formatTradeReviewQuestionList(
      TRADE_REVIEW_SHARED_QUESTIONS_KEY,
      first.questions
    );
  }
  return entries.flatMap((entry) =>
    formatTradeReviewQuestionList(entry.key, entry.questions)
  );
}

interface TradeReviewQuestionListEntry {
  key: TradeReviewQuestionListKey;
  questions: TradeReviewQuestionConfig[] | undefined;
  format: 'yaml' | 'inline';
  inlineValue: string;
  start: number;
  end: number;
}

function readTradeReviewQuestionListEntry(
  lines: string[],
  index: number
): TradeReviewQuestionListEntry | undefined {
  const line = lines[index];
  const colonIndex = line.search(/:/);
  if (colonIndex <= 0) return undefined;
  const key = line.substring(0, colonIndex).trim();
  if (!isTradeReviewQuestionListKey(key)) return undefined;
  const value = line.substring(colonIndex + 1).trim();
  if (value === '') {
    const end = findTradeReviewYamlListEnd(lines, index + 1);
    return {
      key,
      questions: parseTradeReviewQuestionYaml(
        lines.slice(index + 1, end).join('\n')
      ),
      format: 'yaml',
      inlineValue: value,
      start: index,
      end,
    };
  }
  const questions =
    key === TRADE_REVIEW_SHARED_QUESTIONS_KEY
      ? value === '[]'
        ? []
        : undefined
      : parseTradeReviewQuestions(value);
  return {
    key,
    questions,
    format: 'inline',
    inlineValue: value,
    start: index,
    end: index + 1,
  };
}

export type TradeReviewConfigLine =
  | { kind: 'questions'; entry: TradeReviewQuestionListEntry }
  | { kind: 'line'; line: string; index: number };

export function readTradeReviewConfigLines(
  lines: string[]
): TradeReviewConfigLine[] {
  const result: TradeReviewConfigLine[] = [];
  let index = 0;
  while (index < lines.length) {
    const entry = readTradeReviewQuestionListEntry(lines, index);
    if (entry) {
      result.push({ kind: 'questions', entry });
      index = entry.end;
    } else {
      result.push({ kind: 'line', line: lines[index], index });
      index += 1;
    }
  }
  return result;
}

export function parseTradeReviewWidgetConfig(
  source: string
): TradeReviewWidgetConfig {
  const config: TradeReviewWidgetConfig = {};
  let sharedQuestions: TradeReviewQuestionConfig[] | undefined;
  if (source.trim()) {
    for (const item of readTradeReviewConfigLines(source.trim().split('\n'))) {
      if (item.kind === 'questions') {
        if (item.entry.key === TRADE_REVIEW_SHARED_QUESTIONS_KEY) {
          sharedQuestions = item.entry.questions;
        } else {
          config[item.entry.key] = item.entry.questions;
        }
        continue;
      }
      const { line } = item;
      const colonIndex = line.search(/:/);
      if (colonIndex <= 0) continue;
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      if (key === 'defaultExpanded') config.defaultExpanded = value === 'true';
      if (key === 'showReviewedTrades') {
        config.showReviewedTrades = value === 'true';
      }
      if (key === 'showOpenTrades') config.showOpenTrades = value === 'true';
      if (key === 'showImages') config.showImages = value === 'true';
      if (key === 'notesSections') {
        config.notesSections = parseTradeReviewNotesSections(value);
      }
      if (key === 'fields') config.fields = parseTradeReviewFieldList(value);
      if (key === 'primaryMetrics')
        config.primaryMetrics = parseTradeReviewFieldList(value);
      if (key === 'classificationFields')
        config.classificationFields = parseTradeReviewFieldList(value);
      if (key === 'moreContextFields')
        config.moreContextFields = parseTradeReviewFieldList(value);
      if (key === 'hiddenFields')
        config.hiddenFields = parseTradeReviewFieldList(value).filter(
          isTradeReviewCustomFieldRef
        );
    }
  }
  if (sharedQuestions) {
    for (const key of TRADE_REVIEW_QUESTION_CONFIG_KEY_LIST) {
      config[key] ??= sharedQuestions;
    }
  }
  return config;
}
