import React from 'react';

import type JournalitPlugin from '../../main';
import type { MistakeAnalytics } from '../../services/mistake/MistakeService';
import {
  hasMistakeTradeFilters,
  isRepeatingLeak,
  type MistakeOverview,
  type MistakeOverviewPeriod,
  type MistakeTradeFilters,
} from '../../services/mistake/mistakeOverview';
import type { Mistake } from '../../services/mistake/types';
import {
  useDisplayFormatter,
  useDisplayPolicy,
} from '../../hooks/useDisplayPolicy';
import { t } from '../../lang/helpers';
import { MistakeCostChart } from '../charts/MistakeCostChart';
import { EmptyState } from '../shared/EmptyState';
import {
  useGuideContextValue,
  useGuideTarget,
  useResolvedViewGuide,
} from '../../guides/GuideRuntimeLayer';
import {
  MISTAKES_CHART_TARGET_ID,
  MISTAKES_COUNT_CONTEXT_KEY,
  MISTAKES_CREATE_BUTTON_TARGET_ID,
  MISTAKES_FILTER_TARGET_ID,
  MISTAKES_MAIN_GUIDE_ID,
  MISTAKES_SWITCHER_TARGET_ID,
  MISTAKES_TILES_TARGET_ID,
} from '../../guides/mistakesGuideIds';
import { EntityStat, EntityStatStrip } from '../shared/entity/EntityStatStrip';
import { EntitySwitcher } from '../shared/entity/EntitySwitcher';
import { Plus, RotateCcw } from '../shared/icons/ObsidianIcon';
import { MistakeCostList, MistakeMoney } from './MistakeCostList';
import { MistakeOverviewFilter } from './MistakeOverviewFilter';
import type { MistakeViewModel } from './mistakesViewTypes';
import { Button } from '../ui/Button';

interface MistakeOverviewPageProps {
  plugin: JournalitPlugin;
  viewModels: MistakeViewModel[];
  analytics: MistakeAnalytics;
  onOpenMistake: (mistakeId: string, name: string, path: string) => void;
  availableTags: string[];
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  setupNames: readonly string[];
  tradeFilters: MistakeTradeFilters;
  onTradeFiltersChange: (filters: MistakeTradeFilters) => void;
  onPeriodChange: (period: MistakeOverviewPeriod) => void;
  onResetFilters: () => void;
  onCreateMistake: () => void;
}

export const MistakeOverviewPage: React.FC<MistakeOverviewPageProps> = ({
  plugin,
  viewModels,
  analytics,
  onOpenMistake,
  availableTags,
  selectedTags,
  onTagsChange,
  setupNames,
  tradeFilters,
  onTradeFiltersChange,
  onPeriodChange,
  onResetFilters,
  onCreateMistake,
}) => {
  const { overview } = analytics;
  const active = viewModels.flatMap(({ mistake }) =>
    mistake.status === 'active' ? [mistake] : []
  );
  const archived = viewModels.flatMap(({ mistake }) =>
    mistake.status === 'archived' ? [mistake] : []
  );
  useResolvedViewGuide(MISTAKES_MAIN_GUIDE_ID);
  useGuideContextValue(MISTAKES_COUNT_CONTEXT_KEY, viewModels.length);
  const registerSwitcherTarget = useGuideTarget(MISTAKES_SWITCHER_TARGET_ID);
  const registerCreateButtonTarget = useGuideTarget(
    MISTAKES_CREATE_BUTTON_TARGET_ID
  );
  const registerFilterTarget = useGuideTarget(MISTAKES_FILTER_TARGET_ID);

  return (
    <div className="journalit-entity-view journalit-mistakes-view">
      <header className="journalit-entity-view__header">
        <div>
          <EntitySwitcher
            plugin={plugin}
            current="mistakes"
            guideTargetRef={registerSwitcherTarget}
          />
        </div>
        <div className="journalit-entity-view__actions">
          {viewModels.length > 0 ? (
            <span
              className="journalit-mistakes-filter-target"
              ref={registerFilterTarget}
            >
              <MistakeOverviewFilter
                app={plugin.app}
                availableTags={availableTags}
                selectedTags={selectedTags}
                period={overview.period}
                windowDays={
                  overview.equity.length > 0
                    ? [
                        overview.equity[0].tradingDay,
                        overview.equity[overview.equity.length - 1].tradingDay,
                      ]
                    : null
                }
                onTagsChange={onTagsChange}
                setupNames={setupNames}
                tradeFilters={tradeFilters}
                onTradeFiltersChange={onTradeFiltersChange}
                onPeriodChange={onPeriodChange}
                onReset={onResetFilters}
              />
            </span>
          ) : null}
          <Button
            variant="primary"
            ref={registerCreateButtonTarget}
            onClick={onCreateMistake}
          >
            <Plus size={15} aria-hidden="true" />
            {t('mistakes.view.action.new')}
          </Button>
        </div>
      </header>

      {viewModels.length === 0 ? (
        <EmptyState
          className="journalit-mistakes-empty"
          message={t('mistakes.view.empty.title')}
          subMessage={t('mistakes.view.empty.detail')}
          actionButtonText={t('mistakes.view.action.new')}
          onActionButtonClick={onCreateMistake}
          secondaryActionButtonText={t('mistakes.view.empty.open-trade-log')}
          onSecondaryActionButtonClick={() =>
            void plugin.viewManager.openTradeLogView()
          }
        />
      ) : overview.tradesInWindow === 0 &&
        (hasMistakeTradeFilters(tradeFilters) ||
          overview.period.kind === 'range') ? (
        <EmptyState
          className="journalit-mistakes-empty"
          message={t('mistakes.view.overview.filtered-empty.title')}
          subMessage={t('mistakes.view.overview.filtered-empty.detail')}
          actionButtonText={t('filter.reset')}
          actionIcon={
            <RotateCcw
              size={16}
              className="journalit-empty-state-action-icon"
            />
          }
          onActionButtonClick={onResetFilters}
        />
      ) : (
        <div className="journalit-mistakes-overview">
          <SummaryStats overview={overview} />
          <CostChartPanel overview={overview} today={analytics.today} />
          <MistakeCostList
            overview={overview}
            mistakes={active}
            archived={archived}
            today={analytics.today}
            onOpen={(mistake: Mistake) =>
              onOpenMistake(mistake.id, mistake.name, mistake.filePath)
            }
          />
        </div>
      )}
    </div>
  );
};

