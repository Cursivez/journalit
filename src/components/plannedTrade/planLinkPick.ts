import type JournalitPlugin from '../../main';
import { t } from '../../lang/helpers';
import { notify, notifyError } from '../../utils/notify';
import type { PlannedTrade } from '../../services/plannedTrade/plannedTradeModel';
import type { PlanLinkPick } from '../../services/plannedTrade/PlanLinkPickService';
import { planToTakenTradeFormData } from '../forms/trade/plannedTradeFormData';

export async function startPlanLinkPick(
  plugin: JournalitPlugin,
  plan: PlannedTrade,
  returnPath?: string
): Promise<void> {
  plugin.ensureTradeOperationResultService().clearTradeLogScope();
  plugin.ensurePlanLinkPickService().start(plan, returnPath);
  await plugin.viewManager.openTradeLogView();
}

export function planLinkPickBackLabel(pick: PlanLinkPick): string {
  return pick.returnPath === pick.planPath
    ? t('planned-trade.pick.back')
    : t('planned-trade.pick.back-to-review');
}

export async function returnToPickedPlan(
  plugin: JournalitPlugin,
  pick: PlanLinkPick
): Promise<void> {
  plugin.ensurePlanLinkPickService().clear();
  await plugin.openFile(pick.returnPath, false);
}

export async function completePlanLinkPick(
  plugin: JournalitPlugin,
  pick: PlanLinkPick,
  tradePath: string
): Promise<void> {
  const service = await plugin.serviceManager.getPlannedTradeService();
  const basename = tradePath
    .slice(tradePath.lastIndexOf('/') + 1)
    .replace(/\.md$/, '');
  if (service.getLinkedPlan(tradePath)) {
    notify(t('planned-trade.pick.already-linked', { trade: basename }));
    return;
  }
  try {
    await service.linkTrade(tradePath, pick.planPath);
  } catch (error) {
    console.error('[Journalit] Failed to link the picked trade:', error);
    notifyError(t('planned-trade.pick.link-failed'), error);
    return;
  }
  notify(t('planned-trade.notice.linked', { trade: basename }));
  await returnToPickedPlan(plugin, pick);
}

export async function addTradeForPickedPlan(
  plugin: JournalitPlugin,
  pick: PlanLinkPick
): Promise<void> {
  const service = await plugin.serviceManager.getPlannedTradeService();
  const plan = service.getPlan(pick.planPath);
  if (!plan) {
    plugin.ensurePlanLinkPickService().clear();
    notifyError(t('planned-trade.pick.plan-missing'));
    return;
  }
  plugin.ensurePlanLinkPickService().clear();
  await plugin.viewManager.openTradeFormView(planToTakenTradeFormData(plan));
}

export async function unlinkPlanTrade(
  plugin: JournalitPlugin,
  tradePath: string
): Promise<void> {
  try {
    await (
      await plugin.serviceManager.getPlannedTradeService()
    ).linkTrade(tradePath, null);
  } catch (error) {
    console.error('[Journalit] Failed to unlink the trade:', error);
    notifyError(t('planned-trade.notice.unlink-failed'), error);
  }
}
