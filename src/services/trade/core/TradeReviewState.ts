export type TradeReviewState = 'reviewed' | 'skipped' | 'unreviewed';

export function readTradeReviewState(record: {
  reviewed?: unknown;
  reviewSkipped?: unknown;
}): TradeReviewState {
  if (record.reviewed === true) return 'reviewed';
  return record.reviewSkipped === true ? 'skipped' : 'unreviewed';
}

export function isAwaitingReview(record: {
  reviewed?: unknown;
  reviewSkipped?: unknown;
}): boolean {
  return readTradeReviewState(record) === 'unreviewed';
}
