import React, { useId, useMemo, useState } from 'react';
import { useDisplayFormatter } from '../../../../hooks/useDisplayPolicy';
import { t } from '../../../../lang/helpers';
import {
  previewPropChallengePayout,
  type PropChallengePayoutEvaluation,
} from '../../../../services/propChallenge/PropChallengePayoutEngine';
import type {
  PropChallengePayoutPolicy,
  PropChallengePhase,
} from '../../../../services/propChallenge/types';
import { AlertTriangle } from '../../../shared/icons/ObsidianIcon';
import { SegmentedProgress } from '../../../shared/SegmentedProgress';
import type { PropChallengePhaseEvaluationResult } from './usePropChallengeCockpitState';
import { Input } from '../../../core/Input';

interface Props {
  currency: string;
  evaluation: PropChallengePhaseEvaluationResult;
  payout: PropChallengePayoutEvaluation;
  phase: PropChallengePhase;
  policy: PropChallengePayoutPolicy;
}

const Notice: React.FC<{
  tone: 'warning' | 'danger' | 'info';
  children: string;
}> = ({ tone, children }) => (
  <p className={`journalit-prop-payout-detail__notice is-${tone}`}>
    {tone === 'info' ? null : <AlertTriangle aria-hidden="true" size={12} />}
    <span>{children}</span>
  </p>
);

const Line: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="journalit-prop-payout-detail__line">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

export const PropChallengePayoutCard: React.FC<Props> = (props) =>
  props.payout.status === 'needs_review' ? (
    <UnavailablePayout />
  ) : (
    <CalculatedPayoutCard {...props} />
  );

function UnavailablePayout() {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className="journalit-prop-payout-unavailable"
    >
      <span id={titleId} className="journalit-prop-payout-head__label">
        {t('account.prop-challenge.payout.title')}
      </span>
      <strong>{t('account.prop-challenge.payout.not-calculated')}</strong>
      <p className="journalit-prop-payout-head__caption">
        {t('account.prop-challenge.payout.manual-only')}
      </p>
    </section>
  );
}

function PayoutImpactNotices({
  impact,
}: {
  impact: ReturnType<typeof previewPropChallengePayout>;
}) {
  return (
    <>
      {impact.reviewReason && (
        <Notice tone="warning">{impact.reviewReason}</Notice>
      )}
      {!impact.requestAllowed && (
        <Notice tone="warning">
          {t('account.prop-challenge.payout.request-not-allowed')}
        </Notice>
      )}
      {impact.immediateBreach && (
        <Notice tone="danger">
          {t('account.prop-challenge.payout.immediate-breach')}
        </Notice>
      )}
      {!impact.immediateBreach && impact.accountConcludes && (
        <Notice tone="warning">
          {t('account.prop-challenge.payout.account-concludes')}
        </Notice>
      )}
      {!impact.immediateBreach &&
        impact.maximumPayoutOutcome === 'promote_to_next_phase' && (
          <Notice tone="info">
            {t('account.prop-challenge.payout.next-stage-after-payout')}
          </Notice>
        )}
      {!impact.immediateBreach &&
        impact.maximumPayoutOutcome === 'eligible_for_live_review' && (
          <Notice tone="info">
            {t('account.prop-challenge.payout.live-review-after-payout')}
          </Notice>
        )}
    </>
  );
}

const CalculatedPayoutCard: React.FC<Props> = ({
  currency,
  evaluation,
  payout,
  phase,
  policy,
}) => {
  const { formatValue } = useDisplayFormatter();
  const titleId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const requestInput = draft ?? payout.availableAmount?.toFixed(2) ?? '';
  const requestedAmount = Number.parseFloat(requestInput);
  const normalizedRequest = Number.isFinite(requestedAmount)
    ? Math.max(0, requestedAmount)
    : 0;
  const impact = useMemo(
    () =>
      previewPropChallengePayout({
        phase,
        policy,
        evaluation,
        payout,
        requestedAmount: normalizedRequest,
      }),
    [evaluation, normalizedRequest, payout, phase, policy]
  );
  const money = (value: number | null) =>
    value === null
      ? t('common.unknown')
      : formatValue({ kind: 'pnl', value, currencyCode: currency });

  const gates = [
    ...payout.requirements.map((requirement) => requirement.satisfied),
    ...(payout.lifetimeQualifyingDays
      ? [payout.lifetimeQualifyingDays.unlocked]
      : []),
  ];
  const metCount = gates.filter(Boolean).length;

  return (
    <>
      <section aria-labelledby={titleId} className="journalit-prop-payout-head">
        <span className="journalit-account-page-sr-only" id={titleId}>
          {t('account.prop-challenge.payout.title')}
        </span>

        <div className="journalit-prop-payout-head__hero">
          <span className="journalit-prop-payout-head__label">
            {t('account.prop-challenge.payout.available')}
          </span>
          <strong className="journalit-prop-payout-head__amount">
            {money(payout.availableAmount)}
          </strong>
        </div>

        {gates.length > 0 ? (
          <div className="journalit-prop-payout-head__gates">
            <SegmentedProgress
              className="journalit-prop-payout-head__bar"
              completed={metCount}
              total={gates.length}
              tone="positive"
            />
            <span className="journalit-prop-payout-head__caption">
              {t('account.prop-challenge.payout.met-of-total', {
                met: String(metCount),
                total: String(gates.length),
              })}
            </span>
          </div>
        ) : null}
      </section>

      <div className="journalit-prop-payout-detail">
        <label className="journalit-prop-payout-detail__preview">
          <span>
            {t('account.prop-challenge.payout.preview-amount')}:{' '}
            {t('account.prop-challenge.payout.gross-withdrawals')}
          </span>
          <Input
            max={payout.availableAmount ?? undefined}
            min={payout.minimumRequest}
            onChange={(nextValue: string) => setDraft(nextValue)}
            step="0.01"
            type="number"
            value={requestInput}
          />
        </label>

        <PayoutImpactNotices impact={impact} />

        <div className="journalit-prop-payout-detail__lines">
          <Line
            label={t('account.prop-challenge.payout.you-receive')}
            value={money(impact.traderReceives)}
          />
          <Line
            label={t('account.prop-challenge.payout.balance-after')}
            value={money(impact.postPayoutBalance)}
          />
          {impact.drawdownFloor !== undefined && (
            <Line
              label={t('account.prop-challenge.payout.drawdown-floor')}
              value={money(impact.drawdownFloor)}
            />
          )}
          {impact.remainingDrawdownBuffer !== undefined && (
            <Line
              label={t('account.prop-challenge.payout.buffer-after')}
              value={money(impact.remainingDrawdownBuffer)}
            />
          )}
        </div>
      </div>
    </>
  );
};
