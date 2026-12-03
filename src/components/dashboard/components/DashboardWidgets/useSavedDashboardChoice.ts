import { useCallback, useState } from 'react';
import { usePlugin } from '../../../../hooks/usePlugin';
import { t } from '../../../../lang/helpers';
import type { DashboardSettings } from '../../../../settings/types';
import { notifyError } from '../../../../utils/notify';

export function useSavedDashboardChoice<T>(
  read: (dashboard: DashboardSettings) => T | undefined,
  write: (dashboard: DashboardSettings, value: T) => void,
  fallback: T,
  description: string
): readonly [T, (value: T) => void] {
  const plugin = usePlugin();
  const [value, setValue] = useState<T>(() => {
    const dashboard = plugin?.settings.dashboard;
    return (dashboard ? read(dashboard) : undefined) ?? fallback;
  });

  const choose = useCallback(
    (next: T) => {
      setValue(next);
      const dashboard = plugin?.settings.dashboard;
      if (!plugin || !dashboard) return;

      write(dashboard, next);
      plugin.saveSettings().catch((error: unknown) => {
        console.error(`Failed to save ${description}:`, error);
        notifyError(t('notice.error.save-settings'), error);
      });
    },
    [description, plugin, write]
  );

  return [value, choose];
}
