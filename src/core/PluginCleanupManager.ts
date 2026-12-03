import JournalitPlugin from '../main';
import { GlobalPasteManager } from '../utils/GlobalPasteManager';
import { resetPluginHookState } from '../hooks/usePlugin';
import { EventBus } from '../services/events/EventBus';
import { clearTokenManager } from '../services/backend/TokenManager';
import { cleanupBottomLeftNotificationHost } from '../components/notifications/BottomLeftNotificationHost';
import { cleanupTradeNoteProblemNotices } from '../services/agent/identity/tradeNoteProblemNotice';
import { teardownCalendarStyleFixes } from '../components/dashboard/utils/calendarStyles';

interface ElementWithEmpty {
  empty?: () => void;
}

export class PluginCleanupManager {
  private plugin: JournalitPlugin;

  constructor(plugin: JournalitPlugin) {
    this.plugin = plugin;
  }

  async cleanup(): Promise<void> {
    if (this.plugin.serviceManager) {
      try {
        await this.plugin.serviceManager.shutdownAgentRelaySessionService();
      } catch {
        // intentional
      }
    }

    this.plugin.graphLinkService?.destroy();
    this.plugin.dayTradeFieldsService?.destroy();
    this.plugin.externalTradeEditWatcher?.destroy();
    this.plugin.tradeSyncCoordinator?.destroy();
    this.plugin.tradeSyncCoordinator = null;
    this.plugin.tradeOperationSyncToast?.cleanup();
    this.plugin.tradeOperationSyncToast = null;
    this.plugin.demoSessionService?.cleanup();

    if (this.plugin.uiStateManager) {
      try {
        await this.plugin.uiStateManager.flush();
      } catch (error) {
        console.error('Error flushing UI state on unload:', error);
      }
    }

    if (this.plugin.settingsManager) {
      try {
        await this.plugin.settingsManager.getDebouncedSave().flush();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (!message.includes('cancelled')) {
          console.error(
            'Error flushing settings manager debounced save on unload:',
            error
          );
        }
      }
    }

    if (this.plugin.viewGuideService) {
      try {
        await this.plugin.viewGuideService.destroy();
      } catch (error) {
        console.error(
          'Error tearing down view guide service on unload:',
          error
        );
      } finally {
        this.plugin.viewGuideService = null;
        this.plugin.guideRegistry = null;
      }
    }

    window.__obsidianStartTime = undefined;

    
    try {
      this.plugin.viewManager?.cleanupViews();
    } catch (e) {
      console.error('Error cleaning up view manager state:', e);
    }

    try {
      if (this.plugin.processorManager) {
        this.plugin.processorManager.cleanupProcessors();
      } else {
        if (this.plugin.tradeNoteProcessor) {
          this.plugin.tradeNoteProcessor.cleanup();
        }
      }
    } catch (e) {
      console.error('Error cleaning up processors:', e);
    }

    this.plugin.tradeNoteProcessor = null;

    try {
      GlobalPasteManager.getInstance().cleanup();
    } catch (e) {
      console.error('Error cleaning up GlobalPasteManager:', e);
    }

    const cleanupSelectors = [
      '.journalit-trade-view',
      '.journalit-trade-note-wrapper',
      '.journalit-drc-view',
      '.journalit-drc-note-wrapper',
      '.weekly-review-wrapper',
      '.journalit-weekly-review-view',
      '.weekly-review',
    ];

    cleanupSelectors.forEach((selector) => {
      try {
        const elements = window.activeDocument.querySelectorAll(selector);

        elements.forEach((el) => {
          try {
            if (
              selector === '.weekly-review' &&
              typeof (el as ElementWithEmpty).empty === 'function'
            ) {
              (el as ElementWithEmpty).empty?.();
            }
            el.remove();
          } catch (err) {
            console.error(`Error removing element ${selector}:`, err);
          }
        });
      } catch (err) {
        console.error(`Error processing selector ${selector}:`, err);
      }
    });

    resetPluginHookState();
    JournalitPlugin.instance = null;

    if (this.plugin.serviceManager) {
      await this.plugin.serviceManager.cleanupServices();
    } else {
      this.plugin.backendIntegrationService?.cleanup();

      for (const serviceKey of [
        'tradeService',
        'setupService',
        'drcService',
        'weeklyReviewService',
        'monthlyReviewService',
        'optionsService',
        'customFieldsService',
        'customReviewFieldsService',
        'reviewContextInheritanceService',
      ]) {
        Reflect.set(this.plugin, serviceKey, null);
      }
      this.plugin.backendIntegrationService = null;
    }

    this.plugin.backendIntegrationService = null;

    this.plugin.tradeOperationResultService?.destroy();
    this.plugin.tradeOperationResultService = null;

    this.plugin.planLinkPickService?.destroy();
    this.plugin.planLinkPickService = null;

    clearTokenManager(this.plugin);

    if (this.plugin.reviewDataCache) {
      this.plugin.reviewDataCache.destroy();
      this.plugin.reviewDataCache = null;
    }

    this.plugin.onboardingManager?.destroy();

    try {
      EventBus.resetInstance();
    } catch (e) {
      console.error('Error cleaning up EventBus:', e);
    }

    this.plugin.announcementService?.cleanup();
    this.plugin.announcementService = null;
    if (this.plugin.updateNotificationService) {
      this.plugin.updateNotificationService.cleanup();
      this.plugin.updateNotificationService = null;
    }
    cleanupTradeNoteProblemNotices();
    cleanupBottomLeftNotificationHost();

    teardownCalendarStyleFixes();
  }
}
