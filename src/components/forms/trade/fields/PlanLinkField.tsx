import React, { useReducer, useRef } from 'react';
import { ComboBox } from '../../../core/ComboBox';
import { t } from '../../../../lang/helpers';
import { useEventBus } from '../../../../hooks/useEventBus';
import { usePlannedTradeService } from '../../../plannedTrade/PlannedTradeNote';
import { planLabel } from '../../../plannedTrade/planDisplay';
import { type PlannedTrade } from '../../../../services/plannedTrade/plannedTradeModel';
import { formatLocalDateString } from '../../../../utils/dateUtils';
import { getTradingDayString } from '../../../../utils/tradingDayUtils';
import { usePlugin } from '../../../../hooks/usePlugin';
import type JournalitPlugin from '../../../../main';
import type { TradeFormData, TradeFormValue } from '../types';

function tradeDay(
  data: Partial<TradeFormData>,
  plugin: JournalitPlugin | null
): string {
  const first = data.entries?.[0];
  if (!first?.time && first?.blankTimeDate) {
    return formatLocalDateString(first.blankTimeDate);
  }
  return getTradingDayString(
    first?.time ?? data.entryTime ?? new Date(),
    plugin ?? undefined
  );
}

function linkablePlans(
  plans: readonly PlannedTrade[],
  data: Partial<TradeFormData>,
  plugin: JournalitPlugin | null
): PlannedTrade[] {
  const ticker = data.instrument?.trim().toUpperCase() ?? '';
  const side = data.direction === 'short' ? 'Short' : 'Long';
  const day = tradeDay(data, plugin);
  const rank = (plan: PlannedTrade) =>
    plan.instrument.toUpperCase() === ticker
      ? plan.direction === side
        ? 0
        : 1
      : 2;
  const timing = (plan: PlannedTrade) => (plan.date <= day ? 0 : 1);
  const byTiming = (a: PlannedTrade, b: PlannedTrade) => {
    const order = timing(a) - timing(b);
    if (order !== 0) return order;
    return timing(a) === 1
      ? a.date.localeCompare(b.date)
      : b.date.localeCompare(a.date);
  };
  return plans
    .filter(
      (plan) =>
        plan.status === 'open' ||
        plan.status === 'taken' ||
        plan.path === data.planPath
    )
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        byTiming(a, b) ||
        a.basename.localeCompare(b.basename, undefined, { numeric: true })
    );
}

function planOptionLabels(plans: readonly PlannedTrade[]): Map<string, string> {
  const labels = plans.map((plan) => planLabel(plan));
  const counts = new Map<string, number>();
  for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1);
  return new Map(
    plans.map((plan, index) => {
      const label = labels[index];
      return [
        plan.path,
        (counts.get(label) ?? 0) > 1 ? `${label} · ${plan.basename}` : label,
      ];
    })
  );
}

function useLinkablePlans(data: Partial<TradeFormData>): PlannedTrade[] | null {
  const service = usePlannedTradeService();
  const plugin = usePlugin();
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useEventBus('planned-trade-data:changed', () => rerender());
  return service ? linkablePlans(service.getPlans(), data, plugin) : null;
}

export function usePlanFieldVisible(
  data: Partial<TradeFormData>,
  layoutShowsPlan: boolean
): boolean {
  const openedWithPlan = useRef(Boolean(data.planPath)).current;
  const plans = useLinkablePlans(data);
  if (data.isPlannedTrade === true || data.isBacktestTrade === true) {
    return false;
  }
  if (data.planPath) return true;
  return (layoutShowsPlan || openedWithPlan) && (plans?.length ?? 0) > 0;
}

function linkTargetName(target: string): string {
  const name = target.split('/').pop() ?? target;
  return name.replace(/\.md$/i, '');
}

export const PlanLinkField: React.FC<{
  data: Partial<TradeFormData>;
  onChange: (field: keyof TradeFormData, value: TradeFormValue) => void;
}> = ({ data, onChange }) => {
  const loadedPlans = useLinkablePlans(data);
  const plans = loadedPlans ?? [];
  const optionLabels = planOptionLabels(plans);
  const deletedLink =
    loadedPlans && data.planPath && !optionLabels.has(data.planPath)
      ? data.planPath
      : null;
  const options = plans.map((plan) => plan.path);
  if (deletedLink) {
    options.unshift(deletedLink);
    optionLabels.set(
      deletedLink,
      t('planned-trade.deleted-plan-option', {
        name: linkTargetName(deletedLink),
      })
    );
  }
  return (
    <div className="field">
      <ComboBox
        label={t('planned-trade.plan')}
        options={options}
        getOptionLabel={(path) => optionLabels.get(path) ?? path}
        value={data.planPath ?? ''}
        onChange={(path) => onChange('planPath', path || undefined)}
        placeholder={t('planned-trade.no-plan')}
        isMulti={false}
      />
    </div>
  );
};
