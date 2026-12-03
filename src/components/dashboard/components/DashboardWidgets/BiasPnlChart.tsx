import React, { useRef } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts';
import { BaseWidget, type BaseWidgetProps } from './BaseWidget';
import { ChartBase } from '../../../charts/ChartBase';
import { RechartsPortalTooltip } from '../../../charts/RechartsPortalTooltip';
import { usePlugin } from '../../../../hooks/usePlugin';
import { useDisplayFormatter } from '../../../../hooks/useDisplayPolicy';
import { useTradeMarketBiasResolver } from '../../../../hooks/useTradeMarketBiasResolver';
import { t, tPlural } from '../../../../lang/helpers';
import {
  calculateYAxisWidth,
  generateNiceAxis,
} from '../../../../utils/chartUtils';
import {
  parseCuratedCurrencyCode,
  type CurrencyCode,
} from '../../../../utils/currencyConfig';
import { getBreakEvenSettings } from '../../../../services/marketBias/rollingBiasTrades';
import {
  biasPnlWinRate,
  calculateBiasPnl,
  type BiasPnlCell,
  type BiasSide,
} from '../../../../services/marketBias/biasPnl';

interface BiasPnlRow {
  side: BiasSide;
  label: string;
  cell: BiasPnlCell;
  value: number;
}

const BIAS_SIDES: readonly BiasSide[] = ['with', 'against'];
const LABEL_GAP = 6;
const LABEL_LINE = 14;

function sideLabel(side: BiasSide): string {
  return side === 'with'
    ? t('dashboard.rolling_bias.with_bias')
    : t('dashboard.rolling_bias.against_bias');
}

function hoveredRow(
  payload: readonly unknown[] | undefined,
  rows: readonly BiasPnlRow[]
): BiasPnlRow | null {
  const item: unknown = payload?.[0];
  if (!item || typeof item !== 'object' || !('payload' in item)) return null;
  const point = item.payload;
  if (!point || typeof point !== 'object' || !('side' in point)) return null;
  return rows.find((row) => row.side === point.side) ?? null;
}

const BiasPnlTooltip: React.FC<{
  row: BiasPnlRow;
  currencyCode: CurrencyCode;
}> = ({ row, currencyCode }) => {
  const { formatValue, shouldMask } = useDisplayFormatter();
  const { cell } = row;
  const pnlMasked = shouldMask('pnl');
  const rateText = formatValue({
    kind: 'returnPercent',
    value: biasPnlWinRate(cell) ?? 0,
    signed: false,
    precision: 1,
  });
  const winRateLine = shouldMask('returnPercent')
    ? `${t('dashboard.widgets.weekday-performance.metric.win-rate')}: ${rateText}`
    : t('dashboard.widgets.weekday-performance.tooltip.win-rate', {
        rate: rateText,
        wins: String(cell.wins),
        losses: String(cell.losses),
      });
  const average = cell.trades > 0 ? cell.pnl / cell.trades : 0;
  return (
    <div className="journalit-chart-tooltip">
      <div className="journalit-chart-tooltip-date">{row.label}</div>
      <div
        className={`journalit-chart-tooltip-value ${pnlMasked ? '' : cell.pnl >= 0 ? 'positive' : 'negative'}`}
      >
        {formatValue({ kind: 'pnl', value: cell.pnl, currencyCode })}
      </div>
      <div className="journalit-chart-tooltip-info">{winRateLine}</div>
      <div className="journalit-chart-tooltip-info journalit-chart-tooltip-info--tight">
        {t('dashboard.bias_pnl.tooltip.trades', {
          count: String(cell.trades),
          average: formatValue({ kind: 'pnl', value: average, currencyCode }),
        })}
      </div>
    </div>
  );
};

interface BarLabelProps {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  index?: number;
}

const toNumber = (value: number | string | undefined): number =>
  typeof value === 'number' ? value : Number(value ?? 0);

