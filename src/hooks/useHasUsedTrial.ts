import { useCallback, useSyncExternalStore } from 'react';
import type JournalitPlugin from '../main';
import { paymentRecoveryStore } from '../services/backend/paymentRecoveryBanner';

export function useHasUsedTrial(plugin: JournalitPlugin): boolean {
  const subscribe = useCallback(
    (listener: () => void) => paymentRecoveryStore.subscribe(plugin, listener),
    [plugin]
  );
  const getSnapshot = useCallback(
    () => paymentRecoveryStore.hasUsedTrial(plugin),
    [plugin]
  );
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
