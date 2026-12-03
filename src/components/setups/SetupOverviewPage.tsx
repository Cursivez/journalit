import React, { useCallback, useMemo, useReducer, useState } from 'react';

import type JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import { EntitySwitcher } from '../shared/entity/EntitySwitcher';

import {
  useGuideAction,
  useGuideCurrentStepId,
  useGuideTarget,
} from '../../guides/GuideRuntimeLayer';
import {
  SETUPS_CARD_GRID_TARGET_ID,
  SETUPS_COMPARE_OPENED_ACTION_ID,
  SETUPS_COMPARE_SELECTING_ACTION_ID,
  SETUPS_COMPARE_TAB_TARGET_ID,
  SETUPS_CREATE_BUTTON_TARGET_ID,
  SETUPS_OVERVIEW_OPENED_ACTION_ID,
  SETUPS_OVERVIEW_TAB_TARGET_ID,
  SETUPS_PAIRS_OPENED_ACTION_ID,
  SETUPS_PAIRS_TAB_TARGET_ID,
  SETUPS_TAG_FILTER_TARGET_ID,
  SETUPS_SWITCHER_TARGET_ID,
  SETUPS_VIEW_TABS_TARGET_ID,
} from '../../guides/setupsGuideIds';
import { EmptyState } from '../shared/EmptyState';
import { Plus } from '../shared/icons/ObsidianIcon';
import type { SetupOutcomeScope } from '../../services/setup/types';
import type {
  SetupOutcomeMetricsSource,
  SetupOverviewChartMode,
  SetupOverviewMetricKey,
  SetupPairMetricKey,
  SetupTradeIndex,
  SetupViewModel,
} from './setupsViewTypes';
import { countsWinsAndLosses } from './setupOverviewScope';
import { ALL_OUTCOMES_ONLY_METRIC_KEYS } from './setupOverviewMetrics';
import {
  setupOverviewChartSettingsReducer,
  sortSetupCardsByRecentActivity,
  toggleSelectedSetupId,
} from './setupsViewModel';
import { SegmentedControl } from '../shared/SegmentedControl';
import { SetupCard } from './SetupCard';
import { SetupPerformanceChartSection } from './SetupOverviewPerformanceSection';
import {
  SetupOverviewFilter,
  type SetupDirectionFilter,
  useSetupOverviewTagFilter,
} from './SetupTags';
import type { SetupTradeType } from '../../services/setup/setupTradeTypes';
import type { HomePeriodSelection } from '../../settings/homePeriod';
import { Button } from '../ui/Button';

