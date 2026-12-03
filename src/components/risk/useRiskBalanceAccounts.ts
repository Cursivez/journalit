import { useEffect, useState } from 'react';
import type JournalitPlugin from '../../main';
import { eventBus } from '../../services/events/EventBus';
import {
  readRiskBalanceAccounts,
  type RiskBalanceAccount,
} from '../../services/trade/core/TradeRiskBalance';

const EMPTY_ACCOUNTS: readonly RiskBalanceAccount[] = [];

export function useRiskBalanceAccounts(
  plugin: JournalitPlugin,
  enabled: boolean
) {
  const [result, setResult] = useState<{
    accounts: readonly RiskBalanceAccount[];
    loading: boolean;
  }>({ accounts: EMPTY_ACCOUNTS, loading: true });

  useEffect(() => {
    if (!enabled) return;
    let revision = 0;
    const refresh = async () => {
      const request = ++revision;
      setResult((result) => ({ ...result, loading: true }));
      let accounts = EMPTY_ACCOUNTS;
      try {
        accounts = await readRiskBalanceAccounts(plugin);
      } catch (error) {
        if (request === revision)
          console.error(
            'Could not read account balances for trade risk:',
            error
          );
      } finally {
        if (request === revision) setResult({ accounts, loading: false });
      }
    };
    const onChanged = () => void refresh();
    const unsubscribeAccount = eventBus.subscribe('account:changed', onChanged);
    const unsubscribeTrade = eventBus.subscribe(
      'trade-data:changed',
      onChanged
    );
    void refresh();
    return () => {
      revision++;
      unsubscribeAccount();
      unsubscribeTrade();
    };
  }, [enabled, plugin]);

  return { accounts: result.accounts, loading: enabled && result.loading };
}
