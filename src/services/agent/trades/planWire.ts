import type { PlanStatus } from '../../plannedTrade/plannedTradeModel';

export type WirePlanStatus =
  | 'open'
  | 'taken'
  | 'missed'
  | 'not_triggered'
  | 'cancelled';

export function planStatusToWire(status: PlanStatus): WirePlanStatus {
  return status === 'not-triggered' ? 'not_triggered' : status;
}

export function planStatusFromWire(status: WirePlanStatus): PlanStatus {
  return status === 'not_triggered' ? 'not-triggered' : status;
}
