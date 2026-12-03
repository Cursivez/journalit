import React, { useRef } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from 'recharts';

import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { t } from '../../lang/helpers';
import type { MistakeOverviewPoint } from '../../services/mistake/mistakeOverview';
import { formatTradingDay } from '../mistakes/mistakesViewModel';
import { ChartBase } from './ChartBase';
import { RechartsPortalTooltip } from './RechartsPortalTooltip';

interface ChartPoint extends MistakeOverviewPoint {
  index: number;
  lost: [number, number];
  made: [number, number];
}

const CostTooltip: React.FC<{
  active?: boolean;
  label?: string | number;
  points: readonly ChartPoint[];
  today: string;
}> = ({ active, label, points, today }) => {
  const { formatValue } = useDisplayFormatter();
  const point = typeof label === 'number' ? points[label - 1] : undefined;
  if (!active || !point) return null;
  const money = (value: number) =>
    formatValue({ kind: 'pnl', value, signed: true, showCents: false });
  return (
    <div className="journalit-chart-tooltip">
      <div className="journalit-chart-tooltip-date">
        {t('mistakes.view.overview.chart.tooltip.trade', {
          index: String(point.index),
          date: formatTradingDay(point.tradingDay, today),
        })}
      </div>
      <div className="journalit-chart-tooltip-info journalit-mistakes-chart-tooltip__series">
        {t('mistakes.view.overview.chart.actual')}{' '}
        <strong>{money(point.actual)}</strong>
      </div>
      <div className="journalit-chart-tooltip-info journalit-chart-tooltip-info--tight journalit-mistakes-chart-tooltip__series journalit-mistakes-chart-tooltip__series--clean">
        {t('mistakes.view.overview.chart.clean')}{' '}
        <strong>{money(point.clean)}</strong>
      </div>
      {point.mistakes.length > 0 ? (
        <div className="journalit-chart-tooltip-info journalit-chart-tooltip-info--tight">
          {t('mistakes.view.overview.chart.tooltip.this-trade', {
            mistakes: point.mistakes.join(', '),
            pnl: point.pnl === null ? '—' : money(point.pnl),
          })}
        </div>
      ) : null}
    </div>
  );
};

export const MistakeCostChart: React.FC<{
  equity: readonly MistakeOverviewPoint[];
  today: string;
}> = ({ equity, today }) => {
  const { formatValue } = useDisplayFormatter();
  const chartRef = useRef<HTMLDivElement>(null);
  const points: ChartPoint[] = equity.map((point, index) => ({
    ...point,
    index: index + 1,
    lost: [point.actual, Math.max(point.actual, point.clean)],
    made: [point.clean, Math.max(point.actual, point.clean)],
  }));

  return (
    <ChartBase height={240} chartRef={chartRef} skeletonVariant="line">
      <ComposedChart
        data={points}
        margin={{ top: 8, right: 12, bottom: 0, left: 4 }}
      >
        <CartesianGrid
          stroke="var(--background-modifier-border)"
          strokeDasharray="3 3"
          vertical={false}
        />
        <XAxis
          dataKey="index"
          tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
          minTickGap={40}
          tickFormatter={(value: number) => `#${value}`}
        />
        <YAxis
          tick={{ fill: 'var(--text-faint)', fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          width={56}
          tickFormatter={(value: number) =>
            formatValue({ kind: 'pnl', value, showCents: false })
          }
        />
        <RechartsPortalTooltip
          chartRef={chartRef}
          cursor={{ stroke: 'var(--background-modifier-border-hover)' }}
        >
          {(props) => (
            <CostTooltip
              active={props.active}
              label={props.label}
              points={points}
              today={today}
            />
          )}
        </RechartsPortalTooltip>
        <Area
          dataKey="lost"
          stroke="none"
          fill="var(--journalit-status-error)"
          fillOpacity={0.14}
          isAnimationActive={false}
          activeDot={false}
        />
        <Area
          dataKey="made"
          stroke="none"
          fill="var(--journalit-status-success)"
          fillOpacity={0.14}
          isAnimationActive={false}
          activeDot={false}
        />
        <Line
          dataKey="clean"
          stroke="var(--journalit-status-success)"
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
          isAnimationActive={false}
        />
        <Line
          dataKey="actual"
          stroke="var(--text-normal)"
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </ComposedChart>
    </ChartBase>
  );
};

MistakeCostChart.displayName = 'MistakeCostChart';
