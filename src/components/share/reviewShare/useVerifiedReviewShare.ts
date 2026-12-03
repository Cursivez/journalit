import { useEffect, useMemo, useState } from 'react';
import type { TFile } from 'obsidian';
import type JournalitPlugin from '../../../main';
import { useBackendProEntitlement } from '../../../hooks/useBackendProEntitlement';
import {
  VerifiedShareClient,
  type VerifiedReviewDifference,
  type VerifiedReviewPeriod,
  type VerifiedReviewRefusal,
  type VerifiedReviewShareLink,
} from '../../../services/share/VerifiedShareClient';
import { verifiedShareQrModules } from '../../../services/share/verifiedShareQr';
import {
  isPeriodReviewNoteType,
  verifiedReviewPeriod,
} from '../../../services/share/verifiedReviewPeriod';
import {
  showsPublicName,
  usePublicName,
  type PublicNameState,
} from '../usePublicName';
import { useReviewData } from '../../reviewV2/hooks/useReviewData';
import {
  claimDiffersFromCard,
  summarizeCardTrades,
  type CardTradesSummary,
} from './verifiedReviewClaim';

export type VerifiedReviewShareState =
  | { status: 'off' }
  | { status: 'creating' }
  | { status: 'ready'; link: VerifiedReviewShareLink; modules: boolean[][] }
  | {
      status: 'refused';
      reason: VerifiedReviewRefusal | 'not_started';
    }
  | {
      status: 'refused';
      reason: 'differs';
      difference?: VerifiedReviewDifference;
    }
  | { status: 'failed' };

const client = new VerifiedShareClient();

async function checkVerifiedReview(
  period: VerifiedReviewPeriod,
  card: CardTradesSummary,
  hideDollars: boolean,
  showHandle: boolean
): Promise<VerifiedReviewShareState> {
  if (card.uncoveredTrades > 0) return { status: 'refused', reason: 'differs' };
  try {
    const created = await client.createReview({
      period,
      tradeIds: card.syncedTradeIds,
      netProfitLoss: card.syncedNetProfitLoss,
      unsyncedTrades: card.unsyncedTrades,
      hideDollars,
      showHandle,
    });
    if (created.kind === 'differs') {
      return {
        status: 'refused',
        reason: 'differs',
        difference: created.difference,
      };
    }
    if (created.kind === 'refused') {
      return { status: 'refused', reason: created.reason };
    }
    if (claimDiffersFromCard(created.link.review.claim, card)) {
      return { status: 'refused', reason: 'differs' };
    }
    return {
      status: 'ready',
      link: created.link,
      modules: verifiedShareQrModules(created.link.url),
    };
  } catch (error: unknown) {
    console.warn('[Journalit] Verified review link unavailable:', error);
    return { status: 'failed' };
  }
}

function useCardTradesSummary(
  plugin: JournalitPlugin,
  filePath: string
): CardTradesSummary | null {
  const { data: reviewData } = useReviewData(filePath, plugin);
  const summary = useMemo(
    () =>
      reviewData
        ? summarizeCardTrades(
            reviewData.analyticsBasisTrades ?? reviewData.trades,
            plugin,
            (path) => {
              const tradeFile = plugin.app.vault.getFileByPath(path);
              return tradeFile
                ? plugin.app.metadataCache.getFileCache(tradeFile)?.frontmatter
                : undefined;
            }
          )
        : null,
    [plugin, reviewData]
  );
  const hasSummary = summary !== null;
  const syncedTradeIds = summary?.syncedTradeIds.join(',') ?? '';
  const syncedTrades = summary?.syncedTrades ?? 0;
  const syncedNetProfitLoss = summary?.syncedNetProfitLoss ?? 0;
  const unsyncedTrades = summary?.unsyncedTrades ?? 0;
  const uncoveredTrades = summary?.uncoveredTrades ?? 0;
  return useMemo(
    () =>
      hasSummary
        ? {
            syncedTradeIds:
              syncedTradeIds === '' ? [] : syncedTradeIds.split(','),
            syncedTrades,
            syncedNetProfitLoss,
            unsyncedTrades,
            uncoveredTrades,
          }
        : null,
    [
      hasSummary,
      syncedTradeIds,
      syncedTrades,
      syncedNetProfitLoss,
      unsyncedTrades,
      uncoveredTrades,
    ]
  );
}

function verifiedReviewRequest(
  plugin: JournalitPlugin,
  file: TFile,
  card: CardTradesSummary
): {
  period: VerifiedReviewPeriod;
  card: CardTradesSummary;
  started: boolean;
} | null {
  const frontmatter = plugin.app.metadataCache.getFileCache(file)?.frontmatter;
  if (!frontmatter || !isPeriodReviewNoteType(frontmatter.type)) return null;
  const period = verifiedReviewPeriod(frontmatter.type, frontmatter, plugin);
  if (!period) return null;
  return { period, card, started: Date.parse(period.start) <= Date.now() };
}

export function useVerifiedReviewShare({
  plugin,
  file,
  verifyQr,
  showUsername,
  hideDollars,
}: {
  plugin: JournalitPlugin;
  file: TFile;
  verifyQr: boolean;
  showUsername: boolean;
  hideDollars: boolean;
}): {
  canVerify: boolean;
  link: VerifiedReviewShareState;
  pending: boolean;
  publicName: PublicNameState;
} {
  const { isPro, isChecking } = useBackendProEntitlement(
    plugin,
    'verified-share'
  );
  const card = useCardTradesSummary(plugin, file.path);
  const request = useMemo(
    () => (card ? verifiedReviewRequest(plugin, file, card) : null),
    [plugin, file, card]
  );
  const canVerify = isPro && request !== null;
  const active = canVerify && verifyQr;
  const publicName = usePublicName(active);
  const showHandle = showsPublicName(publicName, showUsername);
  const key = active
    ? JSON.stringify([request, hideDollars, showHandle])
    : null;
  const [result, setResult] = useState<{
    key: string;
    state: VerifiedReviewShareState;
  } | null>(null);

  useEffect(() => {
    if (key === null || request === null || !request.started) return;
    let current = true;
    const { period, card } = request;
    const checked = checkVerifiedReview(period, card, hideDollars, showHandle);
    void checked.then((state) => {
      if (current) setResult({ key, state });
    });
    return () => {
      current = false;
    };
  }, [key, request, hideDollars, showHandle]);

  const link: VerifiedReviewShareState =
    key === null
      ? { status: 'off' }
      : !request?.started
        ? { status: 'refused', reason: 'not_started' }
        : result?.key === key
          ? result.state
          : { status: 'creating' };
  const pending =
    (verifyQr && request !== null && isChecking) || link.status === 'creating';
  return { canVerify, link, pending, publicName };
}
