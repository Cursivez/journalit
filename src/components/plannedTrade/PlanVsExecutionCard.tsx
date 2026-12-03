import React, { useRef, useState } from 'react';
import { notifyError } from '../../utils/notify';
import { usePlugin } from '../../hooks/usePlugin';
import { useElementBreakpoint } from '../../hooks/useResizeObserver';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import { t } from '../../lang/helpers';
import { ClipboardCheck } from '../shared/icons/ObsidianIcon';
import { parseStopLossTargets } from '../../services/trade/core/StopLossTargets';
import {
  getResolvedWeightedAverageExitPrice,
  getWeightedAverageEntryPrice,
  isTradeOpenWithContext,
} from '../../utils/tradeStatusUtils';
import {
  calculatePlanRiskReward,
  type PlannedTrade,
} from '../../services/plannedTrade/plannedTradeModel';
import type { TradeFormData } from '../forms/trade/types';
import { calculateEffectiveRMultiple } from '../../utils/formatting';
import {
  isExcalidrawMediaPath,
  resolveMediaDisplayPath,
} from '../../utils/imageMediaUtils';
import { MediaPreview } from '../image/MediaPreview';
import { ExcalidrawMediaEmbed } from '../image/ExcalidrawMediaEmbed';
import { FullscreenPortal } from '../image/FullscreenPortal';
import { FullscreenImageViewer } from '../image/FullscreenImageViewer';
import { Button } from '../ui/Button';

type Tone = 'better' | 'worse' | 'same' | 'neutral';

interface ComparisonRow {
  key: string;
  label: string;
  plan: string;
  actual: string;
  difference: string;
  tone: Tone;
}

const finite = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;

const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;

type DisplayFormatter = ReturnType<typeof useDisplayFormatter>;

interface RowFormat {
  formatValue: DisplayFormatter['formatValue'];
  shouldMask: DisplayFormatter['shouldMask'];
  asPlanned: string;
}

const formatPrice = (format: RowFormat, value: number | undefined) =>
  format.formatValue({
    kind: 'price',
    value,
    priceStyle: 'decimal',
    fallback: '-',
  });

function priceRow(
  format: RowFormat,
  key: string,
  label: string,
  planned: number | undefined,
  actual: number | undefined,
  better: ((delta: number) => boolean) | null
): ComparisonRow | null {
  if (planned === undefined) return null;
  const row = {
    key,
    label,
    plan: formatPrice(format, planned),
    actual: formatPrice(format, actual),
  };
  if (actual === undefined) {
    return { ...row, difference: '', tone: 'neutral' };
  }
  const delta = actual - planned;
  if (format.shouldMask('price')) {
    return {
      ...row,
      difference: formatPrice(format, Math.abs(delta)),
      tone: 'neutral',
    };
  }
  if (same(actual, planned)) {
    return { ...row, difference: format.asPlanned, tone: 'same' };
  }
  return {
    ...row,
    difference: `${delta > 0 ? '+' : '-'}${formatPrice(format, Math.abs(delta))}`,
    tone: better === null ? 'neutral' : better(delta) ? 'better' : 'worse',
  };
}

function executedLevels(trade: Partial<TradeFormData>) {
  const entry =
    getWeightedAverageEntryPrice({
      entries: trade.entries,
      entryPrice: trade.entryPrice,
    }) ?? undefined;
  const closed = !isTradeOpenWithContext({
    tradeStatus: trade.tradeStatus,
    exitTime: trade.exitTime,
    exitPrice: trade.exitPrice,
    pnl: trade.pnl,
    useDirectPnLInput: trade.useDirectPnLInput,
    exits: trade.exits,
    entries: trade.entries,
  });
  const exit = closed
    ? (getResolvedWeightedAverageExitPrice({
        exits: trade.exits,
        exitPrice: trade.exitPrice,
        hasExplicitExitPrice: trade.hasExplicitExitPrice,
        useDirectPnLInput: trade.useDirectPnLInput,
      }) ?? undefined)
    : undefined;
  const stop = parseStopLossTargets(trade.stopLosses).find(
    (target) => finite(target.price) !== undefined
  )?.price;
  return { entry, exit, stop, closed };
}

