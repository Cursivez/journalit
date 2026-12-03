import type { PersistedGuideState } from './types';
import {
  ECONOMIC_CALENDAR_MAIN_GUIDE_ID,
  ECONOMIC_CALENDAR_MAIN_GUIDE_TEACHES_IMPACT_SINCE,
  ECONOMIC_CALENDAR_WHATS_NEW_IMPACT_GUIDE_ID,
} from './economicCalendarGuideIds';

const isFinished = (state: PersistedGuideState | null): boolean =>
  state?.status === 'completed' || state?.status === 'skipped';

export function isEconomicCalendarImpactWhatsNewDue(
  getPersistedState: (guideId: string) => PersistedGuideState | null
): boolean {
  const mainState = getPersistedState(ECONOMIC_CALENDAR_MAIN_GUIDE_ID);
  return (
    mainState !== null &&
    isFinished(mainState) &&
    mainState.guideVersion <
      ECONOMIC_CALENDAR_MAIN_GUIDE_TEACHES_IMPACT_SINCE &&
    !isFinished(getPersistedState(ECONOMIC_CALENDAR_WHATS_NEW_IMPACT_GUIDE_ID))
  );
}

export function resolveEconomicCalendarGuideId({
  settled,
  hasImpactTarget,
  getPersistedState,
}: {
  settled: boolean;
  hasImpactTarget: boolean;
  getPersistedState: ((guideId: string) => PersistedGuideState | null) | null;
}): string | null {
  if (!settled) return null;
  if (
    hasImpactTarget &&
    getPersistedState &&
    isEconomicCalendarImpactWhatsNewDue(getPersistedState)
  ) {
    return ECONOMIC_CALENDAR_WHATS_NEW_IMPACT_GUIDE_ID;
  }
  return ECONOMIC_CALENDAR_MAIN_GUIDE_ID;
}