function useSetupOverviewFilterActions({
  currentGuideStepId,
  handleDirectionFiltersChange,
  handleFiltersChange,
  handleTagFiltersChange,
  onOutcomeScopeChange,
  onTradeTypesChange,
  onPeriodChange,
  setIsCompareSelecting,
}: {
  currentGuideStepId: string | null;
  handleDirectionFiltersChange: (directions: SetupDirectionFilter[]) => number;
  handleFiltersChange: (
    tags: string[],
    directions: SetupDirectionFilter[]
  ) => number;
  handleTagFiltersChange: (tags: string[]) => number;
  onOutcomeScopeChange: (outcomeScope: SetupOutcomeScope) => void;
  onTradeTypesChange: (tradeTypes: SetupTradeType[]) => void;
  onPeriodChange: (period: HomePeriodSelection) => void;
  setIsCompareSelecting: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const exitInvalidCompareSelection = useCallback(
    (visibleSetupCount: number) => {
      if (!currentGuideStepId && visibleSetupCount < 2) {
        setIsCompareSelecting(false);
      }
    },
    [currentGuideStepId, setIsCompareSelecting]
  );
  const onTagsChange = useCallback(
    (tags: string[]) =>
      exitInvalidCompareSelection(handleTagFiltersChange(tags)),
    [exitInvalidCompareSelection, handleTagFiltersChange]
  );
  const onDirectionsChange = useCallback(
    (directions: SetupDirectionFilter[]) =>
      exitInvalidCompareSelection(handleDirectionFiltersChange(directions)),
    [exitInvalidCompareSelection, handleDirectionFiltersChange]
  );
  const onReset = useCallback(() => {
    onTradeTypesChange([]);
    onPeriodChange({ period: 'lifetime' });
    onOutcomeScopeChange([]);
    exitInvalidCompareSelection(handleFiltersChange([], []));
  }, [
    exitInvalidCompareSelection,
    handleFiltersChange,
    onPeriodChange,
    onOutcomeScopeChange,
    onTradeTypesChange,
  ]);
  return { onDirectionsChange, onReset, onTagsChange };
}

function useSetupChartNavigation(
  viewModels: SetupViewModel[],
  onOpenSetup: (setupId: string, setupName: string, setupPath?: string) => void
) {
  return useCallback(
    (setupId: string) => {
      const viewModel = viewModels.find(({ setup }) => setup.id === setupId);
      if (viewModel) {
        onOpenSetup(
          viewModel.setup.id,
          viewModel.setup.name,
          viewModel.setup.filePath
        );
      }
    },
    [onOpenSetup, viewModels]
  );
}


function useSetupOverviewChartSettings(plugin: JournalitPlugin) {
  const [chartSettings, dispatchChartSettings] = useReducer(
    setupOverviewChartSettingsReducer,
    undefined,
    () => ({
      metricKey:
        plugin.uiStateManager.getState().setupOverviewMetricKey ??
        'profitFactor',
      outcomeScope:
        plugin.uiStateManager.getState().setupOverviewStatuses ?? [],
      chartMode:
        plugin.uiStateManager.getState().setupOverviewChartMode ?? 'setups',
      pairMetricKey:
        plugin.uiStateManager.getState().setupOverviewPairMetricKey ??
        (plugin.settings.trade?.displayRMultiples ? 'edgeR' : 'profitFactor'),
      selectedSetupIds:
        plugin.uiStateManager.getState().setupOverviewSelectedSetupIds,
    })
  );
  const handleMetricKeyChange = (nextMetricKey: SetupOverviewMetricKey) => {
    dispatchChartSettings({ type: 'metric', metricKey: nextMetricKey });
    
    
    const resetsOutcome =
      chartSettings.outcomeScope.length > 0 &&
      !countsWinsAndLosses(chartSettings.outcomeScope) &&
      ALL_OUTCOMES_ONLY_METRIC_KEYS.has(nextMetricKey);
    if (resetsOutcome) {
      dispatchChartSettings({ type: 'outcomeScope', outcomeScope: [] });
    }
    void plugin.uiStateManager.updateState({
      setupOverviewMetricKey: nextMetricKey,
      ...(resetsOutcome ? { setupOverviewStatuses: [] } : {}),
    });
  };

  const handleOutcomeScopeChange = (nextScope: SetupOutcomeScope) => {
    dispatchChartSettings({ type: 'outcomeScope', outcomeScope: nextScope });
    void plugin.uiStateManager.updateState({
      setupOverviewStatuses: [...nextScope],
    });
  };

  const handleChartModeChange = (nextMode: SetupOverviewChartMode) => {
    dispatchChartSettings({ type: 'mode', chartMode: nextMode });
    void plugin.uiStateManager.updateState({
      setupOverviewChartMode: nextMode,
    });
  };

  const handlePairMetricKeyChange = (nextMetricKey: SetupPairMetricKey) => {
    dispatchChartSettings({ type: 'pairMetric', pairMetricKey: nextMetricKey });
    void plugin.uiStateManager.updateState({
      setupOverviewPairMetricKey: nextMetricKey,
    });
  };

  const handleChartSelectedSetupIdsChange = (
    nextSelectedSetupIds: string[] | undefined
  ) => {
    dispatchChartSettings({
      type: 'selectedSetups',
      selectedSetupIds: nextSelectedSetupIds,
    });
    void plugin.uiStateManager.updateState({
      setupOverviewSelectedSetupIds: nextSelectedSetupIds,
    });
  };

  return {
    chartSettings,
    handleMetricKeyChange,
    handleOutcomeScopeChange,
    handleChartModeChange,
    handlePairMetricKeyChange,
    handleChartSelectedSetupIdsChange,
  };
}

export const SetupOverviewPage: React.FC<{
  plugin: JournalitPlugin;
  viewModels: SetupViewModel[];
  tradeIndex: SetupTradeIndex;
  outcomeMetrics: SetupOutcomeMetricsSource;
  tradeTypes: SetupTradeType[];
  onTradeTypesChange: (tradeTypes: SetupTradeType[]) => void;
  period: HomePeriodSelection;
  onPeriodChange: (period: HomePeriodSelection) => void;
  getPeriodDateRange: () => [Date | null, Date | null];
  selectedSetupIds: string[];
  onSelectedSetupIdsChange: (setupIds: string[]) => void;
  onOpenSetup: (setupId: string, setupName: string, setupPath?: string) => void;
  onCompareSelected: (setupIds: string[]) => void;
  onCreateSetup: () => void;
}> = ({
  plugin,
  viewModels,
  tradeIndex,
  outcomeMetrics,
  tradeTypes,
  onTradeTypesChange,
  period,
  onPeriodChange,
  getPeriodDateRange,
  selectedSetupIds,
  onSelectedSetupIdsChange,
  onOpenSetup,
  onCompareSelected,
  onCreateSetup,
}) => {
  const currentGuideStepId = useGuideCurrentStepId();
  const {
    availableTags,
    filteredViewModels: effectiveViewModels,
    handleDirectionFiltersChange,
    handleFiltersChange,
    handleTagFiltersChange,
    selectedDirectionFilters,
    selectedTagFilters,
    visibleSelectedSetupIds: effectiveVisibleSelectedSetupIds,
  } = useSetupOverviewTagFilter({
    plugin,
    viewModels,
    selectedSetupIds,
    onSelectedSetupIdsChange,
    isGuideActive: Boolean(currentGuideStepId),
  });

  const {
    chartSettings,
    handleMetricKeyChange,
    handleOutcomeScopeChange,
    handleChartModeChange,
    handlePairMetricKeyChange,
    handleChartSelectedSetupIdsChange,
  } = useSetupOverviewChartSettings(plugin);
  const [isCompareSelecting, setIsCompareSelecting] = useState(
    selectedSetupIds.length > 0 && effectiveViewModels.length >= 2
  );
  const {
    onDirectionsChange: handleOverviewDirectionFiltersChange,
    onReset: resetOverviewFilters,
    onTagsChange: handleOverviewTagFiltersChange,
  } = useSetupOverviewFilterActions({
    currentGuideStepId,
    handleDirectionFiltersChange,
    handleFiltersChange,
    handleTagFiltersChange,
    onOutcomeScopeChange: handleOutcomeScopeChange,
    onTradeTypesChange,
    onPeriodChange,
    setIsCompareSelecting,
  });
  const emitGuideAction = useGuideAction();
  const registerViewTabsTarget = useGuideTarget(SETUPS_VIEW_TABS_TARGET_ID);
  const registerSwitcherTarget = useGuideTarget(SETUPS_SWITCHER_TARGET_ID);
  const registerPairsTabTarget = useGuideTarget(SETUPS_PAIRS_TAB_TARGET_ID);
  const registerOverviewTabTarget = useGuideTarget(
    SETUPS_OVERVIEW_TAB_TARGET_ID
  );
  const registerCompareTabTarget = useGuideTarget(SETUPS_COMPARE_TAB_TARGET_ID);
  const registerCreateButtonTarget = useGuideTarget(
    SETUPS_CREATE_BUTTON_TARGET_ID
  );
  const registerCardGridTarget = useGuideTarget(SETUPS_CARD_GRID_TARGET_ID);
  const registerTagFilterTarget = useGuideTarget(SETUPS_TAG_FILTER_TARGET_ID);
  const handleSetupChartSelected = useSetupChartNavigation(
    effectiveViewModels,
    onOpenSetup
  );
  const { metricKey, outcomeScope, chartMode, pairMetricKey } = chartSettings;
  const chartSelectedSetupIds = chartSettings.selectedSetupIds;
  const guideForcesPairsView =
    currentGuideStepId === 'pairs-mode' || currentGuideStepId === 'pairs-chart';
  const guideForcesCompareSelection =
    currentGuideStepId === 'compare-mode' ||
    currentGuideStepId === 'compare-select';
  const sortedOverviewViewModels = useMemo(
    () => sortSetupCardsByRecentActivity(effectiveViewModels),
    [effectiveViewModels]
  );
  const effectiveChartMode: SetupOverviewChartMode = guideForcesPairsView
    ? 'pairs'
    : currentGuideStepId
      ? 'setups'
      : chartMode;
  const effectiveIsCompareSelecting = guideForcesPairsView
    ? false
    : guideForcesCompareSelection
      ? true
      : isCompareSelecting;

  const handleCompareAction = () => {
    if (currentGuideStepId === 'compare-mode') {
      setIsCompareSelecting(true);
      emitGuideAction(SETUPS_COMPARE_SELECTING_ACTION_ID);
      return;
    }

    if (!effectiveIsCompareSelecting) {
      setIsCompareSelecting(true);
      emitGuideAction(SETUPS_COMPARE_SELECTING_ACTION_ID);
      return;
    }

    handleOverviewAction();
  };

  const handleOverviewAction = () => {
    setIsCompareSelecting(false);
    onSelectedSetupIdsChange([]);
    handleChartModeChange('setups');
    emitGuideAction(SETUPS_OVERVIEW_OPENED_ACTION_ID);
  };

  const handlePairsAction = () => {
    setIsCompareSelecting(false);
    onSelectedSetupIdsChange([]);
    handleChartModeChange('pairs');
    emitGuideAction(SETUPS_PAIRS_OPENED_ACTION_ID);
  };

  const handleCreateSetupAction = () => {
    onCreateSetup();
  };

  const handleToggleSetupForCompare = (setupId: string) => {
    const nextSelectedSetupIds = toggleSelectedSetupId(
      effectiveVisibleSelectedSetupIds,
      setupId
    );
    onSelectedSetupIdsChange(nextSelectedSetupIds);

    if (nextSelectedSetupIds.length === 2) {
      emitGuideAction(SETUPS_COMPARE_OPENED_ACTION_ID);
      onCompareSelected(nextSelectedSetupIds);
    }
  };

  const handleGuideCompareAutoSelect = () => {
    const setupIds = sortedOverviewViewModels
      .slice(0, 2)
      .map(({ setup }) => setup.id);
    if (setupIds.length < 2) {
      return;
    }

    onSelectedSetupIdsChange(setupIds);
    emitGuideAction(SETUPS_COMPARE_OPENED_ACTION_ID);
    onCompareSelected(setupIds);
  };

  return (
    <div className="journalit-entity-view journalit-setups-view">
      <SetupOverviewHeader
        plugin={plugin}
        availableTags={availableTags}
        canCompare={effectiveViewModels.length >= 2}
        chartMode={effectiveChartMode}
        isCompareSelecting={effectiveIsCompareSelecting}
        selectedDirectionFilters={selectedDirectionFilters}
        selectedSetupCount={effectiveVisibleSelectedSetupIds.length}
        selectedTagFilters={selectedTagFilters}
        tradeTypes={tradeTypes}
        period={period}
        getPeriodDateRange={getPeriodDateRange}
        onCompare={handleCompareAction}
        onCreateSetup={handleCreateSetupAction}
        onDirectionFiltersChange={handleOverviewDirectionFiltersChange}
        outcomeScope={
          effectiveChartMode === 'pairs' || metricKey === 'timesSeen'
            ? null
            : outcomeScope
        }
        onOutcomeScopeChange={handleOutcomeScopeChange}
        onOverview={handleOverviewAction}
        onPairs={handlePairsAction}
        onResetFilters={resetOverviewFilters}
        onTagFiltersChange={handleOverviewTagFiltersChange}
        onTradeTypesChange={onTradeTypesChange}
        onPeriodChange={onPeriodChange}
        registerCompareTabTarget={registerCompareTabTarget}
        registerCreateButtonTarget={registerCreateButtonTarget}
        registerOverviewTabTarget={registerOverviewTabTarget}
        registerPairsTabTarget={registerPairsTabTarget}
        registerSwitcherTarget={registerSwitcherTarget}
        registerTagFilterTarget={registerTagFilterTarget}
        registerViewTabsTarget={registerViewTabsTarget}
      />

      <SetupPerformanceChartSection
        plugin={plugin}
        viewModels={effectiveViewModels}
        tradeIndex={tradeIndex}
        outcomeMetrics={outcomeMetrics}
        chartMode={effectiveChartMode}
        metricKey={metricKey}
        outcomeScope={outcomeScope}
        pairMetricKey={pairMetricKey}
        selectedSetupIds={chartSelectedSetupIds}
        onMetricKeyChange={handleMetricKeyChange}
        onPairMetricKeyChange={handlePairMetricKeyChange}
        onSelectedSetupIdsChange={handleChartSelectedSetupIdsChange}
        onSetupSelected={handleSetupChartSelected}
      />

      <SetupOverviewCards
        plugin={plugin}
        hasSetups={viewModels.length > 0}
        viewModels={sortedOverviewViewModels}
        tradeIndex={tradeIndex}
        registerCardGridTarget={registerCardGridTarget}
        showGuideAutoSelect={currentGuideStepId === 'compare-select'}
        isCompareSelecting={effectiveIsCompareSelecting}
        selectedSetupIds={effectiveVisibleSelectedSetupIds}
        onCreateSetup={handleCreateSetupAction}
        onResetFilters={resetOverviewFilters}
        onGuideAutoSelect={handleGuideCompareAutoSelect}
        onOpenSetup={onOpenSetup}
        onToggleCompare={handleToggleSetupForCompare}
      />
    </div>
  );
};

SetupOverviewPage.displayName = 'SetupOverviewPage';

const SetupOverviewCards: React.FC<{
  plugin: JournalitPlugin;
  hasSetups: boolean;
  viewModels: SetupViewModel[];
  tradeIndex: SetupTradeIndex;
  registerCardGridTarget: (element: HTMLElement | null) => void;
  showGuideAutoSelect: boolean;
  isCompareSelecting: boolean;
  selectedSetupIds: string[];
  onCreateSetup: () => void;
  onResetFilters: () => void;
  onGuideAutoSelect: () => void;
  onOpenSetup: (setupId: string, setupName: string, setupPath?: string) => void;
  onToggleCompare: (setupId: string) => void;
}> = ({
  plugin,
  hasSetups,
  viewModels,
  tradeIndex,
  registerCardGridTarget,
  showGuideAutoSelect,
  isCompareSelecting,
  selectedSetupIds,
  onCreateSetup,
  onResetFilters,
  onGuideAutoSelect,
  onOpenSetup,
  onToggleCompare,
}) => {
  if (!hasSetups) {
    return (
      <EmptyState
        className="journalit-setups-overview-empty-state"
        iconSize={42}
        message={t('setups.view.empty.no-setups')}
        subMessage={t('setups.view.empty.no-setups-submessage')}
        actionButtonText={t('setups.view.action.new')}
        onActionButtonClick={onCreateSetup}
      />
    );
  }
  if (viewModels.length === 0) {
    return (
      <EmptyState
        className="journalit-setups-overview-empty-state"
        iconSize={42}
        message={t('setups.view.overview.tag-filter.empty')}
        subMessage={t('setups.view.overview.tag-filter.empty-submessage')}
        actionButtonText={t('setups.view.overview.tag-filter.reset')}
        onActionButtonClick={onResetFilters}
      />
    );
  }
  const selected = new Set(selectedSetupIds);
  const selectionFull = isCompareSelecting && selectedSetupIds.length >= 2;
  const displayRMultiples = plugin.settings.trade?.displayRMultiples ?? false;
  return (
    <section
      className="journalit-setups-card-grid"
      ref={registerCardGridTarget}
    >
      {showGuideAutoSelect ? (
        <button
          type="button"
          className="journalit-skeleton-screenreader-status"
          onClick={onGuideAutoSelect}
        >
          {t('setups.guide.compare-select.title')}
        </button>
      ) : null}
      {viewModels.map((viewModel) => (
        <SetupCard
          key={viewModel.setup.id}
          viewModel={viewModel}
          linkedTrades={tradeIndex.any.get(viewModel.setup.id) ?? []}
          displayRMultiples={displayRMultiples}
          compareMode={isCompareSelecting}
          compareSelected={selected.has(viewModel.setup.id)}
          compareDisabled={selectionFull && !selected.has(viewModel.setup.id)}
          onOpen={() => {
            onOpenSetup(
              viewModel.setup.id,
              viewModel.setup.name,
              viewModel.setup.filePath
            );
          }}
          onToggleCompare={() => onToggleCompare(viewModel.setup.id)}
        />
      ))}
    </section>
  );
};

const SetupOverviewHeader: React.FC<{
  plugin: JournalitPlugin;
  availableTags: string[];
  canCompare: boolean;
  chartMode: SetupOverviewChartMode;
  isCompareSelecting: boolean;
  selectedDirectionFilters: SetupDirectionFilter[];
  selectedSetupCount: number;
  selectedTagFilters: string[];
  tradeTypes: SetupTradeType[];
  period: HomePeriodSelection;
  getPeriodDateRange: () => [Date | null, Date | null];
  onCompare: () => void;
  onCreateSetup: () => void;
  onDirectionFiltersChange: (directions: SetupDirectionFilter[]) => void;
  outcomeScope: SetupOutcomeScope | null;
  onOutcomeScopeChange: (outcomeScope: SetupOutcomeScope) => void;
  onOverview: () => void;
  onPairs: () => void;
  onResetFilters: () => void;
  onTagFiltersChange: (tags: string[]) => void;
  onTradeTypesChange: (tradeTypes: SetupTradeType[]) => void;
  onPeriodChange: (period: HomePeriodSelection) => void;
  registerCompareTabTarget: (element: HTMLElement | null) => void;
  registerCreateButtonTarget: (element: HTMLElement | null) => void;
  registerOverviewTabTarget: (element: HTMLElement | null) => void;
  registerPairsTabTarget: (element: HTMLElement | null) => void;
  registerSwitcherTarget: (element: HTMLElement | null) => void;
  registerTagFilterTarget: (element: HTMLElement | null) => void;
  registerViewTabsTarget: (element: HTMLElement | null) => void;
}> = ({
  plugin,
  availableTags,
  canCompare,
  chartMode,
  isCompareSelecting,
  selectedDirectionFilters,
  selectedSetupCount,
  selectedTagFilters,
  tradeTypes,
  period,
  getPeriodDateRange,
  onCompare,
  onCreateSetup,
  onDirectionFiltersChange,
  outcomeScope,
  onOutcomeScopeChange,
  onOverview,
  onPairs,
  onResetFilters,
  onTagFiltersChange,
  onTradeTypesChange,
  onPeriodChange,
  registerCompareTabTarget,
  registerCreateButtonTarget,
  registerOverviewTabTarget,
  registerPairsTabTarget,
  registerSwitcherTarget,
  registerTagFilterTarget,
  registerViewTabsTarget,
}) => (
  <header className="journalit-entity-view__header">
    <div>
      <EntitySwitcher
        plugin={plugin}
        current="setups"
        guideTargetRef={registerSwitcherTarget}
      />
    </div>
    <div className="journalit-entity-view__tabs" ref={registerViewTabsTarget}>
      <SegmentedControl<SetupOverviewChartMode | 'compare'>
        ariaLabel={t('setups.view.tabs.aria')}
        className="journalit-setups-view__tab-control"
        groupRole="radiogroup"
        size="medium"
        value={isCompareSelecting ? 'compare' : chartMode}
        getOptionRef={(value) =>
          value === 'pairs'
            ? registerPairsTabTarget
            : value === 'setups'
              ? registerOverviewTabTarget
              : registerCompareTabTarget
        }
        options={[
          {
            value: 'pairs',
            label: t('setups.view.overview.mode.pairs'),
            disabled: !canCompare,
          },
          { value: 'setups', label: t('setups.view.tab.overview') },
          {
            value: 'compare',
            label: isCompareSelecting
              ? `${t('setups.view.tab.compare')} (${selectedSetupCount}/2)`
              : t('setups.view.tab.compare'),
            disabled: !canCompare,
          },
        ]}
        onChange={(next) => {
          if (next === 'pairs') onPairs();
          else if (next === 'setups') onOverview();
          else onCompare();
        }}
      />
    </div>
    <div className="journalit-entity-view__actions">
      <div
        className="journalit-setups-tag-filter-target"
        ref={registerTagFilterTarget}
      >
        <SetupOverviewFilter
          app={plugin.app}
          availableTags={availableTags}
          selectedDirections={selectedDirectionFilters}
          selectedTags={selectedTagFilters}
          tradeTypes={tradeTypes}
          period={period}
          getPeriodDateRange={getPeriodDateRange}
          onDirectionsChange={onDirectionFiltersChange}
          onPeriodChange={onPeriodChange}
          outcomeScope={outcomeScope}
          onOutcomeScopeChange={onOutcomeScopeChange}
          onReset={onResetFilters}
          onTagsChange={onTagFiltersChange}
          onTradeTypesChange={onTradeTypesChange}
        />
      </div>
      <Button
        variant="primary"
        onClick={onCreateSetup}
        aria-label={t('setups.view.action.create')}
        ref={registerCreateButtonTarget}
      >
        <Plus size={15} />
        {t('setups.view.action.new')}
      </Button>
    </div>
  </header>
);

SetupOverviewHeader.displayName = 'SetupOverviewHeader';
