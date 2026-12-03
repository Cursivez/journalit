import React from 'react';
import { t } from '../../../../lang/helpers';
import { formatLocalizedDateTime } from '../../../../utils/localizedDateTime';
import { useHourCycle } from '../../../../hooks/useHourCycle';
import type { PropChallengePhase } from '../../../../services/propChallenge/types';
import { Accordion } from '../../../shared/Accordion';
import { PhaseEditor } from './PhaseEditor';

interface Props {
  phase: PropChallengePhase;
  phases: PropChallengePhase[];
  currencyCode: string;
}

export const PhasePolicyHistory: React.FC<Props> = ({
  phase,
  phases,
  currencyCode,
}) => {
  useHourCycle();
  if (!phase.policyHistory) return null;
  return (
    <section className="journalit-profile-history">
      <strong className="journalit-profile-history__title">
        {t('account.profiles.history')}
      </strong>
      <p>{t('account.profiles.history-help')}</p>
      <div className="journalit-profile-history__entries">
        {phase.policyHistory.map((revision) => (
          <Accordion
            key={revision.effectiveAt}
            title={formatLocalizedDateTime(revision.effectiveAt, 'medium')}
            className="journalit-profile-history__entry"
          >
            <div className="journalit-profile-history__entries">
              {revision.transition?.basis === 'custom' && (
                <p>
                  {t('account.profiles.custom-transition')}:{' '}
                  {revision.transition.source}
                </p>
              )}
              <PhaseEditor
                phase={{
                  ...phase,
                  rules: revision.rules,
                  payoutPolicy: revision.payoutPolicy,
                }}
                phases={phases}
                currencyCode={currencyCode}
                disabled
                onChange={() => {}}
              />
            </div>
          </Accordion>
        ))}
      </div>
    </section>
  );
};
