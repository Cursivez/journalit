import React from 'react';
import { t } from '../../lang/helpers';
import { DisplayValue } from '../shared/display/DisplayValue';
import type { METRIC_OPTIONS } from './setupOverviewMetrics';
import { setupOutcomeLabel, type SetupOutcome } from './setupOverviewScope';
import type { SetupViewModel } from './setupsViewTypes';
import { SetupTradeCount } from './SetupTradeCount';

export const SetupOutcomeSummary: React.FC<{
  leader: SetupViewModel | null;
  leaderMetricValue: number | null;
  metric: (typeof METRIC_OPTIONS)[number];
  outcome: SetupOutcome;
  tradeCount: number;
}> = ({ leader, leaderMetricValue, metric, outcome, tradeCount }) => (
  <div
    className="journalit-setups-performance-summary"
    aria-label={t('setups.view.summary.aria')}
  >
    <span>
      {t('setups.view.overview.outcome.count', {
        statuses: setupOutcomeLabel(outcome),
        count: String(tradeCount),
      })}
    </span>
    <span>
      {t('setups.view.overview.outcome.largest')}:{' '}
      <strong>{leader?.setup.name ?? '—'}</strong>
    </span>
    {leader ? (
      <span className="journalit-setups-performance-summary__meta">
        <DisplayValue
          kind={metric.displayKind}
          value={leaderMetricValue}
          precision={metric.precision ?? 2}
          tone="none"
        />{' '}
        {t(metric.labelKey)}
        {metric.key === 'totalTrades' ? null : (
          <>
            <span aria-hidden="true">·</span>
            <SetupTradeCount count={leader.metrics.totalTrades} />
          </>
        )}
      </span>
    ) : null}
  </div>
);

SetupOutcomeSummary.displayName = 'SetupOutcomeSummary';
