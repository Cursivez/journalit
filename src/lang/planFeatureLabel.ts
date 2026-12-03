import { getCurrentLanguage, t } from './helpers';
import catalog from './plan-feature-catalog.json';

type Catalog = typeof catalog.features;
export type PlanFeatureId = {
  [Id in keyof Catalog]: Catalog[Id] extends { pluginTranslationKey: string }
    ? Id
    : never;
}[keyof Catalog];

export function planFeatureLabel(id: PlanFeatureId): string {
  return getCurrentLanguage() === 'en'
    ? catalog.features[id].defaultLabel
    : t(`plan-feature.${id}`);
}
