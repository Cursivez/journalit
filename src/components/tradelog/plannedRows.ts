import { t } from '../../lang/helpers';
import { planStatusLabel } from '../../services/plannedTrade/planStatusLabel';
import type { PlanStatus } from '../../services/plannedTrade/plannedTradeModel';

export const PLANNED_ROW_COLUMN_IDS: ReadonlySet<string> = new Set([
  'select',
  'image',
  'ticker',
  'direction',
  'date',
  'account',
  'setups',
  'tags',
  'entryPrice',
  'stopLoss',
  'positionSize',
  'status',
]);

export const PLAN_STATUS_BADGE_CLASS: Readonly<Record<PlanStatus, string>> = {
  open: 'status-open',
  taken: 'status-win',
  missed: 'status-missed',
  'not-triggered': 'status-breakeven',
  cancelled: 'status-cancelled',
};

export function planStatusBadgeLabel(status: PlanStatus): string {
  return status === 'not-triggered'
    ? t('planned-trade.status.not-triggered-short')
    : planStatusLabel(status);
}
