import { logger } from '../utils/logger';
import {
  DemoSyncGate,
  SampleJournalNetworkBlockedError,
} from '../demo/DemoSyncGate';


import { MarkdownView, TFile } from 'obsidian';
import JournalitPlugin from '../main';
import { setupPluginHook } from '../hooks/usePlugin';
import { t } from '../lang/helpers';
import { CANONICAL_EXECUTION_MIGRATION_VERSION } from '../services/trade/core/TradeFrontmatterCodec';
import { TRADE_REVIEW_MARKDOWN_MIGRATION_VERSION } from '../services/trade/core/TradeReviewMarkdownCodec';
import { GraphLinkService } from '../services/graph/GraphLinkService';
import { DayTradeFieldsService } from '../services/drc/DayTradeFieldsService';
import { ExternalTradeEditWatcher } from '../services/trade/ExternalTradeEditWatcher';
import {
  migrateTradeReviewQuestionStorage,
  TRADE_REVIEW_QUESTION_STORAGE_VERSION,
} from '../services/reviews/tradeReviewQuestionStorageMigration';
import { TRADE_REVIEW_LAYOUT_MIGRATION_VERSION } from '../services/trade/LegacyTradeReviewMigration';



const PERSISTENT_CACHE_VERSION = '2026-10-memory-only-indexes-v1';
const OLD_DERIVED_STORAGE_CLEANUP_VERSION = '2026-06-plugin-storage-v3';
const LEGACY_DERIVED_STORAGE_FOLDERS = [
  '.journalit/cache',
  '.journalit/indexes',
  
  
  '.journalit/migrations',
  '.journalit/oldcache',
];
import { scheduleSequence } from '../utils/deferredExecution';
import { GlobalPasteManager } from '../utils/GlobalPasteManager';
import { CommandRegistry } from '../commands/commandRegistry';
import { RibbonManager } from '../ui/ribbonManager';
import { OnboardingManager } from '../onboarding/onboardingManager';

import { imageService } from '../services/image/ImageService';
import { AccountMergeService } from '../services/accountMerge/AccountMergeService';
import { RecentItem } from '../settings/types';
import { NavigationManager } from '../navigation/NavigationManager';
import { UpdateNotificationService } from '../services/UpdateNotificationService';
import { ReviewDataCache } from '../services/reviewV2/ReviewDataCache';
import { TradeDataChangeFeed } from '../services/trade/core/TradeDataChangeFeed';
import { EventBus, eventBus } from '../services/events/EventBus';
import { startDefaultAccentBodyClass } from '../services/appearance/defaultAccent';
import { startSessionPhaseBodyAttribute } from '../services/sessionMode/sessionPhaseBodyAttribute';
import { ONBOARDING_VIEW_TYPE } from '../views/OnboardingView';
import { TEMPLATE_BUILDER_VIEW_TYPE } from '../views/TemplateBuilderView';
import { SETUPS_VIEW_TYPE } from '../views/SetupsView';
import { MISTAKES_VIEW_ICON, MISTAKES_VIEW_TYPE } from '../views/MistakesView';
import { GuideRegistry } from '../guides/GuideRegistry';
import { registerHomeMainGuide } from '../guides/homeMainGuide';
import { registerHomeCustomizeGuide } from '../guides/homeCustomizeGuide';
import { registerDashboardCustomizeGuide } from '../guides/dashboardCustomizeGuide';
import { registerAccountDashboardSettingsGuide } from '../guides/accountDashboardSettingsGuide';
import { registerSetupsDetailGuide } from '../guides/setupsDetailGuide';
import { registerSetupsCompareGuide } from '../guides/setupsCompareGuide';
import { registerHomeWhatsNewDashboardToggleGuide } from '../guides/homeWhatsNewDashboardToggleGuide';
import { registerTradeLogEmptyGuide } from '../guides/tradeLogEmptyGuide';
import { isServiceCleanupCancellation } from '../services/ServiceManager';
import { registerTradeLogImageGalleryEmptyGuide } from '../guides/tradeLogImageGalleryEmptyGuide';
import { registerTradeLogMainGuide } from '../guides/tradeLogMainGuide';
import { registerTradeLogWhatsNewImageGalleryGuide } from '../guides/tradeLogWhatsNewImageGalleryGuide';
import { registerFilterMenuWhatsNewGuides } from '../guides/filterMenuWhatsNewGuide';
import { registerDashboardEmptyGuide } from '../guides/dashboardEmptyGuide';
import { registerDashboardMainGuide } from '../guides/dashboardMainGuide';
import { registerLayoutBuilderMainGuide } from '../guides/layoutBuilderMainGuide';
import { registerLayoutBuilderWhatsNewInsertWidgetGuide } from '../guides/layoutBuilderWhatsNewInsertWidgetGuide';
import { registerAccountDashboardEmptyGuide } from '../guides/accountDashboardEmptyGuide';
import { registerAccountDashboardMainGuide } from '../guides/accountDashboardMainGuide';
import { registerAccountDashboardWhatsNewPropChallengesGuide } from '../guides/accountDashboardWhatsNewPropChallengesGuide';
import { registerAccountPageWhatsNewCockpitGuide } from '../guides/accountPageWhatsNewCockpitGuide';
import { registerAccountPageEmptyGuide } from '../guides/accountPageEmptyGuide';
import { registerAccountPageMainGuide } from '../guides/accountPageMainGuide';
import { registerSetupsMainGuide } from '../guides/setupsMainGuide';
import { registerSetupsWhatsNewMistakesGuide } from '../guides/setupsWhatsNewMistakesGuide';
import { registerMistakesMainGuide } from '../guides/mistakesMainGuide';
import { registerEconomicCalendarMainGuide } from '../guides/economicCalendarMainGuide';
import { registerEconomicCalendarImpactWhatsNewGuide } from '../guides/economicCalendarImpactWhatsNewGuide';
import { registerReviewHeaderGuide } from '../guides/reviewHeaderGuide';
import type { OnboardingStatus } from '../services/onboarding/types';

