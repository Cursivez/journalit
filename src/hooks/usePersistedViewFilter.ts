import { useCallback, useSyncExternalStore } from 'react';
import { eventBus } from '../services/events/EventBus';
import type { UIState, UIStateManager } from '../settings/UIStateManager';

type ViewFiltersEvent = 'mistakes:filters-changed' | 'setups:filters-changed';

export function writeViewFilters(
  uiStateManager: UIStateManager,
  event: ViewFiltersEvent,
  updates: Partial<UIState>
): void {
  void uiStateManager.updateState(updates);
  eventBus.publish(event);
}

export function usePersistedViewFilter<T>(
  uiStateManager: UIStateManager,
  event: ViewFiltersEvent,
  select: (state: UIState) => T
): T {
  const subscribe = useCallback(
    (onChange: () => void) => eventBus.subscribe(event, () => onChange()),
    [event]
  );
  return useSyncExternalStore(subscribe, () =>
    select(uiStateManager.getState())
  );
}
