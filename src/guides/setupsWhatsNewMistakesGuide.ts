import { SETUPS_VIEW_TYPE } from '../views/SetupsView';
import { t } from '../lang/helpers';
import { GuideRegistry } from './GuideRegistry';
import type { PersistedGuideState } from './types';
import {
  SETUPS_MAIN_GUIDE_ID,
  SETUPS_MAIN_GUIDE_SWITCHER_VERSION,
  SETUPS_SWITCHER_TARGET_ID,
  SETUPS_WHATS_NEW_MISTAKES_GUIDE_ID,
} from './setupsGuideIds';

export const isSetupsMistakesWhatsNewEligible = (
  mainGuideState: PersistedGuideState | null
): boolean =>
  (mainGuideState?.status === 'completed' ||
    mainGuideState?.status === 'skipped') &&
  mainGuideState.guideVersion < SETUPS_MAIN_GUIDE_SWITCHER_VERSION;

export function registerSetupsWhatsNewMistakesGuide(
  guideRegistry: GuideRegistry
): void {
  guideRegistry.registerGuide({
    id: SETUPS_WHATS_NEW_MISTAKES_GUIDE_ID,
    viewType: SETUPS_VIEW_TYPE,
    version: 1,
    autoShow: true,
    priority: 105,
    replayGuideId: SETUPS_MAIN_GUIDE_ID,
    initialStepId: 'switcher',
    steps: [
      {
        id: 'switcher',
        title: t('setups.guide.whats-new.mistakes.switcher.title'),
        description: t('setups.guide.whats-new.mistakes.switcher.description'),
        progression: 'manual',
        targetId: SETUPS_SWITCHER_TARGET_ID,
      },
      {
        id: 'mistakes',
        title: t('setups.guide.whats-new.mistakes.page.title'),
        description: t('setups.guide.whats-new.mistakes.page.description'),
        progression: 'manual',
        placement: 'center',
      },
    ],
  });
}
