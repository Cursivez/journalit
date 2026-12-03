import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type JournalitPlugin from '../../../main';
import { t } from '../../../lang/helpers';
import { planFeatureLabel } from '../../../lang/planFeatureLabel';
import { resolveUpgradeUrl } from '../../../services/upgrade/upgradeOrigin';
import { openExternalUrl } from '../../../utils/externalLinks';
import {
  readTradeSyncProviderPreference,
  writeTradeSyncProviderPreference,
} from '../../../services/tradeSync/tradeSyncProviderPreference';
import { ApiClient } from '../../../services/backend/ApiClient';
import { SubscriptionTierService } from '../../../services/backend/SubscriptionTierService';
import { DeviceFlowSignInModal } from '../../../components/auth/DeviceFlowSignInModal';
import { Button } from '../../../components/ui/Button';
import { SegmentedControl } from '../../../components/shared/SegmentedControl';
import { BackendIntegrationTab } from './BackendIntegrationTab';
import { TradeImportSyncPanel } from './TradeImportSyncPanel';
import { TradovateSyncPanel } from './TradovateSyncPanel';
import { RithmicSyncPanel } from './RithmicSyncPanel';
import { CTraderSyncPanel } from './CTraderSyncPanel';
import { HyperliquidSyncPanel } from './HyperliquidSyncPanel';
import { CTraderBrokerSyncClient } from '../../../services/tradeSync/CTraderBrokerSyncClient';
import { getTradeProjectionOwnerId } from '../../../services/tradeSync/TradeProjectionOwnership';
import { useBackendProEntitlement } from '../../../hooks/useBackendProEntitlement';
import { useHasUsedTrial } from '../../../hooks/useHasUsedTrial';
import { LoadingSpinner } from '../../../components/shared/LoadingSpinner';
import { Check } from '../../../components/shared/icons/ObsidianIcon';
import { useAuthRefreshRecovery } from './brokerSyncKit/useAuthRefreshRecovery';
import { notify } from '../../../utils/notify';

interface TradeSyncTabProps {
  plugin: JournalitPlugin;
  mode?: 'full' | 'sync' | 'accounts';
  source?: TradeSyncSource;
  displayMode?: 'default' | 'upgrade-only';
}

type TradeSyncSource =
  | 'metatrader'
  | 'tradovate'
  | 'rithmic'
  | 'ctrader'
  | 'hyperliquid'
  | 'tradeImport';

interface TrialOfferProps {
  plugin: JournalitPlugin;
  onRedeem: () => void;
  onRefresh?: () => Promise<void>;
  onSignIn?: () => void;
}

interface FeatureUnavailableProps {
  onRefresh: () => Promise<void>;
}

const TRIAL_BENEFITS = [
  'trade-sync',
  'trade-import',
  'verified-pnl',
  'mcp-pro',
] as const;

const TrialOffer: React.FC<TrialOfferProps> = ({
  plugin,
  onRedeem,
  onRefresh,
  onSignIn,
}) => {
  const hasUsedTrial = useHasUsedTrial(plugin);
  return (
    <section
      className="journalit-trade-sync-trial"
      aria-labelledby="journalit-trade-sync-trial-title"
    >
      <div className="journalit-trade-sync-trial-copy">
        <h3 id="journalit-trade-sync-trial-title">
          {t('trade-sync.trial.title')}
        </h3>
        <p>{t('trade-sync.trial.description')}</p>
      </div>
      <ul className="journalit-trade-sync-trial-benefits">
        {TRIAL_BENEFITS.map((id) => (
          <li key={id}>
            <span aria-hidden="true">
              <Check size={16} />
            </span>
            {planFeatureLabel(id)}
          </li>
        ))}
      </ul>
      <div className="journalit-trade-sync-trial-actions">
        <Button variant="primary" size="large" onClick={onRedeem}>
          {hasUsedTrial
            ? t('premium.gate.cta.continue-pro')
            : t('trade-sync.trial.cta')}
        </Button>
        {onRefresh && (
          <Button variant="secondary" size="large" onClick={onRefresh}>
            {t('premium.gate.cta.refresh')}
          </Button>
        )}
      </div>
      {onSignIn && (
        <button
          type="button"
          className="journalit-trade-sync-trial-signin"
          onClick={onSignIn}
        >
          {t('trade-sync.trial.existing-subscriber')}
        </button>
      )}
      {!hasUsedTrial && (
        <p className="journalit-trade-sync-trial-eligibility">
          {t('trade-sync.trial.eligibility')}
        </p>
      )}
    </section>
  );
};

