import { useEffect, useReducer, useState } from 'react';
import { usePlugin } from '../../hooks/usePlugin';
import { useEventBus, useEventBusMultiple } from '../../hooks/useEventBus';
import type {
  PlanLinkedTrade,
  PlannedTradeService,
} from '../../services/plannedTrade/PlannedTradeService';
import type { PlannedTrade } from '../../services/plannedTrade/plannedTradeModel';

export function usePlanLinkedTrades(
  plan: PlannedTrade | null
): PlanLinkedTrade[] {
  const plugin = usePlugin();
  const [linked, setLinked] = useState<PlanLinkedTrade[]>([]);
  const [version, setVersion] = useState(0);
  useEventBusMultiple(
    [
      'trade-data:changed',
      'missed-trade-data:changed',
      'planned-trade-data:changed',
    ],
    () => setVersion((current) => current + 1)
  );
  const planPath = plan?.path;
  useEffect(() => {
    if (!plugin || !planPath) {
      setLinked([]);
      return;
    }
    let cancelled = false;
    void plugin.serviceManager.getPlannedTradeService().then((service) => {
      if (!cancelled) setLinked(service.getLinkedTrades(planPath));
    });
    return () => {
      cancelled = true;
    };
  }, [plugin, planPath, version]);
  return linked;
}

export function useLinkedPlan(
  tradePath: string,
  hasLink: boolean
): { plan: PlannedTrade | null; missing: boolean } {
  const plugin = usePlugin();
  const [service, setService] = useState<PlannedTradeService | null>(null);
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useEventBus('planned-trade-data:changed', () => rerender());
  useEffect(() => {
    if (!plugin || !hasLink) return;
    let cancelled = false;
    void plugin.serviceManager.getPlannedTradeService().then((loaded) => {
      if (!cancelled) setService(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [plugin, hasLink]);
  if (!hasLink || !service) return { plan: null, missing: false };
  const plan = service.getLinkedPlan(tradePath);
  return { plan, missing: plan === null };
}