function priceRows(
  format: RowFormat,
  plan: PlannedTrade,
  { entry, exit, stop }: ReturnType<typeof executedLevels>
): (ComparisonRow | null)[] {
  const sign = plan.direction === 'Short' ? -1 : 1;
  const planStop = plan.stopLosses.find(
    (target) => finite(target.price) !== undefined
  )?.price;
  const targets = plan.takeProfits.filter(
    (target) => finite(target.price) !== undefined
  );
  return [
    priceRow(
      format,
      'entry',
      t('planned-trade.metric.entry'),
      plan.entryPrice,
      entry,
      (delta) => delta * sign < 0
    ),
    priceRow(
      format,
      'stop',
      t('planned-trade.metric.stop'),
      planStop,
      stop,
      null
    ),
    ...targets.map((target, index) =>
      priceRow(
        format,
        `target-${index}`,
        targets.length > 1
          ? t('planned-trade.vs.target-n', { n: String(index + 1) })
          : t('planned-trade.vs.target'),
        target.price,
        exit,
        (delta) => delta * sign > 0
      )
    ),
  ];
}

function sizeRow(
  format: RowFormat,
  plan: PlannedTrade,
  trade: Partial<TradeFormData>
): ComparisonRow | null {
  const planSize = finite(plan.positionSize);
  if (planSize === undefined) return null;
  const tradeSize = finite(trade.positionSize);
  const size = (value: number | undefined) =>
    format.formatValue({ kind: 'positionSize', value, fallback: '-' });
  const row = {
    key: 'size',
    label: t('planned-trade.vs.size'),
    plan: size(planSize),
    actual: size(tradeSize),
  };
  if (tradeSize === undefined) {
    return { ...row, difference: '', tone: 'neutral' };
  }
  const delta = tradeSize - planSize;
  if (format.shouldMask('positionSize')) {
    return { ...row, difference: size(Math.abs(delta)), tone: 'neutral' };
  }
  if (same(tradeSize, planSize)) {
    return { ...row, difference: format.asPlanned, tone: 'same' };
  }
  return {
    ...row,
    difference: `${delta > 0 ? '+' : '-'}${size(Math.abs(delta))}`,
    tone: 'neutral',
  };
}

function setupRow(
  format: RowFormat,
  plan: PlannedTrade,
  trade: Partial<TradeFormData>
): ComparisonRow | null {
  if (plan.setup.length === 0) return null;
  const tradeSetups = Array.isArray(trade.setup) ? trade.setup : [];
  const tradeSetupSet = new Set(tradeSetups);
  const matches =
    tradeSetups.length === plan.setup.length &&
    plan.setup.every((setup) => tradeSetupSet.has(setup));
  return {
    key: 'setup',
    label: t('form.field.setup'),
    plan: plan.setup.join(', '),
    actual: tradeSetups.length > 0 ? tradeSetups.join(', ') : '-',
    difference: matches ? format.asPlanned : t('planned-trade.vs.different'),
    tone: matches ? 'same' : 'neutral',
  };
}

interface ResultSettings {
  displayRMultiples: boolean;
  journalCurrency: string;
  defaultRiskAmount: number | undefined;
}

function resultRow(
  format: RowFormat,
  plan: PlannedTrade,
  trade: Partial<TradeFormData>,
  settings: ResultSettings
): ComparisonRow | null {
  const { reward, rMultiple } = calculatePlanRiskReward(plan);
  const planCurrency = plan.currency ?? settings.journalCurrency;
  const tradeCurrency = trade.currency ?? settings.journalCurrency;
  const sameCurrency = planCurrency === tradeCurrency;
  const showR =
    settings.displayRMultiples ||
    reward === undefined ||
    (!sameCurrency && rMultiple !== undefined);
  const planned = showR ? rMultiple : reward;
  if (planned === undefined) return null;
  const pnl = finite(trade.pnl);
  const actual = showR
    ? calculateEffectiveRMultiple(
        pnl,
        finite(trade.rMultiple),
        finite(trade.riskAmount),
        settings.defaultRiskAmount
      )
    : pnl;
  const value = (
    amount: number | undefined,
    signed = false,
    currencyCode = planCurrency
  ) =>
    showR
      ? format.formatValue({ kind: 'rMultiple', value: amount, fallback: '-' })
      : format.formatValue({
          kind: 'pnl',
          value: amount,
          currencyCode,
          signed,
          fallback: '-',
        });
  const row = {
    key: 'result',
    label: t('planned-trade.vs.result'),
    plan: value(planned, true),
    actual: value(actual, true, tradeCurrency),
  };
  if (actual === undefined || (!showR && !sameCurrency)) {
    return { ...row, difference: '', tone: 'neutral' };
  }
  const delta = actual - planned;
  if (format.shouldMask(showR ? 'rMultiple' : 'pnl')) {
    return { ...row, difference: value(Math.abs(delta)), tone: 'neutral' };
  }
  if (same(delta, 0)) {
    return { ...row, difference: format.asPlanned, tone: 'same' };
  }
  return {
    ...row,
    difference: t(
      delta > 0 ? 'planned-trade.vs.above-plan' : 'planned-trade.vs.below-plan',
      { amount: value(Math.abs(delta)) }
    ),
    tone: delta > 0 ? 'better' : 'worse',
  };
}