export const isOnboardingGuideGateOpen = (
  status: OnboardingStatus | undefined
): boolean => status === 'completed' || status === 'skipped';
import { registerSessionModeGuides } from '../guides/sessionModeGuides';
import { ViewGuideService } from '../guides/ViewGuideService';
import { evaluateLegacyChallengeOnboarding } from '../services/accountMerge/LegacyChallengeOnboarding';
import {
  getJournalitCachePath,
  getJournalitIndexesPath,
} from '../services/base/pluginStoragePaths';
import { DemoSessionService } from '../demo/DemoSessionService';
import { DemoManifestStore } from '../demo/DemoManifest';
import { notifyError } from '../utils/notify';


interface JournalitPluginInternal extends JournalitPlugin {
  lastFileOpenTime?: number;
}


export class PluginInitializer {
  private plugin: JournalitPlugin;
  private startupTradeMigrations: Promise<void> = Promise.resolve();
  private realContextBackgroundQueue: Promise<void> = Promise.resolve();
  private realContextNetworkTasksStarted = false;

  
  private unloaded = false;
  private loadedAfterAppStart = false;

  constructor(plugin: JournalitPlugin) {
    this.plugin = plugin;
  }

  waitForStartupTradeMigrations(): Promise<void> {
    return this.startupTradeMigrations;
  }

  initializeRealContextBackgroundServices(
    resumeFromSample = false
  ): Promise<void> {
    const operation = this.realContextBackgroundQueue.then(() =>
      this.initializeRealContextBackgroundServicesInternal(resumeFromSample)
    );
    this.realContextBackgroundQueue = operation.catch(() => undefined);
    return operation;
  }

