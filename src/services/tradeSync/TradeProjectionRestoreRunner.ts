import type JournalitPlugin from '../../main';
import { logger } from '../../utils/logger';
import { ApiClient } from '../backend/ApiClient';
import { SubscriptionTierService } from '../backend/SubscriptionTierService';
import type { TradeProjectionClient } from './TradeProjectionClient';
import { TradeProjectionAccountMappingService } from './TradeProjectionAccountMappingService';
import { loadAllProjectionPages } from './TradeProjectionPagination';
import {
  flushTradeProjectionAcks,
  getTradeProjectionVaultId,
} from './TradeProjectionAckQueue';
import {
  createTradeProjectionOwnershipGuard,
  getTradeProjectionOwnerId,
} from './TradeProjectionOwnership';
import { isRestoreTradeProjectionGeneration } from './TradeProjectionGeneration';
import { TradeProjectionRestoreService } from './TradeProjectionRestoreService';
import { projectedTradesByBackendId } from './TradeProjectionWriter';
import type { TradeData } from '../trade/TradeService';
import type {
  BrokerSyncAccountBinding,
  BrokerSyncDiagnostics,
  BrokerSyncProvider,
} from './BrokerSyncProvider';
import type {
  BrokerClientOperationContext,
  BrokerProjectionOperationContext,
  BrokerSyncProviderId,
  TradeProjection,
  TradeProjectionAccountInventoryItem,
  TradeProjectionSyncResult,
} from './types';

const PAGE_LIMIT = 100;

export function emptyTradeProjectionSyncResult(): TradeProjectionSyncResult {
  return {
    accountCount: 0,
    writtenCount: 0,
    failedCount: 0,
    pendingCount: 0,
  };
}

export class TradeProjectionRestoreRunner {
  private readonly mappings: TradeProjectionAccountMappingService;
  private readonly restoreService: TradeProjectionRestoreService;

  constructor(
    private readonly plugin: JournalitPlugin,
    private readonly projectionClient: TradeProjectionClient,
    private readonly diagnostics: BrokerSyncDiagnostics,
    private readonly providers: BrokerSyncProvider[],
    private readonly isStopped: () => boolean
  ) {
    this.mappings = new TradeProjectionAccountMappingService(projectionClient);
    this.restoreService = new TradeProjectionRestoreService(
      plugin,
      projectionClient
    );
  }

  async run(
    operation?: BrokerProjectionOperationContext
  ): Promise<TradeProjectionSyncResult> {
    return this.restoreAccounts(operation);
  }

  async runForRemappedAccounts(
    accountBindings: BrokerSyncAccountBinding[],
    operation?: BrokerProjectionOperationContext
  ): Promise<TradeProjectionSyncResult> {
    return this.restoreAccounts(operation, accountBindings);
  }

