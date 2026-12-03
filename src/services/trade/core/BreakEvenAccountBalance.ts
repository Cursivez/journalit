import { isTradeOpenWithContext } from '../../../utils/tradeStatusUtils';
import { CurrencyCode } from '../../../utils/currencyConfig';
import { normalizeTradeExecution } from './TradeExecutionNormalization';
import {
  readBreakEvenRangeAtClose,
  resolveBreakEvenRange,
  type BreakEvenRangeSettings,
  type BreakEvenRangeAtClose,
} from '../../../utils/breakEvenRange';
import {
  normalizeAccountLookupKey,
  normalizeTradeAccountIdentity,
} from './TradeAccountIdentity';

interface BreakEvenAccountBalanceAccountSnapshot {
  name: string;
  currentBalance: unknown;
  lifetimeBalance?: number;
  currency?: string;
  id?: string | number | null;
  accountId?: string | number | null;
}

export interface BreakEvenAccountBalanceSnapshot {
  accountKey: string;
  balance: number;
  currency?: string;
}

export type BreakEvenAccountBalanceLookup = Map<
  string,
  BreakEvenAccountBalanceSnapshot
>;

interface BreakEvenAccountBalanceResolution {
  singleBalance?: number;
  singleBalanceCurrency?: string;
  totalBalance?: number;
  totalBalanceCurrency?: string;
  unresolved: boolean;
  requiredLookupKeys: string[];
  resolvedSnapshots: BreakEvenAccountBalanceSnapshot[];
}

interface BreakEvenAccountBalanceFields {
  breakEvenAccountCurrentBalanceSnapshots?: BreakEvenAccountBalanceSnapshot[];
  breakEvenAccountCurrentBalance?: number;
  breakEvenAccountCurrentBalanceCurrency?: string;
  breakEvenAccountCurrentBalanceTotal?: number;
  breakEvenAccountCurrentBalanceTotalCurrency?: string;
}

interface BreakEvenAccountPageServiceLike {
  getAllEnhancedAccounts(): Promise<BreakEvenAccountBalanceAccountSnapshot[]>;
  getAllEnhancedAccountsOrThrow?(): Promise<
    BreakEvenAccountBalanceAccountSnapshot[]
  >;
}

interface BreakEvenAccountPluginLike {
  settings?: {
    trade?: BreakEvenRangeSettings;
    general?: { currency?: string };
  };
  accountPageService?: BreakEvenAccountPageServiceLike | null;
  serviceManager?: {
    getAccountPageService?: () =>
      | BreakEvenAccountPageServiceLike
      | Promise<BreakEvenAccountPageServiceLike>;
  } | null;
}

const toLookupString = (value: string | number | null | undefined): string =>
  value === null || value === undefined ? '' : String(value);

const getGeneratedAccountIdentityAliases = (accountName: string): string[] => {
  const generatedId = accountName.replace(/[^a-zA-Z0-9]/g, '-');
  return generatedId ? [generatedId, `account-${generatedId}`] : [];
};

export const buildBreakEvenAccountBalanceLookup = (
  accounts: BreakEvenAccountBalanceAccountSnapshot[]
): BreakEvenAccountBalanceLookup => {
  const lookup: BreakEvenAccountBalanceLookup = new Map();
  const explicitLookupKeys = new Set<string>();
  const generatedAliasCandidates = new Map<
    string,
    Set<BreakEvenAccountBalanceSnapshot>
  >();

  const setExplicitLookup = (
    value: string,
    snapshot: BreakEvenAccountBalanceSnapshot
  ): void => {
    const lookupKey = normalizeAccountLookupKey(value);
    explicitLookupKeys.add(lookupKey);
    lookup.set(lookupKey, snapshot);
  };

  const addGeneratedAliasCandidate = (
    value: string,
    snapshot: BreakEvenAccountBalanceSnapshot
  ): void => {
    const lookupKey = normalizeAccountLookupKey(value);
    const candidates = generatedAliasCandidates.get(lookupKey) ?? new Set();
    candidates.add(snapshot);
    generatedAliasCandidates.set(lookupKey, candidates);
  };

  for (const account of accounts) {
    const balance = Number(account.lifetimeBalance ?? account.currentBalance);
    if (!Number.isFinite(balance)) {
      continue;
    }

    const snapshot: BreakEvenAccountBalanceSnapshot = {
      accountKey: normalizeAccountLookupKey(account.name),
      balance,
      currency: account.currency,
    };

    setExplicitLookup(account.name, snapshot);

    for (const alias of getGeneratedAccountIdentityAliases(account.name)) {
      addGeneratedAliasCandidate(alias, snapshot);
    }

    const id = toLookupString(account.id);
    if (id) {
      setExplicitLookup(id, snapshot);
    }

    const accountId = toLookupString(account.accountId);
    if (accountId) {
      setExplicitLookup(accountId, snapshot);
    }
  }

  for (const [lookupKey, candidates] of generatedAliasCandidates.entries()) {
    if (explicitLookupKeys.has(lookupKey) || candidates.size !== 1) {
      continue;
    }

    lookup.set(lookupKey, Array.from(candidates)[0]);
  }

  return lookup;
};

