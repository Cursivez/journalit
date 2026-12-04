import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Component } from 'obsidian';

import type JournalitPlugin from '../../main';
import { useService } from '../../hooks/useService';
import { useEventBusMultiple } from '../../hooks/useEventBus';
import type { EventName } from '../../services/events';
import { t } from '../../lang/helpers';
import { normalizeEntityKey } from '../../services/noteEntity/entityKey';
import { MistakeDetailPage } from './MistakeDetailPage';
import { MistakeOverviewPage } from './MistakeOverviewPage';
import {
  getAvailableMistakeTags,
  validMistakeTagFilters,
} from './MistakeOverviewFilter';
import { MistakesViewSkeleton } from './MistakesViewSkeleton';
import { Button } from '../ui/Button';
import {
  openCreateMistakeDrawer,
  openEditMistakeDrawer,
} from './MistakeDrawer';
import {
  DEFAULT_MISTAKE_OVERVIEW_PERIOD,
  NO_SETUP_MISTAKE_FILTER_VALUE,
  type MistakeOverviewPeriod,
  type MistakeTradeFilters,
} from '../../services/mistake/mistakeOverview';
import { useSetupNotes } from '../../hooks/useSetupNotes';
import type { UIState } from '../../settings/UIStateManager';
import {
  usePersistedViewFilter,
  writeViewFilters,
} from '../../hooks/usePersistedViewFilter';
import type { MistakesDataState, MistakesViewState } from './mistakesViewTypes';

interface MistakesViewContentProps {
  hoverParent: Component;
  plugin: JournalitPlugin;
  state: MistakesViewState;
  onStateChange: (state: MistakesViewState) => void;
}

const MISTAKES_VIEW_REFRESH_EVENTS: EventName[] = [
  'mistake:changed',
  'trade:committed',
  'trade:changed',
  'missed-trade:changed',
  'missed-trade-data:changed',
  'backtest-trade:changed',
  'review:changed',
  'drc:session-mistakes-invalidated',
  'options:changed',
  'settings:changed',
];

const INITIAL_DATA_STATE: MistakesDataState = {
  viewModels: [],
  analytics: null,
  loadError: null,
  hasLoadedData: false,
};

const MISTAKES_FILTERS_EVENT = 'mistakes:filters-changed';

