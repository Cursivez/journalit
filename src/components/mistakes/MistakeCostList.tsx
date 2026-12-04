import React, { useState } from 'react';

import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { t } from '../../lang/helpers';
import {
  getMistakeTrend,
  mistakeHistoryAverage,
  type MistakeOverview,
  type MistakeOverviewBlock,
  type MistakeOverviewRow,
} from '../../services/mistake/mistakeOverview';
import type { Mistake } from '../../services/mistake/types';
import { cssVars } from '../../styles/inlineStylePolicy';
import { Tooltip } from '../shared/Tooltip';
import { useGuideTarget } from '../../guides/GuideRuntimeLayer';
import { MISTAKES_COST_LIST_TARGET_ID } from '../../guides/mistakesGuideIds';
import { PnLValue } from '../shared/display/DisplayValue';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  ChevronUp,
} from '../shared/icons/ObsidianIcon';
import { formatTradingDay, getOccurredAgoLabel } from './mistakesViewModel';
import { Button } from '../ui/Button';

const TOP_ROWS = 8;
const COLLAPSE_AFTER = TOP_ROWS + 2;

type OpenMistake = (mistake: Mistake) => void;

interface StripScale {
  max: number;
  blocks: readonly MistakeOverviewBlock[];
  blockTrades: number;
  tradesAfterWindow: number;
  tradesInWindow: number;
  allTime: boolean;
  today: string;
}

function usualLabel(usual: number | null): string {
  if (usual === null) return t('mistakes.view.overview.usual.unknown');
  if (usual === 0) return t('mistakes.view.overview.usual.zero');
  if (usual < 0.5) return t('mistakes.view.overview.usual.under-one');
  return t('mistakes.view.overview.usual.about', {
    count: String(Math.round(usual)),
  });
}

function blockAverageLabel(history: readonly number[]): string | null {
  const average = mistakeHistoryAverage(history);
  return average === null
    ? null
    : t('mistakes.view.overview.repeats.tip.average', {
        count: average.toFixed(1),
      });
}

function lastSeenLabel(tradesSinceLast: number | null): string {
  if (tradesSinceLast === null) return t('mistakes.view.overview.seen.never');
  if (tradesSinceLast === 0) return t('mistakes.view.overview.seen.latest');
  return getOccurredAgoLabel(tradesSinceLast, false);
}

export const MistakeMoney: React.FC<{ value: number; className?: string }> = ({
  value,
  className,
}) => (
  <PnLValue
    className={className}
    value={Math.round(value)}
    signed
    showCents={false}
  />
);

const BlockTip: React.FC<{
  value: number;
  index: number;
  total: number;
  block: MistakeOverviewBlock;
  blockTrades: number;
  tradesAfterWindow: number;
  average: string | null;
  today: string;
}> = ({
  value,
  index,
  total,
  block,
  blockTrades,
  tradesAfterWindow,
  average,
  today,
}) => {
  const newest = tradesAfterWindow + (total - 1 - index) * blockTrades;
  return (
    <span className="journalit-mistakes-cost-tip">
      <strong>
        {value === 1
          ? t('mistakes.view.overview.repeats.tip.one', {
              size: String(blockTrades),
            })
          : t('mistakes.view.overview.repeats.tip.other', {
              count: String(value),
              size: String(blockTrades),
            })}
      </strong>
      <span className="journalit-mistakes-cost-tip__meta">
        {formatTradingDay(block.from, today)} –{' '}
        {formatTradingDay(block.to, today)} ·{' '}
        {newest === 0
          ? t('mistakes.view.overview.repeats.tip.latest')
          : t('mistakes.view.overview.repeats.tip.ago', {
              from: String(newest),
              to: String(newest + blockTrades - 1),
            })}
      </span>
      {average ? (
        <span className="journalit-mistakes-cost-tip__meta">{average}</span>
      ) : null}
    </span>
  );
};

