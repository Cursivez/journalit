import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
  useYAxisScale,
} from 'recharts';
import { BaseWidget, type BaseWidgetProps } from './BaseWidget';
import { ChartBase } from '../../../charts/ChartBase';
import { RechartsPortalTooltip } from '../../../charts/RechartsPortalTooltip';
import { usePlugin } from '../../../../hooks/usePlugin';
import { useDisplayFormatter } from '../../../../hooks/useDisplayPolicy';
import { t } from '../../../../lang/helpers';
import {
  keptShare,
  prepareLeftOnTableBars,
  type LeftOnTableBar,
  type LeftOnTableReference,
} from '../../utils/leftOnTableData';
import { EmptyState } from '../../../shared/EmptyState';
import {
  buildCurrencyConversionMetadata,
  CurrencyConversionInfo,
} from '../../../shared/display/CurrencyConversionInfo';
import {
  calculateYAxisWidth,
  generateNiceAxis,
  getTradeNotePath,
} from '../../../../utils/chartUtils';
import { formatLocalizedMonthDay } from '../../../../utils/localizedDateTime';
import { useTwoStageTouchNavigation } from '../../../charts/useTwoStageTouchNavigation';
import { handleRovingChartMarkKeyDown } from '../../../charts/chartKeyboardNavigation';
import { SVG_LABEL_TOOLTIP_PROPS } from '../../../charts/svgLabelTooltip';
import {
  CompareLegend,
  CompareTag,
  type CompareSide,
} from '../../compare/CompareCharts';
import { useElementWidth } from './useElementWidth';

const MIN_BAR_PX = 15;
const MAX_BARS = 40;
const DEFAULT_BARS = 30;
const CHROME_PX = 70;

const COPY = {
  mfe: {
    title: () => t('widget.mfeBars.name'),
    empty: () => t('widget.mfeBars.empty'),
    reference: (amount: string) =>
      t('widget.leftOnTable.reference.mfe', { amount }),
    lossNote: () => t('widget.leftOnTable.loss.mfe'),
  },
  ideal: {
    title: () => t('widget.idealExitBars.name'),
    empty: () => t('widget.idealExitBars.empty'),
    reference: (amount: string) =>
      t('widget.leftOnTable.reference.ideal', { amount }),
    lossNote: () => t('widget.leftOnTable.loss.ideal'),
  },
} satisfies Record<LeftOnTableReference, Record<string, unknown>>;

const MIN_BARS = 5;

const barCountFor = (width: number | null): number =>
  width === null
    ? DEFAULT_BARS
    : Math.max(
        MIN_BARS,
        Math.min(MAX_BARS, Math.floor((width - CHROME_PX) / MIN_BAR_PX))
      );

interface BarDatum extends LeftOnTableBar {
  index: number;
}

const datumOf = (
  data: readonly BarDatum[],
  entry: unknown
): BarDatum | undefined => {
  if (entry === null || typeof entry !== 'object' || !('payload' in entry)) {
    return undefined;
  }
  const { payload } = entry;
  if (
    payload === null ||
    typeof payload !== 'object' ||
    !('observationId' in payload)
  ) {
    return undefined;
  }
  return data.find((bar) => bar.observationId === payload.observationId);
};

interface BarShapeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: BarDatum;
  index?: number;
}

interface BarInteraction {
  hovered: string | null;
  hatchId: string;
  click: (bar: BarDatum, event: React.MouseEvent<SVGGElement>) => void;
  key: (bar: BarDatum, event: React.KeyboardEvent<SVGGElement>) => void;
  touch: (bar: BarDatum) => void;
}

const BarInteractionContext = React.createContext<BarInteraction | null>(null);

const dimOpacity = (hovered: string | null, id: string): number =>
  hovered !== null && hovered !== id ? 0.35 : 1;

const BankedBarShape: React.FC<BarShapeProps> = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  payload,
  index = 0,
}) => {
  const interaction = React.useContext(BarInteractionContext);
  if (!payload || !interaction) return null;
  const { hovered, click, key, touch } = interaction;
  const top = height < 0 ? y + height : y;
  const barHeight = Math.max(1, Math.abs(height));
  return (
    <g
      cursor="pointer"
      role="button"
      tabIndex={index === 0 ? 0 : -1}
      data-journalit-chart-mark="true"
      {...SVG_LABEL_TOOLTIP_PROPS}
      aria-label={`${t('widget.trade-review.open-trade-note')} ${index + 1}`}
      onClick={(event) => click(payload, event)}
      onTouchEnd={() => touch(payload)}
      onKeyDown={(event) =>
        handleRovingChartMarkKeyDown(event, () => key(payload, event))
      }
    >
      <rect
        x={x}
        y={top}
        width={width}
        height={barHeight}
        rx={1}
        className={
          payload.realized >= 0
            ? 'journalit-left-on-table__banked journalit-left-on-table__banked--gain'
            : 'journalit-left-on-table__banked journalit-left-on-table__banked--loss'
        }
        opacity={dimOpacity(hovered, payload.observationId)}
      />
    </g>
  );
};

