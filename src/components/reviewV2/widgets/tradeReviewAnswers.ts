import type { TradeReviewData } from '../../../services/backend/types';
import type { JournalitSettings } from '../../../settings/types';
import { hasUnknownCanonicalPnL } from '../../../services/trade/core/CanonicalProjectionFields';
import {
  getTradeReviewQuestionIdCandidates,
  getTradeReviewQuestionKnownLabels,
  getTradeReviewQuestionLabel,
  isLegacySupplementalTradeReviewQuestionId,
} from '../../../services/trade/core/TradeReviewMarkdownCodec';
import { classifyTradePnL } from '../../../utils/breakEvenRange';
import {
  getEffectivePnL,
  isTradeOpenWithContext,
} from '../../../utils/tradeStatusUtils';
import {
  getAllLocalizedDefaultTradeReviewQuestionLabels,
  orderTradeReviewQuestionsByHierarchy,
  resolveTradeReviewQuestionDepths,
  resolveTradeReviewQuestions,
  type TradeReviewQuestionConfig,
  type TradeReviewWidgetConfig,
} from './tradeReviewConfig';

export type TradeReviewTradeOutcome =
  | 'win'
  | 'loss'
  | 'breakeven'
  | 'unknown'
  | 'open'
  | 'cancelled';

export type TradeReviewOutcomeTrade = Parameters<
  typeof isTradeOpenWithContext
>[0] &
  Parameters<typeof getEffectivePnL>[0] & {
    breakEvenAccountCurrentBalance?: number;
    breakEvenAccountCurrentBalanceTotal?: number;
  };

export interface TradeReviewQuestionPosition {
  id: string;
  label: string;
  depth: number;
  knownLabels: string[];
}

export function getTradeReviewQuestionOrder(
  questions: readonly TradeReviewQuestionConfig[]
): TradeReviewQuestionPosition[] {
  const ordered = orderTradeReviewQuestionsByHierarchy([...questions]);
  const depths = resolveTradeReviewQuestionDepths(ordered);
  return ordered.map(({ id, label }) => ({
    id,
    label,
    depth: depths.get(id) ?? 0,
    knownLabels: getAllLocalizedDefaultTradeReviewQuestionLabels(id),
  }));
}

export function getTradeReviewSelectedOptionId(
  question: TradeReviewQuestionConfig,
  value: string
): string | undefined {
  return question.type === 'choice'
    ? question.options?.find((option) => option.label.trim() === value.trim())
        ?.id
    : undefined;
}

export function getTradeReviewOutcome(
  trade: TradeReviewOutcomeTrade,
  breakEvenSettings?: JournalitSettings['trade']
): TradeReviewTradeOutcome {
  if (trade.tradeStatus === 'CANCELLED') return 'cancelled';
  const isOpen = isTradeOpenWithContext({
    tradeStatus: trade.tradeStatus,
    exitTime: trade.exitTime,
    exitPrice: trade.exitPrice,
    pnl: trade.pnl,
    useDirectPnLInput: trade.useDirectPnLInput,
    exits: trade.exits,
    entries: trade.entries,
  });
  if (isOpen) return 'open';
  if (hasUnknownCanonicalPnL(trade)) {
    return 'unknown';
  }
  const pnl = getEffectivePnL(trade);
  if (pnl === null) return 'breakeven';
  const outcome = classifyTradePnL(
    pnl,
    breakEvenSettings,
    trade.breakEvenAccountCurrentBalanceTotal ??
      trade.breakEvenAccountCurrentBalance,
    trade
  );
  return outcome === 'unknown' ? 'breakeven' : outcome;
}

export function getTradeReviewQuestionsForOutcome(
  config: TradeReviewWidgetConfig,
  outcome: TradeReviewTradeOutcome
): TradeReviewQuestionConfig[] {
  if (outcome === 'cancelled' || outcome === 'unknown') return [];
  return resolveTradeReviewQuestions(config, outcome);
}

export function getTradeReviewAnswerText(
  review: TradeReviewData | undefined,
  question: TradeReviewQuestionConfig,
  allQuestions: TradeReviewQuestionConfig[] = [question]
): string {
  const questionIds = getTradeReviewQuestionIdCandidates(question.id);
  for (const questionId of questionIds) {
    const textAreas = review?.sections?.[questionId]?.textAreas;
    if (!textAreas) continue;
    const answer = textAreas[questionId] ?? Object.values(textAreas)[0];
    if (answer) return answer;
  }
  const stableLabels = [
    ...getAllLocalizedDefaultTradeReviewQuestionLabels(question.id),
    ...getTradeReviewQuestionKnownLabels(question.id),
  ];
  for (const label of stableLabels) {
    const answer = review?.sections?.[label]?.textAreas?.[label];
    if (answer) return answer;
  }

  const reservedLabels = new Set<string>();
  for (const candidateQuestion of allQuestions) {
    if (candidateQuestion.id === question.id) continue;
    const labels = [
      ...getAllLocalizedDefaultTradeReviewQuestionLabels(candidateQuestion.id),
      ...getTradeReviewQuestionKnownLabels(candidateQuestion.id),
    ];
    for (const label of labels) {
      reservedLabels.add(label.trim().toLocaleLowerCase());
    }
  }
  if (reservedLabels.has(question.label.trim().toLocaleLowerCase())) return '';
  const answer =
    review?.sections?.[question.label]?.textAreas?.[question.label];
  if (answer) return answer;
  return '';
}

export function getTradeReviewAnswerOptionId(
  review: TradeReviewData | undefined,
  question: TradeReviewQuestionConfig
): string | undefined {
  for (const questionId of getTradeReviewQuestionIdCandidates(question.id)) {
    const optionId = review?.sections?.[questionId]?.choiceOptionId;
    if (optionId) return optionId;
  }
  return undefined;
}

export function includeLegacyAnsweredTradeReviewQuestions(
  questions: TradeReviewQuestionConfig[],
  review: TradeReviewData | undefined
): TradeReviewQuestionConfig[] {
  if (!review) return questions;
  const consumedIds = new Set(
    questions.flatMap((question) => [
      ...getTradeReviewQuestionIdCandidates(question.id),
      question.label,
    ])
  );
  const legacyQuestions = Object.entries(review.sections).flatMap(
    ([sectionId, section]): TradeReviewQuestionConfig[] => {
      if (
        consumedIds.has(sectionId) ||
        !isLegacySupplementalTradeReviewQuestionId(sectionId)
      ) {
        return [];
      }
      const answer =
        section.textAreas?.[sectionId] ??
        (section.textAreas ? Object.values(section.textAreas)[0] : undefined);
      if (!answer?.trim()) return [];
      return [
        {
          id: sectionId,
          label:
            section.label?.trim() || getTradeReviewQuestionLabel(sectionId),
        },
      ];
    }
  );
  return legacyQuestions.length > 0
    ? [...questions, ...legacyQuestions]
    : questions;
}