async function getAccountPageService(
  plugin: BreakEvenAccountPluginLike | null | undefined
) {
  return (
    plugin?.accountPageService ??
    (await plugin?.serviceManager?.getAccountPageService?.())
  );
}

export const fetchBreakEvenAccountBalanceLookup = async (
  plugin?: BreakEvenAccountPluginLike | null,
  options?: { errorMode?: 'fallback' | 'throw' }
): Promise<BreakEvenAccountBalanceLookup> => {
  if (!plugin) {
    return new Map();
  }

  try {
    const service = await getAccountPageService(plugin);
    return buildBreakEvenAccountBalanceLookup(
      (await service?.getAllEnhancedAccounts()) ?? []
    );
  } catch (error) {
    if (options?.errorMode === 'throw') {
      throw error;
    }
    console.error(
      '[BreakEvenAccountBalance] Failed to build account balance lookup for break-even percentage mode:',
      error
    );
    return new Map();
  }
};

export const resolveBreakEvenAccountBalances = (
  trade: object & { account?: unknown },
  accountBalanceLookup: BreakEvenAccountBalanceLookup
): BreakEvenAccountBalanceResolution => {
  const identity = normalizeTradeAccountIdentity(trade);
  const requiredLookupKeys = Array.from(
    new Set([
      ...identity.accountNames.map(normalizeAccountLookupKey),
      ...identity.lookupKeys,
    ])
  );

  const resolvedSnapshotsByKey = requiredLookupKeys.map((lookupKey) =>
    accountBalanceLookup.get(lookupKey)
  );
  const hasFullyResolvedBalances =
    requiredLookupKeys.length > 0 &&
    resolvedSnapshotsByKey.every(
      (snapshot) => snapshot !== undefined && Number.isFinite(snapshot.balance)
    );
  const resolvedSnapshots = Array.from(
    new Set(
      resolvedSnapshotsByKey.filter(
        (snapshot): snapshot is BreakEvenAccountBalanceSnapshot =>
          snapshot !== undefined && Number.isFinite(snapshot.balance)
      )
    )
  );

  const resolution: BreakEvenAccountBalanceResolution = {
    unresolved: !hasFullyResolvedBalances,
    requiredLookupKeys,
    resolvedSnapshots,
  };

  if (!hasFullyResolvedBalances) {
    return resolution;
  }

  if (resolvedSnapshots.length === 1) {
    resolution.singleBalance = resolvedSnapshots[0].balance;
    resolution.singleBalanceCurrency = resolvedSnapshots[0].currency;
  }

  if (resolvedSnapshots.length > 0) {
    const uniqueCurrencies = Array.from(
      new Set(resolvedSnapshots.map((snapshot) => snapshot.currency))
    );
    if (uniqueCurrencies.length === 1) {
      resolution.totalBalance = resolvedSnapshots.reduce(
        (sum, snapshot) => sum + snapshot.balance,
        0
      );
      resolution.totalBalanceCurrency = uniqueCurrencies[0];
    }
  }

  return resolution;
};

const batchBalanceLookups = new WeakMap<
  object,
  Promise<BreakEvenAccountBalanceLookup>
