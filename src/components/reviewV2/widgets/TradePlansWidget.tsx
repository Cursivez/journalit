import React, {
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
} from 'react';
import { Menu, setTooltip } from 'obsidian';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { Button } from '../../ui/Button';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ClipboardCheck,
  LinkIcon,
  Plus,
} from '../../shared/icons/ObsidianIcon';
import { InvalidContextMessage } from './InvalidContextMessage';
import { useReviewReadOnly } from '../ReviewReadOnlyContext';
import { useNoteFrontmatter } from '../hooks/useNoteFrontmatter';
import { useEventBusMultiple } from '../../../hooks/useEventBus';
import { useDisplayFormatter } from '../../../hooks/useDisplayPolicy';
import { useTradeLabelColorData } from '../../../hooks/useTradeLabelColorData';
import {
  getSetupLabelColor,
  type TradeLabelColors,
} from '../../../contexts/TradeLabelColorContext';
import { cssVars } from '../../../styles/inlineStylePolicy';
import { mergeClassNames } from '../../../utils/classNames';
import {
  formatLocalDateString,
  getWeekStartDaySetting,
  parseLocalDateSafe,
} from '../../../utils/dateUtils';
import { getWeeklyReviewDateRange } from '../../../utils/weeklyReviewDateRange';
import {
  shareCaptureExcludeProps,
  shareLoadingProps,
} from '../../../services/share/brandedCapture';
import type { PlanLinkedTrade } from '../../../services/plannedTrade/PlannedTradeService';
import type {
  PlanOutcome,
  PlannedTrade,
} from '../../../services/plannedTrade/plannedTradeModel';
import { planStatusLabel } from '../../../services/plannedTrade/planStatusLabel';
import { PlanStatusIcon } from '../../plannedTrade/PlanBar';
import {
  PLAN_OUTCOMES,
  planDayText,
  usePlanLevelText,
  usePlanRewardText,
} from '../../plannedTrade/planDisplay';
import { usePlannedTradeService } from '../../plannedTrade/PlannedTradeNote';
import { usePlugin } from '../../../hooks/usePlugin';
import { ExchangeRateService } from '../../../services/exchangeRate/ExchangeRateService';
import {
  convertLinkedResults,
  outcomeTrades,
  linkedResultNeedsConversion,
  sumLinkedResults,
  type LinkedTradeResult,
} from '../../../services/plannedTrade/linkedTradeResult';
import { applyPlanOutcome } from '../../plannedTrade/planOutcome';
import { startPlanLinkPick } from '../../plannedTrade/planLinkPick';
import { newPlanFormData } from '../../forms/trade/plannedTradeFormData';

export interface TradePlanRow {
  plan: PlannedTrade;
  linkedTrades: readonly PlanLinkedTrade[];
  writtenEarlier?: boolean;
}

interface TradePlansWidgetProps {
  filePath: string;
  plugin: JournalitPlugin;
  preview?: boolean;
  previewData?: {
    period: ReviewPeriod;
    rows: readonly TradePlanRow[];
  };
}

const STATUS_MENU_ICONS: Record<PlanOutcome | 'open', string> = {
  open: 'rotate-ccw',
  taken: 'check-circle-2',
  missed: 'alert-triangle',
  'not-triggered': 'x-circle',
  cancelled: 'ban',
};

type ReviewPeriod = 'day' | 'week';

function periodFromNoteType(value: unknown): ReviewPeriod | null {
  if (value === 'drc') return 'day';
  if (value === 'weekly-review') return 'week';
  return null;
}

const showFullTextIfTruncated =
  (text: string) => (event: React.MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const label =
      el.querySelector<HTMLElement>('.journalit-button__label') ?? el;
    const truncated = label.scrollWidth > label.clientWidth;
    setTooltip(el, truncated ? text : '', { placement: 'top' });
  };

const showTooltip =
  (text: string) => (event: React.MouseEvent<HTMLElement>) => {
    setTooltip(event.currentTarget, text, { placement: 'top' });
  };

