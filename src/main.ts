

import { Plugin, TFile } from 'obsidian';
import { t } from './lang/helpers';
import { JournalitModal } from './components/modals/JournalitModal';
import { JournalitSettingsTab } from './settings';
import { JournalitSettings, SettingsTabId } from './settings/types';
import { TradeFormDrawer } from './components/forms/trade/TradeFormDrawer';
import type {
  TradeFormData,
  TradeFormOpenOptions,
} from './components/forms/trade/types';
import { TradeService } from './services/trade/TradeService';
import { SetupService } from './services/setup/SetupService';
import { DRCService } from './services/drc/DRCService';
import { WeeklyReviewService } from './services/weekly/WeeklyReviewService';
import { MissedTradeService } from './services/missedTrade/MissedTradeService';
import { BacktestTradeService } from './services/backtestTrade/BacktestTradeService';
import { MonthlyReviewService } from './services/monthly/MonthlyReviewService';
import { QuarterlyReviewService } from './services/quarterly/QuarterlyReviewService';
import { CustomOptionsService } from './services/options';
import { CustomFieldsService } from './services/CustomFieldsService';
import { CustomReviewFieldsService } from './services/CustomReviewFieldsService';
import { ReviewContextInheritanceService } from './services/ReviewContextInheritanceService';
import { TradeNoteProcessor } from './components/trade';

import { ServiceManager } from './services/ServiceManager';
import { ProcessorManager } from './components/ProcessorManager';
import { ViewManager } from './views/ViewManager';
import type { NavigationSource } from './navigation/types';



import { CommandRegistry } from './commands/commandRegistry';
import { RibbonManager } from './ui/ribbonManager';
import { OnboardingManager } from './onboarding/onboardingManager';


import { AccountPageService } from './services/accountPage';
import { AccountMergeService } from './services/accountMerge';
import { BackendIntegrationService } from './services/backend';
import { BackendHttpClient } from './services/backend/BackendHttpClient';
import { SubscriptionTierService } from './services/backend/SubscriptionTierService';
import { paymentRecoveryStore } from './services/backend/paymentRecoveryBanner';
import { ensureAuthReady } from './services/backend/TokenManager';
import { TradeProjectionSyncService } from './services/tradeSync/TradeProjectionSyncService';
import { TradeSyncCoordinator } from './services/tradeSync/TradeSyncCoordinator';
import { SessionPhaseWatcher } from './services/sessionMode/SessionPhaseWatcher';
import { TradeOperationResultService } from './services/tradeOperations/TradeOperationResultService';
import { PlanLinkPickService } from './services/plannedTrade/PlanLinkPickService';
import {
  readTradeOperationResultNotice,
  TRADE_OPERATION_RESULT_NOTICE_EVENT,
} from './services/tradeOperations/resultNotice';
import { TradeOperationSyncToast } from './components/tradeOperations/TradeOperationSyncToast';
import type { CanonicalProjectionMigrationService } from './services/tradeSync/CanonicalProjectionMigrationService';
import { InstrumentSpecService } from './services/InstrumentSpecService';
import { RecentItem } from './settings/types';

import { PluginCleanupManager } from './core/PluginCleanupManager';
import {
  claimLibraryGlobals,
  releaseLibraryGlobals,
} from './core/libraryGlobals';
import { SettingsManager } from './settings/SettingsManager';
import { UIStateManager } from './settings/UIStateManager';
import { NavigationManager } from './navigation/NavigationManager';
import { PluginInitializer } from './core/PluginInitializer';
import { UpdateNotificationService } from './services/UpdateNotificationService';
import type { AnnouncementService } from './services/announcements/AnnouncementService';
import { GraphLinkService } from './services/graph/GraphLinkService';
import type { DayTradeFieldsService } from './services/drc/DayTradeFieldsService';
import type { ExternalTradeEditWatcher } from './services/trade/ExternalTradeEditWatcher';

