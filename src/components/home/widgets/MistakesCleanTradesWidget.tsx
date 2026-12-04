import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import JournalitPlugin from '../../../main';
import { useService } from '../../../hooks/useService';
import { useEventBusMultiple } from '../../../hooks/useEventBus';
import type { EventName } from '../../../services/events/types';
import {
  type MistakeOverview,
  type MistakeOverviewPeriod,
  type MistakeOverviewRow,
} from '../../../services/mistake/mistakeOverview';
import type { Mistake } from '../../../services/mistake/types';
import { ArrowDown, ArrowUp } from '../../shared/icons/ObsidianIcon';
import { SkeletonBox } from '../../shared/SkeletonBox';
import { Button } from '../../ui/Button';
import { SkeletonText } from '../../shared/SkeletonText';
import { t } from '../../../lang/helpers';

interface MistakesCleanTradesWidgetProps {
  plugin: JournalitPlugin;
}

const PERIOD: MistakeOverviewPeriod = { kind: 'last', trades: 25 };

const REFRESH_EVENTS: EventName[] = [
  'mistake:changed',
  'trade-data:changed',
  'missed-trade-data:changed',
  'options:changed',
  'drc:session-mistakes-invalidated',
];

interface LoadedData {
  overview: MistakeOverview;
  mistakes: Mistake[];
}

const ChangeLine: React.FC<{ change: number }> = ({ change }) => (
  <div className="journalit-home-mistakes__line">
    <span
      className={`journalit-home-mistakes__change ${
        change > 0 ? 'is-up' : change < 0 ? 'is-down' : 'is-flat'
      }`}
    >
      {change > 0 ? <ArrowUp size={12} aria-hidden="true" /> : null}
      {change < 0 ? <ArrowDown size={12} aria-hidden="true" /> : null}
      {t('home.widget.mistakes-clean.change', {
        change: String(Math.abs(change)),
      })}
    </span>
    <span>{t('widget.stats.vs-prev')}</span>
  </div>
);

const MostFrequentLine: React.FC<{
  row: MistakeOverviewRow;
  onOpen: (mistakeId: string) => void;
}> = ({ row, onOpen }) => (
  <div className="journalit-home-mistakes__line">
    <span className="journalit-home-mistakes__line-text">
      {t('home.widget.mistakes-clean.most-frequent')}
    </span>
    <Button
      variant="link"
      className="journalit-home-mistakes__mistake"
      onClick={() => onOpen(row.mistakeId)}
    >
      {row.count}× {row.name}
    </Button>
    {row.missedCount > 0 ? (
      <span className="journalit-home-mistakes__line-text">
        (
        {t('mistakes.view.overview.times.missed', {
          count: String(row.missedCount),
        })}
        )
      </span>
    ) : null}
  </div>
);

const CleanTradesBody: React.FC<{
  header: React.ReactNode;
  overview: MistakeOverview;
  onOpenMistake: (mistakeId: string) => void;
}> = ({ header, overview, onOpenMistake }) => {
  const total = overview.tradesInWindow;
  const clean = total - overview.taggedTrades;
  const sharePercent = Math.round((clean / total) * 100);
  const change =
    overview.previousTaggedShare === null
      ? null
      : sharePercent - Math.round((1 - overview.previousTaggedShare) * 100);
  const mostFrequent = overview.rows
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || Math.abs(b.pnl) - Math.abs(a.pnl))[0];

  return (
    <div className="journalit-home-mistakes">
      {header}
      <div className="journalit-home-mistakes__visual">
        <div
          className="journalit-home-mistakes__strip"
          role="img"
          aria-label={t('home.widget.mistakes-clean.strip-label', {
            clean: String(clean),
            total: String(total),
          })}
        >
          {overview.equity.map((point, index) => (
            <span
              key={index}
              className={
                point.mistakes.length > 0
                  ? 'journalit-home-mistakes__cell is-hit'
                  : 'journalit-home-mistakes__cell'
              }
            />
          ))}
        </div>
      </div>
      <div className="journalit-home-mistakes__summary">
        <div className="journalit-home-mistakes__hero-line">
          <span className="journalit-home-mistakes__hero">{sharePercent}%</span>
          <span className="journalit-home-mistakes__hero-label">
            {t('home.widget.mistakes-clean.clean')}
          </span>
        </div>
        {change === null ? null : <ChangeLine change={change} />}
        {mostFrequent ? (
          <MostFrequentLine row={mostFrequent} onOpen={onOpenMistake} />
        ) : null}
      </div>
    </div>
  );
};