MistakeOverviewPage.displayName = 'MistakeOverviewPage';

const SummaryStats: React.FC<{ overview: MistakeOverview }> = ({
  overview,
}) => {
  const { shouldMask } = useDisplayFormatter();
  const { privacyMask } = useDisplayPolicy();
  const registerTilesTarget = useGuideTarget(MISTAKES_TILES_TARGET_ID);
  const leaks = overview.rows.filter(isRepeatingLeak).length;
  const average = overview.withMistake.averagePnl;
  return (
    <div ref={registerTilesTarget}>
      <EntityStatStrip className="journalit-mistakes-stats">
        <EntityStat
          label={t('mistakes.view.overview.tile.pnl')}
          value={<MistakeMoney value={overview.taggedPnl} />}
        />
        <EntityStat
          label={t('mistakes.view.overview.tile.share')}
          value={
            overview.taggedShare === null
              ? '—'
              : `${Math.round(overview.taggedShare * 100)}%`
          }
        />
        <EntityStat
          label={t('mistakes.view.overview.tile.average')}
          value={average === null ? '—' : <MistakeMoney value={average} />}
        />
        <EntityStat
          label={t('mistakes.view.overview.tile.leaks')}
          value={shouldMask('pnl') ? privacyMask : String(leaks)}
        />
      </EntityStatStrip>
    </div>
  );
};

const CostChartPanel: React.FC<{
  overview: MistakeOverview;
  today: string;
}> = ({ overview, today }) => {
  const { shouldMask } = useDisplayFormatter();
  const registerChartTarget = useGuideTarget(MISTAKES_CHART_TARGET_ID);
  if (shouldMask('pnl') || overview.equity.length < 2) return null;
  return (
    <section className="journalit-mistakes-chart" ref={registerChartTarget}>
      <header className="journalit-mistakes-chart-head">
        <div className="journalit-mistakes-chart-head__text">
          <h3 className="journalit-mistakes-overview__title">
            {t('mistakes.view.overview.chart.title')}
          </h3>
          <span className="journalit-mistakes-cost-faint">
            {t('mistakes.view.overview.chart.subtitle')}
          </span>
        </div>
        <ul className="journalit-mistakes-chart-legend">
          <li>
            <span className="journalit-mistakes-chart-legend__line" />
            {t('mistakes.view.overview.chart.actual')}
          </li>
          <li>
            <span className="journalit-mistakes-chart-legend__line journalit-mistakes-chart-legend__line--clean" />
            {t('mistakes.view.overview.chart.clean')}
          </li>
          {overview.equity.some((point) => point.clean > point.actual) ? (
            <li>
              <span className="journalit-mistakes-chart-legend__gap" />
              {t('mistakes.view.overview.chart.gap.lost')}
            </li>
          ) : null}
          {overview.equity.some((point) => point.actual > point.clean) ? (
            <li>
              <span className="journalit-mistakes-chart-legend__gap journalit-mistakes-chart-legend__gap--made" />
              {t('mistakes.view.overview.chart.gap.made')}
            </li>
          ) : null}
        </ul>
      </header>
      <MistakeCostChart equity={overview.equity} today={today} />
    </section>
  );
};