import { ReviewDataCache } from './services/reviewV2/ReviewDataCache';
import { EventBus } from './services/events';
import { clearUpgradeOrigin } from './services/upgrade/upgradeOrigin';
import { clearBacktestSessionDay } from './services/backtestTrade/backtestSessionDay';
import { GuideRegistry } from './guides/GuideRegistry';
import { ViewGuideService } from './guides/ViewGuideService';
import { mergeFreshTradeFormEditData } from './components/forms/trade/tradeFormEditData';
import { TRADE_PLAN_LINK_KEY } from './services/plannedTrade/PlannedTradeService';
import { DemoSessionService } from './demo/DemoSessionService';
import {
  handleUpgradeReturn,
  parseUpgradeReturnFeature,
} from './services/upgrade/UpgradeReturnService';
import { notifyError } from './utils/notify';



const isCustomEvent = (event: Event): event is CustomEvent<unknown> =>
  event instanceof CustomEvent;

declare global {
  interface Window {
    __obsidianStartTime?: number;
    __REACT_ERROR_OVERLAY__?: boolean;
  }
}


export default class JournalitPlugin extends Plugin {
  
  tradeService: TradeService;

  
  setupService: SetupService;
  
  
  drcService: DRCService;

  
  weeklyReviewService: WeeklyReviewService;

  
  monthlyReviewService: MonthlyReviewService;

  
  quarterlyReviewService: QuarterlyReviewService;

  
  missedTradeService: MissedTradeService;

  
  backtestTradeService: BacktestTradeService;

  
  optionsService: CustomOptionsService;

  
  customFieldsService: CustomFieldsService;

  
  customReviewFieldsService: CustomReviewFieldsService;

  
  reviewContextInheritanceService: ReviewContextInheritanceService;

  
  specService: InstrumentSpecService;

  

  
  accountPageService: AccountPageService;

  
  accountMergeService: AccountMergeService;

  
  backendIntegrationService: BackendIntegrationService | null = null;

  
  reviewDataCache: ReviewDataCache | null = null;

  
  eventBus: EventBus;

  
  graphLinkService: GraphLinkService;
  dayTradeFieldsService: DayTradeFieldsService | null = null;

  
  externalTradeEditWatcher: ExternalTradeEditWatcher | null = null;

  
  settings: JournalitSettings;

  
  tradeNoteProcessor: TradeNoteProcessor | null = null;

  
  serviceManager: ServiceManager;

  
  processorManager: ProcessorManager;

  
  viewManager: ViewManager;

  
  recentItems: RecentItem[] = [];

  
  private pluginInitializer: PluginInitializer;
  private initializationReady: Promise<void> | null = null;
  settingsManager: SettingsManager;
  uiStateManager: UIStateManager;
  commandRegistry: CommandRegistry;
  ribbonManager: RibbonManager;
  onboardingManager: OnboardingManager; 
  private cleanupManager: PluginCleanupManager;
  navigationManager: NavigationManager;
  updateNotificationService: UpdateNotificationService | null = null;
  announcementService: AnnouncementService | null = null;
  tradeProjectionSyncService: TradeProjectionSyncService | null = null;
  tradeSyncCoordinator: TradeSyncCoordinator | null = null;
  sessionPhaseWatcher: SessionPhaseWatcher | null = null;
  tradeOperationResultService: TradeOperationResultService | null = null;
  planLinkPickService: PlanLinkPickService | null = null;
  tradeOperationSyncToast: TradeOperationSyncToast | null = null;
  canonicalProjectionMigrationService: CanonicalProjectionMigrationService | null =
    null;

  
  guideRegistry: GuideRegistry | null = null;

  
  viewGuideService: ViewGuideService | null = null;

  
  demoSessionService: DemoSessionService | null = null;

  
  settingsTab: JournalitSettingsTab | null = null;

  
  static instance: JournalitPlugin | null = null;

