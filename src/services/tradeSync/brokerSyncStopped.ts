import type { TranslationKey } from '../../lang/locale/en';

export type BrokerSyncStoppedProvider = 'tradovate' | 'rithmic' | 'ctrader';

export function brokerSyncStopExplanationKey(
  provider: BrokerSyncStoppedProvider,
  connection: { status: string; lastErrorCode?: string }
): TranslationKey | null {
  if (connection.status === 'reauthorization_required') {
    switch (provider) {
      case 'tradovate':
        return 'trade-sync.sync-stopped.tradovate.signed-out';
      case 'ctrader':
        return 'trade-sync.sync-stopped.ctrader.approve-again';
      case 'rithmic':
        if (connection.lastErrorCode === 'rithmic_agreements_required') {
          return 'trade-sync.sync-stopped.rithmic.agreements';
        }
        if (connection.lastErrorCode === 'rithmic_invalid_credentials') {
          return 'trade-sync.sync-stopped.rithmic.invalid-credentials';
        }
        return 'trade-sync.sync-stopped.rithmic.log-in-again';
    }
  }
  if (
    provider === 'tradovate' &&
    connection.status === 'error' &&
    connection.lastErrorCode === 'credential_renewal_attempts_exhausted'
  ) {
    return 'trade-sync.sync-stopped.tradovate.renewal-exhausted';
  }
  return null;
}

export function brokerSyncAccountsNoLongerListed(
  accounts: ReadonlyArray<{ syncEnabled: boolean; providerAvailable: boolean }>
): boolean {
  const selected = accounts.filter((account) => account.syncEnabled);
  return (
    selected.length > 0 &&
    selected.every((account) => !account.providerAvailable)
  );
}

export function brokerSyncStopped(
  provider: BrokerSyncStoppedProvider,
  connection: { status: string; lastErrorCode?: string }
): boolean {
  return brokerSyncStopExplanationKey(provider, connection) !== null;
}