TrialOffer.displayName = 'TrialOffer';

const FeatureUnavailable: React.FC<FeatureUnavailableProps> = ({
  onRefresh,
}) => (
  <div className="setting-item">
    <div className="setting-item-info">
      <div className="setting-item-name">
        {t('trade-sync.gate.feature-unavailable.title')}
      </div>
      <div className="setting-item-description">
        {t('trade-sync.gate.feature-unavailable.description')}
      </div>
    </div>
    <div className="setting-item-control">
      <Button variant="secondary" onClick={onRefresh}>
        {t('premium.gate.cta.refresh')}
      </Button>
    </div>
  </div>
);

FeatureUnavailable.displayName = 'FeatureUnavailable';

interface TradeSyncEntitlements {
  metatrader: boolean;
  tradovate: boolean;
  rithmic: boolean;
  ctrader: boolean;
  hyperliquid: boolean;
}

function confirmedCTraderPresenceForOwner(
  remembered: { ownerUserId: string; hasConnections: boolean } | null,
  ownerUserId: string
): boolean {
  if (!remembered || remembered.ownerUserId !== ownerUserId) return false;
  return remembered.hasConnections;
}

function useHasCTraderConnections(
  plugin: JournalitPlugin,
  active: boolean
): {
  hasConnections: boolean;
  refreshConnections: () => Promise<boolean>;
  waitForCurrentRefresh: () => Promise<boolean>;
  applyCatalogPresence: (hasConnections: boolean) => void;
} {
  const [hasConnections, setHasConnections] = useState(false);
  const client = useMemo(() => new CTraderBrokerSyncClient(), []);
  const aliveRef = useRef(true);
  const epochRef = useRef(0);
  const activeRef = useRef(active);
  const pluginRef = useRef(plugin);
  const clientRef = useRef(client);
  const runningRef = useRef<Promise<boolean> | null>(null);
  const queuedRef = useRef(false);
  const confirmedPresenceRef = useRef<{
    ownerUserId: string;
    hasConnections: boolean;
  } | null>(null);
  const lifecycleCoalesceRef = useRef(false);
  const currentOwnerUserId = getTradeProjectionOwnerId(plugin);
  useLayoutEffect(() => {
    activeRef.current = active;
    pluginRef.current = plugin;
    clientRef.current = client;
  }, [active, plugin, client]);

  const refreshConnections = useCallback((): Promise<boolean> => {
    if (!aliveRef.current) return Promise.resolve(false);
    if (!activeRef.current) {
      confirmedPresenceRef.current = null;
      setHasConnections(false);
      return Promise.resolve(false);
    }
    if (runningRef.current) {
      queuedRef.current = true;
      return runningRef.current.then(function waitForTail(result):
        | Promise<boolean>
        | boolean {
        if (runningRef.current) return runningRef.current.then(waitForTail);
        if (queuedRef.current && aliveRef.current && activeRef.current) {
          return refreshConnections();
        }
        return result;
      });
    }

    const run = (async () => {
      let result = false;
      try {
        do {
          queuedRef.current = false;
          if (!aliveRef.current || !activeRef.current) {
            result = false;
            break;
          }
          const epoch = epochRef.current;
          const requestOwnerUserId = getTradeProjectionOwnerId(
            pluginRef.current
          );
          const authSessionVersion = ApiClient.getAuthSessionVersion();
          if (
            confirmedPresenceRef.current &&
            confirmedPresenceRef.current.ownerUserId !== requestOwnerUserId
          ) {
            confirmedPresenceRef.current = null;
            setHasConnections(false);
          }
          try {
            const status = await clientRef.current.getCTraderConnections({
              interactiveEntitlement: false,
            });
            if (
              !aliveRef.current ||
              !activeRef.current ||
              epoch !== epochRef.current ||
              getTradeProjectionOwnerId(pluginRef.current) !==
                requestOwnerUserId ||
              ApiClient.getAuthSessionVersion() !== authSessionVersion
            ) {
              result = false;
              break;
            }
            result = status.connections.length > 0;
            confirmedPresenceRef.current = {
              ownerUserId: requestOwnerUserId,
              hasConnections: result,
            };
            setHasConnections(result);
          } catch {
            if (
              !aliveRef.current ||
              !activeRef.current ||
              epoch !== epochRef.current ||
              getTradeProjectionOwnerId(pluginRef.current) !==
                requestOwnerUserId ||
              ApiClient.getAuthSessionVersion() !== authSessionVersion
            ) {
              result = false;
              break;
            }
            result = confirmedCTraderPresenceForOwner(
              confirmedPresenceRef.current,
              requestOwnerUserId
            );
            setHasConnections(result);
          }
        } while (queuedRef.current && aliveRef.current && activeRef.current);
        return result;
      } finally {
        runningRef.current = null;
      }
    })();
    runningRef.current = run;
    return run;
  }, []);

  const waitForCurrentRefresh = useCallback((): Promise<boolean> => {
    if (!aliveRef.current || !activeRef.current) {
      return Promise.resolve(false);
    }
    if (!runningRef.current) {
      return Promise.resolve(
        confirmedCTraderPresenceForOwner(
          confirmedPresenceRef.current,
          getTradeProjectionOwnerId(pluginRef.current)
        )
      );
    }
    return runningRef.current.then(function waitForTail():
      | Promise<boolean>
      | boolean {
      if (!aliveRef.current || !activeRef.current) return false;
      if (runningRef.current) return runningRef.current.then(waitForTail);
      return confirmedCTraderPresenceForOwner(
        confirmedPresenceRef.current,
        getTradeProjectionOwnerId(pluginRef.current)
      );
    });
  }, []);

  const applyCatalogPresence = useCallback((nextHasConnections: boolean) => {
    if (!aliveRef.current || !activeRef.current) return;
    confirmedPresenceRef.current = {
      ownerUserId: getTradeProjectionOwnerId(pluginRef.current),
      hasConnections: nextHasConnections,
    };
    setHasConnections(nextHasConnections);
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      epochRef.current += 1;
      queuedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!active) {
      epochRef.current += 1;
      queuedRef.current = false;
      confirmedPresenceRef.current = null;
      setHasConnections(false);
      return;
    }
    if (
      confirmedPresenceRef.current &&
      confirmedPresenceRef.current.ownerUserId !== currentOwnerUserId
    ) {
      confirmedPresenceRef.current = null;
      setHasConnections(false);
    }
    void refreshConnections();
    return () => {
      epochRef.current += 1;
      queuedRef.current = false;
    };
  }, [active, currentOwnerUserId, refreshConnections]);

  useAuthRefreshRecovery(plugin, refreshConnections);

  useEffect(() => {
    const onLifecycleSignal = () => {
      if (lifecycleCoalesceRef.current) return;
      lifecycleCoalesceRef.current = true;
      queueMicrotask(() => {
        lifecycleCoalesceRef.current = false;
      });
      void refreshConnections();
    };
    window.addEventListener(
      'journalit:subscription-changed',
      onLifecycleSignal
    );
    window.addEventListener(
      'journalit:entitlements-refreshed',
      onLifecycleSignal
    );
    return () => {
      window.removeEventListener(
        'journalit:subscription-changed',
        onLifecycleSignal
      );
      window.removeEventListener(
        'journalit:entitlements-refreshed',
        onLifecycleSignal
      );
    };
  }, [refreshConnections]);

  return {
    hasConnections,
    refreshConnections,
    waitForCurrentRefresh,
    applyCatalogPresence,
  };
}

