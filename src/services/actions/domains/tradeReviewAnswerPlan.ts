import type { TFile } from 'obsidian';

import {
  getTradeReviewAnswerOptionId,
  getTradeReviewAnswerText,
  getTradeReviewQuestionOrder,
  getTradeReviewQuestionsForOutcome,
  getTradeReviewSelectedOptionId,
  includeLegacyAnsweredTradeReviewQuestions,
  type TradeReviewTradeOutcome,
} from '../../../components/reviewV2/widgets/tradeReviewAnswers';
import type { TradeReviewWidgetConfig } from '../../../components/reviewV2/widgets/tradeReviewConfig';
import type { ReviewIdentity } from '../../agent/protocol/generated/apply_changes.request.generated';
import { parseTradeReviewMarkdown } from '../../trade/core/TradeReviewMarkdownCodec';
import type { TradeReviewAnswersEdit } from '../../trade/TradeService';
import { ActionPlanError } from '../ActionErrors';
import type { ReviewAnswerChanges } from './tradeUpdateChanges';

type ReviewWidgetLookup =
  | { kind: 'missing_review' }
  | { kind: 'found'; config: TradeReviewWidgetConfig | null };

export interface TradeReviewAnswerSource {
  readWidgetConfig(
    review: ReviewIdentity,
    signal: AbortSignal
  ): Promise<ReviewWidgetLookup>;
  outcome(file: TFile): Promise<TradeReviewTradeOutcome>;
}

export interface WireReviewAnswers {
  review: ReviewIdentity;
  answers: Array<{ question_id: string; answer: string }>;
}

export interface TradeReviewAnswerPlan {
  edit: TradeReviewAnswersEdit;
  requested: WireReviewAnswers;
  previous: WireReviewAnswers;
  labels: ReadonlyArray<{ label: string; cleared: boolean }>;
}

export async function planTradeReviewAnswers(input: {
  requested: ReviewAnswerChanges;
  file: TFile;
  content: string;
  source: TradeReviewAnswerSource;
  signal: AbortSignal;
}): Promise<TradeReviewAnswerPlan | null> {
  const { requested, file, content, source, signal } = input;
  if (requested.review.period !== 'day') {
    throw new ActionPlanError(
      'unsupported_capability',
      'review_answers.review'
    );
  }
  const widget = await source.readWidgetConfig(requested.review, signal);
  if (widget.kind === 'missing_review') {
    throw new ActionPlanError('not_found', 'review_answers.review');
  }
  if (widget.config === null) {
    throw new ActionPlanError(
      'unsupported_capability',
      'review_answers.review'
    );
  }
  const outcome = await source.outcome(file);
  const questions = getTradeReviewQuestionsForOutcome(widget.config, outcome);
  if (questions.length === 0) {
    throw new ActionPlanError('unsupported_capability', 'review_answers');
  }
  const review = parseTradeReviewMarkdown(content);
  const allQuestions = includeLegacyAnsweredTradeReviewQuestions(
    questions,
    review
  );
  const byId = new Map(questions.map((question) => [question.id, question]));
  const edit: TradeReviewAnswersEdit = {
    questionOrder: getTradeReviewQuestionOrder(allQuestions),
    answers: [],
  };
  const changed: WireReviewAnswers['answers'] = [];
  const previous: WireReviewAnswers['answers'] = [];
  const labels: Array<{ label: string; cleared: boolean }> = [];
  for (const { questionId, answer } of requested.answers) {
    const question = byId.get(questionId);
    if (!question) {
      throw new ActionPlanError('invalid_request', 'review_answers.answers');
    }
    const selectedOptionId = getTradeReviewSelectedOptionId(question, answer);
    if (
      question.type === 'choice' &&
      answer !== '' &&
      selectedOptionId === undefined
    ) {
      throw new ActionPlanError('invalid_request', 'review_answers.answers');
    }
    const current = getTradeReviewAnswerText(
      review,
      question,
      allQuestions
    ).trim();
    if (
      current === answer &&
      (question.type !== 'choice' ||
        getTradeReviewAnswerOptionId(review, question) === selectedOptionId)
    ) {
      continue;
    }
    edit.answers.push({
      questionId,
      questionLabel: question.label,
      value: answer,
      ...(selectedOptionId === undefined ? {} : { selectedOptionId }),
    });
    changed.push({ question_id: questionId, answer });
    previous.push({ question_id: questionId, answer: current });
    labels.push({ label: question.label, cleared: answer === '' });
  }
  if (changed.length === 0) return null;
  const reviewIdentity = { ...requested.review };
  return {
    edit,
    requested: { review: reviewIdentity, answers: changed },
    previous: { review: { ...reviewIdentity }, answers: previous },
    labels,
  };
}