const MistakesCleanTradesWidgetComponent: React.FC<
  MistakesCleanTradesWidgetProps
> = ({ plugin }) => {
  const { service: mistakeService, error: serviceError } =
    useService('mistakeService');
  const [data, setData] = useState<LoadedData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const loadVersionRef = useRef(0);

  const load = useCallback(
    async (forceFresh: boolean) => {
      if (!mistakeService) return;
      const version = ++loadVersionRef.current;
      try {
        await plugin.tradeService.waitForTradeDataReady();
        if (forceFresh) await mistakeService.clearCache();
        const mistakes = await mistakeService.listMistakes();
        const analytics = await mistakeService.getMistakeAnalytics({
          mistakes,
          overviewPeriod: PERIOD,
        });
        if (version !== loadVersionRef.current) return;
        setData({ overview: analytics.overview, mistakes });
        setLoadError(false);
      } catch (error) {
        if (version !== loadVersionRef.current) return;
        console.error('Mistakes Clean Trades widget failed to load', error);
        setLoadError(true);
      }
    },
    [mistakeService, plugin]
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  useEventBusMultiple(
    REFRESH_EVENTS,
    () => void load(true),
    Boolean(mistakeService)
  );

  const openMistake = useCallback(
    (mistakeId: string) => {
      const mistake = data?.mistakes.find((item) => item.id === mistakeId);
      if (!mistake) return;
      void plugin.viewManager.openMistakesView({
        page: 'detail',
        mistakeId: mistake.id,
        mistakeName: mistake.name,
        mistakePath: mistake.filePath,
      });
    },
    [data, plugin]
  );

  const header = (
    <div className="journalit-home-mistakes__header">
      <span className="journalit-home-widget__eyebrow">
        {t('home.widget.mistakes-clean.title')}
      </span>
      <span className="journalit-home-widget__faint">
        {t('home.widget.mistakes-clean.window', {
          count: String(PERIOD.trades),
        })}
      </span>
    </div>
  );

  const titleOnlyHeader = (
    <div className="journalit-home-mistakes__header">
      <span className="journalit-home-widget__eyebrow">
        {t('home.widget.mistakes-clean.title')}
      </span>
    </div>
  );

  if (serviceError || loadError) {
    return (
      <div className="journalit-home-mistakes">
        {titleOnlyHeader}
        <div className="journalit-home-mistakes__empty">
          <span className="journalit-home-widget__muted">
            {t('home.widget.mistakes-clean.unable-to-load')}
          </span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="journalit-home-mistakes">
        {header}
        <div className="journalit-home-mistakes__visual">
          <SkeletonBox width="100%" height={16} />
        </div>
        <div className="journalit-home-mistakes__summary">
          <SkeletonText width="96px" height="28px" />
          <SkeletonText width="90px" height="13px" />
          <SkeletonText width="160px" height="13px" />
        </div>
      </div>
    );
  }

  const { overview, mistakes } = data;
  if (overview.tradesInWindow === 0 || mistakes.length === 0) {
    return (
      <div className="journalit-home-mistakes">
        {titleOnlyHeader}
        <div className="journalit-home-mistakes__empty">
          <span className="journalit-home-widget__muted">
            {overview.tradesInWindow === 0
              ? t('home.widget.mistakes-clean.empty-trades')
              : t('home.widget.mistakes-clean.empty-mistakes')}
          </span>
        </div>
      </div>
    );
  }

  return (
    <CleanTradesBody
      header={header}
      overview={overview}
      onOpenMistake={openMistake}
    />
  );
};

export const MistakesCleanTradesWidget = memo(
  MistakesCleanTradesWidgetComponent
);
