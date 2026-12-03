import type JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import { notifyError } from '../../utils/notify';
import type { PlannedTradeService } from '../../services/plannedTrade/PlannedTradeService';
import {
  planTradeDay,
  type PlanOutcome,
  type PlannedTrade,
} from '../../services/plannedTrade/plannedTradeModel';
import { planToMissedTradeFormData } from '../forms/trade/plannedTradeFormData';

export async function applyPlanOutcome(
  plugin: JournalitPlugin,
  service: PlannedTradeService,
  plan: PlannedTrade,
  outcome: PlanOutcome | 'open'
): Promise<void> {
  if (
    outcome === 'missed' &&
    !service.getLinkedTrades(plan.path).some((trade) => trade.kind === 'missed')
  ) {
    await plugin.viewManager.openTradeFormView(
      planToMissedTradeFormData(plan, planTradeDay(plan, service.today()))
    );
    return;
  }
  try {
    await service.setOutcome(plan.path, outcome);
  } catch (error) {
    console.error('[Journalit] Failed to set the plan outcome:', error);
    notifyError(t('planned-trade.notice.outcome-failed'), error);
  }
}