interface EntitlementGateProps {
  plugin: JournalitPlugin;
  enabled: boolean;
  isPro: boolean;
  onRefresh: () => Promise<void>;
}

const EntitlementGate: React.FC<EntitlementGateProps> = ({
  plugin,
  enabled,
  isPro,
  onRefresh,
}) => {
  if (enabled) return null;
  return isPro ? (
    <FeatureUnavailable onRefresh={onRefresh} />
  ) : (
    <TrialOffer
      plugin={plugin}
      onRedeem={() => openExternalUrl(resolveUpgradeUrl('metatraderSync'))}
      onRefresh={onRefresh}
    />
  );
};

EntitlementGate.displayName = 'EntitlementGate';

const SOURCE_DESCRIPTION_KEYS = {
  metatrader: 'trade-sync.source.metatrader.description',
  tradovate: 'trade-sync.source.tradovate.description',
  rithmic: 'trade-sync.source.rithmic.description',
  ctrader: 'trade-sync.source.ctrader.description',
  hyperliquid: 'trade-sync.source.hyperliquid.description',
  tradeImport: 'trade-sync.source.trade-import.description',
} as const satisfies Record<TradeSyncSource, string>;

interface TradeSyncSourcePanelProps {
  plugin: JournalitPlugin;
  mode: 'full' | 'sync' | 'accounts';
  source: TradeSyncSource;
  canCreateCTraderConnections: boolean;
  onCTraderCatalogLoaded: (hasConnections: boolean) => void;
}

