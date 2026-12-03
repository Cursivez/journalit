import React from 'react';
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
import { t } from '../../../../lang/helpers';
import {
  compareSetupExitRows,
  MIN_SETUP_EXIT_TRADES,
  prepareSetupExits,
  THIN_SETUP_TRADES,
  type SetupExitData,
  type SetupExitRow,
} from '../../utils/setupExitData';
import { keptShare } from '../../utils/leftOnTableData';
import { EmptyState } from '../../../shared/EmptyState';
import {
  buildCurrencyConversionMetadata,
  CurrencyConversionInfo,
} from '../../../shared/display/CurrencyConversionInfo';
import {
  calculateYAxisWidth,
  generateNiceAxis,
} from '../../../../utils/chartUtils';
import {
  CompareLegend,
  CompareTag,
  type CompareSide,
} from '../../compare/CompareCharts';
import { useElementWidth } from './useElementWidth';
import { setupColumnsFor, wrapSetupName } from '../../utils/setupExitColumns';
import { measureTickText } from '../../../charts/SetupNameAxisTick';
import { handleRovingChartMarkKeyDown } from '../../../charts/chartKeyboardNavigation';
import { useTwoStageTouchNavigation } from '../../../charts/useTwoStageTouchNavigation';
import { openSetupDetailPage } from '../../performanceBreakdownNavigation';

const MIN_AXIS_PX = 64;
const NARROW_MIN_AXIS_PX = 44;
const NARROW_WIDGET_PX = 480;
const CHART_PADDING_PX = 4;
const CHART_MARGIN_RIGHT_PX = 8;
const COMPARE_TAG_PX = 28;
const MAX_BAR_PX = 46;
const NAME_AXIS_PX = 34;
const NAME_GAP_PX = 6;

type FigureFormatter = (value: number, signed?: boolean) => string;

interface Range {
  min: number;
  max: number;
}

interface SetupDatum {
  setup: string;
  row: SetupExitRow | undefined;
  span: [number, number];
}

const valuesOf = (row: SetupExitRow | undefined): number[] =>
  row?.realized === undefined || row.mfe === undefined
    ? [0]
    : [0, row.realized, row.mfe, row.ideal ?? 0];

const rangeOf = (rows: ReadonlyArray<SetupExitRow | undefined>): Range => {
  const values = rows.flatMap(valuesOf);
  return { min: Math.min(0, ...values), max: Math.max(0, ...values) };
};

interface SetupOpener {
  nameId: (index: number) => string;
  onKeyDown: (setup: string, event: React.KeyboardEvent<SVGGElement>) => void;
}

interface BarShapeProps {
  index?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: SetupDatum;
}

const HatchContext = React.createContext('');
const OpenerContext = React.createContext<SetupOpener | null>(null);

const SetupBarShape: React.FC<BarShapeProps> = ({
  index = 0,
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  payload,
}) => {
  const hatchId = React.useContext(HatchContext);
  const opener = React.useContext(OpenerContext);
  const row = payload?.row;
  if (!payload || !row) return null;
  if (row.realized === undefined || row.mfe === undefined) {
    const baseline = height < 0 ? y + height : y;
    return (
      <line
        x1={x + width * 0.3}
        x2={x + width * 0.7}
        y1={baseline}
        y2={baseline}
        className="journalit-setup-exits__none"
      />
    );
  }
  const [low, high] = payload.span;
  const top = Math.min(y, y + height);
  const pixels = Math.abs(height);
  const yOf = (value: number): number =>
    high === low ? top : top + ((high - value) / (high - low)) * pixels;
  const banked = Math.max(0, row.realized);
  const thin = row.mfeTrades < THIN_SETUP_TRADES;

  return (
    <g
      className={
        thin
          ? 'journalit-setup-exits__bar journalit-setup-exits__bar--thin'
          : 'journalit-setup-exits__bar'
      }
      {...(opener && {
        tabIndex: index === 0 ? 0 : -1,
        'data-journalit-chart-mark': 'true',
        'aria-labelledby': opener.nameId(index),
        onKeyDown: (event: React.KeyboardEvent<SVGGElement>) =>
          opener.onKeyDown(payload.setup, event),
      })}
    >
      <rect
        x={x}
        y={Math.min(yOf(row.realized), yOf(0))}
        width={width}
        height={Math.max(1, Math.abs(yOf(row.realized) - yOf(0)))}
        rx={1}
        className={
          row.realized >= 0
            ? 'journalit-setup-exits__banked journalit-setup-exits__banked--gain'
            : 'journalit-setup-exits__banked journalit-setup-exits__banked--loss'
        }
      />
      {row.mfe > banked && (
        <rect
          x={x}
          y={yOf(row.mfe)}
          width={width}
          height={yOf(banked) - yOf(row.mfe)}
          fill={`url(#${hatchId})`}
          className="journalit-setup-exits__left"
        />
      )}
      {row.ideal !== undefined && (
        <>
          {row.ideal > Math.max(banked, row.mfe) && (
            <line
              x1={x + width / 2}
              x2={x + width / 2}
              y1={yOf(row.ideal)}
              y2={yOf(Math.max(banked, row.mfe))}
              className="journalit-setup-exits__stem"
            />
          )}
          <line
            x1={x - 4}
            x2={x + width + 4}
            y1={yOf(row.ideal)}
            y2={yOf(row.ideal)}
            className="journalit-setup-exits__ideal"
          />
        </>
      )}
    </g>
  );
};