const RepeatStrip: React.FC<{ row: MistakeOverviewRow; scale: StripScale }> = ({
  row,
  scale,
}) => {
  const average = blockAverageLabel(row.history);
  return (
    <span className="journalit-mistakes-cost-strip">
      <span className="journalit-sr-only">
        {t('mistakes.view.overview.repeats.sr', {
          size: String(scale.blockTrades),
          values: row.history.join(', '),
        })}
      </span>
      {row.history.map((value, index) => (
        <Tooltip
          key={row.history.length - index}
          block
          delay={80}
          preferredPosition="top"
          triggerClassName="journalit-mistakes-cost-strip__slot"
          content={
            <BlockTip
              value={value}
              index={index}
              total={row.history.length}
              block={scale.blocks[index]}
              blockTrades={scale.blockTrades}
              tradesAfterWindow={scale.tradesAfterWindow}
              average={average}
              today={scale.today}
            />
          }
        >
          <span
            className={
              value === 0
                ? 'journalit-mistakes-cost-strip__cell is-zero'
                : 'journalit-mistakes-cost-strip__cell'
            }
            style={cssVars({
              '--journalit-mistakes-heat': `${Math.round(18 + (value / scale.max) * 82)}%`,
            })}
          />
        </Tooltip>
      ))}
    </span>
  );
};

const Times: React.FC<{
  row: MistakeOverviewRow;
  tradesInWindow: number;
  allTime: boolean;
}> = ({ row, tradesInWindow, allTime }) => {
  if (allTime)
    return (
      <span className="journalit-mistakes-cost-times">
        <span className="journalit-mistakes-cost-times__arrow" />
        <span>{row.count}×</span>
      </span>
    );
  const usual =
    row.baselineRate === null ? null : row.baselineRate * tradesInWindow;
  const trend = getMistakeTrend(row.count, usual);
  const up = trend === 'up';
  const down = trend === 'down';
  return (
    <Tooltip
      content={usualLabel(usual)}
      delay={80}
      preferredPosition="top"
      triggerClassName="journalit-mistakes-cost-times"
    >
      {up ? (
        <ArrowUp
          size={12}
          className="journalit-mistakes-cost-times__arrow journalit-mistakes-cost-tone--negative"
          aria-hidden="true"
        />
      ) : down ? (
        <ArrowDown
          size={12}
          className="journalit-mistakes-cost-times__arrow journalit-mistakes-cost-tone--positive"
          aria-hidden="true"
        />
      ) : (
        <span className="journalit-mistakes-cost-times__arrow" />
      )}
      {up || down ? (
        <span className="journalit-sr-only">
          {up
            ? t('mistakes.view.overview.times.more')
            : t('mistakes.view.overview.times.less')}
        </span>
      ) : null}
      <span>{row.count}×</span>
    </Tooltip>
  );
};

const PnlCell: React.FC<{ row: MistakeOverviewRow; max: number }> = ({
  row,
  max,
}) => {
  const { shouldMask } = useDisplayFormatter();
  if (row.count === row.sessionCount + row.missedCount) {
    return (
      <span className="journalit-mistakes-cost-pnl">
        <span className="journalit-mistakes-cost-faint">—</span>
      </span>
    );
  }
  return (
    <span className="journalit-mistakes-cost-pnl">
      <MistakeMoney value={row.pnl} />
      {shouldMask('pnl') ? null : (
        <span className="journalit-mistakes-cost-bar" aria-hidden="true">
          <span
            className={
              row.pnl < 0
                ? 'journalit-mistakes-cost-bar__fill'
                : 'journalit-mistakes-cost-bar__fill is-positive'
            }
            style={cssVars({
              '--journalit-mistakes-width': `${Math.max(3, (Math.abs(row.pnl) / max) * 100)}%`,
            })}
          />
        </span>
      )}
    </span>
  );
};

