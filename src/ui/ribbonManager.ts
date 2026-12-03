import type JournalitPlugin from '../main';
import { t } from '../lang/helpers';
import { notifyError } from '../utils/notify';

export class RibbonManager {
  private plugin: JournalitPlugin;

  constructor(plugin: JournalitPlugin) {
    this.plugin = plugin;
  }

  public registerRibbonIcons(): void {
    this.registerHomeRibbon();
  }

  private registerHomeRibbon(): void {
    this.plugin.addRibbonIcon(
      'circle-dot-dashed',
      t('ribbon.open-journalit'),
      async () => {
        try {
          await this.plugin.viewManager.openHomeView('overview');
        } catch (error) {
          console.error(
            '[Journalit] Failed to open home view from ribbon:',
            error
          );
          notifyError(t('notice.error.open-journalit'));
        }
      }
    );
  }
}