const datumOf = (
  data: readonly SetupDatum[],
  entry: unknown
): SetupDatum | undefined => {
  if (entry === null || typeof entry !== 'object' || !('payload' in entry)) {
    return undefined;
  }
  const { payload } = entry;
  if (
    payload === null ||
    typeof payload !== 'object' ||
    !('setup' in payload)
  ) {
    return undefined;
  }
  return data.find((datum) => datum.setup === payload.setup);
};

const SetupTooltip: React.FC<{
  row: SetupExitRow;
  figure: FigureFormatter;
}> = ({ row, figure }) => {
  const { formatValue } = useDisplayFormatter();
  let note: string | null = null;
  if (row.realized !== undefined && row.mfe !== undefined && row.mfe > 0) {
    note =
      row.realized < 0
        ? t('widget.leftOnTable.loss.mfe')
        : t('widget.setupExits.kept', {
            percent: `${Math.round(
              (keptShare(row.realized, row.mfe) ?? 0) * 100
            )}%`,
          });
  }
  return (
    <div className="journalit-chart-tooltip">
      <div className="journalit-chart-tooltip-info">
        {`${row.setup} · ${t('widget.setupExits.trades', {
          count: String(row.trades),
        })}`}
      </div>
      {row.realized === undefined || row.mfe === undefined ? (
        <div className="journalit-chart-tooltip-info">
          {t('widget.setupExits.no-mfe')}
        </div>
      ) : (
        <>
          <div
            className={`journalit-chart-tooltip-value ${
              row.realized >= 0 ? 'positive' : 'negative'
            }`}
          >
            {figure(row.realized, true)}
          </div>
          {row.left !== undefined && (
            <div className="journalit-chart-tooltip-info">
              {t('widget.setupExits.left', { amount: figure(row.left) })}
            </div>
          )}
          <div className="journalit-chart-tooltip-info">
            {t('widget.leftOnTable.reference.mfe', {
              amount: figure(row.mfe),
            })}
          </div>
          {row.ideal !== undefined && (
            <div className="journalit-chart-tooltip-info">
              {t('widget.leftOnTable.reference.ideal', {
                amount: figure(row.ideal),
              })}
            </div>
          )}
          {row.idealTrades > 0 && row.idealTrades < row.mfeTrades && (
            <div className="journalit-chart-tooltip-info">
              {t('widget.setupExits.ideal-coverage', {
                count: String(row.idealTrades),
                total: String(row.mfeTrades),
              })}
            </div>
          )}
        </>
      )}
      <div className="journalit-chart-tooltip-info">
        {row.earlyRate === undefined
          ? t('widget.setupExits.no-ideal')
          : t('widget.setupExits.early', {
              percent: formatValue({
                kind: 'percentage',
                value: row.earlyRate * 100,
                precision: 0,
              }),
              early: String(row.earlyTrades),
              total: String(row.comparedTrades),
            })}
      </div>
      {note && <div className="journalit-chart-tooltip-info">{note}</div>}
    </div>
  );
};

interface NameTickProps {
  index?: number;
  x?: number | string;
  y?: number | string;
  width?: number | string;
  visibleTicksCount?: number;
  fill?: string;
  className?: string;
  payload?: { value?: unknown };
}

