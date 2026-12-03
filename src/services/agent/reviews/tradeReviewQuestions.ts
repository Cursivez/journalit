import type { TFile } from 'obsidian';

import { getTradeReviewOutcome } from '../../../components/reviewV2/widgets/tradeReviewAnswers';
import type { JournalitSettings } from '../../../settings/types';
import type { TradeReviewAnswerSource } from '../../actions/domains/tradeReviewAnswerPlan';
import type { ReviewIdentity } from '../protocol/generated/apply_changes.request.generated';
import {
  attachBreakEvenAccountBalancesToTrade,
  type BreakEvenAccountBalanceLookup,
} from '../../trade/core/BreakEvenAccountBalance';
import {
  orderTradeReviewQuestionsByHierarchy,
  resolveTradeReviewQuestions,
  type TradeReviewOutcome,
  type TradeReviewQuestionConfig,
  type TradeReviewWidgetConfig,
} from '../../../components/reviewV2/widgets/tradeReviewConfig';
import { parseTradeReviewWidgetConfig } from '../../../components/reviewV2/widgets/tradeReviewCodeblock';
import type { TradeReviewQuestion } from '../protocol/generated/get_review.result.generated';

const TRADE_REVIEW_FENCE = /^\s*```journalit-trade-review\s*$/;
const FENCE_END = /^\s*```\s*$/;

const MAX_TRADE_REVIEW_QUESTIONS = 100;
const MAX_QUESTION_ID = 200;
const MAX_LABEL = 500;
const MAX_OPTIONS = 50;

export function readTradeReviewWidgetConfig(
  content: string
): TradeReviewWidgetConfig | null {
  const lines = content.split('\n');
  const start = lines.findIndex((line) => TRADE_REVIEW_FENCE.test(line));
  if (start === -1) return null;
  let end = start + 1;
  while (end < lines.length && !FENCE_END.test(lines[end])) end++;
  return parseTradeReviewWidgetConfig(lines.slice(start + 1, end).join('\n'));
}

export class TradeReviewQuestionLimitError extends Error {
  constructor() {
    super('Trade Review questions exceed the agent contract limits.');
    this.name = 'TradeReviewQuestionLimitError';
  }
}

function bounded(value: string, maximum: number): string {
  if (value.length === 0 || [...value].length > maximum) {
    throw new TradeReviewQuestionLimitError();
  }
  return value;
}

function projectTradeReviewQuestions(
  questions: readonly TradeReviewQuestionConfig[]
): TradeReviewQuestion[] {
  if (questions.length > MAX_TRADE_REVIEW_QUESTIONS) {
    throw new TradeReviewQuestionLimitError();
  }
  return questions.map((question) => {
    const projected: TradeReviewQuestion = {
      question_id: bounded(question.id, MAX_QUESTION_ID),
      label: bounded(question.label, MAX_LABEL),
      type: question.type === 'choice' ? 'choice' : 'text',
    };
    if (question.type === 'choice' && question.options?.length) {
      if (question.options.length > MAX_OPTIONS) {
        throw new TradeReviewQuestionLimitError();
      }
      projected.options = question.options.map((option) => ({
        option_id: bounded(option.id, MAX_QUESTION_ID),
        label: bounded(option.label, MAX_LABEL),
      }));
    }
    if (question.visibleWhen) {
      projected.shown_when = {
        question_id: bounded(question.visibleWhen.questionId, MAX_QUESTION_ID),
        option_id: bounded(question.visibleWhen.optionId, MAX_QUESTION_ID),
      };
    }
    return projected;
  });
}

export function projectTradeReviewQuestionsByOutcome(
  config: TradeReviewWidgetConfig | null
): Record<TradeReviewOutcome, TradeReviewQuestion[]> {
  const questions = (outcome: TradeReviewOutcome) =>
    config === null
      ? []
      : projectTradeReviewQuestions(
          orderTradeReviewQuestionsByHierarchy(
            resolveTradeReviewQuestions(config, outcome)
          )
        );
  return {
    win: questions('win'),
    loss: questions('loss'),
    breakeven: questions('breakeven'),
    open: questions('open'),
  };
}

export function createTradeReviewAnswerSource(dependencies: {
  resolveReviewFile(
    review: ReviewIdentity,
    signal: AbortSignal
  ): Promise<TFile | null>;
  readContent(file: TFile): Promise<string>;
  readFrontmatter(file: TFile): Promise<Readonly<Record<string, unknown>>>;
  tradeSettings(): JournalitSettings['trade'];
  balanceLookup(): Promise<BreakEvenAccountBalanceLookup>;
}): TradeReviewAnswerSource {
  return {
    async readWidgetConfig(review, signal) {
      const file = await dependencies.resolveReviewFile(review, signal);
      if (!file) return { kind: 'missing_review' };
      return {
        kind: 'found',
        config: readTradeReviewWidgetConfig(
          await dependencies.readContent(file)
        ),
      };
    },
    async outcome(file) {
      const settings = dependencies.tradeSettings();
      const frontmatter = { ...(await dependencies.readFrontmatter(file)) };
      const trade =
        settings.breakEvenThresholdMode === 'percentage_current_balance'
          ? attachBreakEvenAccountBalancesToTrade(
              frontmatter,
              await dependencies.balanceLookup()
            )
          : frontmatter;
      return getTradeReviewOutcome(trade, settings);
    },
  };
}