export const MistakesViewContent: React.FC<MistakesViewContentProps> = ({
  hoverParent,
  plugin,
  state,
  onStateChange,
}) => {
  const {
    service: mistakeService,
    status,
    error,
  } = useService('mistakeService');
  const [dataState, setDataState] =
    useState<MistakesDataState>(INITIAL_DATA_STATE);
  const { uiStateManager } = plugin;
  const customRange = usePersistedViewFilter(
    uiStateManager,
    MISTAKES_FILTERS_EVENT,
    (saved) => saved.mistakesCustomRange
  );
  const windowTrades = usePersistedViewFilter(
    uiStateManager,
    MISTAKES_FILTERS_EVENT,
    (saved) => saved.mistakesWindowTrades
  );
  const savedTags = usePersistedViewFilter(
    uiStateManager,
    MISTAKES_FILTERS_EVENT,
    (saved) => saved.mistakesOverviewSelectedTags
  );
  const period = useMemo<MistakeOverviewPeriod>(() => {
    if (customRange) return { kind: 'range', range: customRange };
    return windowTrades
      ? { kind: 'last', trades: windowTrades }
      : DEFAULT_MISTAKE_OVERVIEW_PERIOD;
  }, [customRange, windowTrades]);
  const selectedTags = useMemo(() => savedTags ?? [], [savedTags]);
  const savedSides = usePersistedViewFilter(
    uiStateManager,
    MISTAKES_FILTERS_EVENT,
    (saved) => saved.mistakesOverviewSides
  );
  const savedSetups = usePersistedViewFilter(
    uiStateManager,
    MISTAKES_FILTERS_EVENT,
    (saved) => saved.mistakesOverviewSetups
  );
  const setupNotes = useSetupNotes(plugin);
  const setupNames = useMemo(
    () => (setupNotes ?? []).map((setup) => setup.name),
    [setupNotes]
  );
  const tradeFilters = useMemo<MistakeTradeFilters>(() => {
    const known = new Set(setupNames.map((name) => name.toLowerCase()));
    return {
      sides: savedSides ?? [],
      setups: (savedSetups ?? []).filter(
        (setup) =>
          setupNotes === null ||
          setup === NO_SETUP_MISTAKE_FILTER_VALUE ||
          known.has(setup.toLowerCase())
      ),
    };
  }, [savedSetups, savedSides, setupNames, setupNotes]);
  const writeFilters = (updates: Partial<UIState>) =>
    writeViewFilters(uiStateManager, MISTAKES_FILTERS_EVENT, updates);
  const { viewModels, analytics, loadError, hasLoadedData } = dataState;
  const mistakeNames = useMemo(
    () => viewModels.map(({ mistake }) => mistake.name),
    [viewModels]
  );
  const availableTags = useMemo(
    () => getAvailableMistakeTags(viewModels.map(({ mistake }) => mistake)),
    [viewModels]
  );
  const activeTags = useMemo(
    () => validMistakeTagFilters(availableTags, selectedTags),
    [availableTags, selectedTags]
  );

  const loadVersionRef = useRef(0);
  const loadData = useCallback(
    async (options?: { forceFresh?: boolean }) => {
      if (!mistakeService) return;
      const loadVersion = ++loadVersionRef.current;
      setDataState((current) => ({ ...current, loadError: null }));
      try {
        await plugin.tradeService.waitForTradeDataReady();
        if (options?.forceFresh) await mistakeService.clearCache();
        const mistakes = await mistakeService.listMistakes();
        const nextAnalytics = await mistakeService.getMistakeAnalytics({
          mistakes,
          overviewPeriod: period,
          tags: validMistakeTagFilters(
            getAvailableMistakeTags(mistakes),
            selectedTags
          ),
          tradeFilters,
        });
        if (loadVersion !== loadVersionRef.current) return;
        setDataState({
          viewModels: mistakes.map((mistake) => ({ mistake })),
          analytics: nextAnalytics,
          loadError: null,
          hasLoadedData: true,
        });
      } catch (loadFailure) {
        if (loadVersion !== loadVersionRef.current) return;
        setDataState((current) => ({
          ...current,
          hasLoadedData: true,
          loadError:
            loadFailure instanceof Error
              ? loadFailure.message
              : t('mistakes.view.error.load-failed'),
        }));
      }
    },
    [mistakeService, period, plugin, selectedTags, tradeFilters]
  );

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEventBusMultiple(
    MISTAKES_VIEW_REFRESH_EVENTS,
    () => void loadData({ forceFresh: true }),
    Boolean(mistakeService)
  );

  const currentError = loadError ?? error?.message ?? null;
  if (currentError) {
    return (
      <div className="journalit-entity-view journalit-mistakes-view">
        <div className="journalit-mistakes-error">
          <strong>{t('mistakes.view.error.title')}</strong>
          <p>{currentError}</p>
          <Button
            variant="secondary"
            size="small"
            onClick={() => void loadData({ forceFresh: true })}
          >
            {t('mistakes.view.action.retry')}
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'loading' || !hasLoadedData || !analytics) {
    return <MistakesViewSkeleton page={state.page} />;
  }

  const selected = viewModels.find(
    ({ mistake }) =>
      mistake.id === state.mistakeId ||
      (state.mistakePath && mistake.filePath === state.mistakePath)
  );

  const openDetail = (mistakeId: string, name: string, path: string) =>
    onStateChange({
      page: 'detail',
      mistakeId,
      mistakeName: name,
      mistakePath: path,
    });

  const handleEdit = (mistakeId: string) => {
    const target = viewModels.find(({ mistake }) => mistake.id === mistakeId);
    if (!target) return;
    openEditMistakeDrawer(
      plugin,
      target.mistake,
      (updated) => {
        onStateChange({
          page: 'detail',
          mistakeId: updated.id,
          mistakeName: updated.name,
          mistakePath: updated.filePath,
        });
        void loadData({ forceFresh: true });
      },
      () => {
        onStateChange({ page: 'overview' });
        void loadData({ forceFresh: true });
      }
    );
  };

  if (state.page === 'detail') {
    if (!selected) {
      return (
        <div className="journalit-entity-view journalit-mistakes-view">
          <div className="journalit-mistakes-error">
            <p>{t('mistakes.view.error.not-found')}</p>
            <Button
              variant="secondary"
              size="small"
              onClick={() => onStateChange({ page: 'overview' })}
            >
              {t('mistakes.view.detail.back')}
            </Button>
          </div>
        </div>
      );
    }
    return (
      <MistakeDetailPage
        key={selected.mistake.id}
        plugin={plugin}
        mistake={selected.mistake}
        mistakeNames={mistakeNames}
        analytics={analytics}
        hoverParent={hoverParent}
        onBack={() => onStateChange({ page: 'overview' })}
        onEdit={() => handleEdit(selected.mistake.id)}
        onOpenMistake={(name) => {
          const key = normalizeEntityKey(name);
          const target = viewModels.find(
            ({ mistake }) => normalizeEntityKey(mistake.name) === key
          );
          if (target)
            openDetail(
              target.mistake.id,
              target.mistake.name,
              target.mistake.filePath
            );
        }}
      />
    );
  }

  return (
    <MistakeOverviewPage
      plugin={plugin}
      viewModels={viewModels}
      analytics={analytics}
      onOpenMistake={openDetail}
      availableTags={availableTags}
      selectedTags={activeTags}
      onTagsChange={(next) =>
        writeFilters({ mistakesOverviewSelectedTags: next })
      }
      setupNames={setupNames}
      tradeFilters={tradeFilters}
      onTradeFiltersChange={(next) =>
        writeFilters({
          mistakesOverviewSides: [...next.sides],
          mistakesOverviewSetups: [...next.setups],
        })
      }
      onPeriodChange={(next) =>
        writeFilters(
          next.kind === 'range'
            ? { mistakesCustomRange: next.range }
            : {
                mistakesWindowTrades:
                  next.kind === 'last' ? next.trades : undefined,
                mistakesCustomRange: undefined,
              }
        )
      }
      onResetFilters={() =>
        writeFilters({
          mistakesOverviewSelectedTags: [],
          mistakesOverviewSides: [],
          mistakesOverviewSetups: [],
          mistakesWindowTrades: undefined,
          mistakesCustomRange: undefined,
        })
      }
      onCreateMistake={() =>
        openCreateMistakeDrawer(plugin, (created) => {
          void (async () => {
            await loadData({ forceFresh: true });
            openDetail(created.id, created.name, created.filePath);
          })();
        })
      }
    />
  );
};

MistakesViewContent.displayName = 'MistakesViewContent';
