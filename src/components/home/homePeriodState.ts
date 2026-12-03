import type JournalitPlugin from '../../main';
import {
  type HomePeriodSelection,
  homePeriodUIState,
} from '../../settings/homePeriod';
import { eventBus } from '../../services/events/EventBus';

export function requestHomePeriod(
  plugin: Pick<JournalitPlugin, 'uiStateManager'>,
  selection: HomePeriodSelection
): void {
  void plugin.uiStateManager.updateState(homePeriodUIState(selection));
  eventBus.publish('home:period-requested');
}
