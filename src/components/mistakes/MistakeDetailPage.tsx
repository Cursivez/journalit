import React, { useMemo, useRef } from 'react';
import type { Component } from 'obsidian';

import type JournalitPlugin from '../../main';
import type { MistakeAnalytics } from '../../services/mistake/MistakeService';
import {
  computeMistakeDetail,
  type MistakeDetail,
} from '../../services/mistake/mistakeDetail';
import {
  MISTAKE_BASELINE_MIN_TRADES,
  MISTAKE_HISTORY_BLOCK_TRADES,
  mistakeHistoryAverage,
} from '../../services/mistake/mistakeOverview';
import type { Mistake } from '../../services/mistake/types';
import { t, tPlural } from '../../lang/helpers';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { useElementBreakpoint } from '../../hooks/useResizeObserver';
import { normalizeEntityKey } from '../../services/noteEntity/entityKey';
import { openImageGalleryWithFilters } from '../../utils/openImageGalleryWithFilters';
import { openTradeLogWithFilters } from '../../utils/openTradeLogWithFilters';
import { MistakeRepeatChart } from '../charts/MistakeRepeatChart';
import { EmptyState } from '../shared/EmptyState';
import { EntityDetailHeader } from '../shared/entity/EntityDetailHeader';
import { EntityLinkedNotesSection } from '../shared/entity/EntityNotebook';
import { EntityIconButton } from '../shared/entity/EntityIconButton';
import { EntityStatusBadge } from '../shared/entity/EntityStatusBadge';
import { EntityStat, EntityStatStrip } from '../shared/entity/EntityStatStrip';
import {
  ArrowDown,
  ArrowUp,
  Edit,
  Image,
  ScanSearch,
} from '../shared/icons/ObsidianIcon';
import { MistakeCalendar } from './MistakeCalendar';
import { MistakeMoney } from './MistakeCostList';
import { MistakePlanPanel } from './MistakePlanPanel';
import { Button } from '../ui/Button';

const TOGETHER_ROWS = 4;

interface MistakeDetailPageProps {
  plugin: JournalitPlugin;
  mistake: Mistake;
  mistakeNames: readonly string[];
  analytics: MistakeAnalytics;
  hoverParent: Component;
  onBack: () => void;
  onEdit: () => void;
  onOpenMistake: (name: string) => void;
}

function timesLabel(count: number): string {
  return count === 1
    ? t('mistakes.view.detail.times.one')
    : t('mistakes.view.detail.times.other', { count: String(count) });
}

function usualAmount(usual: number): string {
  if (usual === 0) return t('mistakes.view.detail.usual.none');
  if (usual < 0.5) return t('mistakes.view.detail.usual.under-one');
  const low = Math.floor(usual);
  const high = Math.ceil(usual);
  return low === high
    ? t('mistakes.view.detail.usual.about', { count: String(low) })
    : t('mistakes.view.detail.usual.range', {
        low: String(low),
        high: String(high),
      });
}

function usualRange(detail: MistakeDetail): string {
  const { usual, windowSize } = detail;
  if (usual === null)
    return t('mistakes.view.detail.usual.after', {
      count: String(
        windowSize + Math.min(windowSize, MISTAKE_BASELINE_MIN_TRADES)
      ),
    });
  return usualAmount(usual);
}

const TrendBadge: React.FC<{ detail: MistakeDetail }> = ({ detail }) =>
  detail.trend === 'up' ? (
    <EntityStatusBadge
      tone="warning"
      label={t('mistakes.view.detail.trend.up')}
    />
  ) : detail.trend === 'down' ? (
    <EntityStatusBadge
      tone="positive"
      label={t('mistakes.view.detail.trend.down')}
    />
  ) : detail.trend === 'flat' ? (
    <EntityStatusBadge
      tone="neutral"
      label={t('mistakes.view.detail.trend.flat')}
    />
  ) : null;

