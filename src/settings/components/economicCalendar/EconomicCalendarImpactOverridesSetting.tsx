import React, { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { getImpactLabel } from '../../../components/economicCalendar/EconomicCalendarEventRow';
import { useEventBus } from '../../../hooks/useEventBus';
import { t } from '../../../lang/helpers';
import { impactOverrideKey } from '../../../services/economicCalendar/impactOverrides';
import type {
  EconomicCalendarImpactOverride,
  EconomicCalendarSettings,
} from '../../types';

interface EconomicCalendarImpactOverridesSettingProps {
  getSettings: () => EconomicCalendarSettings;
  persist: () => Promise<void>;
}

export const EconomicCalendarImpactOverridesSetting: React.FC<
  EconomicCalendarImpactOverridesSettingProps
> = ({ getSettings, persist }) => {
  const [impactOverrides, setImpactOverrides] = useState<
    EconomicCalendarImpactOverride[]
  >(() => getSettings().impactOverrides);
  useEventBus('settings:changed', () => {
    setImpactOverrides(getSettings().impactOverrides);
  });

  const resetImpacts = async (
    keep: (override: EconomicCalendarImpactOverride) => boolean
  ): Promise<void> => {
    const current = getSettings();
    const next = current.impactOverrides.filter(keep);
    current.impactOverrides = next;
    setImpactOverrides(next);
    await persist();
  };

  return (
    <>
      <div className="setting-item">
        <div className="setting-item-info">
          <div className="setting-item-name">
            {t('settings.economic-calendar.impact-overrides')}
          </div>
          <div className="setting-item-description">
            {t('settings.economic-calendar.impact-overrides-desc')}
          </div>
        </div>
        {impactOverrides.length > 0 && (
          <div className="setting-item-control">
            <Button
              variant="secondary"
              size="small"
              onClick={() => void resetImpacts(() => false)}
            >
              {t('settings.economic-calendar.impact-overrides-reset-all')}
            </Button>
          </div>
        )}
      </div>
      {impactOverrides.length > 0 && (
        <ul className="journalit-settings-econ__overrides">
          {impactOverrides.map((override) => {
            const key = impactOverrideKey(override);
            return (
              <li key={key} className="journalit-settings-econ__override">
                <span className="journalit-econ-row__currency journalit-settings-econ__override-currency">
                  {override.currency}
                </span>
                <span className="journalit-settings-econ__override-name">
                  {override.event}
                </span>
                <span className="journalit-settings-econ__override-impact">
                  <span
                    className={`journalit-econ-impact journalit-econ-impact--${override.impact}`}
                    aria-hidden="true"
                  />
                  <span className="journalit-settings-econ__override-label">
                    {getImpactLabel(override.impact)}
                  </span>
                </span>
                <Button
                  variant="plain"
                  size="small"
                  aria-label={t(
                    'settings.economic-calendar.impact-overrides-reset-aria',
                    { event: override.event }
                  )}
                  onClick={() =>
                    void resetImpacts(
                      (candidate) => impactOverrideKey(candidate) !== key
                    )
                  }
                >
                  {t('settings.economic-calendar.impact-overrides-reset')}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};