  private async restoreAccounts(
    operation?: BrokerProjectionOperationContext,
    accountBindings?: BrokerSyncAccountBinding[]
  ): Promise<TradeProjectionSyncResult> {
    await this.plugin.canonicalProjectionMigrationService?.run();
    if (this.isStopped()) return emptyTradeProjectionSyncResult();
    if (!ApiClient.getAuthToken() || navigator.onLine === false) {
      return emptyTradeProjectionSyncResult();
    }
    if (
      this.plugin.settings.backendIntegration?.subscriptionTier !== 'premium'
    ) {
      return emptyTradeProjectionSyncResult();
    }
    const initiatingUserId = await this.resolveProjectionOwner();
    if (!initiatingUserId) return emptyTradeProjectionSyncResult();
    const ownershipChanged = createTradeProjectionOwnershipGuard(
      this.plugin,
      initiatingUserId
    );
    const shouldStop = () => this.isStopped() || ownershipChanged();
    if (operation && operation.ownerUserId !== initiatingUserId) {
      return emptyTradeProjectionSyncResult();
    }
    async function completeWhileOwned<T>(
      work: () => Promise<T>
    ): Promise<{ value: T } | null> {
      if (shouldStop()) return null;
      const value = await work();
      return shouldStop() ? null : { value };
    }
    if (!(await completeWhileOwned(() => this.diagnostics.flush()))) {
      return emptyTradeProjectionSyncResult();
    }
    if (
      !(await completeWhileOwned(() =>
        flushTradeProjectionAcks(this.plugin, this.projectionClient, {
          interactiveEntitlement: false,
        })
      ))
    ) {
      return emptyTradeProjectionSyncResult();
    }
    const vaultResult = await completeWhileOwned(() =>
      getTradeProjectionVaultId(this.plugin)
    );
    if (!vaultResult) return emptyTradeProjectionSyncResult();
    const vaultId = vaultResult.value;
    const inventoryResult = await completeWhileOwned(() =>
      Promise.all([
        this.mappings.getInventory(vaultId, {
          interactiveEntitlement: false,
        }),
        accountBindings
          ? Promise.resolve(this.indexAccountBindings(accountBindings))
          : this.loadAccountBindings(),
      ])
    );
    if (!inventoryResult) return emptyTradeProjectionSyncResult();
    const [inventory, connectionIdByCanonicalAccountId] = inventoryResult.value;
    if (operation) {
      await this.diagnostics.record(operation, {
        eventType: 'projection_inventory_loaded',
        ...(inventory.accounts.length > 0
          ? { count: inventory.accounts.length }
          : {}),
      });
    }
    const projectionAccounts: Array<{
      account: TradeProjectionAccountInventoryItem;
      binding?: BrokerSyncAccountBinding;
    }> = [];
    for (const account of inventory.accounts) {
      const binding = connectionIdByCanonicalAccountId.get(account.accountId);
      if (binding) {
        projectionAccounts.push({ account, binding });
        continue;
      }
      if (
        account.mapping
          ? account.pendingCount > 0 ||
            account.failedCount > 0 ||
            account.needsRewriteCount > 0 ||
            account.staleCount > 0
          : account.failedCount > 0
      ) {
        projectionAccounts.push({ account });
      }
    }
    let writtenCount = 0;
    let failedCount = 0;
    let pendingCount = 0;
    let ackFailedCount = 0;
    const importedTrades: NonNullable<
      TradeProjectionSyncResult['importedTrades']
    > = [];
    const catalog = await this.plugin.accountPageService?.getAccountCatalog();
    const catalogById = new Map<string, NonNullable<typeof catalog>[number]>();
    const catalogByName = new Map<
      string,
      NonNullable<typeof catalog>[number]
    >();
    const mappingDiagnosticOperations = new Map<
      string,
      BrokerClientOperationContext
    >();
    const projectionOperations = new Map<
      BrokerSyncProviderId,
      BrokerProjectionOperationContext
    >();
    if (operation) projectionOperations.set(operation.provider, operation);
    const projectionOperationFor = async (provider: BrokerSyncProviderId) => {
      if (!operation) return undefined;
      const existing = projectionOperations.get(provider);
      if (existing) return existing;
      const created = await completeWhileOwned(() =>
        this.diagnostics.createProjectionOperation(
          vaultId,
          provider,
          operation.syncRunId
        )
      );
      if (!created) return undefined;
      projectionOperations.set(provider, created.value);
      return created.value;
    };
    const recordMappingMissing = async (canonicalAccountId: string) => {
      if (!operation) return;
      const binding = connectionIdByCanonicalAccountId.get(canonicalAccountId);
      if (!binding) return;
      const { connectionId, provider } = binding;
      const bindingKey = `${provider}:${connectionId}`;
      let diagnosticOperation = mappingDiagnosticOperations.get(bindingKey);
      if (!diagnosticOperation) {
        const created = await completeWhileOwned(() =>
          this.diagnostics.createConnectionOperation(
            vaultId,
            connectionId,
            provider
          )
        );
        if (!created) return;
        diagnosticOperation = created.value;
        mappingDiagnosticOperations.set(bindingKey, diagnosticOperation);
      }
      await this.diagnostics.record(diagnosticOperation, {
        eventType: 'account_mapping_missing',
        errorCode: 'local_account_mapping_missing',
      });
    };
    for (const localAccount of catalog ?? []) {
      if (localAccount.archived) continue;
      catalogById.set(localAccount.id, localAccount);
      catalogByName.set(
        localAccount.name.trim().toLocaleLowerCase(),
        localAccount
      );
    }
    const localAccountExists = (name: string) =>
      catalog?.length
        ? catalogByName.has(name.trim().toLocaleLowerCase())
        : Object.keys(this.plugin.settings.account?.accountMetadata ?? {}).some(
            (metadataName) =>
              metadataName.trim().toLocaleLowerCase() ===
              name.trim().toLocaleLowerCase()
          );
    let localTradesByBackendId: Promise<Map<string, TradeData[]>> | undefined;
    const strandedImportOnlyProjections = (projections: TradeProjection[]) =>
      this.strandedImportOnlyProjections(projections, () => {
        localTradesByBackendId ??= projectedTradesByBackendId(this.plugin);
        return localTradesByBackendId;
      });
    const restoreInto = async ({
      account,
      binding,
      mappedCatalogAccountById,
      localAccountName,
      projections,
    }: {
      account: TradeProjectionAccountInventoryItem;
      binding?: BrokerSyncAccountBinding;
      mappedCatalogAccountById?: NonNullable<typeof catalog>[number];
      localAccountName: string;
      projections: TradeProjection[];
    }) => {
      if (projections.length === 0) return;
      const mappedCatalogAccount = catalog?.length
        ? (mappedCatalogAccountById ??
          catalogByName.get(localAccountName.trim().toLocaleLowerCase()))
        : undefined;
      const mappingStillExists = catalog?.length
        ? Boolean(mappedCatalogAccount)
        : localAccountExists(localAccountName);
      if (!mappingStillExists) {
        logger.warn(
          'Trade projection skipped because its local account mapping is stale; remap it in Trade Sync settings.'
        );
        failedCount += projections.length;
        await recordMappingMissing(account.accountId);
        return;
      }
      const clientOperation = binding
        ? await projectionOperationFor(binding.provider)
        : undefined;
      if (shouldStop()) return;
      const result = await this.restoreService.restoreProjections({
        accountName: mappedCatalogAccount?.name ?? localAccountName,
        brokerLabel: account.broker,
        projections,
        ownerUserId: initiatingUserId,
        requestOptions: { interactiveEntitlement: false },
        shouldStop,
        clientOperation,
      });
      writtenCount += result.writtenCount + result.duplicateCount;
      failedCount += result.failedCount;
      pendingCount += result.pendingCount;
      ackFailedCount += result.ackFailedCount;
      importedTrades.push(...result.importedTrades);
    };
    for (const { account, binding } of projectionAccounts) {
      if (shouldStop()) return emptyTradeProjectionSyncResult();
      const mappedCatalogAccountById = account.mapping?.localAccountId
        ? catalogById.get(account.mapping.localAccountId)
        : undefined;
      const localAccountName =
        mappedCatalogAccountById?.name ?? account.mapping?.localAccountName;
      if (!localAccountName && binding) {
        await recordMappingMissing(account.accountId);
        continue;
      }
      const loadedProjections = await this.loadAccountProjections(
        vaultId,
        account.accountId,
        shouldStop
      );
      if (binding && localAccountName) {
        await restoreInto({
          account,
          binding,
          mappedCatalogAccountById,
          localAccountName,
          projections: loadedProjections,
        });
      } else if (localAccountName) {
        const stranded = await strandedImportOnlyProjections(loadedProjections);
        await restoreInto({
          account,
          mappedCatalogAccountById,
          localAccountName,
          projections: [
            ...loadedProjections.filter((projection) =>
              isRestoreTradeProjectionGeneration(
                projection.projectionGeneration
              )
            ),
            ...stranded.map(({ projection }) => projection),
          ],
        });
      } else {
        const stranded = await strandedImportOnlyProjections(loadedProjections);
        const projectionsByNoteAccount = new Map<string, TradeProjection[]>();
        for (const { projection, noteAccountName } of stranded) {
          if (!noteAccountName || !localAccountExists(noteAccountName)) {
            continue;
          }
          const group = projectionsByNoteAccount.get(noteAccountName) ?? [];
          group.push(projection);
          projectionsByNoteAccount.set(noteAccountName, group);
        }
        for (const [noteAccountName, projections] of projectionsByNoteAccount) {
          if (shouldStop()) return emptyTradeProjectionSyncResult();
          await restoreInto({
            account,
            localAccountName: noteAccountName,
            projections,
          });
        }
      }
      if (shouldStop()) return emptyTradeProjectionSyncResult();
    }
    return {
      accountCount: projectionAccounts.length,
      writtenCount,
      failedCount,
      pendingCount,
      ...(ackFailedCount > 0 ? { ackFailedCount } : {}),
      ...(importedTrades.length > 0 ? { importedTrades } : {}),
    };
  }

