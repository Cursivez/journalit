import type JournalitPlugin from '../main';
import { SETTINGS_TAB_IDS } from './types';
import { OPEN_PUBLIC_ALIAS_REQUEST } from './settingsOpenRequests';

export function openPublicAliasSettings(plugin: JournalitPlugin): void {
  plugin.app.saveLocalStorage(OPEN_PUBLIC_ALIAS_REQUEST, '1');
  plugin.openSettingsToTab(SETTINGS_TAB_IDS.PRIVACY);
}