const TradeSyncSourcePanel: React.FC<TradeSyncSourcePanelProps> = ({
  plugin,
  mode,
  source,
  canCreateCTraderConnections,
  onCTraderCatalogLoaded,
}) => {
  switch (source) {
    case 'metatrader':
      return (
        <BackendIntegrationTab plugin={plugin} embedded contentMode={mode} />
      );
    case 'tradovate':
      return <TradovateSyncPanel plugin={plugin} />;
    case 'rithmic':
      return <RithmicSyncPanel plugin={plugin} />;
    case 'ctrader':
      return (
        <CTraderSyncPanel
          plugin={plugin}
          canCreateConnections={canCreateCTraderConnections}
          onCatalogLoaded={onCTraderCatalogLoaded}
        />
      );
    case 'hyperliquid':
      return <HyperliquidSyncPanel plugin={plugin} />;
    case 'tradeImport':
      return <TradeImportSyncPanel plugin={plugin} />;
  }
};

const openTradeSyncUpgrade = () => {
  openExternalUrl(resolveUpgradeUrl('metatraderSync'));
};

interface ProviderSectionProps {
  plugin: JournalitPlugin;
  mode: 'full' | 'sync' | 'accounts';
  entitlements: TradeSyncEntitlements;
  canCreateCTraderConnections: boolean;
  onCTraderCatalogLoaded: (hasConnections: boolean) => void;
  isPro: boolean;
  onRefresh: (source: TradeSyncSource) => Promise<void>;
}

type TradeSyncProvider =
  | 'metatrader'
  | 'tradovate'
  | 'rithmic'
  | 'ctrader'
  | 'hyperliquid';

const ProviderSection: React.FC<ProviderSectionProps> = ({
  plugin,
  mode,
  entitlements,
  canCreateCTraderConnections,
  onCTraderCatalogLoaded,
  isPro,
  onRefresh,
}) => {
  const [provider, setProvider] = useState<TradeSyncProvider>(() =>
    readTradeSyncProviderPreference(plugin.app)
  );
  const selectProvider = (next: TradeSyncProvider) => {
    setProvider(next);
    writeTradeSyncProviderPreference(plugin.app, next);
  };
  const enabled = entitlements[provider];
  const providerScroller = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scroller = providerScroller.current;
    if (!scroller) return;
    const revealSelection = () => {
      const selected = scroller.querySelector<HTMLButtonElement>('.is-active');
      if (!selected) return;
      const bounds = scroller.getBoundingClientRect();
      const button = selected.getBoundingClientRect();
      if (button.left < bounds.left) {
        scroller.scrollLeft += button.left - bounds.left - 4;
      } else if (button.right > bounds.right) {
        scroller.scrollLeft += button.right - bounds.right + 4;
      }
    };
    revealSelection();
    window.addEventListener('resize', revealSelection);
    return () => window.removeEventListener('resize', revealSelection);
  }, [provider]);

  return (
    <section className="journalit-trade-sync-section journalit-trade-sync-providers">
      <div
        className="journalit-trade-sync-provider-scroller"
        ref={providerScroller}
      >
        <SegmentedControl
          className="journalit-trade-sync-provider-switcher"
          options={[
            {
              value: 'metatrader',
              label: t('trade-sync.source.metatrader'),
            },
            {
              value: 'tradovate',
              label: t('trade-sync.source.tradovate'),
            },
            {
              value: 'rithmic',
              label: t('trade-sync.source.rithmic'),
            },
            {
              value: 'ctrader',
              label: t('trade-sync.source.ctrader'),
            },
            {
              value: 'hyperliquid',
              label: t('trade-sync.source.hyperliquid'),
            },
          ]}
          value={provider}
          onChange={selectProvider}
        />
      </div>
      <EntitlementGate
        plugin={plugin}
        enabled={enabled}
        isPro={isPro}
        onRefresh={() => onRefresh(provider)}
      />
      {enabled && (
        <TradeSyncSourcePanel
          plugin={plugin}
          mode={mode}
          source={provider}
          canCreateCTraderConnections={canCreateCTraderConnections}
          onCTraderCatalogLoaded={onCTraderCatalogLoaded}
        />
      )}
    </section>
  );
};

