import type { TradeLogFilters } from '../tradelog/types';
import { parseLocalDateSafe } from '../../utils/dateUtils';
import type { PlannedTrade } from './plannedTradeModel';

export interface PlanLinkPick {
  id: string;
  planPath: string;
  returnPath: string;
  plan: Pick<PlannedTrade, 'instrument' | 'direction' | 'setup' | 'date'>;
  filters: Partial<TradeLogFilters>;
}

function planLinkCandidateFilters(
  plan: Pick<PlannedTrade, 'instrument' | 'direction' | 'date'>
): Partial<TradeLogFilters> {
  return {
    viewLevel: 'trades',
    tradeTypes: ['regular'],
    tickers: [plan.instrument],
    directions: [plan.direction === 'Short' ? 'short' : 'long'],
    planLinks: ['unlinked'],
    dateRange: [parseLocalDateSafe(plan.date), null],
    datePreset: undefined,
    recentPeriod: undefined,
  };
}

export class PlanLinkPickService {
  private pick: PlanLinkPick | null = null;
  private sequence = 0;
  private readonly listeners = new Set<() => void>();

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  readonly getSnapshot = (): PlanLinkPick | null => this.pick;

  start(plan: PlannedTrade, returnPath: string = plan.path): PlanLinkPick {
    this.sequence += 1;
    const pick: PlanLinkPick = {
      id: `plan-link-${this.sequence}`,
      planPath: plan.path,
      returnPath,
      plan: {
        instrument: plan.instrument,
        direction: plan.direction,
        setup: [...plan.setup],
        date: plan.date,
      },
      filters: planLinkCandidateFilters(plan),
    };
    this.set(pick);
    return pick;
  }

  clear(): void {
    if (this.pick) this.set(null);
  }

  clearForPlan(planPath: string): void {
    if (this.pick?.planPath === planPath) this.set(null);
  }

  destroy(): void {
    this.pick = null;
    this.listeners.clear();
  }

  private set(pick: PlanLinkPick | null): void {
    this.pick = pick;
    for (const listener of this.listeners) listener();
  }
}