const LeftBarShape: React.FC<BarShapeProps> = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  payload,
}) => {
  const interaction = React.useContext(BarInteractionContext);
  const yScale = useYAxisScale();
  if (!payload || !interaction) return null;
  const opacity = dimOpacity(interaction.hovered, payload.observationId);
  const ideal =
    payload.ideal === undefined ? undefined : yScale?.(payload.ideal);
  const barTop = yScale?.(Math.max(0, payload.realized) + payload.left);
  const overhang = Math.min(4, width * 0.12);
  return (
    <g opacity={opacity} pointerEvents="none">
      {height > 0 && (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={1}
          fill={`url(#${interaction.hatchId})`}
        />
      )}
      {ideal !== undefined && barTop !== undefined && (
        <>
          {ideal < barTop && (
            <line
              x1={x + width / 2}
              x2={x + width / 2}
              y1={ideal}
              y2={barTop}
              className="journalit-left-on-table__stem"
            />
          )}
          <line
            x1={x - overhang}
            x2={x + width + overhang}
            y1={ideal}
            y2={ideal}
            className="journalit-left-on-table__ideal"
          />
        </>
      )}
    </g>
  );
};

interface LeftOnTableBarsProps {
  bars: readonly LeftOnTableBar[];
  kind: LeftOnTableReference;
  currency: string;
  range?: { min: number; max: number };
}

const rangeOf = (bars: readonly LeftOnTableBar[]) =>
  bars.reduce(
    (range, bar) => ({
      min: Math.min(range.min, bar.realized, bar.ideal ?? 0),
      max: Math.max(
        range.max,
        Math.max(0, bar.realized) + bar.left,
        bar.ideal ?? 0
      ),
    }),
    { min: 0, max: 0 }
  );

