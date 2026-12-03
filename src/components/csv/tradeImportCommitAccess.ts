import { isTradeImportCommitEligible } from '../../services/tradeImport/commitEligibility';
import type {
  ClassifiedPreviewTrade,
  TradeImportPreviewResponse,
} from '../../services/tradeImport/types';

export interface TradeImportCommitAccess {
  canCommit: boolean;
  usesFreeImport: boolean;
  signInRequired: boolean;
}

export const tradeImportCommitAccess = (
  signedIn: boolean,
  pro: boolean,
  freeImportAvailable: boolean
): TradeImportCommitAccess => ({
  canCommit: pro || freeImportAvailable,
  usesFreeImport: !signedIn || (!pro && freeImportAvailable),
  signInRequired: !signedIn,
});

export const isSignedOutPreviewAwaitingAccount = (
  signedIn: boolean,
  preview: TradeImportPreviewResponse | null,
  importCompleted: boolean
): boolean =>
  signedIn && preview !== null && !preview.importId && !importCompleted;

export type ImportAfterSignInStep = 'wait' | 'commit' | 'stop';

export const importAfterSignInStep = ({
  busy,
  checkingEntitlement,
  preview,
  importCompleted,
  canCommit,
  classified,
}: {
  busy: boolean;
  checkingEntitlement: boolean;
  preview: TradeImportPreviewResponse | null;
  importCompleted: boolean;
  canCommit: boolean;
  classified: readonly ClassifiedPreviewTrade[];
}): ImportAfterSignInStep => {
  if (busy || checkingEntitlement) return 'wait';
  if (!preview || importCompleted) return 'stop';
  if (!preview.importId) return 'wait';
  return canCommit &&
    preview.outcome !== 'failed' &&
    classified.some((item) => isTradeImportCommitEligible(item.defaultAction))
    ? 'commit'
    : 'stop';
};