  waitForRealContextBackgroundServices(): Promise<void> {
    return this.realContextBackgroundQueue;
  }

  
  async initialize(): Promise<void> {
    
    const startTime = Date.now();
    
    
    
    this.loadedAfterAppStart = this.plugin.app.workspace.layoutReady;
    window.__obsidianStartTime = startTime;

    this.plugin.register(() => {
      this.unloaded = true;
    });

    
    
    
    
    
    
    
    const startupDemoManifest = new DemoManifestStore(this.plugin).load();
    
    startupDemoManifest.catch(() => undefined);

    
    await this.initializeCriticalPath();

    
    await this.initializeCoreServices();

    
    
    await this.registerEarlyViews();

    
    
    await this.plugin.demoSessionService?.initialize(startupDemoManifest);
    
    await this.initializeCanonicalProjectionMigration();

    
    await this.setupEssentialUI();

    
    await this.registerCoreFunctionality();

    
    
    
    this.plugin.onboardingManager = new OnboardingManager(this.plugin);

    this.plugin.app.workspace.onLayoutReady(() => {
      void this.plugin.serviceManager
        .getAgentAccessSessionService()
        .then(() => this.plugin.serviceManager.getAgentRelaySessionService())
        .then((relayService) => relayService.start())
        .catch(() => undefined);
      void this.plugin.viewManager.migrateLegacyDashboardLeaves();
      this.plugin.viewManager.closeRetiredReleaseNotesLeaves();
      void this.plugin.viewManager.restorePlaceholderLeaves();
      void this.initializeNonCriticalComponents();

      if (this.plugin.demoSessionService?.isActive()) {
        void this.plugin.viewManager.openHomeView();
        void this.plugin.onboardingManager.ensureCompletionWatcher();
      } else {
        this.scheduleStartupOnboarding();
      }
    });

    this.plugin.registerEvent(
      this.plugin.app.workspace.on('layout-change', () => {
        void this.plugin.viewManager.migrateLegacyDashboardLeaves();
      })
    );
  }

  
  private async initializeCriticalPath(): Promise<void> {
    
    
    setupPluginHook(this.plugin);

    
    imageService.setApp(this.plugin.app);
    JournalitPlugin.instance = this.plugin;

    
    this.plugin.settings = await this.plugin.settingsManager.loadSettings();

    
    
    startDefaultAccentBodyClass(this.plugin);

    
    await this.plugin.uiStateManager.loadState();

    
    const { initializeTokenManager } =
      await import('../services/backend/TokenManager');
    initializeTokenManager(this.plugin);

    
    
    try {
      const { BackendSecretStorage } =
        await import('../services/backend/BackendSecretStorage');
      await BackendSecretStorage.migrateLegacySettings(this.plugin);
    } catch (error) {
      console.error('[Journalit] Failed to restore backend auth token:', error);
      notifyError(t('notice.error.restore-auth'));
      
    }

    const { initializeTradeProjectionAckQueue } =
      await import('../services/tradeSync/TradeProjectionAckQueue');
    initializeTradeProjectionAckQueue(this.plugin);

    
    const uiState = this.plugin.uiStateManager.getState();
    this.plugin.recentItems = [...(uiState.recentItems || [])];

    eventBus.publish('recent-items:changed', {
      recentItems: this.plugin.recentItems.map((item) => ({
        path: item.path || item.viewType || '',
        timestamp: new Date(item.openedAt).getTime(),
        type: item.type,
      })),
    });

    
    await this.cleanupOldFiles();
    await this.cleanupOldDerivedStorageIfNeeded();
    await this.resetPersistentCachesIfNeeded();

    
    (this.plugin as JournalitPluginInternal).lastFileOpenTime = Date.now();

    
    const [{ ServiceManager }, { ProcessorManager }, { ViewManager }] =
      await Promise.all([
        import('../services/ServiceManager'),
        import('../components/ProcessorManager'),
        import('../views/ViewManager'),
      ]);

    this.plugin.serviceManager = ServiceManager.getInstance(
      this.plugin.app,
      this.plugin
    );
    this.plugin.processorManager = ProcessorManager.getInstance(
      this.plugin.app,
      this.plugin
    );
    this.plugin.viewManager = ViewManager.getInstance(this.plugin);

    
    
    this.plugin.eventBus = EventBus.getInstance();

    
    
    this.plugin.processorManager.getWidgetCodeblockProcessor();

    
    this.plugin.navigationManager = new NavigationManager(
      this.plugin,
      this.plugin.viewManager
    );

    
    this.plugin.guideRegistry = new GuideRegistry();
    registerHomeMainGuide(this.plugin.guideRegistry);
    registerHomeCustomizeGuide(this.plugin.guideRegistry);
    registerHomeWhatsNewDashboardToggleGuide(this.plugin.guideRegistry);
    registerTradeLogEmptyGuide(this.plugin.guideRegistry);
    registerTradeLogImageGalleryEmptyGuide(this.plugin.guideRegistry);
    registerTradeLogWhatsNewImageGalleryGuide(this.plugin.guideRegistry);
    registerTradeLogMainGuide(this.plugin.guideRegistry);
    registerDashboardEmptyGuide(this.plugin.guideRegistry);
    registerDashboardMainGuide(this.plugin.guideRegistry);
    registerDashboardCustomizeGuide(this.plugin.guideRegistry);
    registerFilterMenuWhatsNewGuides(this.plugin.guideRegistry);
    registerLayoutBuilderMainGuide(this.plugin.guideRegistry);
    registerLayoutBuilderWhatsNewInsertWidgetGuide(this.plugin.guideRegistry);
    registerAccountDashboardEmptyGuide(this.plugin.guideRegistry);
    registerAccountDashboardWhatsNewPropChallengesGuide(
      this.plugin.guideRegistry
    );
    registerAccountDashboardMainGuide(this.plugin.guideRegistry);
    registerAccountDashboardSettingsGuide(this.plugin.guideRegistry);
    registerAccountPageEmptyGuide(this.plugin.guideRegistry);
    registerAccountPageMainGuide(this.plugin.guideRegistry);
    registerAccountPageWhatsNewCockpitGuide(this.plugin.guideRegistry);
    registerSetupsMainGuide(this.plugin.guideRegistry);
    registerSetupsDetailGuide(this.plugin.guideRegistry);
    registerSetupsCompareGuide(this.plugin.guideRegistry);
    registerSetupsWhatsNewMistakesGuide(this.plugin.guideRegistry);
    registerMistakesMainGuide(this.plugin.guideRegistry);
    registerEconomicCalendarMainGuide(this.plugin.guideRegistry);
    registerEconomicCalendarImpactWhatsNewGuide(this.plugin.guideRegistry);
    registerReviewHeaderGuide(this.plugin.guideRegistry);
    registerSessionModeGuides(this.plugin.guideRegistry);

    this.plugin.viewGuideService = new ViewGuideService(this.plugin);
    
    
    
    this.plugin.viewGuideService.setAutoShowGate(() => {
      const onboarding =
        this.plugin.serviceManager.getInitializedOnboardingService();
      if (!onboarding) return false;
      
      
      return (
        isOnboardingGuideGateOpen(onboarding.getState().status) ||
        this.plugin.settingsManager.isSampleContextActive()
      );
    });
    await this.plugin.viewGuideService.initialize();
  }

  
  private async initializeCoreServices(): Promise<void> {
    await this.plugin.serviceManager.initializeCoreServices();

    
    this.plugin.tradeService = this.plugin.serviceManager.getTradeService();
    this.plugin.customFieldsService =
      this.plugin.serviceManager.getCustomFieldsService();
    this.plugin.customReviewFieldsService =
      this.plugin.serviceManager.getCustomReviewFieldsService();
    this.plugin.reviewContextInheritanceService =
      this.plugin.serviceManager.getReviewContextInheritanceService();
    this.plugin.optionsService =
      this.plugin.serviceManager.getOptionsServiceSync();

    this.plugin.graphLinkService = new GraphLinkService(this.plugin);
    this.plugin.graphLinkService.initialize();

    this.plugin.dayTradeFieldsService = new DayTradeFieldsService(this.plugin);
    this.plugin.dayTradeFieldsService.initialize();
    this.plugin.externalTradeEditWatcher = new ExternalTradeEditWatcher(
      this.plugin
    );
    this.plugin.externalTradeEditWatcher.initialize();

    
    
    this.plugin.reviewDataCache = new ReviewDataCache(
      this.plugin.app,
      this.plugin
    );

    this.plugin.demoSessionService = new DemoSessionService(this.plugin);
    this.plugin.demoSessionService.initializePopout();

    
    
    
    const tradeService = this.plugin.tradeService;
    
    const whenIndexesCurrent = () => tradeService.whenIndexesCurrent();
    new TradeDataChangeFeed(
      this.plugin.app,
      'trades',
      (path, frontmatter) => tradeService.feedsTradeData(path, frontmatter),
      whenIndexesCurrent
    ).startWhenReady(this.plugin, tradeService.waitForTradeDataReady());
    new TradeDataChangeFeed(
      this.plugin.app,
      'missedTrades',
      (path, frontmatter) =>
        tradeService.feedsMissedTradeData(path, frontmatter),
      whenIndexesCurrent
    ).startWhenReady(this.plugin, tradeService.waitForTradeDataReady());

    
    
    
    this.startupTradeMigrations = this.plugin.tradeService
      .waitForTradeDataReady()
      .then(async () => {
        await this.runStopLossFrontmatterMigration();
        await this.plugin.tradeService.getTradeData({ fresh: true });
        await this.runCanonicalExecutionMigrationIfNeeded();
        await this.runTradeReviewMigrations();
      })
      .catch((err) => {
        console.error('[Journalit] Failed to pre-warm trade cache:', err);
      });

    void this.startupTradeMigrations
      .then(async () => {
        if (!this.plugin.settings.agentAccess.enabled) return;
        (
          await this.plugin.serviceManager.getAgentTradeIdentityService()
        ).start();
      })
      .catch((error: unknown) => {
        if (!isServiceCleanupCancellation(error)) {
          console.error(
            '[Journalit] Could not start the agent trade list:',
            error
          );
        }
      });

    
    const { InstrumentSpecService } =
      await import('../services/InstrumentSpecService');
    this.plugin.specService = new InstrumentSpecService(this.plugin);
    try {
      this.plugin.specService.loadMappings();
      logger.debug('[Journalit] InstrumentSpecService initialized');
    } catch (error) {
      console.error(
        '[Journalit] Failed to load symbol mappings from settings, continuing with empty mappings:',
        error
      );
    }

    
    this.plugin.updateNotificationService = new UpdateNotificationService(
      this.plugin
    );
    this.plugin.updateNotificationService.startPeriodicAvailabilityChecks();

    const { AnnouncementService } =
      await import('../services/announcements/AnnouncementService');
    this.plugin.announcementService = new AnnouncementService(this.plugin);
  }