function widthOf(el: Element | null): number {
  return el ? el.getBoundingClientRect().width : 0;
}

interface TitleFit {
  setups: number;
  idWidth: number;
}

function fitTitle(title: HTMLElement): TitleFit {
  const id = title.querySelector('.journalit-trade-plans__id');
  const measure = title.querySelector('.journalit-trade-plans__setups-measure');
  const ticker = title.querySelector(
    '.journalit-button__label, span.journalit-trade-plans__ticker'
  );
  const value = title.querySelector('.journalit-trade-plans__value');
  const gap = parseFloat(getComputedStyle(title).columnGap) || 0;
  const idNatural =
    (id ? Math.max(widthOf(id), id.scrollWidth) : 0) +
    (ticker ? ticker.scrollWidth - ticker.clientWidth : 0);
  const rest = title.clientWidth - widthOf(value) - (value ? gap : 0);
  const tags = measure
    ? [...measure.querySelectorAll('.journalit-trade-plans__setup')].map(
        widthOf
      )
    : [];
  if (!measure || tags.length === 0) {
    return { setups: 0, idWidth: Math.ceil(Math.min(idNatural, rest)) };
  }
  const more = widthOf(
    measure.querySelector('.journalit-trade-plans__setup-more')
  );
  const tagGap = parseFloat(getComputedStyle(measure).columnGap) || 0;
  const setupsRest = rest - gap;
  const firstNeed = tags[0] + (tags.length > 1 ? tagGap + more : 0);
  const idWidth = Math.ceil(
    Math.min(idNatural, Math.max(setupsRest - firstNeed, setupsRest / 2))
  );
  const available = setupsRest - idWidth;
  let used = 0;
  let count = 0;
  for (let i = 0; i < tags.length; i++) {
    const next = used + (i > 0 ? tagGap : 0) + tags[i];
    const reserve = i < tags.length - 1 ? tagGap + more : 0;
    if (next + reserve > available + 0.5) break;
    used = next;
    count = i + 1;
  }
  return { setups: Math.max(1, count), idWidth };
}

function useTitleFit(
  titleRef: React.RefObject<HTMLElement | null>,
  row: TradePlanRow
): TitleFit | null {
  const [fit, setFit] = useState<TitleFit | null>(null);
  useLayoutEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const update = () => {
      if (title.clientWidth === 0) return;
      setFit((current) => {
        const next = fitTitle(title);
        return current?.setups === next.setups &&
          current.idWidth === next.idWidth
          ? current
          : next;
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(title);
    return () => observer.disconnect();
  }, [titleRef, row]);
  return fit;
}

const SetupTag: React.FC<{
  setup: string;
  colors: TradeLabelColors['setups'];
  interactive?: boolean;
}> = ({ setup, colors, interactive = true }) => (
  <span
    className="journalit-trade-bias journalit-trade-plans__setup"
    aria-label={interactive ? setup : undefined}
    onMouseEnter={interactive ? showFullTextIfTruncated(setup) : undefined}
    style={cssVars({
      '--journalit-trade-plans-setup-color': getSetupLabelColor(colors, setup),
    })}
  >
    {setup}
  </span>
);

const SetupTags: React.FC<{
  setups: readonly string[];
  shown: number;
  colors: TradeLabelColors['setups'];
}> = ({ setups, shown, colors }) => {
  if (setups.length === 0) return null;
  const hidden = setups.slice(shown);
  return (
    <span
      className={mergeClassNames(
        'journalit-trade-plans__setups',
        setups.length > 1 && 'is-several',
        shown === 1 && 'is-single'
      )}
    >
      {setups.slice(0, shown).map((setup) => (
        <SetupTag key={setup} setup={setup} colors={colors} />
      ))}
      {hidden.length > 0 && (
        <span
          className="journalit-trade-bias journalit-trade-plans__setup-more"
          aria-label={t('widget.trade-plans.more-setups', {
            count: String(hidden.length),
            setups: hidden.join(', '),
          })}
          onMouseEnter={showTooltip(hidden.join(', '))}
        >
          +{hidden.length}
        </span>
      )}
      <span
        className="journalit-trade-plans__setups-measure"
        aria-hidden="true"
      >
        {setups.map((setup) => (
          <SetupTag
            key={setup}
            setup={setup}
            colors={colors}
            interactive={false}
          />
        ))}
        <span className="journalit-trade-bias journalit-trade-plans__setup-more">
          +{setups.length - 1}
        </span>
      </span>
    </span>
  );
};

const PlanIdea: React.FC<{ text: string }> = ({ text }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [folds, setFolds] = useState(false);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || open) return;
    const measure = () => setFolds(node.scrollHeight > node.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [text, open]);
  const toggle = () => {
    if (folds) setOpen(!open);
  };
  return (
    <div
      ref={ref}
      role={folds ? 'button' : undefined}
      tabIndex={folds ? 0 : undefined}
      aria-expanded={folds ? open : undefined}
      className={mergeClassNames(
        'journalit-trade-plans__idea',
        open && 'is-open',
        folds && 'is-foldable'
      )}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle();
        }
      }}
    >
      {text}
    </div>
  );
};

