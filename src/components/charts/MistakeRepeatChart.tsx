import React, { useRef } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Rectangle,
  ReferenceLine,
  XAxis,
  YAxis,
  type BarShapeProps,
} from 'recharts';

import { t } from '../../lang/helpers';
import {
  MISTAKE_HISTORY_BLOCK_TRADES,
  type MistakeOverviewBlock,
} from '../../services/mistake/mistakeOverview';
import { formatTradingDay } from '../mistakes/mistakesViewModel';
import { ChartBase } from './ChartBase';
import { RechartsPortalTooltip } from './RechartsPortalTooltip';

interface MistakeRepeatChartProps {
  history: readonly number[];
  blocks: readonly MistakeOverviewBlock[];
  averagePerBlock: number | null;
  today: string;
  height?: number;
}

interface Point {
  index: number;
  times: number;
  label: string;
}

const BAR = 'var(--journalit-mistakes-detail-bar)';
const BAR_HIGH = 'var(--journalit-mistakes-detail-bar-high)';

export const MistakeRepeatChart: React.FC<MistakeRepeatChartProps> = ({
  history,
  blocks,
  averagePerBlock,
  today,
  height = 200,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const total = history.length;
  const points: Point[] = history.map((times, index) => ({
    index: index + 1,
    times,
    label:
      index === total - 1
        ? t('mistakes.view.detail.chart.latest')
        : `-${(total - 1 - index) * MISTAKE_HISTORY_BLOCK_TRADES}`,
  }));

  return (
    <ChartBase height={height} chartRef={chartRef} skeletonVariant="bar">
      <BarChart
        data={points}
        margin={{ top: 8, right: 8, bottom: 0, left: -24 }}
      >
        <CartesianGrid
          stroke="var(--background-modifier-border)"
          strokeDasharray="3 3"
          vertical={false}
        />
        <XAxis
          dataKey="index"
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
          tickFormatter={(value: number) => points[value - 1]?.label ?? ''}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
        />
        <RechartsPortalTooltip
          chartRef={chartRef}
          cursor={{ fill: 'var(--background-modifier-hover)' }}
        >
          {(props) => {
            const point =
              typeof props.label === 'number'
                ? points[props.label - 1]
                : undefined;
            const block = point ? blocks[point.index - 1] : undefined;
            if (!props.active || !point || !block) return null;
            const newest = (total - point.index) * MISTAKE_HISTORY_BLOCK_TRADES;
            return (
              <div className="journalit-chart-tooltip">
                <div className="journalit-chart-tooltip-date">
                  {newest === 0
                    ? t('mistakes.view.overview.repeats.tip.latest')
                    : t('mistakes.view.overview.repeats.tip.ago', {
                        from: String(newest),
                        to: String(newest + MISTAKE_HISTORY_BLOCK_TRADES - 1),
                      })}
                  {' · '}
                  {formatTradingDay(block.from, today)} –{' '}
                  {formatTradingDay(block.to, today)}
                </div>
                <div className="journalit-chart-tooltip-info">
                  <strong>
                    {point.times === 1
                      ? t('mistakes.view.overview.repeats.tip.one', {
                          size: String(MISTAKE_HISTORY_BLOCK_TRADES),
                        })
                      : t('mistakes.view.overview.repeats.tip.other', {
                          count: String(point.times),
                          size: String(MISTAKE_HISTORY_BLOCK_TRADES),
                        })}
                  </strong>
                </div>
                {averagePerBlock !== null ? (
                  <div className="journalit-chart-tooltip-info journalit-chart-tooltip-info--tight">
                    {t('mistakes.view.detail.chart.average-per-block', {
                      count: averagePerBlock.toFixed(1),
                    })}
                  </div>
                ) : null}
              </div>
            );
          }}
        </RechartsPortalTooltip>
        {averagePerBlock !== null ? (
          <ReferenceLine
            y={averagePerBlock}
            stroke="var(--text-muted)"
            strokeDasharray="4 4"
          />
        ) : null}
        <Bar
          dataKey="times"
          fillOpacity={0.75}
          radius={[3, 3, 0, 0]}
          maxBarSize={36}
          isAnimationActive={false}
          shape={(props: BarShapeProps) => (
            <Rectangle
              {...props}
              fill={
                averagePerBlock !== null &&
                points[props.index].times > averagePerBlock
                  ? BAR_HIGH
                  : BAR
              }
            />
          )}
        />
      </BarChart>
    </ChartBase>
  );
};

MistakeRepeatChart.displayName = 'MistakeRepeatChart';