ProviderSection.displayName = 'ProviderSection';

interface FocusedTradeSyncContentProps {
  plugin: JournalitPlugin;
  mode: 'full' | 'sync' | 'accounts';
  source: TradeSyncSource;
  enabled: boolean;
  canCreateCTraderConnections: boolean;
  onCTraderCatalogLoaded: (hasConnections: boolean) => void;
  isPro: boolean;
  onRefresh: () => Promise<void>;
}

const FocusedTradeSyncContent: React.FC<FocusedTradeSyncContentProps> = ({
  plugin,
  mode,
  source,
  enabled,
  canCreateCTraderConnections,
  onCTraderCatalogLoaded,
  isPro,
  onRefresh,
}) => (
  <>
    <p className="journalit-trade-sync-source-description">
      {t(SOURCE_DESCRIPTION_KEYS[source])}
    </p>
    <EntitlementGate
      plugin={plugin}
      enabled={enabled}
      isPro={isPro}
      onRefresh={onRefresh}
    />
    {enabled && (
      <TradeSyncSourcePanel
        plugin={plugin}
        mode={mode}
        source={source}
        canCreateCTraderConnections={canCreateCTraderConnections}
        onCTraderCatalogLoaded={onCTraderCatalogLoaded}
      />
    )}
  </>
);

FocusedTradeSyncContent.displayName = 'FocusedTradeSyncContent';

