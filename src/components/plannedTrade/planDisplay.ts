import { usePlugin } from '../../hooks/usePlugin';
import { useDisplayFormatter } from '../../hooks/useDisplayPolicy';
import {
  calculatePlanRiskReward,
  type PlanOutcome,
  type PlannedTrade,
  type PlannedTradeFields,
} from '../../services/plannedTrade/plannedTradeModel';
import { t } from '../../lang/helpers';
import { parseLocalDateSafe } from '../../utils/dateUtils';
import type { DisplayValueOptions } from '../../services/display/DisplayPolicy';

interface PlanLevel {
  price?: number;
  closePercent?: number;
  size?: number;
}

export function usePlanLevelText(): {
  price: (value: number | undefined) => string;
  levels: (items: readonly PlanLevel[], withAmounts?: boolean) => string;
} {
  const { formatValue } = useDisplayFormatter();
  const price = (value: number | undefined) =>
    formatValue({ kind: 'price', value, priceStyle: 'decimal', fallback: '-' });
  const amount = (level: PlanLevel): string | null => {
    if (level.size !== undefined) {
      return formatValue({ kind: 'positionSize', value: level.size });
    }
    if (level.closePercent !== undefined) {
      return formatValue({
        kind: 'percentage',
        value: level.closePercent,
        precision: 0,
      });
    }
    return null;
  };
  const levels = (
    items: readonly PlanLevel[],
    withAmounts = items.length > 1
  ) => {
    const priced = items.filter((item) => typeof item.price === 'number');
    if (priced.length === 0) return price(undefined);
    return priced
      .map((item) => {
        const share = withAmounts ? amount(item) : null;
        return share ? `${price(item.price)} (${share})` : price(item.price);
      })
      .join(' · ');
  };
  return { price, levels };
}

export const PLAN_OUTCOMES: readonly PlanOutcome[] = [
  'taken',
  'missed',
  'not-triggered',
  'cancelled',
];

export function planRewardText(
  plan: PlannedTradeFields,
  formatValue: (options: DisplayValueOptions) => string,
  preferR: boolean
): { text: string; isR: boolean } {
  const { rMultiple, reward } = calculatePlanRiskReward(plan);
  const isR = preferR || reward === undefined;
  return {
    isR,
    text: isR
      ? formatValue({ kind: 'rMultiple', value: rMultiple, fallback: '' })
      : formatValue({
          kind: 'money',
          value: reward,
          currencyCode: plan.currency,
        }),
  };
}

export function usePlanRewardText(): (plan: PlannedTradeFields) => {
  text: string;
  isR: boolean;
} {
  const plugin = usePlugin();
  const { formatValue } = useDisplayFormatter();
  const preferR = plugin?.settings.trade.displayRMultiples === true;
  return (plan) => planRewardText(plan, formatValue, preferR);
}

const PLAN_DAY = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});
const PLAN_DAY_WITH_YEAR = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function planDayText(planDate: string): string {
  const date = parseLocalDateSafe(planDate) ?? new Date();
  const showYear = date.getFullYear() !== new Date().getFullYear();
  return (showYear ? PLAN_DAY_WITH_YEAR : PLAN_DAY).format(date);
}

export function planLabel(
  plan: Pick<PlannedTrade, 'instrument' | 'direction' | 'setup' | 'date'>
): string {
  const side =
    plan.direction === 'Short'
      ? t('form.field.direction.short')
      : t('form.field.direction.long');
  return [`${plan.instrument} ${side}`, plan.setup[0], planDayText(plan.date)]
    .filter(Boolean)
    .join(' · ');
}