const SetupNameTick: React.FC<NameTickProps> = ({
  index = 0,
  x,
  y,
  width,
  visibleTicksCount = 1,
  fill,
  className,
  payload,
}) => {
  const name = typeof payload?.value === 'string' ? payload.value : '';
  const columnPx = Number(width) / Math.max(1, visibleTicksCount) - NAME_GAP_PX;
  const lines = React.useMemo(
    () => wrapSetupName(name, columnPx, measureTickText),
    [name, columnPx]
  );
  const opener = React.useContext(OpenerContext);
  return (
    <g>
      <text
        id={opener?.nameId(index)}
        x={x}
        y={y}
        textAnchor="middle"
        fill={fill}
        className={className}
      >
        {lines.map((line, index) => (
          <tspan key={index} x={x} dy={index === 0 ? '0.71em' : '1.1em'}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
};

const SetupExitPanel: React.FC<{
  setups: readonly string[];
  rows: readonly SetupExitRow[];
  range: Range;
  figure: FigureFormatter;
  minAxisPx: number;
  onOpen?: (setup: string) => void;
}> = ({ setups, rows, range, figure, minAxisPx, onOpen }) => {
  const chartRef = React.useRef<HTMLDivElement>(null);
  const chartId = React.useId().replace(/:/g, '');
  const hatchId = `journalit-setup-hatch-${chartId}`;
  const { handleClick, handleKeyDown, recordTouch } =
    useTwoStageTouchNavigation<string>(setups.join('\n'));
  const opener: SetupOpener | null = onOpen
    ? {
        nameId: (index) => `journalit-setup-name-${chartId}-${index}`,
        onKeyDown: (setup, event) =>
          handleRovingChartMarkKeyDown(event, () =>
            handleKeyDown(event, () => onOpen(setup))
          ),
      }
    : null;
  const data: SetupDatum[] = setups.map((setup) => {
    const row = rows.find((candidate) => candidate.setup === setup);
    const values = valuesOf(row);
    return {
      setup,
      row,
      span: [Math.min(...values), Math.max(...values)],
    };
  });
  const axis = generateNiceAxis(range.min, range.max);
  const tick = (value: number) => figure(value);
  const axisWidth = Math.max(minAxisPx, calculateYAxisWidth(axis.ticks, tick));

  return (
    <div className="journalit-setup-exits__panel">
      <div className="journalit-setup-exits__chart">
        <HatchContext.Provider value={hatchId}>
          <OpenerContext.Provider value={opener}>
            <ChartBase chartRef={chartRef} skeletonVariant="bar">
              <BarChart
                data={data}
                margin={{
                  top: 8,
                  right: CHART_MARGIN_RIGHT_PX,
                  bottom: 8,
                  left: 0,
                }}
                barCategoryGap="20%"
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
                  dataKey="setup"
                  interval={0}
                  axisLine={false}
                  tickLine={false}
                  height={NAME_AXIS_PX}
                  tick={<SetupNameTick />}
                />
                <YAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  domain={axis.domain}
                  ticks={axis.ticks}
                  tickFormatter={tick}
                  width={axisWidth}
                  tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                />
                <ReferenceLine y={0} stroke="var(--text-muted)" />
                <RechartsPortalTooltip chartRef={chartRef} cursor={false}>
                  {({ active, payload }) => {
                    const row = datumOf(data, payload?.[0])?.row;
                    return active && row ? (
                      <SetupTooltip row={row} figure={figure} />
                    ) : null;
                  }}
                </RechartsPortalTooltip>
                <Bar
                  dataKey="span"
                  maxBarSize={MAX_BAR_PX}
                  isAnimationActive={false}
                  shape={<SetupBarShape />}
                  {...(onOpen && {
                    onClick: (bar, _index, event) => {
                      const setup = datumOf(data, bar)?.setup;
                      if (setup) handleClick(setup, event, () => onOpen(setup));
                    },
                    onTouchEnd: (bar) => {
                      const setup = datumOf(data, bar)?.setup;
                      if (setup) recordTouch(setup);
                    },
                  })}
                />
              </BarChart>
            </ChartBase>
          </OpenerContext.Provider>
        </HatchContext.Provider>
      </div>
    </div>
  );
};

const isNarrow = (width: number | null): boolean =>
  width !== null && width < NARROW_WIDGET_PX;

const plotRoom = (width: number | null, comparing: boolean): number | null =>
  width === null
    ? null
    : width -
      (isNarrow(width) ? NARROW_MIN_AXIS_PX : MIN_AXIS_PX) -
      2 * CHART_PADDING_PX -
      CHART_MARGIN_RIGHT_PX -
      (comparing ? COMPARE_TAG_PX : 0);

const orderSetups = (sides: readonly SetupExitData[]): string[] => {
  const leading = new Map<string, SetupExitRow>();
  for (const row of sides.flatMap((side) => side.rows)) {
    const current = leading.get(row.setup);
    if (!current || compareSetupExitRows(row, current) < 0) {
      leading.set(row.setup, row);
    }
  }
  return [...leading.values()]
    .sort(compareSetupExitRows)
    .map((row) => row.setup);
};

const SetupExitChartComponent: React.FC<BaseWidgetProps> = (props) => {
  const plugin = usePlugin();
  const { formatValue, shouldMask } = useDisplayFormatter();
  const [bodyRef, width] = useElementWidth();
  const currency = plugin?.settings.general?.currency ?? 'USD';
  const inR = plugin?.settings.trade?.displayRMultiples === true;
  const masked = shouldMask('pnl');
  const openSetup = plugin
    ? (setup: string) => void openSetupDetailPage(plugin, setup)
    : undefined;
  const figure: FigureFormatter = (value, signed = false) =>
    inR
      ? formatValue({ kind: 'rMultiple', value, precision: 1, signed })
      : formatValue({
          kind: 'pnl',
          value,
          currencyCode: currency,
          showCents: false,
        });
  const narrow = isNarrow(width);
  const minAxisPx = narrow ? NARROW_MIN_AXIS_PX : MIN_AXIS_PX;

  return (
    <BaseWidget
      {...props}
      tradeSource="excursionTrades"
      skeletonType="bar-chart"
    >
      {(data, _dateFormat, filters, compare) => {
        const prepare = (source: typeof data) =>
          prepareSetupExits(source.excursionTrades ?? [], {
            currency,
            inR,
            defaultRiskAmount: plugin?.settings.trade?.defaultRiskAmount,
            breakEvenSettings: plugin?.settings.trade,
          });
        const current = prepare(data);
        const other = compare ? prepare(compare.data) : null;
        const sides = other ? [current, other] : [current];
        const enough = sides.some(
          (side) => side.usableTrades >= MIN_SETUP_EXIT_TRADES
        );
        const setups = orderSetups(sides);
        const shown = setups.slice(
          0,
          setupColumnsFor(plotRoom(width, other !== null), narrow)
        );
        const shownNames = new Set(shown);
        const range = rangeOf(
          sides.flatMap((side) =>
            side.rows.filter((row) => shownNames.has(row.setup))
          )
        );

        let body: React.ReactNode;
        if (masked) {
          body = (
            <EmptyState message={formatValue({ kind: 'pnl', value: 0 })} />
          );
        } else if (!enough) {
          body = (
            <EmptyState
              message={t('widget.setupExitBars.empty', {
                count: String(MIN_SETUP_EXIT_TRADES),
              })}
            />
          );
        } else if (other) {
          body = (
            <div className="journalit-compare-multiples">
              {(
                [
                  ['a', current],
                  ['b', other],
                ] as const satisfies ReadonlyArray<
                  readonly [CompareSide, SetupExitData]
                >
              ).map(([side, sideData]) => (
                <div key={side} className="journalit-compare-multiples__row">
                  <CompareTag side={side} />
                  <div className="journalit-compare-multiples__chart">
                    <SetupExitPanel
                      setups={shown}
                      rows={sideData.rows}
                      range={range}
                      figure={figure}
                      minAxisPx={minAxisPx}
                      onOpen={openSetup}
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
            <SetupExitPanel
              setups={shown}
              rows={current.rows}
              range={range}
              figure={figure}
              minAxisPx={minAxisPx}
              onOpen={openSetup}
            />
          );
        }

        return (
          <div className="journalit-dashboard-trades-chart journalit-setup-exits">
            <div className="journalit-dashboard-trades-chart__header journalit-dashboard-trades-chart__header--plain">
              <div className="journalit-dashboard-trades-chart__title">
                {t('widget.setupExitBars.name')}
                {!inR && (
                  <CurrencyConversionInfo
                    metadata={buildCurrencyConversionMetadata({
                      ...data.metrics,
                      conversionBaseCurrency: currency,
                    })}
                  />
                )}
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
                  {t('widget.setupExits.mfe')}
                </span>
                <span>
                  <i className="journalit-left-on-table__swatch journalit-setup-exits__swatch--ideal" />
                  {t('widget.setupExits.ideal')}
                </span>
                {shown.length < setups.length && (
                  <span className="journalit-setup-exits__count">
                    {t('widget.setupExits.shown', {
                      shown: String(shown.length),
                      total: String(setups.length),
                    })}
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

export const SetupExitChart = React.memo(SetupExitChartComponent);