export const TradeSyncTab: React.FC<TradeSyncTabProps> = ({
  plugin,
  mode = 'full',
  source,
  displayMode = 'default',
}) => {
  const {
    isAuthenticated,
    isPro,
    isFeatureEnabled: canUseMetatraderSync,
    isChecking: isCheckingMetatraderEntitlement,
  } = useBackendProEntitlement(
    plugin,
    'trade sync settings open',
    'metatraderSync'
  );
  const {
    isFeatureEnabled: canUseTradeImportSync,
    isChecking: isCheckingTradeImportEntitlement,
  } = useBackendProEntitlement(
    plugin,
    'trade import sync settings open',
    'tradeImport'
  );
  const {
    isFeatureEnabled: canUseRithmicSync,
    isChecking: isCheckingRithmicEntitlement,
  } = useBackendProEntitlement(
    plugin,
    'rithmic sync settings open',
    'rithmicSync'
  );
  const {
    isFeatureEnabled: canUseCTraderSync,
    isChecking: isCheckingCTraderEntitlement,
  } = useBackendProEntitlement(
    plugin,
    'ctrader sync settings open',
    'ctraderSync'
  );
  const {
    hasConnections: hasCTraderConnections,
    refreshConnections,
    waitForCurrentRefresh,
    applyCatalogPresence,
  } = useHasCTraderConnections(plugin, isAuthenticated);
  const canUseCTraderPanel =
    canUseCTraderSync || (isPro && hasCTraderConnections);

  const sourceEnabled: Record<TradeSyncSource, boolean> = {
    metatrader: canUseMetatraderSync,
    tradovate: isPro,
    rithmic: canUseRithmicSync,
    ctrader: canUseCTraderPanel,
    hyperliquid: isPro,
    tradeImport: canUseTradeImportSync,
  };
  const selectedSourceEnabled = source ? sourceEnabled[source] : true;
  const sourceEntitlementChecking: Record<TradeSyncSource, boolean> = {
    metatrader: isCheckingMetatraderEntitlement,
    tradovate: isCheckingMetatraderEntitlement,
    rithmic: isCheckingRithmicEntitlement,
    ctrader: isCheckingCTraderEntitlement,
    hyperliquid: isCheckingMetatraderEntitlement,
    tradeImport: isCheckingTradeImportEntitlement,
  };
  const isCheckingSelectedEntitlement = source
    ? sourceEntitlementChecking[source]
    : isCheckingMetatraderEntitlement;

  const handleSignIn = useCallback(() => {
    if (isAuthenticated) {
      return;
    }

    const modal = new DeviceFlowSignInModal(
      plugin.app,
      plugin,
      () => {
        notify(t('notice.login-success'));
      },
      () => {}
    );

    modal.open();
  }, [isAuthenticated, plugin]);

  const handleRefresh = useCallback(
    async (refreshSource?: TradeSyncSource) => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        notify(t('premium.gate.offline'));
        return;
      }

      if (!isAuthenticated) {
        notify(t('premium.gate.not-pro-yet'));
        return;
      }

      const result = await new SubscriptionTierService(plugin).refreshTier(
        'manual refresh'
      );
      const hasCTraderConnectionsNow =
        result.status === 'unverified'
          ? await refreshConnections()
          : await waitForCurrentRefresh();

      const selectedSource = refreshSource ?? source;
      const selectedFeatureEnabled =
        selectedSource === 'metatrader'
          ? result.entitlements?.features.metatraderSync.enabled === true
          : selectedSource === 'tradovate' || selectedSource === 'hyperliquid'
            ? result.status === 'premium'
            : selectedSource === 'rithmic'
              ? result.entitlements?.features.rithmicSync.enabled === true
              : selectedSource === 'ctrader'
                ? result.entitlements?.features.ctraderSync?.enabled === true ||
                  ((result.status === 'premium' ||
                    (result.status === 'unverified' && isPro)) &&
                    hasCTraderConnectionsNow)
                : result.entitlements?.features.tradeImport.enabled === true;

      if (!selectedFeatureEnabled) {
        notify(
          result.status === 'premium'
            ? t('trade-sync.gate.feature-unavailable.description')
            : t('premium.gate.not-pro-yet')
        );
      }
    },
    [
      isAuthenticated,
      isPro,
      plugin,
      refreshConnections,
      source,
      waitForCurrentRefresh,
    ]
  );

  if (!isAuthenticated) {
    return (
      <div className="journalit-settings-tab backend-integration-settings">
        <TrialOffer
          plugin={plugin}
          onRedeem={openTradeSyncUpgrade}
          onSignIn={handleSignIn}
        />
      </div>
    );
  }

  if (displayMode === 'upgrade-only') {
    return (
      <div className="journalit-settings-tab backend-integration-settings">
        <TrialOffer
          plugin={plugin}
          onRedeem={openTradeSyncUpgrade}
          onRefresh={() => handleRefresh(source)}
        />
      </div>
    );
  }

  if (isCheckingSelectedEntitlement) {
    return (
      <div className="journalit-settings-tab backend-integration-settings">
        <h3>{t('backend.title')}</h3>
        <p className="setting-item-description">{t('backend.description')}</p>

        <div className="setting-item">
          <div className="setting-item-info">
            <div className="setting-item-name">
              {t('backend.status.checking')}
            </div>
            <div className="setting-item-description">
              {t('backend.status.checking')}
            </div>
          </div>

          <div className="setting-item-control">
            <LoadingSpinner size="small" message="" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="journalit-settings-tab backend-integration-settings">
      {source ? (
        <FocusedTradeSyncContent
          plugin={plugin}
          mode={mode}
          source={source}
          enabled={selectedSourceEnabled}
          canCreateCTraderConnections={canUseCTraderSync}
          onCTraderCatalogLoaded={applyCatalogPresence}
          isPro={isPro}
          onRefresh={() => handleRefresh(source)}
        />
      ) : (
        <ProviderSection
          plugin={plugin}
          mode={mode}
          entitlements={{
            metatrader: canUseMetatraderSync,
            tradovate: isPro,
            rithmic: canUseRithmicSync,
            ctrader: canUseCTraderPanel,
            hyperliquid: isPro,
          }}
          canCreateCTraderConnections={canUseCTraderSync}
          onCTraderCatalogLoaded={applyCatalogPresence}
          isPro={isPro}
          onRefresh={handleRefresh}
        />
      )}
    </div>
  );
};

TradeSyncTab.displayName = 'TradeSyncTab';
