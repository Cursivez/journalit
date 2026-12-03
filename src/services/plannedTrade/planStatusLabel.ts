import { t } from '../../lang/helpers';
import type { PlanStatus } from './plannedTradeModel';

export function planStatusLabel(status: PlanStatus): string {
  switch (status) {
    case 'open':
      return t('planned-trade.status.open');
    case 'taken':
      return t('planned-trade.status.taken');
    case 'missed':
      return t('planned-trade.status.missed');
    case 'not-triggered':
      return t('planned-trade.status.not-triggered');
    case 'cancelled':
      return t('planned-trade.status.cancelled');
  }
}