const priced = <T extends { price?: number }>(items: readonly T[]) =>
  items.filter((item) => typeof item.price === 'number');

const PlanLevels: React.FC<{ plan: PlannedTrade; writtenEarlier: boolean }> = ({
  plan,
  writtenEarlier,
}) => {
  const { price } = usePlanLevelText();
  const level = (
    key: 'stop' | 'target',
    items: readonly { price?: number }[]
  ) => {
    const list = priced(items);
    return (
      <span className="journalit-trade-plans__nowrap">
        {t(`widget.trade-plans.level.${key}`, {
          price: price(list[0]?.price),
        })}
        {list.length > 1 && (
          <span className="journalit-trade-plans__faint">
            {' '}
            +{list.length - 1}
          </span>
        )}
      </span>
    );
  };
  return (
    <div className="journalit-trade-plans__levels">
      {writtenEarlier && (
        <>
          <span className="journalit-trade-plans__nowrap">
            {t('widget.trade-plans.planned-on', {
              day: planDayText(plan.date),
            })}
          </span>
          <span className="journalit-trade-plans__faint"> · </span>
        </>
      )}
      <span className="journalit-trade-plans__nowrap">
        {t('widget.trade-plans.level.entry', {
          price: price(plan.entryPrice),
        })}
      </span>
      <span className="journalit-trade-plans__faint"> · </span>
      {level('stop', plan.stopLosses)}
      <span className="journalit-trade-plans__faint"> · </span>
      {level('target', plan.takeProfits)}
    </div>
  );
};