const TrendArrow: React.FC<{ detail: MistakeDetail }> = ({ detail }) =>
  detail.trend === 'up' || detail.trend === 'down' ? (
    <>
      {detail.trend === 'up' ? (
        <ArrowUp
          size={14}
          className="journalit-mistakes-detail__tone--negative"
          aria-hidden="true"
        />
      ) : (
        <ArrowDown
          size={14}
          className="journalit-mistakes-detail__tone--positive"
          aria-hidden="true"
        />
      )}
      <span className="journalit-sr-only">
        {detail.trend === 'up'
          ? t('mistakes.view.overview.times.more')
          : t('mistakes.view.overview.times.less')}
      </span>
    </>
  ) : null;

const CostStats: React.FC<{
  name: string;
  withAverage: number;
  cleanAverage: number;
  perTime: number;
}> = ({ name, withAverage, cleanAverage, perTime }) => (
  <>
    <EntityStat
      label={t('mistakes.view.detail.stat.with', { name })}
      labelTooltip={t('mistakes.view.detail.stat.with', { name })}
      value={<MistakeMoney value={withAverage} />}
    />
    <EntityStat
      label={t('mistakes.view.detail.stat.clean')}
      value={<MistakeMoney value={cleanAverage} />}
    />
    <EntityStat
      label={t('mistakes.view.detail.stat.each-time')}
      value={<MistakeMoney value={-perTime} />}
    />
  </>
);

export const MistakeDetailStatStrip: React.FC<{
  detail: MistakeDetail;
  name: string;
}> = ({ detail, name }) => {
  const { cost, withMistake, clean } = detail;
  const masked = useDisplayFormatter().shouldMask('pnl');
  const showCost =
    cost.kind === 'cost' ||
    (masked && (cost.kind === 'better' || cost.kind === 'even'));
  return (
    <EntityStatStrip>
      {showCost &&
      withMistake.averagePnl !== null &&
      clean.averagePnl !== null ? (
        <CostStats
          name={name}
          withAverage={withMistake.averagePnl}
          cleanAverage={clean.averagePnl}
          perTime={cost.kind === 'cost' ? cost.perTime : 0}
        />
      ) : (
        <EntityStat label={t('mistakes.view.detail.stat.cost')} value="—" />
      )}
      <EntityStat
        label={t('mistakes.view.detail.stat.since')}
        value={t('mistakes.view.detail.stat.since.value', {
          count: String(detail.tradesSinceLast ?? 0),
        })}
      />
    </EntityStatStrip>
  );
};

const RepeatSection: React.FC<{ detail: MistakeDetail; today: string }> = ({
  detail,
  today,
}) => {
  const frequency = (
    <span className="journalit-mistakes-detail__frequency">
      <strong>{timesLabel(detail.count)}</strong>{' '}
      {detail.missedCount > 0 ? (
        <span className="journalit-entity-page__faint">
          (
          {t('mistakes.view.overview.times.missed', {
            count: String(detail.missedCount),
          })}
          ){' '}
        </span>
      ) : null}
      {tPlural(
        detail.period.kind === 'range'
          ? 'mistakes.view.detail.chart.in-range'
          : detail.period.kind === 'all'
            ? 'mistakes.view.detail.chart.in-all'
            : 'mistakes.view.detail.chart.in-window',
        detail.tradesInWindow
      )}
      {detail.period.kind === 'all' ? null : (
        <>
          {' '}
          <TrendArrow detail={detail} />
          <span className="journalit-entity-page__faint">
            {usualRange(detail)}
          </span>
        </>
      )}
    </span>
  );
  const average = mistakeHistoryAverage(detail.history);
  if (detail.history.length < 2)
    return (
      <section className="journalit-entity-page__section journalit-mistakes-detail__section--chart">
        <div className="journalit-mistakes-detail__chart-title">
          <h3 className="journalit-entity-page__title">
            {t('mistakes.view.detail.chart.repeats')}
          </h3>
          {frequency}
        </div>
        <div className="journalit-mistakes-detail__empty">
          <span className="journalit-mistakes-detail__empty-title">
            {t('mistakes.view.detail.chart.empty.title')}
          </span>
          <span className="journalit-entity-page__faint">
            {t('mistakes.view.detail.chart.empty.detail', {
              needed: String(MISTAKE_HISTORY_BLOCK_TRADES * 2),
              count: String(detail.totalTrades),
            })}
          </span>
        </div>
      </section>
    );
  return (
    <section className="journalit-entity-page__section journalit-mistakes-detail__section--chart">
      <div className="journalit-entity-page__head journalit-mistakes-detail__chart-head">
        <div className="journalit-mistakes-detail__chart-title">
          <h3 className="journalit-entity-page__title">
            {t('mistakes.view.detail.chart.repeats')}
          </h3>
          {frequency}
        </div>
        {average !== null ? (
          <span className="journalit-mistakes-detail__legend">
            <span className="journalit-mistakes-detail__legend-dash" />{' '}
            {t('mistakes.view.detail.chart.average')}
          </span>
        ) : null}
      </div>
      <MistakeRepeatChart
        history={detail.history}
        blocks={detail.blocks}
        averagePerBlock={average}
        today={today}
      />
    </section>
  );
};

