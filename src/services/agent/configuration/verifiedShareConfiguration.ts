import type { VerifiedShareLink } from '../../share/VerifiedShareClient';

export interface VerifiedSharePage {
  links: VerifiedShareLink[];
  nextBefore: string | null;
}

export class VerifiedSharesUnavailableError extends Error {
  constructor(readonly signedOut: boolean) {
    super(
      signedOut
        ? 'Verified share links need a signed-in Journalit account.'
        : 'Verified share links are unavailable.'
    );
    this.name = 'VerifiedSharesUnavailableError';
  }
}

export function verifiedSharesUnavailableResult(error: unknown) {
  if (!(error instanceof VerifiedSharesUnavailableError)) return undefined;
  return {
    status: 'error' as const,
    code: 'integration_unavailable' as const,
    message: error.message,
    retryable: !error.signedOut,
  };
}

function projectVerifiedShareLink(link: VerifiedShareLink) {
  const shared = {
    code: link.code,
    url: link.url,
    hide_dollars: link.hideDollars,
    show_username: link.showHandle,
    created_at: link.createdAt,
    revoked_at: link.revokedAt,
  };
  if (link.kind === 'trade') {
    return {
      ...shared,
      kind: link.kind,
      instrument: link.trade.symbol,
      direction: link.trade.direction,
      entry_time: link.trade.entryTime,
      net_pnl: link.trade.netProfitLoss,
      currency: link.trade.currency,
    };
  }
  const { period, claim } = link.review;
  return {
    ...shared,
    kind: link.kind,
    period: {
      kind: period.kind,
      start: period.start,
      end: period.end,
      time_zone: period.timeZone,
      first_day: period.firstDay,
      last_day: period.lastDay,
    },
    net_pnl: claim.netProfitLoss,
    currency: claim.currency,
    verified_trades: claim.verifiedTrades,
    total_trades:
      claim.verifiedTrades + claim.unverifiedTrades + claim.unsyncedTrades,
  };
}

export function projectVerifiedShareConfiguration(
  page: VerifiedSharePage,
  publicName: string | null
) {
  return {
    links: page.links.map(projectVerifiedShareLink),
    next_before: page.nextBefore,
    public_name: publicName,
  };
}
