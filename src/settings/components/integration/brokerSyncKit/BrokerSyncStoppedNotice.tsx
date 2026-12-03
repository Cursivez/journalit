import React from 'react';
import { Button } from '../../../../components/ui/Button';
import {
  AlertCircle,
  RefreshCw,
} from '../../../../components/shared/icons/ObsidianIcon';
import { t } from '../../../../lang/helpers';
import type { TranslationKey } from '../../../../lang/locale/en';
import {
  brokerSyncAccountsNoLongerListed,
  brokerSyncStopExplanationKey,
  type BrokerSyncStoppedProvider,
} from '../../../../services/tradeSync/brokerSyncStopped';
import { openExternalUrl } from '../../../../utils/externalLinks';

const PROVIDER_LABELS: Record<BrokerSyncStoppedProvider, TranslationKey> = {
  tradovate: 'trade-sync.source.tradovate',
  rithmic: 'trade-sync.source.rithmic',
  ctrader: 'trade-sync.source.ctrader',
};

interface BrokerSyncStoppedNoticeProps {
  provider: BrokerSyncStoppedProvider;
  connection: {
    displayName: string;
    status: string;
    lastErrorCode?: string;
    accounts: ReadonlyArray<{
      syncEnabled: boolean;
      providerAvailable: boolean;
    }>;
  };
  reconnectUrl: string;
}

export const BrokerSyncStoppedNotice: React.FC<
  BrokerSyncStoppedNoticeProps
> = ({ provider, connection, reconnectUrl }) => {
  const explanationKey = brokerSyncStopExplanationKey(provider, connection);
  if (!explanationKey) return null;
  const message = brokerSyncAccountsNoLongerListed(connection.accounts)
    ? t('trade-sync.sync-stopped.not-listed', {
        broker: t(PROVIDER_LABELS[provider]),
      })
    : `${t(explanationKey)} ${t('trade-sync.sync-stopped.until-reconnect', {
        connection: connection.displayName,
      })}`;
  return (
    <div className="journalit-broker-sync-stopped" role="alert">
      <span className="journalit-broker-sync-stopped__icon journalit-cap-slot">
        <AlertCircle size={16} />
      </span>
      <div className="journalit-broker-sync-stopped__body">
        <strong className="journalit-cap-label">
          {t('trade-sync.sync-stopped.title')}
        </strong>
        <span>{message}</span>
        <Button
          variant="primary"
          size="small"
          onClick={() => openExternalUrl(reconnectUrl)}
        >
          <RefreshCw size={14} />
          {t('trade-sync.sync-stopped.reconnect')}
        </Button>
      </div>
    </div>
  );
};

BrokerSyncStoppedNotice.displayName = 'BrokerSyncStoppedNotice';