  waitForStartupTradeMigrations(): Promise<void> {
    return this.pluginInitializer.waitForStartupTradeMigrations();
  }

  initializeRealContextBackgroundServices(
    resumeFromSample = false
  ): Promise<void> {
    return this.pluginInitializer.initializeRealContextBackgroundServices(
      resumeFromSample
    );
  }

  waitForRealContextBackgroundServices(): Promise<void> {
    return this.pluginInitializer.waitForRealContextBackgroundServices();
  }

  
  whenInitialized(): Promise<void> {
    return this.initializationReady ?? Promise.resolve();
  }

  
  async onload() {
    BackendHttpClient.configurePluginVersion(this.manifest.version);

    
    
    
    claimLibraryGlobals(this);

    
    this.settingsManager = new SettingsManager(this);

    
    this.uiStateManager = new UIStateManager(this);

    
    this.cleanupManager = new PluginCleanupManager(this);
    Object.defineProperty(this, 'onunload', {
      configurable: true,
      value: () => this.runUnloadCleanup(),
    });

    
    this.pluginInitializer = new PluginInitializer(this);
    this.registerObsidianProtocolHandler('journalit-upgrade', (params) => {
      const feature = parseUpgradeReturnFeature(params.feature);
      if (!feature) {
        notifyError(t('onboarding.activation.notice.invalid-url'));
        return;
      }

      void (async () => {
        await this.initializationReady;
        await handleUpgradeReturn(this, feature);
      })().catch((error) => {
        console.error('[Journalit] Upgrade return failed:', error);
        notifyError(t('onboarding.activation.error.generic'));
      });
    });
    this.initializationReady = this.pluginInitializer.initialize();
    await this.initializationReady;
    const tradeOperationSyncToast = new TradeOperationSyncToast(this);
    this.tradeOperationSyncToast = tradeOperationSyncToast;

    const handleTradeOperationResultNotice = (event: Event) => {
      const detail = readTradeOperationResultNotice(event);
      const result =
        this.ensureTradeOperationResultService().getSnapshot().recentResult;
      if (!detail || !result || result.id !== detail.operationId) return;
      tradeOperationSyncToast.show(result);
    };
    window.addEventListener(
      TRADE_OPERATION_RESULT_NOTICE_EVENT,
      handleTradeOperationResultNotice
    );
    this.register(() =>
      window.removeEventListener(
        TRADE_OPERATION_RESULT_NOTICE_EVENT,
        handleTradeOperationResultNotice
      )
    );

    
    this.register402ErrorHandler();

    const startProjectionSyncForPremium = () => {
      void Promise.resolve()
        .then(() =>
          this.canonicalProjectionMigrationService?.queuePendingConflictAcknowledgements()
        )
        .then(() => {
          if (
            this.settings.backendIntegration?.subscriptionTier === 'premium'
          ) {
            this.ensureTradeProjectionSyncService();
          }
        })
        .catch((error) => {
          console.warn(
            '[Journalit] Pending projection conflict ownership failed:',
            error
          );
        });
    };
    window.addEventListener(
      'journalit:subscription-changed',
      startProjectionSyncForPremium
    );
    this.register(() =>
      window.removeEventListener(
        'journalit:subscription-changed',
        startProjectionSyncForPremium
      )
    );
    const resumeAutomaticAuth = (reason: 'online' | 'focus') => {
      void ensureAuthReady(this, { resume: reason }).then((readiness) => {
        if (readiness.status === 'unavailable') return;
        startProjectionSyncForPremium();
      });
    };
    this.registerDomEvent(window, 'online', () =>
      resumeAutomaticAuth('online')
    );
    this.registerDomEvent(window, 'focus', () => resumeAutomaticAuth('focus'));
    
    
    
    this.registerDomEvent(window, 'focus', () => {
      if (paymentRecoveryStore.claimFocusRefresh(this, Date.now())) {
        void new SubscriptionTierService(this).refreshTier(
          'payment recovery focus'
        );
      }
    });
    
    
    
    void ensureAuthReady(this)
      .then((readiness) => {
        if (
          readiness.status !== 'unavailable' &&
          readiness.status !== 'rejected'
        ) {
          void new SubscriptionTierService(this)
            .refreshTier('startup')
            .then(async (result) => {
              if (result.status !== 'premium' && result.status !== 'free')
                return;
              await this.canonicalProjectionMigrationService?.queuePendingConflictAcknowledgements();
              if (result.status === 'premium') {
                this.ensureTradeProjectionSyncService();
              }
            })
            .catch((error) => {
              console.warn('[Journalit] Startup tier refresh failed:', error);
            });
        }
        
        
        startProjectionSyncForPremium();
      })
      .catch((error) => {
        console.warn('[Journalit] Startup auth readiness failed:', error);
        startProjectionSyncForPremium();
      });
  }

