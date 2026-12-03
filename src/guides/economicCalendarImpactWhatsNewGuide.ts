import { t } from '../lang/helpers';
import { ECONOMIC_CALENDAR_VIEW_TYPE } from '../views/EconomicCalendarView';
import { GuideRegistry } from './GuideRegistry';
import {
  ECONOMIC_CALENDAR_IMPACT_MENU_OPENED_ACTION_ID,
  ECONOMIC_CALENDAR_IMPACT_TARGET_ID,
  ECONOMIC_CALENDAR_MAIN_GUIDE_ID,
  ECONOMIC_CALENDAR_WHATS_NEW_IMPACT_GUIDE_ID,
} from './economicCalendarGuideIds';

export function registerEconomicCalendarImpactWhatsNewGuide(
  guideRegistry: GuideRegistry
): void {
  guideRegistry.registerGuide({
    id: ECONOMIC_CALENDAR_WHATS_NEW_IMPACT_GUIDE_ID,
    viewType: ECONOMIC_CALENDAR_VIEW_TYPE,
    version: 1,
    autoShow: true,
    resolvedByView: true,
    priority: 105,
    replayGuideId: ECONOMIC_CALENDAR_MAIN_GUIDE_ID,
    initialStepId: 'impact',
    steps: [
      {
        id: 'impact',
        title: t('economicCalendar.guide.impact.title'),
        description: t('economicCalendar.guide.impact.description'),
        progression: 'manual',
        primaryLabel: t('onboarding.orientation.continue'),
        targetId: ECONOMIC_CALENDAR_IMPACT_TARGET_ID,
        requiredActionId: ECONOMIC_CALENDAR_IMPACT_MENU_OPENED_ACTION_ID,
        skipIfTargetMissing: false,
      },
    ],
  });
}