function usePlanVsExecutionRows(
  plan: PlannedTrade,
  trade: Partial<TradeFormData>
): ComparisonRow[] {
  const plugin = usePlugin();
  const { formatValue, shouldMask } = useDisplayFormatter();
  const format: RowFormat = {
    formatValue,
    shouldMask,
    asPlanned: t('planned-trade.vs.as-planned'),
  };
  const levels = executedLevels(trade);
  const rows = [
    ...priceRows(format, plan, levels),
    sizeRow(format, plan, trade),
    setupRow(format, plan, trade),
    levels.closed
      ? resultRow(format, plan, trade, {
          displayRMultiples: plugin?.settings.trade.displayRMultiples === true,
          journalCurrency: plugin?.settings.general?.currency || 'USD',
          defaultRiskAmount: finite(plugin?.settings.trade.defaultRiskAmount),
        })
      : null,
  ];
  return rows.filter((row): row is ComparisonRow => row !== null);
}

export const PlanVsExecutionCard: React.FC<{
  plan: PlannedTrade;
  trade: Partial<TradeFormData>;
  sourcePath: string;
}> = ({ plan, trade, sourcePath }) => {
  const plugin = usePlugin();
  const rows = usePlanVsExecutionRows(plan, trade);
  return (
    <div className="trade-main-content journalit-plan-vs">
      <div className="thesis-section">
        <div className="thesis-section-header">
          <div className="thesis-section-title">
            <ClipboardCheck size={17} />
            <span>{t('planned-trade.vs.title')}</span>
          </div>
          <a
            className="internal-link journalit-plan-vs__link"
            data-href={plan.basename}
            href={plan.basename}
            onClick={(event) => {
              event.preventDefault();
              void plugin?.app.workspace.openLinkText(
                plan.basename,
                sourcePath,
                event.ctrlKey || event.metaKey
              );
            }}
          >
            {plan.basename}
          </a>
        </div>
        <table className="journalit-plan-vs__table">
          <colgroup>
            <col className="journalit-plan-vs__col-key" />
            <col />
            <col />
            <col className="journalit-plan-vs__col-diff" />
          </colgroup>
          <thead>
            <tr className="journalit-plan-vs__row journalit-plan-vs__row--head">
              <td />
              <th scope="col">{t('planned-trade.plan')}</th>
              <th scope="col">{t('planned-trade.vs.actual')}</th>
              <th scope="col">{t('planned-trade.vs.difference')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="journalit-plan-vs__row">
                <th className="journalit-plan-vs__key" scope="row">
                  {row.label}
                </th>
                <td>{row.plan}</td>
                <td>{row.actual}</td>
                <td
                  className={`journalit-plan-vs__diff journalit-plan-vs__diff--${row.tone}`}
                >
                  {row.difference}
                </td>
              </tr>
            ))}
            {plan.trigger && (
              <tr className="journalit-plan-vs__row">
                <th className="journalit-plan-vs__key" scope="row">
                  {t('planned-trade.trigger')}
                </th>
                <td className="journalit-plan-vs__span" colSpan={3}>
                  {plan.trigger}
                </td>
              </tr>
            )}
            {plan.images.length > 0 && <PlanCharts plan={plan} />}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const THUMB_WIDTH = 96;
const THUMB_GAP = 8;

function slotThresholds(count: number): number[] {
  return Array.from({ length: count }, (_, index) => {
    const slots = count - index;
    return slots * THUMB_WIDTH + (slots - 1) * THUMB_GAP;
  });
}