  private async initializeCanonicalProjectionMigration(): Promise<void> {
    const { CanonicalProjectionMigrationService } =
      await import('../services/tradeSync/CanonicalProjectionMigrationService');
    this.plugin.canonicalProjectionMigrationService =
      new CanonicalProjectionMigrationService(this.plugin);
    await this.plugin.canonicalProjectionMigrationService.run();
  }

  private async registerEarlyViews(): Promise<void> {
    try {
      await Promise.all([
        this.plugin.viewManager.registerHomeView(),
        this.plugin.viewManager.registerNavigationView(),
      ]);
    } catch (error) {
      console.error(
        '[Journalit] Failed to register restoration-critical views early:',
        error
      );
      
    }
  }

  private async runCanonicalExecutionMigrationIfNeeded(): Promise<void> {
    if (
      this.plugin.settings.trade.canonicalExecutionMigrationVersion ===
      CANONICAL_EXECUTION_MIGRATION_VERSION
    ) {
      return;
    }

    const result =
      await this.plugin.tradeService.migrateLegacyExecutionFields();
    if (result.failed > 0) {
      console.warn(
        `[Journalit] Legacy execution migration completed with ${result.failed} failures`,
        result.errors
      );
    }
    if (result.migrated > 0) {
      logger.info(
        `[Journalit] Backfilled canonical execution data for ${result.migrated} trade notes`
      );
    }
  }

  private async runStopLossFrontmatterMigration(): Promise<void> {
    let result: { migrated: number; failed: number };
    try {
      result =
        await this.plugin.tradeService.migrateScalarStopLossFrontmatter();
    } catch (error) {
      
      console.error('[Journalit] Stop loss migration failed:', error);
      return;
    }
    if (result.failed > 0) {
      console.warn(
        `[Journalit] Stop loss migration completed with ${result.failed} failures`
      );
    }
    if (result.migrated > 0) {
      logger.info(
        `[Journalit] Migrated stop loss to stop loss lists on ${result.migrated} trade notes`
      );
    }
  }

