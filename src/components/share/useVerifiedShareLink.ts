import { useEffect, useMemo, useState } from 'react';
import type JournalitPlugin from '../../main';
import { useBackendProEntitlement } from '../../hooks/useBackendProEntitlement';
import type { TradeVerification } from '../../services/tradeSync/tradeVerification';
import {
  VerifiedShareClient,
  type VerifiedShareLink,
} from '../../services/share/VerifiedShareClient';
import {
  showsPublicName,
  usePublicName,
  type PublicNameState,
} from './usePublicName';
import { verifiedShareQrModules } from '../../services/share/verifiedShareQr';

export type VerifiedShareLinkState =
  | { status: 'off' }
  | { status: 'creating' }
  | { status: 'ready'; link: VerifiedShareLink; modules: boolean[][] }
  | { status: 'refused' }
  | { status: 'failed' };

const client = new VerifiedShareClient();

export function useVerifiedShareLink({
  verification,
  enabled,
  netProfitLoss,
  hideDollars,
  showHandle,
}: {
  verification: TradeVerification | null;
  enabled: boolean;
  netProfitLoss: number | null;
  hideDollars: boolean;
  showHandle: boolean;
}): VerifiedShareLinkState {
  const verified = verification?.state === 'verified' ? verification : null;
  const tradeId = verified?.tradeId ?? null;
  const tradeVersion = verified?.version ?? null;
  const active = enabled && tradeId !== null && tradeVersion !== null;
  const [result, setResult] = useState<{
    key: string;
    state: VerifiedShareLinkState;
  } | null>(null);
  const key = active
    ? JSON.stringify([
        tradeId,
        tradeVersion,
        netProfitLoss,
        hideDollars,
        showHandle,
      ])
    : null;

  useEffect(() => {
    if (key === null || tradeId === null || tradeVersion === null) return;
    let current = true;
    void client
      .create({ tradeId, tradeVersion, netProfitLoss, hideDollars, showHandle })
      .then(
        (created): VerifiedShareLinkState =>
          created.kind === 'created'
            ? {
                status: 'ready',
                link: created.link,
                modules: verifiedShareQrModules(created.link.url),
              }
            : { status: 'refused' },
        (error: unknown): VerifiedShareLinkState => {
          console.warn('[Journalit] Verified share link unavailable:', error);
          return { status: 'failed' };
        }
      )
      .then((state) => {
        if (current) setResult({ key, state });
      });
    return () => {
      current = false;
    };
  }, [key, tradeId, tradeVersion, netProfitLoss, hideDollars, showHandle]);

  return useMemo<VerifiedShareLinkState>(() => {
    if (key === null) return { status: 'off' };
    return result?.key === key ? result.state : { status: 'creating' };
  }, [key, result]);
}

export function useVerifiedShareQr({
  plugin,
  verification,
  sealed,
  eligible,
  verifyQr,
  showUsername,
  netProfitLoss,
}: {
  plugin: JournalitPlugin;
  verification: TradeVerification | null;
  sealed: boolean;
  eligible: boolean;
  verifyQr: boolean;
  showUsername: boolean;
  netProfitLoss: number | null;
}): {
  canVerify: boolean;
  link: VerifiedShareLinkState;
  pending: boolean;
  publicName: PublicNameState;
} {
  const { isPro, isChecking } = useBackendProEntitlement(
    plugin,
    'verified-share'
  );
  const canVerify = isPro && sealed;
  const publicName = usePublicName(canVerify && verifyQr);
  const link = useVerifiedShareLink({
    verification,
    enabled: canVerify && verifyQr,
    netProfitLoss,
    hideDollars: false,
    showHandle: showsPublicName(publicName, showUsername),
  });
  const pending =
    (verifyQr &&
      eligible &&
      (verification === null ||
        (verification.state === 'verified' && isChecking))) ||
    link.status === 'creating';
  return { canVerify, link, pending, publicName };
}