const LeftOnTableBars: React.FC<LeftOnTableBarsProps> = ({
  bars,
  kind,
  currency,
  range,
}) => {
  const plugin = usePlugin();
  const { formatValue } = useDisplayFormatter();
  const chartRef = React.useRef<HTMLDivElement>(null);
  const { handleClick, handleKeyDown, recordTouch } =
    useTwoStageTouchNavigation<string>();
  const [hovered, setHovered] = React.useState<string | null>(null);
  const hatchId = `journalit-left-hatch-${React.useId().replace(/:/g, '')}`;
  const copy = COPY[kind];
  const money = (value: number) =>
    formatValue({ kind: 'money', value, currencyCode: currency, precision: 0 });

  const data: BarDatum[] = bars.map((bar, index) => ({ ...bar, index }));
  const { min, max } = range ?? rangeOf(bars);
  const axis = generateNiceAxis(min, max);
  const interaction = React.useMemo<BarInteraction>(() => {
    const noteOpener = (bar: BarDatum) => () => {
      if (plugin) void plugin.openFile(getTradeNotePath(bar.path));
    };
    return {
      hovered,
      hatchId,
      click: (bar, event) =>
        handleClick(bar.observationId, event, noteOpener(bar)),
      key: (bar, event) => handleKeyDown(event, noteOpener(bar)),
      touch: (bar) => recordTouch(bar.observationId),
    };
  }, [plugin, hovered, hatchId, handleClick, handleKeyDown, recordTouch]);

  return (
    <BarInteractionContext.Provider value={interaction}>
      <ChartBase chartRef={chartRef} skeletonVariant="bar">
        <BarChart
          data={data}
          stackOffset="sign"
          margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
          barCategoryGap="22%"
          onMouseMove={(state) =>
            setHovered(
              typeof state?.activeIndex === 'number' ||
                typeof state?.activeIndex === 'string'
                ? (data[Number(state.activeIndex)]?.observationId ?? null)
                : null
            )
          }
          onMouseLeave={() => setHovered(null)}
        >
          <defs>
            <pattern
              id={hatchId}
              width={4}
              height={4}
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={4}
                stroke="var(--text-muted)"
                strokeOpacity={0.55}
                strokeWidth={1.4}
              />
            </pattern>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke="var(--background-modifier-border)"
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="time"
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
            minTickGap={48}
            tickFormatter={(time: number) =>
              formatLocalizedMonthDay(new Date(time))
            }
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
          />
          <YAxis
            type="number"
            axisLine={false}
            tickLine={false}
            domain={axis.domain}
            ticks={axis.ticks}
            tickFormatter={money}
            width={calculateYAxisWidth(axis.ticks, money)}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
          />
          <ReferenceLine y={0} stroke="var(--text-muted)" />
          <RechartsPortalTooltip chartRef={chartRef} cursor={false}>
            {({ active, payload }) => {
              const bar = datumOf(data, payload?.[0]);
              if (!active || !bar) return null;
              const share = keptShare(bar.realized, bar.reference);
              const detail =
                bar.reference <= 0
                  ? null
                  : bar.realized <= 0
                    ? copy.lossNote()
                    : bar.realized > bar.reference
                      ? t('widget.leftOnTable.beat', {
                          amount: money(bar.realized - bar.reference),
                        })
                      : t('widget.leftOnTable.kept', {
                          percent: `${Math.round((share ?? 0) * 100)}%`,
                          amount: money(bar.left),
                        });
              return (
                <div className="journalit-chart-tooltip">
                  <div className="journalit-chart-tooltip-info">
                    {[formatLocalizedMonthDay(new Date(bar.time)), bar.setup]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                  <div
                    className={`journalit-chart-tooltip-value ${
                      bar.realized >= 0 ? 'positive' : 'negative'
                    }`}
                  >
                    {formatValue({
                      kind: 'money',
                      value: bar.realized,
                      currencyCode: currency,
                      precision: 2,
                    })}
                  </div>
                  <div className="journalit-chart-tooltip-info">
                    {copy.reference(money(bar.reference))}
                  </div>
                  {bar.ideal !== undefined && (
                    <div className="journalit-chart-tooltip-info">
                      {t('widget.leftOnTable.reference.ideal', {
                        amount: money(bar.ideal),
                      })}
                    </div>
                  )}
                  {detail && (
                    <div className="journalit-chart-tooltip-info">{detail}</div>
                  )}
                </div>
              );
            }}
          </RechartsPortalTooltip>
          <Bar
            dataKey="realized"
            stackId="outcome"
            isAnimationActive={false}
            shape={<BankedBarShape />}
          />
          <Bar
            dataKey="left"
            stackId="outcome"
            isAnimationActive={false}
            shape={<LeftBarShape />}
          />
        </BarChart>
      </ChartBase>
    </BarInteractionContext.Provider>
  );
};

type LeftOnTableChartProps = BaseWidgetProps & {
  reference: LeftOnTableReference;
};

const LeftOnTableChartComponent: React.FC<LeftOnTableChartProps> = ({
  reference,
  ...props
}) => {
  const plugin = usePlugin();
  const { formatValue, shouldMask } = useDisplayFormatter();
  const [bodyRef, width] = useElementWidth();
  const copy = COPY[reference];
  const currency = plugin?.settings.general?.currency ?? 'USD';
  const masked = shouldMask('pnl');
  const count = barCountFor(width);

  return (
    <BaseWidget
      {...props}
      tradeSource="excursionTrades"
      skeletonType="bar-chart"
    >
      {(data, _dateFormat, filters, compare) => {
        const barsOf = (source: typeof data) =>
          prepareLeftOnTableBars(
            source.excursionTrades ?? [],
            reference,
            currency,
            plugin?.settings.trade
          ).slice(-count);
        const bars = barsOf(data);
        const compareBars = compare ? barsOf(compare.data) : null;
        const enough =
          bars.length >= MIN_BARS || (compareBars?.length ?? 0) >= MIN_BARS;

        let body: React.ReactNode;
        if (masked) {
          body = (
            <EmptyState message={formatValue({ kind: 'pnl', value: 0 })} />
          );
        } else if (!enough) {
          body = <EmptyState message={copy.empty()} />;
        } else if (compareBars) {
          const range = rangeOf([...bars, ...compareBars]);
          body = (
            <div className="journalit-compare-multiples">
              {(
                [
                  ['a', bars],
                  ['b', compareBars],
                ] as const satisfies ReadonlyArray<
                  readonly [CompareSide, readonly LeftOnTableBar[]]
                >
              ).map(([side, sideBars]) => (
                <div key={side} className="journalit-compare-multiples__row">
                  <CompareTag side={side} />
                  <div className="journalit-compare-multiples__chart">
                    <LeftOnTableBars
                      bars={sideBars}
                      kind={reference}
                      currency={currency}
                      range={range}
                    />
                  </div>
                </div>
              ))}
              <CompareLegend
                aFilters={filters}
                bFilters={compare?.filters ?? filters}
              />
            </div>
          );
        } else {
          body = (
            <LeftOnTableBars bars={bars} kind={reference} currency={currency} />
          );
        }

        return (
          <div className="journalit-dashboard-trades-chart journalit-left-on-table">
            <div className="journalit-dashboard-trades-chart__header journalit-dashboard-trades-chart__header--plain">
              <div className="journalit-dashboard-trades-chart__title">
                {copy.title()}
                <CurrencyConversionInfo
                  metadata={buildCurrencyConversionMetadata({
                    ...data.metrics,
                    conversionBaseCurrency: currency,
                  })}
                />
              </div>
            </div>
            <div
              ref={bodyRef}
              className="journalit-dashboard-trades-chart__body"
            >
              {body}
            </div>
            {enough && !masked && (
              <div className="journalit-left-on-table__legend">
                <span>
                  <i className="journalit-left-on-table__swatch journalit-left-on-table__swatch--banked" />
                  {t('widget.leftOnTable.realized')}
                </span>
                <span>
                  <i className="journalit-left-on-table__swatch journalit-left-on-table__swatch--left" />
                  {t('widget.leftOnTable.left')}
                </span>
                {[...bars, ...(compareBars ?? [])].some(
                  (bar) => bar.ideal !== undefined
                ) && (
                  <span>
                    <i className="journalit-left-on-table__swatch journalit-left-on-table__swatch--ideal" />
                    {t('widget.setupExits.ideal')}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      }}
    </BaseWidget>
  );
};

export const LeftOnTableChart = React.memo(LeftOnTableChartComponent);