  private async runTradeReviewMigrations(): Promise<void> {
    const markdownMigrationComplete =
      await this.runTradeReviewMarkdownMigration();
    if (!markdownMigrationComplete) return;
    await this.runTradeReviewLayoutMigration();
    await this.runTradeReviewQuestionStorageMigration();
  }

  private async runTradeReviewQuestionStorageMigration(): Promise<void> {
    const tradeSettings = this.plugin.settings.trade;
    if (
      tradeSettings.tradeReviewQuestionStorageVersion ===
      TRADE_REVIEW_QUESTION_STORAGE_VERSION
    ) {
      return;
    }

    const result = await migrateTradeReviewQuestionStorage(this.plugin.app);
    if (result.skippedBlocks > 0) {
      console.warn(
        `[Journalit] Kept ${result.skippedBlocks} trade review question blocks in their saved format`
      );
    }
    if (result.migratedNotes > 0) {
      logger.info(
        `[Journalit] Rewrote trade review questions as readable lists in ${result.migratedNotes} notes`
      );
    }
    if (result.failed > 0) {
      console.warn(
        `[Journalit] Trade review question migration completed with ${result.failed} failures`
      );
      return;
    }
    tradeSettings.tradeReviewQuestionStorageVersion =
      TRADE_REVIEW_QUESTION_STORAGE_VERSION;
    await this.plugin.saveSettings();
  }

  private async runTradeReviewMarkdownMigration(): Promise<boolean> {
    if (
      this.plugin.settings.trade.tradeReviewMarkdownMigrationVersion ===
      TRADE_REVIEW_MARKDOWN_MIGRATION_VERSION
    ) {
      return true;
    }

    const result =
      await this.plugin.tradeService.migrateTradeReviewFrontmatterToMarkdown();
    if (result.failed > 0) {
      console.warn(
        `[Journalit] Trade review markdown migration completed with ${result.failed} failures`
      );
    }
    if (result.migrated > 0) {
      logger.info(
        `[Journalit] Migrated ${result.migrated} trade review frontmatter entries to markdown`
      );
    }
    return (
      this.plugin.settings.trade.tradeReviewMarkdownMigrationVersion ===
      TRADE_REVIEW_MARKDOWN_MIGRATION_VERSION
    );
  }