const ListHead: React.FC<{
  blocks: number;
  blockTrades: number;
  coversAllTrades: boolean;
}> = ({ blocks, blockTrades, coversAllTrades }) => (
  <div
    className="journalit-mistakes-cost-grid journalit-mistakes-cost-colhead"
    aria-hidden="true"
  >
    <span className="journalit-mistakes-cost-cell--rank" />
    <span className="journalit-mistakes-cost-cell--name">
      {t('mistakes.view.overview.column.mistake')}
    </span>
    <span className="journalit-mistakes-cost-cell--strip journalit-mistakes-cost-colhead__repeats">
      {blocks > 0 ? (
        <>
          <span>{t('mistakes.view.overview.column.repeats')}</span>
          <span className="journalit-mistakes-cost-colhead__span">
            {t(
              coversAllTrades
                ? 'mistakes.view.overview.column.repeats-span-all'
                : 'mistakes.view.overview.column.repeats-span',
              {
                count: String(blocks * blockTrades),
                size: String(blockTrades),
              }
            )}
          </span>
        </>
      ) : null}
    </span>
    <span className="journalit-mistakes-cost-num journalit-mistakes-cost-cell--times">
      {t('mistakes.view.overview.column.times')}
    </span>
    <span className="journalit-mistakes-cost-num journalit-mistakes-cost-cell--pnl">
      {t('mistakes.view.overview.column.pnl')}
    </span>
    <span className="journalit-mistakes-cost-num journalit-mistakes-cost-cell--seen">
      {t('mistakes.view.overview.column.seen')}
    </span>
    <span className="journalit-mistakes-cost-cell--chev" />
  </div>
);

const Row: React.FC<{
  row: MistakeOverviewRow;
  mistake: Mistake;
  rank: number;
  pnlMax: number;
  scale: StripScale;
  onOpen: OpenMistake;
}> = ({ row, mistake, rank, pnlMax, scale, onOpen }) => (
  <li className="journalit-mistakes-cost-item">
    <Button
      variant="plain"
      className={
        row.count === 0
          ? 'journalit-mistakes-cost-grid journalit-mistakes-cost-row is-quiet'
          : 'journalit-mistakes-cost-grid journalit-mistakes-cost-row'
      }
      onClick={() => onOpen(mistake)}
    >
      <span className="journalit-mistakes-cost-cell--rank">
        <span className="journalit-mistakes-cost-rank">{rank}</span>
      </span>
      <span className="journalit-mistakes-cost-name journalit-mistakes-cost-cell--name">
        <span className="journalit-mistakes-cost-name__title">
          {mistake.name}
        </span>
      </span>
      <span className="journalit-mistakes-cost-cell--strip">
        <RepeatStrip row={row} scale={scale} />
      </span>
      <span className="journalit-mistakes-cost-num journalit-mistakes-cost-cell--times">
        <Times
          row={row}
          tradesInWindow={scale.tradesInWindow}
          allTime={scale.allTime}
        />
        {row.missedCount > 0 ? (
          <span className="journalit-mistakes-cost-faint">
            {t('mistakes.view.overview.times.missed', {
              count: String(row.missedCount),
            })}
          </span>
        ) : null}
      </span>
      <span className="journalit-mistakes-cost-cell--pnl">
        <PnlCell row={row} max={pnlMax} />
      </span>
      <span className="journalit-mistakes-cost-num journalit-mistakes-cost-faint journalit-mistakes-cost-cell--seen">
        {lastSeenLabel(row.tradesSinceLast)}
      </span>
      <span className="journalit-mistakes-cost-cell--chev">
        <ChevronRight
          size={16}
          className="journalit-mistakes-cost-chevron"
          aria-hidden="true"
        />
      </span>
    </Button>
  </li>
);

const ShowAllToggle: React.FC<{
  showAll: boolean;
  total: number;
  unseen: number;
  onToggle: () => void;
}> = ({ showAll, total, unseen, onToggle }) => (
  <Button
    variant="plain"
    className="journalit-mistakes-cost-more"
    aria-expanded={showAll}
    onClick={onToggle}
  >
    {showAll ? (
      <ChevronUp size={14} aria-hidden="true" />
    ) : (
      <ChevronDown size={14} aria-hidden="true" />
    )}
    {showAll
      ? t('mistakes.view.overview.list.show-fewer')
      : t('mistakes.view.overview.list.show-all', {
          count: String(total),
        })}
    {!showAll && unseen > 0 ? (
      <span className="journalit-mistakes-cost-faint">
        {' · '}
        {t('mistakes.view.overview.list.unseen', {
          count: String(unseen),
        })}
      </span>
    ) : null}
  </Button>
);

const ArchivedToggle: React.FC<{
  open: boolean;
  count: number;
  onToggle: () => void;
}> = ({ open, count, onToggle }) => (
  <Button
    variant="plain"
    className="journalit-mistakes-cost-more"
    aria-expanded={open}
    onClick={onToggle}
  >
    {t('mistakes.view.overview.list.archived', {
      count: String(count),
    })}
    {open ? (
      <ChevronUp size={14} aria-hidden="true" />
    ) : (
      <ChevronDown size={14} aria-hidden="true" />
    )}
  </Button>
);