const TogetherSection: React.FC<{
  detail: MistakeDetail;
  mistakeNames: readonly string[];
  onOpenMistake: (name: string) => void;
}> = ({ detail, mistakeNames, onOpenMistake }) => {
  const mistakeKeys = useMemo(
    () => new Set(mistakeNames.map(normalizeEntityKey)),
    [mistakeNames]
  );
  const worst = useMemo(
    () =>
      [...detail.together]
        .sort(
          (a, b) =>
            a.pnl - b.pnl || b.times - a.times || a.name.localeCompare(b.name)
        )
        .slice(0, TOGETHER_ROWS),
    [detail.together]
  );
  return (
    <section className="journalit-entity-page__section journalit-mistakes-detail__section--together">
      <h3 className="journalit-entity-page__title">
        {t('mistakes.view.detail.together.title')}
      </h3>
      {worst.length === 0 ? (
        <span className="journalit-entity-page__faint">
          {t('mistakes.view.detail.together.alone')}
        </span>
      ) : (
        <ul className="journalit-mistakes-detail__rows">
          {worst.map((row) => {
            const key = normalizeEntityKey(row.name);
            const cells = (
              <>
                <span className="journalit-mistakes-detail__row-name">
                  {row.name}
                </span>
                <span className="journalit-entity-page__faint">
                  {timesLabel(row.times)}
                </span>
                <MistakeMoney value={row.pnl} />
              </>
            );
            return (
              <li key={key}>
                {mistakeKeys.has(key) ? (
                  <Button
                    variant="plain"
                    className="journalit-mistakes-detail__row is-link"
                    onClick={() => onOpenMistake(row.name)}
                  >
                    {cells}
                  </Button>
                ) : (
                  <div className="journalit-mistakes-detail__row">{cells}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

const STACKED_LAYOUT_THRESHOLDS = [900];

interface DetailColumnsProps {
  stacked: boolean;
  ruled: boolean;
  left: React.ReactNode;
  right: React.ReactNode;
  stack: React.ReactNode;
}

const DetailColumns: React.FC<DetailColumnsProps> = ({
  stacked,
  ruled,
  left,
  right,
  stack,
}) => {
  const ruledClass = ruled ? ' journalit-entity-page__cols--ruled' : '';
  return stacked ? (
    <div className={`journalit-mistakes-detail__stack${ruledClass}`}>
      {stack}
    </div>
  ) : (
    <div className={`journalit-entity-page__cols${ruledClass}`}>
      <div className="journalit-entity-page__col">{left}</div>
      <div className="journalit-entity-page__col">{right}</div>
    </div>
  );
};

export const MistakeDetailPage: React.FC<MistakeDetailPageProps> = ({
  plugin,
  mistake,
  mistakeNames,
  analytics,
  hoverParent,
  onBack,
  onEdit,
  onOpenMistake,
}) => {
  const detail = useMemo(
    () =>
      computeMistakeDetail({
        trades: analytics.trades,
        sessions: analytics.sessions,
        mistake,
        mistakeNames,
        period: analytics.overview.period,
        today: analytics.today,
      }),
    [analytics, mistake, mistakeNames]
  );
  const never = detail.allTime === 0;
  const pageRef = useRef<HTMLDivElement>(null);
  const stacked =
    useElementBreakpoint(pageRef, STACKED_LAYOUT_THRESHOLDS) === 1;
  const viewTrades = () =>
    void openTradeLogWithFilters(plugin, { mistakes: detail.labels });
  const viewGallery = () =>
    void openImageGalleryWithFilters(plugin, { mistakes: detail.labels });
  const plan = (
    <section className="journalit-entity-page__section journalit-mistakes-detail__section--plan">
      <MistakePlanPanel plugin={plugin} mistake={mistake} />
    </section>
  );
  const linkedNotes = (
    <aside className="journalit-entity-page__section journalit-entity-brief journalit-mistakes-detail__section--notes">
      <EntityLinkedNotesSection
        plugin={plugin}
        hoverParent={hoverParent}
        sourcePath={mistake.filePath}
        linkedNotes={mistake.linkedNotes}
        onEdit={onEdit}
      />
    </aside>
  );

  const neverSection = (
    <section className="journalit-entity-page__section journalit-mistakes-detail__section--chart">
      <EmptyState
        className="journalit-mistakes-detail__never"
        iconSize={34}
        message={t('mistakes.view.detail.never.title')}
        subMessage={
          detail.totalTrades > 0
            ? t('mistakes.view.detail.never.detail-trades', {
                count: String(detail.totalTrades),
                name: mistake.name,
              })
            : t('mistakes.view.detail.never.detail', {
                name: mistake.name,
              })
        }
      />
    </section>
  );
  const repeat = <RepeatSection detail={detail} today={analytics.today} />;
  const calendar = (
    <MistakeCalendar plugin={plugin} detail={detail} today={analytics.today} />
  );
  const together = (
    <TogetherSection
      detail={detail}
      mistakeNames={mistakeNames}
      onOpenMistake={onOpenMistake}
    />
  );

  return (
    <div className="journalit-entity-view journalit-mistakes-view">
      <div
        ref={pageRef}
        className="journalit-entity-page journalit-mistakes-detail"
      >
        <EntityDetailHeader
          title={mistake.name}
          backLabel={t('mistakes.view.detail.back')}
          onBack={onBack}
          badges={
            <>
              {mistake.status === 'archived' ? (
                <EntityStatusBadge
                  tone="neutral"
                  label={t('mistakes.view.status.archived')}
                />
              ) : null}
              <TrendBadge detail={detail} />
            </>
          }
          actions={
            <>
              {never ? null : (
                <>
                  <EntityIconButton
                    ariaLabel={t('mistakes.view.detail.action.view-trades')}
                    onClick={viewTrades}
                  >
                    <ScanSearch size={16} aria-hidden="true" />
                  </EntityIconButton>
                  <EntityIconButton
                    ariaLabel={t('mistakes.view.detail.action.gallery')}
                    onClick={viewGallery}
                  >
                    <Image size={16} aria-hidden="true" />
                  </EntityIconButton>
                </>
              )}
              <EntityIconButton
                ariaLabel={t('mistakes.view.detail.action.edit')}
                onClick={onEdit}
              >
                <Edit size={16} aria-hidden="true" />
              </EntityIconButton>
            </>
          }
        />
        {never ? (
          <DetailColumns
            stacked={stacked}
            ruled
            left={neverSection}
            right={
              <>
                {plan}
                {linkedNotes}
              </>
            }
            stack={
              <>
                {neverSection}
                {plan}
                {linkedNotes}
              </>
            }
          />
        ) : (
          <>
            <MistakeDetailStatStrip detail={detail} name={mistake.name} />
            <DetailColumns
              stacked={stacked}
              ruled={false}
              left={
                <>
                  {repeat}
                  {calendar}
                </>
              }
              right={
                <>
                  {plan}
                  {linkedNotes}
                  {together}
                </>
              }
              stack={
                <>
                  {repeat}
                  {plan}
                  {linkedNotes}
                  {calendar}
                  {together}
                </>
              }
            />
          </>
        )}
      </div>
    </div>
  );
};

MistakeDetailPage.displayName = 'MistakeDetailPage';