>();

async function loadBalancesForClose(
  plugin: BreakEvenAccountPluginLike | null | undefined
) {
  const service = await getAccountPageService(plugin);
  if (!service?.getAllEnhancedAccountsOrThrow)
    throw new Error('Account balances are unavailable');
  return buildBreakEvenAccountBalanceLookup(
    await service.getAllEnhancedAccountsOrThrow()
  );
}

function fetchBalancesForClose(
  plugin: BreakEvenAccountPluginLike | null | undefined,
  batch?: object
) {
  const cached = batch && batchBalanceLookups.get(batch);
  if (cached) return cached;
  const lookup = loadBalancesForClose(plugin);
  if (batch) {
    batchBalanceLookups.set(batch, lookup);
    void lookup.catch(() => batchBalanceLookups.delete(batch));
  }
  return lookup;
}

function wasClosed(trade: Record<string, unknown> | undefined): boolean {
  if (!trade || trade.type === 'missed-trade' || trade.isMissedTrade === true)
    return false;
  const status = trade.tradeStatus;
  if (status === 'CLOSED') return true;
  if (status === 'CANCELLED') return false;
  return !isTradeOpenWithContext({
    tradeStatus: typeof status === 'string' ? status : undefined,
    exitTime:
      typeof trade.exitTime === 'string' || trade.exitTime instanceof Date
        ? trade.exitTime
        : undefined,
    pnl: typeof trade.pnl === 'number' ? trade.pnl : undefined,
    ...normalizeTradeExecution(trade, { deriveMissingExplicitness: true }),
  });
}

export async function resolveBreakEvenRangeForWrite({
  closesTrade,
  existing,
  trade,
  plugin,
  batch,
}: {
  closesTrade: boolean;
  existing?: Record<string, unknown>;
  trade: object & { account?: unknown };
  plugin: BreakEvenAccountPluginLike | null | undefined;
  batch?: object;
}): Promise<BreakEvenRangeAtClose | undefined> {
  if (
    !closesTrade ||
    (existing && readBreakEvenRangeAtClose(existing)) ||
    wasClosed(existing)
  ) {
    return undefined;
  }

  const settings = { ...plugin?.settings?.trade };
  const baseCurrency =
    plugin?.settings?.general?.currency?.trim().toUpperCase() ||
    CurrencyCode.USD;
  if (settings.breakEvenThresholdMode !== 'percentage_current_balance') {
    const range = resolveBreakEvenRange(settings);
    return range ? { ...range, currency: baseCurrency } : 'unresolved';
  }

  const lookup = await fetchBalancesForClose(plugin, batch);
  const {
    singleBalance,
    totalBalance,
    singleBalanceCurrency,
    totalBalanceCurrency,
  } = resolveBreakEvenAccountBalances(trade, lookup);
  const range = resolveBreakEvenRange(settings, totalBalance ?? singleBalance);
  const currency =
    (totalBalanceCurrency ?? singleBalanceCurrency)?.trim().toUpperCase() ||
    baseCurrency;
  return range ? { ...range, currency } : 'unresolved';
}

export const getBreakEvenAccountBalanceFields = (
  resolution: BreakEvenAccountBalanceResolution
): BreakEvenAccountBalanceFields => ({
  breakEvenAccountCurrentBalanceSnapshots: resolution.unresolved
    ? undefined
    : resolution.resolvedSnapshots,
  breakEvenAccountCurrentBalance: resolution.singleBalance,
  breakEvenAccountCurrentBalanceCurrency: resolution.singleBalanceCurrency,
  breakEvenAccountCurrentBalanceTotal: resolution.totalBalance,
  breakEvenAccountCurrentBalanceTotalCurrency: resolution.totalBalanceCurrency,
});

export const attachBreakEvenAccountBalancesToTrade = <
  T extends Record<string, unknown>,
>(
  trade: T,
  accountBalanceLookup: BreakEvenAccountBalanceLookup
): T & BreakEvenAccountBalanceFields => ({
  ...trade,
  ...getBreakEvenAccountBalanceFields(
    resolveBreakEvenAccountBalances(trade, accountBalanceLookup)
  ),
});