const PlanChartThumb: React.FC<{
  plan: PlannedTrade;
  image: string;
  imageIndex: number;
  hidden?: number;
  onOpen: (index: number) => void;
}> = ({ plan, image, imageIndex, hidden, onOpen }) => {
  const plugin = usePlugin();
  if (!plugin) return null;
  const { app } = plugin;
  const alt = t('planned-trade.vs.plan-chart-alt', {
    n: String(imageIndex + 1),
  });
  return (
    <Button
      variant="plain"
      className={`journalit-plan-vs__thumb${hidden ? ' journalit-plan-vs__thumb--more' : ''}`}
      aria-label={
        hidden
          ? t('planned-trade.vs.more-charts', { count: String(hidden) })
          : alt
      }
      onClick={() => onOpen(imageIndex)}
    >
      {isExcalidrawMediaPath(app, image, plan.path) ? (
        <ExcalidrawMediaEmbed path={image} sourcePath={plan.path} />
      ) : (
        <MediaPreview
          app={app}
          path={image}
          sourcePath={plan.path}
          displayPath={resolveMediaDisplayPath(app, image, plan.path)}
          alt={hidden ? '' : alt}
          imageClassName="journalit-plan-vs__thumb-media"
          videoClassName="journalit-plan-vs__thumb-media"
          showVideoBadge={false}
        />
      )}
      {hidden ? (
        <span className="journalit-plan-vs__thumb-count" aria-hidden="true">
          +{hidden}
        </span>
      ) : null}
    </Button>
  );
};

const PlanCharts: React.FC<{ plan: PlannedTrade }> = ({ plan }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const count = plan.images.length;
  const breakpoint = useElementBreakpoint(stripRef, slotThresholds(count));
  const fit = Math.max(Math.min(2, count), count - breakpoint);
  const overflow = fit < count;
  const shown = overflow ? plan.images.slice(0, fit - 1) : plan.images;
  const index =
    openIndex === null ? null : Math.min(openIndex, plan.images.length - 1);
  return (
    <tr className="journalit-plan-vs__row journalit-plan-vs__row--charts">
      <th className="journalit-plan-vs__key" scope="row">
        {t('planned-trade.vs.charts')}
      </th>
      <td colSpan={3}>
        <div ref={stripRef} className="journalit-plan-vs__thumbs">
          {shown.map((image, imageIndex) => (
            <PlanChartThumb
              key={image}
              plan={plan}
              image={image}
              imageIndex={imageIndex}
              onOpen={setOpenIndex}
            />
          ))}
          {overflow && (
            <PlanChartThumb
              plan={plan}
              image={plan.images[shown.length]}
              imageIndex={shown.length}
              hidden={count - shown.length}
              onOpen={setOpenIndex}
            />
          )}
        </div>
        <FullscreenPortal
          isOpen={index !== null}
          onClose={() => setOpenIndex(null)}
          title={t('planned-trade.vs.plan-charts', {
            count: String(plan.images.length),
          })}
          portalId="journalit-plan-vs-chart-portal"
        >
          {index !== null && (
            <FullscreenImageViewer
              imagePath={plan.images[index]}
              alt={t('planned-trade.vs.plan-chart-alt', {
                n: String(index + 1),
              })}
              useResolveMediaPath
              sourcePath={plan.path}
              navigationContext={{
                images: plan.images,
                currentIndex: index,
                onNavigate: setOpenIndex,
                useResolveMediaPath: true,
                sourcePath: plan.path,
              }}
              onClose={() => setOpenIndex(null)}
            />
          )}
        </FullscreenPortal>
      </td>
    </tr>
  );
};

export const PlanLinkMissingLine: React.FC<{ tradePath: string }> = ({
  tradePath,
}) => {
  const plugin = usePlugin();
  const [pending, setPending] = useState(false);
  const removeLink = async () => {
    if (!plugin) return;
    setPending(true);
    try {
      await (
        await plugin.serviceManager.getPlannedTradeService()
      ).linkTrade(tradePath, null);
    } catch (error) {
      console.error('Failed to remove the plan link:', error);
      notifyError(t('planned-trade.notice.unlink-failed'), error);
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="journalit-plan-vs-missing">
      <ClipboardCheck size={15} />
      <span className="journalit-plan-vs-missing__text">
        {t('planned-trade.vs.plan-deleted')}
      </span>
      <Button
        variant="plain"
        size="small"
        disabled={pending}
        onClick={() => void removeLink()}
      >
        {t('planned-trade.vs.remove-link')}
      </Button>
    </div>
  );
};