  private async loadAccountBindings(): Promise<
    Map<string, BrokerSyncAccountBinding>
  > {
    const bindingLists = await Promise.all(
      this.providers.map((provider) =>
        provider.listSyncEnabledAccountBindings()
      )
    );
    const bindings: BrokerSyncAccountBinding[] = [];
    for (const providerBindings of bindingLists) {
      for (const binding of providerBindings) {
        bindings.push(binding);
      }
    }
    return this.indexAccountBindings(bindings);
  }

  private indexAccountBindings(
    bindings: BrokerSyncAccountBinding[]
  ): Map<string, BrokerSyncAccountBinding> {
    const connectionIdByCanonicalAccountId = new Map<
      string,
      BrokerSyncAccountBinding
    >();
    for (const binding of bindings) {
      connectionIdByCanonicalAccountId.set(binding.canonicalAccountId, binding);
    }
    return connectionIdByCanonicalAccountId;
  }

  private async resolveProjectionOwner(): Promise<string> {
    const existingOwner = getTradeProjectionOwnerId(this.plugin);
    if (existingOwner) return existingOwner;

    await new SubscriptionTierService(this.plugin).refreshTier(
      'trade projection owner bootstrap'
    );
    return getTradeProjectionOwnerId(this.plugin);
  }

  private async strandedImportOnlyProjections(
    projections: TradeProjection[],
    loadLocalTradesByBackendId: () => Promise<Map<string, TradeData[]>>
  ): Promise<Array<{ projection: TradeProjection; noteAccountName?: string }>> {
    const candidates = projections.filter(
      (projection) =>
        projection.projectionStatus === 'failed' &&
        !isRestoreTradeProjectionGeneration(projection.projectionGeneration)
    );
    if (candidates.length === 0) return [];
    const localTradesByBackendId = await loadLocalTradesByBackendId();
    return candidates.flatMap((projection) => {
      const [localTrade, ...duplicates] =
        localTradesByBackendId.get(projection.id) ?? [];
      if (
        duplicates.length > 0 ||
        localTrade?.canonicalTradeVersion !== projection.version
      ) {
        return [];
      }
      const [noteAccountName, ...otherAccounts] = localTrade.account ?? [];
      return [
        {
          projection,
          ...(noteAccountName && otherAccounts.length === 0
            ? { noteAccountName }
            : {}),
        },
      ];
    });
  }

  private async loadAccountProjections(
    vaultId: string,
    accountId: string,
    shouldStop: () => boolean
  ): Promise<TradeProjection[]> {
    return loadAllProjectionPages(async (cursor) => {
      if (shouldStop()) throw new Error('Trade Projection sync stopped');
      const response = await this.projectionClient.getRestorableProjections(
        {
          vaultId,
          accountId,
          limit: PAGE_LIMIT,
          cursor,
        },
        {
          interactiveEntitlement: false,
        }
      );
      if (shouldStop()) throw new Error('Trade Projection sync stopped');
      return response;
    });
  }
}