const ArchivedList: React.FC<{
  archived: readonly Mistake[];
  onOpen: OpenMistake;
}> = ({ archived, onOpen }) => (
  <ul className="journalit-mistakes-cost-archived">
    {archived.map((mistake) => (
      <li key={mistake.id}>
        <Button
          variant="plain"
          className="journalit-mistakes-cost-more"
          onClick={() => onOpen(mistake)}
        >
          {mistake.name}
          <ChevronRight size={14} aria-hidden="true" />
        </Button>
      </li>
    ))}
  </ul>
);

const CostRows: React.FC<{
  entries: readonly { row: MistakeOverviewRow; mistake: Mistake }[];
  blocks: number;
  pnlMax: number;
  scale: StripScale;
  onOpen: OpenMistake;
}> = ({ entries, blocks, pnlMax, scale, onOpen }) => (
  <>
    <ListHead
      blocks={blocks}
      blockTrades={scale.blockTrades}
      coversAllTrades={
        scale.allTime && blocks * scale.blockTrades === scale.tradesInWindow
      }
    />
    <ul className="journalit-mistakes-cost-rows">
      {entries.map(({ row, mistake }, index) => (
        <Row
          key={row.mistakeId}
          row={row}
          mistake={mistake}
          rank={index + 1}
          pnlMax={pnlMax}
          scale={scale}
          onOpen={onOpen}
        />
      ))}
    </ul>
  </>
);

export const MistakeCostList: React.FC<{
  overview: MistakeOverview;
  mistakes: readonly Mistake[];
  archived: readonly Mistake[];
  today: string;
  onOpen: OpenMistake;
}> = ({ overview, mistakes, archived, today, onOpen }) => {
  const [showAll, setShowAll] = useState(false);
  const registerCostListTarget = useGuideTarget(MISTAKES_COST_LIST_TARGET_ID);
  const [showArchived, setShowArchived] = useState(false);
  const byId = new Map(mistakes.map((mistake) => [mistake.id, mistake]));
  const entries = overview.rows.flatMap((row) => {
    const mistake = byId.get(row.mistakeId);
    return mistake ? [{ row, mistake }] : [];
  });
  const rows = entries.map(({ row }) => row);
  const scale: StripScale = {
    max: Math.max(1, ...rows.flatMap((row) => row.history)),
    blocks: overview.blocks,
    blockTrades: overview.blockTrades,
    tradesAfterWindow: overview.tradesAfterWindow,
    tradesInWindow: overview.tradesInWindow,
    allTime: overview.period.kind === 'all',
    today,
  };
  const pnlMax = Math.max(1, ...rows.map((row) => Math.abs(row.pnl)));
  const collapsible = rows.length > COLLAPSE_AFTER;
  const visible =
    collapsible && !showAll ? entries.slice(0, TOP_ROWS) : entries;
  const unseen = rows.filter((row) => row.count === 0).length;
  const hasArchived = archived.length > 0;

  return (
    <section
      className="journalit-mistakes-cost-list"
      ref={registerCostListTarget}
    >
      {rows.length === 0 ? (
        <p className="journalit-mistakes-cost-faint">
          {t('mistakes.view.overview.list.empty')}
        </p>
      ) : (
        <CostRows
          entries={visible}
          blocks={overview.blocks.length}
          pnlMax={pnlMax}
          scale={scale}
          onOpen={onOpen}
        />
      )}
      {collapsible || hasArchived ? (
        <div className="journalit-mistakes-cost-footer">
          {collapsible ? (
            <ShowAllToggle
              showAll={showAll}
              total={rows.length}
              unseen={unseen}
              onToggle={() => setShowAll(!showAll)}
            />
          ) : (
            <span />
          )}
          {hasArchived ? (
            <ArchivedToggle
              open={showArchived}
              count={archived.length}
              onToggle={() => setShowArchived(!showArchived)}
            />
          ) : null}
        </div>
      ) : null}
      {showArchived && hasArchived ? (
        <ArchivedList archived={archived} onOpen={onOpen} />
      ) : null}
    </section>
  );
};

MistakeCostList.displayName = 'MistakeCostList';