  ensureTradeProjectionSyncService(): TradeProjectionSyncService {
    if (!this.tradeProjectionSyncService) {
      this.tradeProjectionSyncService = new TradeProjectionSyncService(this);
      this.tradeProjectionSyncService.start();
    }
    return this.tradeProjectionSyncService;
  }

  ensureTradeSyncCoordinator(): TradeSyncCoordinator {
    if (!this.tradeSyncCoordinator) {
      this.tradeSyncCoordinator = new TradeSyncCoordinator(this);
    }
    return this.tradeSyncCoordinator;
  }

  ensureTradeOperationResultService(): TradeOperationResultService {
    if (!this.tradeOperationResultService) {
      this.tradeOperationResultService = new TradeOperationResultService(this);
    }
    return this.tradeOperationResultService;
  }

  ensurePlanLinkPickService(): PlanLinkPickService {
    if (!this.planLinkPickService) {
      const service = new PlanLinkPickService();
      this.planLinkPickService = service;
      this.registerEvent(
        this.app.vault.on('delete', (file) => service.clearForPlan(file.path))
      );
      this.registerEvent(
        this.app.vault.on('rename', (_file, oldPath) =>
          service.clearForPlan(oldPath)
        )
      );
    }
    return this.planLinkPickService;
  }

  
  ensureSessionPhaseWatcher(): SessionPhaseWatcher {
    if (!this.sessionPhaseWatcher) {
      
      
      
      const watcher = new SessionPhaseWatcher(this);
      this.sessionPhaseWatcher = watcher;
      this.register(() => {
        watcher.destroy();
        if (this.sessionPhaseWatcher === watcher) {
          this.sessionPhaseWatcher = null;
        }
      });
    }
    return this.sessionPhaseWatcher;
  }

  
  private register402ErrorHandler(): void {
    const handler = (event: Event) => {
      
      const detail = isCustomEvent(event) ? event.detail : undefined;
      const detailRecord: Record<string, unknown> | null =
        detail && typeof detail === 'object' && !Array.isArray(detail)
          ? Object.fromEntries(Object.entries(detail))
          : null;
      const operationValue = detailRecord?.operation;
      const operation =
        typeof operationValue === 'string' ? operationValue : 'This feature';

      
      import('./components/modals/UpgradeModal')
        .then(({ openUpgradeModal }) => {
          openUpgradeModal({
            app: this.app,
            plugin: this,
            featureName: operation,
          });
        })
        .catch((error) => {
          console.error('[Journalit] Failed to load UpgradeModal:', error);
          notifyError(t('notice.error.open-upgrade-modal'));
        });
    };

    window.addEventListener('journalit:premium-required', handler);

    
    this.register(() => {
      window.removeEventListener('journalit:premium-required', handler);
    });
  }

  
  openSettings(): void {
    this.openSettingsTabById(this.manifest.id);
  }

  
  openSettingsTabById(tabId: string): void {
    this.app.setting?.clearPageStack?.();

    this.app.setting?.open();
    this.app.setting?.openTabById(tabId);
  }

  
  openSettingsToTab(tabId: SettingsTabId): void {
    this.app.setting?.open();
    this.app.setting?.openTabById(this.manifest.id);
    this.settingsTab?.openNativeSettingsPage(tabId);
  }

  
  async openAccountDashboard(): Promise<void> {
    try {
      await this.viewManager.openAccountDashboardView();
    } catch (error) {
      console.error('Error opening account dashboard:', error);
      notifyError(t('notice.error.open-account-dashboard'), error);
    }
  }

  
  private async runUnloadCleanup(): Promise<void> {
    
    JournalitModal.closeAllForUnload();
    clearUpgradeOrigin();
    clearBacktestSessionDay();
    try {
      await this.cleanupManager.cleanup();
    } catch (error: unknown) {
      console.error('Error during plugin cleanup:', error);
      
    } finally {
      BackendHttpClient.configurePluginVersion(null);
    }
    
    
    releaseLibraryGlobals();
  }

