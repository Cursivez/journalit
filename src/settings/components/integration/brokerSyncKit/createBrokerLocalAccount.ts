import type JournalitPlugin from '../../../../main';
import { loadTradeSyncLocalAccounts } from '../../../../services/tradeSync/TradeSyncAccountMappings';
import type { LocalAccountOption } from './types';

export async function createBrokerLocalAccount(
  plugin: JournalitPlugin,
  displayName: string | undefined,
  unavailableNameError: string,
  createdUnavailableError: string
): Promise<{ accountName: string; accounts: LocalAccountOption[] }> {
  const accountName = displayName?.trim();
  if (!accountName || !plugin.accountPageService) {
    throw new Error(unavailableNameError);
  }
  await plugin.accountPageService.updateAccountMetadata(accountName, {});
  const accounts = await loadTradeSyncLocalAccounts(plugin);
  if (!accounts.some((localAccount) => localAccount.name === accountName)) {
    throw new Error(createdUnavailableError);
  }
  return { accountName, accounts };
}
