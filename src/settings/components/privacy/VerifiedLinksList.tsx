import React, { useCallback, useEffect, useState } from 'react';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { Button } from '../../../components/ui/Button';
import { BackendSecretStorage } from '../../../services/backend/BackendSecretStorage';
import {
  VerifiedShareClient,
  type VerifiedShareLink,
} from '../../../services/share/VerifiedShareClient';
import { formatDateDisplay } from '../../../utils/dateUtils';
import { getTradingDay } from '../../../utils/tradingDayUtils';
import { VERIFIED_REVIEW_LINK_LABELS } from '../../../services/share/verifiedReviewPeriod';
import { verifiedReviewTotalTrades } from '../../../components/share/reviewShare/verifiedReviewClaim';
import { openExternalUrl } from '../../../utils/externalLinks';
import { usePublicName } from '../../../components/share/usePublicName';
import { formatAlias } from '../../../services/share/alias';
import { notifyError } from '../../../utils/notify';
import { useEventBus } from '../../../hooks/useEventBus';

type ListState =
  | { kind: 'loading' }
  | { kind: 'signed-out' }
  | { kind: 'error' }
  | { kind: 'ready'; links: VerifiedShareLink[]; nextBefore: string | null };

const client = new VerifiedShareClient();

function sideLabel(direction: string): string {
  const lower = direction.trim().toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function LinkRow({
  link,
  alias,
  onRevoked,
}: {
  link: VerifiedShareLink;
  alias: string | null;
  onRevoked: (link: VerifiedShareLink) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const revoked = link.revokedAt !== null;
  const title =
    link.kind === 'trade'
      ? link.trade.symbol
      : t(VERIFIED_REVIEW_LINK_LABELS[link.review.period.kind]);
  const subjectDetails =
    link.kind === 'trade'
      ? [
          sideLabel(link.trade.direction),
          link.trade.entryTime ? formatDateDisplay(link.trade.entryTime) : null,
        ]
      : [
          formatDateDisplay(getTradingDay(new Date(link.review.period.start))),
          t('settings.general.verified-links-review-trades', {
            verified: String(link.review.claim.verifiedTrades),
            total: String(verifiedReviewTotalTrades(link.review.claim)),
          }),
        ];
  const details = [
    ...subjectDetails,
    link.hideDollars
      ? t('settings.general.verified-links-amount-hidden')
      : null,
    link.showHandle && alias !== null ? formatAlias(alias) : null,
  ].filter((part): part is string => Boolean(part));

  const revoke = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setRevoking(true);
    try {
      await client.revoke(link.code);
      onRevoked({ ...link, revokedAt: new Date().toISOString() });
    } catch (error) {
      console.error('[VerifiedLinks] revoke failed', error);
      notifyError(t('settings.general.verified-links-revoke-failed'), error);
      setRevoking(false);
      setConfirming(false);
    }
  };

  return (
    <li
      className={`journalit-verified-links__row${revoked ? ' is-revoked' : ''}`}
    >
      <div className="journalit-verified-links__text">
        <span className="journalit-verified-links__instrument">{title}</span>
        <span className="journalit-verified-links__details">
          {details.join(' · ')}
        </span>
      </div>
      {revoked ? (
        <span className="journalit-verified-links__status">
          {t('settings.general.verified-links-revoked')}
        </span>
      ) : (
        <div className="journalit-verified-links__actions">
          <Button size="small" onClick={() => openExternalUrl(link.url)}>
            {t('settings.general.verified-links-open')}
          </Button>
          <Button
            size="small"
            variant={confirming ? 'danger' : 'secondary'}
            loading={revoking}
            onClick={revoke}
            onBlur={() => {
              if (!revoking) setConfirming(false);
            }}
          >
            {confirming
              ? t('settings.general.verified-links-confirm')
              : t('settings.general.verified-links-revoke')}
          </Button>
        </div>
      )}
    </li>
  );
}

export function VerifiedLinksList({ plugin }: { plugin: JournalitPlugin }) {
  const [state, setState] = useState<ListState>({ kind: 'loading' });
  const [loadingMore, setLoadingMore] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!BackendSecretStorage.getAuthToken(plugin)) {
      setState({ kind: 'signed-out' });
      return;
    }
    let active = true;
    setState({ kind: 'loading' });
    client.list().then(
      (page) => {
        if (active) setState({ kind: 'ready', ...page });
      },
      (error: unknown) => {
        console.error('[VerifiedLinks] list failed', error);
        if (active) setState({ kind: 'error' });
      }
    );
    return () => {
      active = false;
    };
  }, [plugin, attempt]);

  const publicName = usePublicName(
    state.kind === 'ready' && state.links.some((link) => link.showHandle)
  );

  useEventBus('verified-share:changed', async () => {
    if (state.kind !== 'ready') return;
    try {
      const page = await client.list();
      const fresh = new Map(page.links.map((link) => [link.code, link]));
      setState((current) =>
        current.kind === 'ready'
          ? {
              ...current,
              links: current.links.map((link) => fresh.get(link.code) ?? link),
            }
          : current
      );
    } catch (error) {
      console.error('[VerifiedLinks] list failed', error);
    }
  });

  const showOlder = async () => {
    if (state.kind !== 'ready' || !state.nextBefore) return;
    setLoadingMore(true);
    try {
      const page = await client.list(state.nextBefore);
      setState((current) =>
        current.kind === 'ready'
          ? {
              kind: 'ready',
              links: [...current.links, ...page.links],
              nextBefore: page.nextBefore,
            }
          : current
      );
    } catch (error) {
      console.error('[VerifiedLinks] list failed', error);
      notifyError(t('settings.general.verified-links-error'), error);
    } finally {
      setLoadingMore(false);
    }
  };

  const replaceLink = useCallback((updated: VerifiedShareLink) => {
    setState((current) =>
      current.kind === 'ready'
        ? {
            ...current,
            links: current.links.map((link) =>
              link.code === updated.code ? updated : link
            ),
          }
        : current
    );
  }, []);

  const alias = publicName.status === 'ready' ? publicName.name : null;

  if (state.kind === 'loading') {
    return null;
  }
  if (state.kind === 'signed-out' || state.kind === 'error') {
    return (
      <div className="journalit-verified-links__message">
        {state.kind === 'signed-out'
          ? t('settings.general.verified-links-signed-out')
          : t('settings.general.verified-links-error')}
        {state.kind === 'error' && (
          <Button size="small" onClick={() => setAttempt((n) => n + 1)}>
            {t('settings.general.verified-links-retry')}
          </Button>
        )}
      </div>
    );
  }
  if (state.links.length === 0) {
    return (
      <div className="journalit-verified-links__message">
        {t('settings.general.verified-links-empty')}
      </div>
    );
  }
  return (
    <div className="journalit-verified-links">
      <ul className="journalit-verified-links__list">
        {state.links.map((link) => (
          <LinkRow
            key={link.code}
            link={link}
            alias={alias}
            onRevoked={replaceLink}
          />
        ))}
      </ul>
      {state.nextBefore && (
        <Button size="small" loading={loadingMore} onClick={showOlder}>
          {t('settings.general.verified-links-more')}
        </Button>
      )}
    </div>
  );
}