  onunload() {
    
    
    
    void this.runUnloadCleanup();
  }

  
  async saveSettings(): Promise<void> {
    await this.settingsManager.saveSettings(this.settings);
  }

  
  async openNavigationSidebar(): Promise<void> {
    await this.viewManager.activateNavigationSidebar();
    void this.uiStateManager.updateState({
      gettingStartedOpenedNavigationSidebar: true,
    });
  }

  async openCalendarSidebar(): Promise<void> {
    await this.viewManager.activateCalendarSidebar({
      revealExisting: true,
    });
  }

  async openSessionMode(): Promise<void> {
    await this.viewManager.activateSessionMode({
      revealExisting: true,
    });
  }

  
  async openTradeFormInEditMode(
    

    tradeData: Partial<TradeFormData>,
    filePath: string,
    openOptions?: TradeFormOpenOptions
  ): Promise<void> {
    try {
      let initialData = tradeData || {};

      if (filePath && this.tradeService) {
        const file = this.app.vault.getAbstractFileByPath(filePath);
        if (file instanceof TFile) {
          const freshTradeData = await this.tradeService.extractTradeData(file);
          if (freshTradeData) {
            initialData = mergeFreshTradeFormEditData(
              tradeData,
              freshTradeData
            );
          }
          if (
            this.app.metadataCache.getFileCache(file)?.frontmatter?.[
              TRADE_PLAN_LINK_KEY
            ] !== undefined
          ) {
            const planPath = (
              await this.serviceManager.getPlannedTradeService()
            ).getLinkedPlanTarget(filePath);
            if (planPath) initialData = { ...initialData, planPath };
          }
        }
      }

      const drawer = new TradeFormDrawer({
        app: this.app,
        plugin: this,
        isEditMode: true,
        initialData,
        filePath: filePath || '',
        openOptions,
      });
      drawer.open();
    } catch (error) {
      console.error('Failed to open trade form in edit mode:', error);
      notifyError(t('notice.error.open-trade-form-edit'), error);
    }
  }

  
  async openFile(
    filePath: string,
    createNewLeaf: boolean = true,
    focusLeaf: boolean = true,
    source: NavigationSource = 'standard'
  ): Promise<void> {
    await this.navigationManager.openFile(
      filePath,
      createNewLeaf,
      focusLeaf,
      source
    );
  }

  async openReviewNote(
    filePath: string,
    createNewLeaf: boolean = true,
    focusLeaf: boolean = true,
    source: NavigationSource = 'standard'
  ): Promise<void> {
    await this.navigationManager.openFile(
      filePath,
      createNewLeaf,
      focusLeaf,
      source,
      true
    );
  }

  
  trackRecentView(viewType: string, label: string, icon: string): void {
    this.navigationManager.trackRecentView(viewType, label, icon);
  }
}