  private async runTradeReviewLayoutMigration(): Promise<void> {
    if (
      this.plugin.settings.trade.tradeReviewLayoutMigrationVersion ===
      TRADE_REVIEW_LAYOUT_MIGRATION_VERSION
    ) {
      return;
    }

    const result = await this.plugin.tradeService.migrateTradeReviewLayout();
    if (result.failed > 0) {
      console.warn(
        `[Journalit] Trade review layout migration completed with ${result.failed} failures`
      );
    }
    if (result.conflicts > 0) {
      console.warn(
        `[Journalit] Trade review layout migration skipped ${result.conflicts} conflicting review blocks`
      );
    }
    if (
      result.repairedTrades > 0 ||
      result.migratedDrcs > 0 ||
      result.templateMigrated
    ) {
      logger.info(
        `[Journalit] Repaired ${result.repairedTrades} migrated trade reviews and ${result.migratedDrcs} historical DRCs`
      );
    }
  }

  
  private async setupEssentialUI(): Promise<void> {
    const { JournalitSettingsTab } =
      await import('../settings/JournalitSettingsTab');

    
    await Promise.resolve();
    
    const settingsTab = new JournalitSettingsTab(this.plugin.app, this.plugin);
    this.plugin.settingsTab = settingsTab;
    this.plugin.addSettingTab(settingsTab);

    
    this.setupEventHandlers();
  }

  
  private setupEventHandlers(): void {
    this.plugin.viewManager.registerEntityMarkdownOpenInterceptor();

    
    this.plugin.registerEvent(
      this.plugin.app.workspace.on('file-open', (file) => {
        
        (this.plugin as JournalitPluginInternal).lastFileOpenTime = Date.now();

        
        if (file) {
          const recentItem: RecentItem = {
            type: 'file',
            title: file.basename,
            path: file.path,
            icon: 'file-text',
            openedAt: new Date().toISOString(),
          };
          void this.plugin.navigationManager.addRecentItem(recentItem);
        }

        if (file instanceof TFile) {
          window.setTimeout(() => {
            const markdownView =
              this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
            void this.plugin.viewManager.maybeOpenEntityMarkdownAsView(
              markdownView?.leaf ?? null
            );
          }, 0);
        }
      })
    );

    this.plugin.registerEvent(
      this.plugin.app.workspace.on('file-menu', (menu, file, _source, leaf) => {
        if (!(file instanceof TFile) || !(leaf?.view instanceof MarkdownView)) {
          return;
        }
        const frontmatter =
          this.plugin.app.metadataCache.getFileCache(file)?.frontmatter;
        if (frontmatter?.['journalit-setup'] === true) {
          menu.addItem((item) => {
            item
              .setTitle(t('setups.view.open-as-setup'))
              .setIcon('flask-conical')
              .setSection('pane')
              .onClick(() => {
                void this.plugin.viewManager.openSetupFileAsSetupsView(
                  file,
                  leaf
                );
              });
          });
        } else if (frontmatter?.['journalit-mistake'] === true) {
          menu.addItem((item) => {
            item
              .setTitle(t('mistakes.view.open-as-mistake'))
              .setIcon(MISTAKES_VIEW_ICON)
              .setSection('pane')
              .onClick(() => {
                void this.plugin.viewManager.openMistakeFileAsMistakesView(
                  file,
                  leaf
                );
              });
          });
        }
      })
    );

    
    this.plugin.registerEvent(
      this.plugin.app.workspace.on('active-leaf-change', (leaf) => {
        if (leaf && leaf.view) {
          const viewType = leaf.view.getViewType();

          
          const getViewInfo = (
            type: string
          ): { label: string; icon: string } | null => {
            switch (type) {
              case 'journalit-dashboard-view':
                return { label: t('view.dashboard'), icon: 'grip' };
              case 'account-dashboard':
                return { label: t('view.account-dashboard'), icon: 'users' };
              case 'journalit-trade-log-view':
                return { label: t('view.trade-log'), icon: 'folder-tree' };
              case 'journalit-account-page-view': {
                
                const displayText = leaf.getDisplayText();
                return {
                  label: displayText || t('view.account-page.title-default'),
                  icon: 'user',
                };
              }
              case ONBOARDING_VIEW_TYPE:
                return {
                  label: t('onboarding.view.title'),
                  icon: 'circle-dot-dashed',
                };
              case TEMPLATE_BUILDER_VIEW_TYPE:
                return {
                  label: t('view.layout-builder'),
                  icon: 'lucide-blocks',
                };
              case SETUPS_VIEW_TYPE:
                return {
                  label: t('setups.view.title'),
                  icon: 'flask-conical',
                };
              case MISTAKES_VIEW_TYPE:
                return {
                  label: t('mistakes.view.title'),
                  icon: MISTAKES_VIEW_ICON,
                };
              default:
                return null;
            }
          };

          const viewInfo = getViewInfo(viewType);
          if (viewInfo) {
            
            this.plugin.navigationManager.trackRecentView(
              viewType,
              viewInfo.label,
              viewInfo.icon
            );
          }

          if (leaf.view instanceof MarkdownView) {
            window.setTimeout(() => {
              void this.plugin.viewManager.maybeOpenEntityMarkdownAsView(leaf);
            }, 0);
          }
        }
      })
    );
  }

  
  private async registerCoreFunctionality(): Promise<void> {
    
    await Promise.all([
      
      
      this.plugin.viewManager.registerDashboardView(),
      this.plugin.viewManager.registerAccountDashboardView(),
      this.plugin.viewManager.registerTradeLogView(),
      this.plugin.viewManager.registerAccountPageView(),
      this.plugin.viewManager.registerCSVImportView(),
      this.plugin.viewManager.registerOnboardingView(),
      this.plugin.viewManager.registerTemplateBuilderView(),
      this.plugin.viewManager.registerSetupsView(),
      this.plugin.viewManager.registerMistakesView(),
      this.plugin.viewManager.registerCalendarSidebarView(),
      this.plugin.viewManager.registerEconomicCalendarView(),
      this.plugin.viewManager.registerSessionModeView(),
    ]);

    logger.debug('[Journalit] All views registered successfully');
  }

  
  private async initializeNonCriticalComponents(): Promise<void> {
    try {
      const { startTradeProjectionAckQueue } =
        await import('../services/tradeSync/TradeProjectionAckQueue');
      startTradeProjectionAckQueue(this.plugin);

      
      

      
      
      try {
        this.plugin.serviceManager.preInitializeServices(['onboardingService']);
      } catch (err) {
        console.warn('[Journalit] Failed to warm-up onboarding modules:', err);
      }

      

      
      this.plugin.commandRegistry = new CommandRegistry(this.plugin);
      this.plugin.ribbonManager = new RibbonManager(this.plugin);

      
      
      
      await scheduleSequence(
        [
          
          
          () => {
            
            this.plugin.commandRegistry.registerAllCommands();
            this.plugin.ribbonManager.registerRibbonIcons();
          },

          
          
          async () => {
            
            
            await this.plugin.processorManager.initializeRequiredProcessors();

            

            
            const processors =
              this.plugin.processorManager.getAllInitializedProcessors();
            this.plugin.tradeNoteProcessor = processors.tradeNoteProcessor;
          },

          
          
          async () => {
            
            
            
            try {
              
              this.plugin.setupService =
                await this.plugin.serviceManager.getSetupService();
              this.plugin.drcService =
                await this.plugin.serviceManager.getDRCService();
            } catch (error) {
              console.error(
                'Error initializing high-priority services:',
                error
              );
            }
          },

          
          
          async () => {
            
            try {
              this.plugin.weeklyReviewService =
                await this.plugin.serviceManager.getWeeklyReviewService();
              this.plugin.monthlyReviewService =
                await this.plugin.serviceManager.getMonthlyReviewService();
              this.plugin.quarterlyReviewService =
                await this.plugin.serviceManager.getQuarterlyReviewService();
              this.plugin.missedTradeService =
                await this.plugin.serviceManager.getMissedTradeService();
              this.plugin.backtestTradeService =
                await this.plugin.serviceManager.getBacktestTradeService();

              
              GlobalPasteManager.getInstance().initialize();
            } catch (error) {
              console.error('Error initializing secondary services:', error);
            }
          },

          
          
          async () => {
            
            try {
              
              this.plugin.accountPageService =
                await this.plugin.serviceManager.getAccountPageService();
              this.plugin.accountMergeService = new AccountMergeService(
                this.plugin
              );
            } catch (error) {
              console.error('Error initializing background services:', error);
            }

            
            
            
            try {
              if (!this.unloaded) {
                const stopSessionPhaseBodyAttribute =
                  startSessionPhaseBodyAttribute(
                    this.plugin,
                    this.plugin.ensureSessionPhaseWatcher()
                  );
                this.plugin.register(stopSessionPhaseBodyAttribute);
              }
            } catch (error) {
              console.error(
                'Error starting the Session Mode phase indicator:',
                error
              );
            }
          },

          
          
          async () => {
            
            await this.handleInitialFileRendering();
          },

          
          
          async () => {
            
            try {
              // intentional
              
            } catch (error) {
              console.error(
                'Error checking accounts for monthly billing:',
                error
              );
            }

            await this.initializeRealContextBackgroundServices();
          },
        ],
        30
      );
    } catch (error) {
      console.error('Error during non-critical initialization:', error);
    }
  }

