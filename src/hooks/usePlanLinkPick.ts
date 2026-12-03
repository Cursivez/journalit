import { useSyncExternalStore } from 'react';
import type JournalitPlugin from '../main';
import type { PlanLinkPick } from '../services/plannedTrade/PlanLinkPickService';

export function usePlanLinkPick(plugin: JournalitPlugin): PlanLinkPick | null {
  const service = plugin.ensurePlanLinkPickService();
  return useSyncExternalStore(
    service.subscribe,
    service.getSnapshot,
    service.getSnapshot
  );
}