function useLinkedTradeResult(
  trades: readonly PlanLinkedTrade[]
): LinkedTradeResult | null | 'pending' | 'unavailable' {
  const plugin = usePlugin();
  const baseCurrency = plugin?.settings.general?.currency || 'USD';
  const convert = linkedResultNeedsConversion(trades, baseCurrency);
  const key = convert ? JSON.stringify([baseCurrency, trades]) : '';
  const [converted, setConverted] = useState<{
    key: string;
    result: LinkedTradeResult | null;
  } | null>(null);
  useEffect(() => {
    if (!key || !plugin) return;
    let cancelled = false;
    void convertLinkedResults(
      trades,
      baseCurrency,
      new ExchangeRateService(plugin)
    )
      .catch((error: unknown) => {
        console.warn('[TradePlans] Linked trade conversion failed:', error);
        return null;
      })
      .then((result) => {
        if (!cancelled) setConverted({ key, result });
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` covers `trades` and `baseCurrency`
  }, [key, plugin]);
  if (!convert) return sumLinkedResults(trades);
  if (!plugin) return 'unavailable';
  if (converted?.key !== key) return 'pending';
  return converted.result ?? 'unavailable';
}

const PlanValue: React.FC<{ row: TradePlanRow }> = ({ row }) => {
  const { formatValue, shouldMask } = useDisplayFormatter();
  const rewardText = usePlanRewardText();
  const { plan, linkedTrades } = row;
  const result = useLinkedTradeResult(outcomeTrades(plan.status, linkedTrades));
  if (result === 'pending') {
    return (
      <span className="journalit-trade-plans__value" {...shareLoadingProps} />
    );
  }
  if (result === 'unavailable') return null;
  if (result) {
    const { pnl, rMultiple } = result;
    const tone =
      shouldMask('pnl') || pnl === 0
        ? undefined
        : pnl > 0
          ? 'is-positive'
          : 'is-negative';
    return (
      <span className={mergeClassNames('journalit-trade-plans__value', tone)}>
        {formatValue({ kind: 'pnl', value: pnl, rMultiple, signed: true })}
      </span>
    );
  }
  const { text } = rewardText(plan);
  if (!text) return null;
  return (
    <span className="journalit-trade-plans__value journalit-trade-plans__value--planned">
      {text}
    </span>
  );
};

const PlanStatusButton: React.FC<{
  plan: PlannedTrade;
  readOnly: boolean;
  onOutcome?: (plan: PlannedTrade, outcome: PlanOutcome | 'open') => void;
}> = ({ plan, readOnly, onOutcome }) => {
  const label = planStatusLabel(plan.status);
  const tone = plan.status;
  const staticLabel = (shareOnly: boolean) => (
    <span
      className={mergeClassNames(
        `journalit-trade-plans__status journalit-trade-plans__status--${tone}`,
        shareOnly && 'journalit-trade-plans__status--share-only'
      )}
    >
      <PlanStatusIcon status={plan.status} />
      {label}
    </span>
  );
  if (readOnly || !onOutcome) return staticLabel(false);
  const openMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    const menu = new Menu();
    const choices: (PlanOutcome | 'open')[] =
      plan.status === 'open' ? [...PLAN_OUTCOMES] : ['open'];
    for (const choice of choices) {
      menu.addItem((item) =>
        item
          .setTitle(
            choice === 'open'
              ? t('planned-trade.reopen')
              : planStatusLabel(choice)
          )
          .setIcon(STATUS_MENU_ICONS[choice])
          .onClick(() => onOutcome(plan, choice))
      );
    }
    const rect = event.currentTarget.getBoundingClientRect();
    menu.showAtPosition({ x: rect.left, y: rect.bottom + 4 });
  };
  return (
    <>
      <Button
        variant="secondary"
        size="small"
        className={`journalit-trade-plans__status journalit-trade-plans__status--${tone}`}
        aria-haspopup="menu"
        onClick={openMenu}
        {...shareCaptureExcludeProps}
      >
        <PlanStatusIcon status={plan.status} />
        <span className="journalit-cap-label">{label}</span>
        <ChevronDown size={12} className="journalit-trade-plans__chevron" />
      </Button>
      {staticLabel(true)}
    </>
  );
};

const PlanTitle: React.FC<{
  row: TradePlanRow;
  setupColors: TradeLabelColors['setups'];
  onOpenPlan?: (plan: PlannedTrade) => void;
}> = ({ row, setupColors, onOpenPlan }) => {
  const { plan } = row;
  const titleRef = useRef<HTMLSpanElement>(null);
  const fit = useTitleFit(titleRef, row);
  const long = plan.direction === 'Long';
  const side = long
    ? t('form.field.direction.long')
    : t('form.field.direction.short');
  return (
    <span
      className="journalit-trade-plans__title"
      ref={titleRef}
      style={cssVars({
        '--journalit-trade-plans-id-width': fit ? `${fit.idWidth}px` : null,
      })}
    >
      <span className="journalit-trade-plans__id">
        <span
          className={`journalit-trade-plans__arrow journalit-trade-plans__arrow--${long ? 'long' : 'short'}`}
          role="img"
          aria-label={side}
        >
          {long ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
        </span>
        {onOpenPlan ? (
          <Button
            variant="plain"
            size="small"
            className="journalit-trade-plans__ticker"
            aria-label={t('widget.trade-plans.open-plan', {
              name: plan.basename,
            })}
            onMouseEnter={showFullTextIfTruncated(plan.instrument)}
            onClick={() => onOpenPlan(plan)}
          >
            {plan.instrument}
          </Button>
        ) : (
          <span
            className="journalit-trade-plans__ticker"
            aria-label={plan.instrument}
            onMouseEnter={showFullTextIfTruncated(plan.instrument)}
          >
            {plan.instrument}
          </span>
        )}
      </span>
      <SetupTags
        setups={plan.setup}
        shown={Math.min(fit?.setups ?? plan.setup.length, plan.setup.length)}
        colors={setupColors}
      />
      <PlanValue row={row} />
    </span>
  );
};

const PlanRowView: React.FC<{
  row: TradePlanRow;
  readOnly: boolean;
  setupColors: TradeLabelColors['setups'];
  onOpenPlan?: (plan: PlannedTrade) => void;
  onOutcome?: (plan: PlannedTrade, outcome: PlanOutcome | 'open') => void;
  onLinkTrade?: (plan: PlannedTrade) => void;
}> = ({ row, readOnly, setupColors, onOpenPlan, onOutcome, onLinkTrade }) => {
  const { plan } = row;
  const canLinkTrade =
    !readOnly &&
    onLinkTrade !== undefined &&
    plan.status === 'taken' &&
    row.linkedTrades.length === 0;
  const open = plan.status === 'open';
  return (
    <div
      className={mergeClassNames(
        'journalit-trade-plans__row',
        !open && 'is-resolved'
      )}
    >
      <div className="journalit-trade-plans__head">
        <PlanTitle
          row={row}
          setupColors={setupColors}
          onOpenPlan={onOpenPlan}
        />
        {canLinkTrade && (
          <Button
            variant="plain"
            size="small"
            className="journalit-trade-plans__link"
            onClick={() => onLinkTrade(plan)}
            {...shareCaptureExcludeProps}
          >
            <LinkIcon size={14} />
            {t('widget.trade-plans.link-trade')}
          </Button>
        )}
        <span className="journalit-trade-plans__status-cell">
          <PlanStatusButton
            plan={plan}
            readOnly={readOnly}
            onOutcome={onOutcome}
          />
        </span>
      </div>
      {plan.trigger && <PlanIdea text={plan.trigger} />}
      {open && (
        <PlanLevels plan={plan} writtenEarlier={row.writtenEarlier === true} />
      )}
    </div>
  );
};

const TradePlansView: React.FC<{
  period: ReviewPeriod;
  rows: readonly TradePlanRow[];
  readOnly: boolean;
  setupColors: TradeLabelColors['setups'];
  onAdd?: () => void;
  onOpenPlan?: (plan: PlannedTrade) => void;
  onOutcome?: (plan: PlannedTrade, outcome: PlanOutcome | 'open') => void;
  onLinkTrade?: (plan: PlannedTrade) => void;
}> = ({
  period,
  rows,
  readOnly,
  setupColors,
  onAdd,
  onOpenPlan,
  onOutcome,
  onLinkTrade,
}) => {
  const canAdd = !readOnly && onAdd !== undefined;
  return (
    <div className="journalit-trade-plans__widget">
      <div className="journalit-trade-plans__header">
        <span className="journalit-trade-plans__heading">
          {period === 'day'
            ? t('widget.trade-plans.title.day')
            : t('widget.trade-plans.title.week')}
        </span>
        <span className="journalit-trade-plans__actions">
          {canAdd && rows.length > 0 && (
            <Button
              variant="plain"
              size="small"
              onClick={onAdd}
              {...shareCaptureExcludeProps}
            >
              <Plus size={12} />
              {t('widget.trade-plans.add')}
            </Button>
          )}
        </span>
      </div>
      {rows.length === 0 ? (
        <div className="journalit-trade-plans__empty">
          <ClipboardCheck size={16} className="journalit-trade-plans__faint" />
          <span>
            {period === 'day'
              ? t('widget.trade-plans.empty.day')
              : t('widget.trade-plans.empty.week')}
          </span>
          {canAdd && (
            <Button
              variant="secondary"
              size="small"
              onClick={onAdd}
              {...shareCaptureExcludeProps}
            >
              <Plus size={12} />
              {t('widget.trade-plans.add')}
            </Button>
          )}
        </div>
      ) : (
        <div className="journalit-trade-plans__rows">
          {rows.map((row) => (
            <PlanRowView
              key={row.plan.path}
              row={row}
              readOnly={readOnly}
              setupColors={setupColors}
              onOpenPlan={onOpenPlan}
              onOutcome={onOutcome}
              onLinkTrade={onLinkTrade}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const TradePlansWidget: React.FC<TradePlansWidgetProps> = React.memo(
  ({ filePath, plugin, preview, previewData }) => {
    if (preview) {
      return (
        <TradePlansView
          period={previewData?.period ?? 'day'}
          rows={previewData?.rows ?? []}
          readOnly
          setupColors={{}}
        />
      );
    }
    return <TradePlansWidgetBody filePath={filePath} plugin={plugin} />;
  }
);

TradePlansWidget.displayName = 'TradePlansWidget';

function reviewPeriod(
  plugin: JournalitPlugin,
  frontmatter: Record<string, unknown> | null
): { period: ReviewPeriod; start: string; end: string } | null {
  const period = periodFromNoteType(frontmatter?.type);
  const rawDate = frontmatter?.date;
  const date =
    typeof rawDate === 'string' || rawDate instanceof Date
      ? parseLocalDateSafe(rawDate)
      : null;
  if (!frontmatter || !period || !date) return null;
  if (period === 'day') {
    const day = formatLocalDateString(date);
    return { period, start: day, end: day };
  }
  const range = getWeeklyReviewDateRange(
    date,
    getWeekStartDaySetting(plugin),
    frontmatter
  );
  return {
    period,
    start: formatLocalDateString(range.start),
    end: formatLocalDateString(range.end),
  };
}

function newPlanDate(
  review: { start: string; end: string },
  today: string
): string {
  if (today < review.start) return review.start;
  if (today > review.end) return review.end;
  return today;
}

const TradePlansWidgetBody: React.FC<
  Pick<TradePlansWidgetProps, 'filePath' | 'plugin'>
> = ({ filePath, plugin }) => {
  const readOnly = useReviewReadOnly();
  const frontmatter = useNoteFrontmatter(plugin, filePath);
  const service = usePlannedTradeService();
  const labelColors = useTradeLabelColorData(plugin);
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useEventBusMultiple(
    [
      'planned-trade-data:changed',
      'trade-data:changed',
      'missed-trade-data:changed',
    ],
    () => rerender()
  );

  const review = reviewPeriod(plugin, frontmatter);
  if (!review) {
    return (
      <InvalidContextMessage
        widgetType={t('widget.trade-plans.name')}
        reason={t('widget.trade-plans.invalid-context')}
      />
    );
  }
  if (!service) {
    return (
      <div className="journalit-trade-plans__widget" {...shareLoadingProps} />
    );
  }

  const today = service.today();
  const rows = service
    .getPlansInRange(review.start, review.end)
    .map((plan) => ({
      plan,
      linkedTrades: service.getLinkedTrades(plan.path),
      writtenEarlier: plan.date < review.start,
    }));

  return (
    <TradePlansView
      period={review.period}
      rows={rows}
      readOnly={readOnly}
      setupColors={labelColors.setups}
      onAdd={() =>
        void plugin.viewManager.openTradeFormView(
          newPlanFormData(newPlanDate(review, today))
        )
      }
      onOpenPlan={(plan) => void plugin.openFile(plan.path, false)}
      onOutcome={(plan, outcome) =>
        void applyPlanOutcome(plugin, service, plan, outcome)
      }
      onLinkTrade={(plan) => void startPlanLinkPick(plugin, plan, filePath)}
    />
  );
};