  private async migrateLegacySetupOptions(): Promise<void> {
    try {
      const setupService = await this.plugin.serviceManager.getSetupService();
      await setupService.migrateLegacySetupOptions();
    } catch (error) {
      console.error(
        '[Journalit] Failed to migrate stored setup options into setup notes:',
        error
      );
    }
  }

  private async initializeRealContextBackgroundServicesInternal(
    resumeFromSample: boolean
  ): Promise<void> {
    
    
    void this.migrateLegacySetupOptions();

    if (DemoSyncGate.isActive()) return;

    try {
      await this.plugin.canonicalProjectionMigrationService?.run();
    } catch (error) {
      console.error(
        '[Journalit] Deferred canonical projection migration failed:',
        error
      );
    }

    try {
      const initializedBackendService =
        this.plugin.serviceManager.getBackendIntegrationServiceIfInitialized();
      let backendService = initializedBackendService;
      if (
        !backendService &&
        this.plugin.settings.backendIntegration?.syncEnabled
      ) {
        backendService =
          await this.plugin.serviceManager.getBackendIntegrationService();
      }
      if (backendService) {
        this.plugin.backendIntegrationService = backendService;
        if (resumeFromSample && initializedBackendService) {
          await backendService.resumeAfterSampleContext();
        }
      }
    } catch (error) {
      if (error instanceof SampleJournalNetworkBlockedError) return;
      console.error('Error initializing backend integration:', error);
    }

    if (DemoSyncGate.isActive()) return;
    if (!this.realContextNetworkTasksStarted) {
      this.realContextNetworkTasksStarted = true;
      await this.runRealContextNetworkTasks();
    }

    try {
      const economicCalendarService =
        await this.plugin.serviceManager.getEconomicCalendarService();
      if (!DemoSyncGate.isActive()) {
        economicCalendarService.startAutoImport();
      }
    } catch (error) {
      logger.debug(
        '[Journalit] Economic calendar auto-import start failed',
        error
      );
    }
  }

  private async runRealContextNetworkTasks(): Promise<void> {
    try {
      if (this.plugin.settings.backendIntegration?.syncEnabled) {
        const backendService =
          await this.plugin.serviceManager.getBackendIntegrationService();
        this.plugin.backendIntegrationService = backendService;
        await backendService.registerVault({ suppressPremiumPrompt: true });
      }
    } catch (error) {
      if (error instanceof SampleJournalNetworkBlockedError) {
        this.realContextNetworkTasksStarted = false;
        return;
      }
      console.error('Error initializing backend integration:', error);
    }

    if (DemoSyncGate.isActive()) {
      this.realContextNetworkTasksStarted = false;
      return;
    }
    try {
      
      await evaluateLegacyChallengeOnboarding(this.plugin);
      await this.plugin.updateNotificationService?.checkForUpdates();
    } catch (error) {
      console.error('Error checking for plugin updates:', error);
    }
    if (!DemoSyncGate.isActive()) {
      this.plugin.announcementService?.start();
    }
    if (DemoSyncGate.isActive()) {
      this.realContextNetworkTasksStarted = false;
    }
  }

  
  private async handleInitialFileRendering(): Promise<void> {
    const activeFile = this.plugin.app.workspace.getActiveFile();
    if (!activeFile) return;

    const cache = this.plugin.app.metadataCache.getFileCache(activeFile);
    const frontmatter = cache?.frontmatter;

    if (!frontmatter) return;

    if (frontmatter.type === 'trade') {
      
      if (!this.plugin.tradeNoteProcessor) {
        this.plugin.tradeNoteProcessor =
          await this.plugin.processorManager.getTradeNoteProcessor();
      }
    }
  }

  
  private async openHomeThenOnboarding(): Promise<void> {
    
    
    
    const onboardingLaunched =
      await this.plugin.onboardingManager.checkAndShowOnboarding();
    
    
    if (!onboardingLaunched && !this.loadedAfterAppStart) {
      await this.openHomeOnStartup();
    }
  }

  
  private scheduleStartupOnboarding(): void {
    window.setTimeout(() => {
      if (this.unloaded) return;
      void this.openHomeThenOnboarding();
    }, 100);
  }

