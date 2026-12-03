import { t, tPlural } from '../../../lang/helpers';
import { verifiedBrokerName } from '../tradeShare/motionCard/motionCardSource';
import type {
  VerifiedReviewClaim,
  VerifiedReviewGroup,
} from '../../../services/share/VerifiedShareClient';
import type JournalitPlugin from '../../../main';
import type { Trade } from '../../dashboard/utils/dataUtils';
import { splitReviewTradeByRealizedPnlEvent } from '../../reviewV2/utils/reviewTradeDates';
import {
  getEffectivePnL,
  isPnlContributingTrade,
} from '../../../utils/tradeStatusUtils';

export function verifiedReviewTotalTrades(claim: VerifiedReviewClaim): number {
  return claim.verifiedTrades + claim.unverifiedTrades + claim.unsyncedTrades;
}

function verifiedReviewGroupName(group: VerifiedReviewGroup): string {
  if (group.type === 'prop_firm') {
    return group.firm ?? t('share.motion.prop-firm');
  }
  if (!group.broker) return t('share.verified.review.account-unnamed');
  const name = verifiedBrokerName(group.broker);
  if (group.type === 'unknown') return name;
  return `${name} · ${t(
    group.type === 'sim' ? 'share.motion.sim' : 'share.motion.live'
  )}`;
}

export function verifiedReviewFooterText(claim: VerifiedReviewClaim): {
  title: string;
  lines: string[];
} {
  const total = verifiedReviewTotalTrades(claim);
  const partial = total > claim.verifiedTrades;
  const title = partial
    ? t('share.verified.review.partial', {
        verified: String(claim.verifiedTrades),
        total: String(total),
      })
    : t('share.motion.verified');
  if (claim.groups.length === 1) {
    return { title, lines: [verifiedReviewGroupName(claim.groups[0])] };
  }
  const sources = claim.groups.every((group) => group.type === 'prop_firm')
    ? tPlural('share.verified.review.firms', claim.groups.length)
    : tPlural('share.verified.review.accounts', claim.accounts);
  return {
    title,
    lines: [
      partial
        ? sources
        : `${sources} · ${tPlural('share.verified.review.trades', claim.verifiedTrades)}`,
    ],
  };
}

export interface CardTradesSummary {
  syncedTradeIds: string[];
  syncedTrades: number;
  syncedNetProfitLoss: number;
  unsyncedTrades: number;
  uncoveredTrades: number;
}

type CardTrade = Trade & Record<string, unknown>;

const isCardTrade = (value: unknown): value is CardTrade =>
  Boolean(value && typeof value === 'object' && !Array.isArray(value));

const hasValue = (frontmatter: Record<string, unknown>, key: string) =>
  frontmatter[key] !== undefined &&
  frontmatter[key] !== null &&
  frontmatter[key] !== '';

function cardTradeSource(
  trade: CardTrade,
  frontmatterAt: (path: string) => Record<string, unknown> | undefined
):
  | { source: 'unsynced' }
  | { source: 'uncovered' }
  | { source: 'synced'; id: string } {
  const path = typeof trade.path === 'string' ? trade.path : '';
  const frontmatter = path ? frontmatterAt(path) : undefined;
  if (
    !frontmatter ||
    trade.isMissedTrade === true ||
    /-M\d+\.md$/.test(path) ||
    frontmatter.type === 'backtest-trade' ||
    frontmatter.type === 'missed-trade' ||
    frontmatter.isBacktestTrade === true ||
    hasValue(frontmatter, 'journalitSampleInstance') ||
    hasValue(frontmatter, 'journalitSampleEntityId')
  ) {
    return { source: 'uncovered' };
  }
  const id = hasValue(frontmatter, 'canonicalTradeId')
    ? frontmatter.canonicalTradeId
    : frontmatter.tradeImportId;
  return typeof id === 'string' && id !== ''
    ? { source: 'synced', id }
    : { source: 'unsynced' };
}

export function summarizeCardTrades(
  trades: unknown[],
  plugin: JournalitPlugin,
  frontmatterAt: (path: string) => Record<string, unknown> | undefined
): CardTradesSummary {
  const summary: CardTradesSummary = {
    syncedTradeIds: [],
    syncedTrades: 0,
    syncedNetProfitLoss: 0,
    unsyncedTrades: 0,
    uncoveredTrades: 0,
  };
  for (const trade of trades.filter(isCardTrade)) {
    const pieces = splitReviewTradeByRealizedPnlEvent(trade, plugin).filter(
      isPnlContributingTrade
    );
    if (pieces.length === 0) continue;
    const card = cardTradeSource(trade, frontmatterAt);
    if (card.source === 'uncovered') {
      summary.uncoveredTrades++;
    } else if (card.source === 'unsynced') {
      summary.unsyncedTrades++;
    } else {
      summary.syncedTradeIds.push(card.id);
      summary.syncedTrades++;
      for (const piece of pieces) {
        summary.syncedNetProfitLoss += getEffectivePnL(piece);
      }
    }
  }
  return summary;
}

export function claimDiffersFromCard(
  claim: VerifiedReviewClaim,
  card: CardTradesSummary
): boolean {
  if (
    card.uncoveredTrades > 0 ||
    claim.unsyncedTrades !== card.unsyncedTrades ||
    claim.verifiedTrades + claim.unverifiedTrades !== card.syncedTrades
  ) {
    return true;
  }
  return (
    claim.unverifiedTrades === 0 &&
    claim.netProfitLoss !== null &&
    Math.abs(claim.netProfitLoss - card.syncedNetProfitLoss) >= 0.005
  );
}