export const BiasPnlChart = React.memo<BaseWidgetProps>(({ dateFormat }) => {
  const plugin = usePlugin();
  const resolveBias = useTradeMarketBiasResolver();
  const { formatValue, shouldMask } = useDisplayFormatter();
  const chartRef = useRef<HTMLDivElement>(null);

  return (
    <BaseWidget dateFormat={dateFormat} skeletonType="bar-chart">
      {(data) => {
        const activeCurrency =
          (data.metrics.isMultiCurrency
            ? data.metrics.conversionBaseCurrency
            : data.currency) || data.currency;
        const currencyCode = parseCuratedCurrencyCode(activeCurrency);
        const totals = resolveBias
          ? calculateBiasPnl(
              data.trades,
              resolveBias,
              getBreakEvenSettings(plugin)
            )
          : null;
        const hasTrades =
          totals !== null && totals.with.trades + totals.against.trades > 0;
        const masked = shouldMask('pnl');
        const rows: BiasPnlRow[] = BIAS_SIDES.map((side) => {
          const cell = totals?.[side] ?? {
            pnl: 0,
            trades: 0,
            wins: 0,
            losses: 0,
          };
          return {
            side,
            label: sideLabel(side),
            cell,
            value: masked && cell.trades > 0 ? 1 : cell.pnl,
          };
        });

        const values = rows.map((row) => row.value);
        const dataMin = Math.min(0, ...values);
        const dataMax = Math.max(0, ...values);
        const span = Math.max(dataMax - dataMin, 1);
        const axis = generateNiceAxis(
          dataMin < 0 ? dataMin - span * 0.25 : 0,
          dataMax > 0 ? dataMax + span * 0.25 : 0,
          5,
          true,
          true
        );
        const formatTick = (value: number) =>
          masked
            ? ''
            : formatValue({ kind: 'pnl', value, currencyCode, precision: 0 });
        const yAxisWidth = calculateYAxisWidth(axis.ticks, formatTick);
        const fillFor = (row: BiasPnlRow) =>
          masked
            ? 'var(--text-muted)'
            : row.cell.pnl >= 0
              ? 'var(--chart-positive)'
              : 'var(--chart-negative)';

        const BarLabel = (props: BarLabelProps) => {
          if (props.index === undefined) return null;
          const row = rows[props.index];
          if (row.cell.trades === 0) return null;
          const x = toNumber(props.x) + toNumber(props.width) / 2;
          const y = toNumber(props.y);
          const height = toNumber(props.height);
          const top = Math.min(y, y + height);
          const bottom = Math.max(y, y + height);
          const below = !masked && row.cell.pnl < 0;
          const valueY = below
            ? bottom + LABEL_GAP + 11
            : top - LABEL_GAP - LABEL_LINE;
          const tone = masked
            ? 'is-masked'
            : row.cell.pnl >= 0
              ? 'is-positive'
              : 'is-negative';
          return (
            <g className="journalit-bias-pnl-bar-label">
              <text
                x={x}
                y={valueY}
                textAnchor="middle"
                className={`journalit-bias-pnl-bar-label__value ${tone}`}
              >
                {formatValue({
                  kind: 'pnl',
                  value: row.cell.pnl,
                  currencyCode,
                  precision: 0,
                  showCents: false,
                })}
              </text>
              <text
                x={x}
                y={valueY + LABEL_LINE}
                textAnchor="middle"
                className="journalit-bias-pnl-bar-label__count"
              >
                {tPlural('dashboard.compare.trade-count', row.cell.trades, {
                  count: String(row.cell.trades),
                })}
              </text>
            </g>
          );
        };

        return (
          <div className="journalit-chart-widget journalit-bias-pnl-chart">
            <div className="journalit-chart-widget__header">
              <div className="journalit-chart-widget__title">
                {t('widget.biasPnl.name')}
              </div>
            </div>
            {!hasTrades ? (
              <div className="journalit-dashboard-directional-chart-empty">
                {t('dashboard.bias_pnl.empty')}
              </div>
            ) : (
              <div className="journalit-chart-widget__body">
                <ChartBase height="100%" width="100%" chartRef={chartRef}>
                  <BarChart
                    data={rows}
                    margin={{ top: 6, right: 6, left: 0, bottom: 10 }}
                    barCategoryGap="30%"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="var(--background-modifier-border)"
                      strokeOpacity={0.5}
                    />
                    <ReferenceLine
                      y={0}
                      stroke="var(--text-normal, #888888)"
                      strokeOpacity={0.5}
                      strokeDasharray="3 3"
                      strokeWidth={1.5}
                    />
                    <XAxis
                      dataKey="label"
                      height={20}
                      tick={{
                        fontSize: 12,
                        fontWeight: 600,
                        fill: 'var(--text-normal)',
                      }}
                      tickMargin={4}
                      tickLine={false}
                      axisLine={{
                        stroke: 'var(--background-modifier-border)',
                        strokeOpacity: 0.5,
                      }}
                    />
                    <YAxis
                      tickFormatter={formatTick}
                      tick={{
                        fontSize: 11,
                        fontWeight: 500,
                        fill: 'var(--text-muted)',
                      }}
                      domain={axis.domain}
                      ticks={axis.ticks}
                      width={yAxisWidth}
                      scale="linear"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={5}
                    />
                    <RechartsPortalTooltip
                      chartRef={chartRef}
                      placementMode="bar"
                      cursor={{
                        fill: 'var(--interactive-hover)',
                        fillOpacity: 0.1,
                        strokeOpacity: 0.3,
                        strokeWidth: 1,
                        stroke: 'var(--interactive-accent)',
                      }}
                    >
                      {(props) => {
                        const row = props.active
                          ? hoveredRow(props.payload, rows)
                          : null;
                        return row ? (
                          <BiasPnlTooltip
                            row={row}
                            currencyCode={currencyCode}
                          />
                        ) : null;
                      }}
                    </RechartsPortalTooltip>
                    <Bar
                      dataKey="value"
                      isAnimationActive={true}
                      animationDuration={700}
                      animationEasing="ease-out"
                      maxBarSize={120}
                      label={BarLabel}
                      shape={(props: {
                        x?: number;
                        y?: number;
                        width?: number;
                        height?: number;
                        index?: number;
                      }) => {
                        const row =
                          props.index === undefined ? null : rows[props.index];
                        if (!row || row.cell.trades === 0) return <g />;
                        const height = props.height ?? 0;
                        const y = props.y ?? 0;
                        return (
                          <rect
                            x={props.x ?? 0}
                            y={height < 0 ? y + height : y}
                            width={props.width ?? 0}
                            height={Math.max(Math.abs(height), 1)}
                            fill={fillFor(row)}
                            rx={2}
                            ry={2}
                          />
                        );
                      }}
                    />
                  </BarChart>
                </ChartBase>
              </div>
            )}
          </div>
        );
      }}
    </BaseWidget>
  );
});

BiasPnlChart.displayName = 'BiasPnlChart';