  private async openHomeOnStartup(): Promise<void> {
    await this.plugin.navigationManager.openHomeOnStartup();
  }

  private async clearDirectoryFiles(path: string): Promise<number> {
    const adapter = this.plugin.app.vault.adapter;

    try {
      const listing = await adapter.list(path);
      let removedCount = 0;

      if (listing?.files) {
        for (const file of listing.files) {
          await adapter.remove(file);
          removedCount += 1;
        }
      }

      return removedCount;
    } catch (error) {
      if (this.isMissingPathError(error)) {
        return 0;
      }

      throw error;
    }
  }

  private isMissingPathError(error: unknown): boolean {
    return (
      error !== null &&
      typeof error === 'object' &&
      'code' in error &&
      Reflect.get(error, 'code') === 'ENOENT'
    );
  }

  private async removeDirectoryContents(path: string): Promise<number> {
    const adapter = this.plugin.app.vault.adapter;

    try {
      const listing = await adapter.list(path);
      let removedCount = 0;

      for (const file of listing.files ?? []) {
        await adapter.remove(file);
        removedCount += 1;
      }

      for (const folder of listing.folders ?? []) {
        removedCount += await this.removeDirectoryContents(folder);
        await adapter.rmdir(folder, false);
        removedCount += 1;
      }

      return removedCount;
    } catch (error) {
      if (this.isMissingPathError(error)) return 0;
      throw error;
    }
  }

  private async removeLegacyDerivedFolder(path: string): Promise<void> {
    const adapter = this.plugin.app.vault.adapter;
    try {
      if (!(await adapter.exists(path))) return;
      await this.removeDirectoryContents(path);
      await adapter.rmdir(path, false);
    } catch (error) {
      if (this.isMissingPathError(error)) return;
      throw error;
    }
  }

  private async cleanupOldDerivedStorageIfNeeded(): Promise<void> {
    const uiState = this.plugin.uiStateManager.getState();
    if (
      uiState.oldDerivedStorageCleanupVersion ===
      OLD_DERIVED_STORAGE_CLEANUP_VERSION
    ) {
      return;
    }

    try {
      const adapter = this.plugin.app.vault.adapter;
      for (const folder of LEGACY_DERIVED_STORAGE_FOLDERS) {
        await this.removeLegacyDerivedFolder(folder);
      }

      if (await adapter.exists('.journalit')) {
        const listing = await adapter.list('.journalit');
        if (
          (listing.files ?? []).length === 0 &&
          (listing.folders ?? []).length === 0
        ) {
          await adapter.rmdir('.journalit', false);
        }
      }

      await this.plugin.uiStateManager.updateStateImmediate({
        oldDerivedStorageCleanupVersion: OLD_DERIVED_STORAGE_CLEANUP_VERSION,
      });
    } catch (error) {
      console.warn(
        '[Journalit] Failed to clean up legacy .journalit derived storage:',
        error
      );
    }
  }

  private async resetPersistentCachesIfNeeded(): Promise<void> {
    const uiState = this.plugin.uiStateManager.getState();
    if (uiState.persistentCacheVersion === PERSISTENT_CACHE_VERSION) {
      return;
    }

    try {
      const cacheFilesRemoved = await this.clearDirectoryFiles(
        getJournalitCachePath(this.plugin.app)
      );
      
      
      const indexesPath = getJournalitIndexesPath(this.plugin.app);
      if (await this.plugin.app.vault.adapter.exists(indexesPath)) {
        await this.plugin.app.vault.adapter.rmdir(indexesPath, true);
      }

      logger.info(
        `[Journalit] Reset persisted caches for ${PERSISTENT_CACHE_VERSION} (cache files: ${cacheFilesRemoved})`
      );

      await this.plugin.uiStateManager.updateState({
        persistentCacheVersion: PERSISTENT_CACHE_VERSION,
      });
    } catch (error) {
      console.error('[Journalit] Failed to reset persisted caches:', error);
    }
  }

  
  private async cleanupOldFiles(): Promise<void> {
    try {
      const oldCssPath = `${this.plugin.app.vault.configDir}/plugins/journalit/main.css`;
      const adapter = this.plugin.app.vault.adapter;
      if (await adapter.exists(oldCssPath)) {
        await adapter.remove(oldCssPath);
        logger.debug('[Journalit] Removed deprecated main.css file');
      }
    } catch (error) {
      console.error('[Journalit] Error cleaning up old files:', error);
    }
  }
}
