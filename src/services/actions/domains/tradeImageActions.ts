import { normalizePath, TFile, type App } from 'obsidian';
import { tPlural } from '../../../lang/helpers';
import {
  agentImageUploadExtension,
  AgentImageUploadNotFoundError,
  type AgentImageUpload,
  type AgentImageUploadMediaType,
} from '../../agent/media/agentImageUploads';
import { agentMediaId, sha256Hex } from '../../agent/media/agentMediaIdentity';
import {
  listAgentOwnerMedia,
  type AgentMediaOwner,
} from '../../agent/media/agentOwnerMedia';
import type { AgentTradeIdentityService } from '../../agent/identity/AgentTradeIdentityService';
import type { PlannedTradeService } from '../../plannedTrade/PlannedTradeService';
import { imageService } from '../../image/ImageService';
import { TradeRevisionConflictError } from '../../trade/core/TradeCommandService';
import {
  getTradeMediaOwner,
  isManagedTradeMediaPath,
} from '../../trade/core/TradeMediaOwnership';
import {
  TradeJournalPartialWriteError,
  type TradeData,
  type TradeService,
} from '../../trade/TradeService';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type { ActionDefinition, ActionDefinitions } from '../ActionTypes';
import {
  normalizeExtractedTradeData,
  throwIfAborted,
} from './tradeActionSupport';
import {
  findPlan,
  planWriteError,
  previewPlan,
  type PlanLookup,
} from './tradePlanSupport';

type TradeImageActionId = 'trade.add_images' | 'trade.remove_images';


const MAX_TRADE_IMAGES = 100;

interface TradeImageActionDependencies {
  app: Pick<App, 'fileManager' | 'vault'>;
  tradeIdentityService: Pick<
    AgentTradeIdentityService,
    'listTradeIdentitiesStrict'
  >;
  tradeService: Pick<
    TradeService,
    | 'getCurrentTradeMutationRevision'
    | 'extractTradeDataFromDisk'
    | 'updateTradeJournalEntry'
  >;
  
  tradeMedia(
    tradeId: string,
    signal: AbortSignal
  ): Promise<AgentMediaOwner | null>;
  resolveMediaFile(source: string, sourcePath: string): TFile | null;
  resolveImageUrl(url: string, sourcePath: string): Promise<string>;
  
  downloadImageUpload(uploadId: string): Promise<AgentImageUpload>;
  getPlannedTradeService: () => Promise<
    Pick<
      PlannedTradeService,
      | 'getAgentPlans'
      | 'readPlanRevision'
      | 'readPlanSnapshot'
      | 'getPlanFile'
      | 'mediaFolderFor'
      | 'ownsMedia'
      | 'changeImages'
    >
  >;
}


interface PlannedUpload {
  readonly uploadId: string;
  readonly mediaType: AgentImageUploadMediaType;
  readonly byteSize: number;
  readonly sha256: string;
}


type PlannedTradeImage =
  
  | { readonly kind: 'url'; readonly entry: string }
  
  | { readonly kind: 'copy'; readonly entry: string; readonly file: TFile }
  
  | { readonly kind: 'upload'; readonly upload: PlannedUpload };

async function uploadDigest(upload: AgentImageUpload): Promise<string> {
  return sha256Hex(new Uint8Array(upload.data));
}

interface ImageOwner {
  readonly tradeId: string;
  readonly file: TFile;
  readonly images: readonly string[];
  readonly baseRevision: number;
  readonly mediaFolder: { directory: string; namePrefix: string } | null;
  ownsUpload(path: string): boolean;
  writeImages(images: { add?: string[]; remove?: string[] }): Promise<number>;
}

function tradeInstrument(data: TradeData): string | undefined {
  return typeof data.instrument === 'string' ? data.instrument : undefined;
}


export function createTradeImageActions(
  deps: TradeImageActionDependencies
): Pick<ActionDefinitions, TradeImageActionId> {
  const planLookup: PlanLookup = {
    getPlannedTradeService: deps.getPlannedTradeService,
    tradeIdentityService: deps.tradeIdentityService,
  };

  const tradeOwner = async (
    record: { tradeId: string; file: TFile },
    signal: AbortSignal
  ): Promise<ImageOwner> => {
    const revision = await deps.tradeService.getCurrentTradeMutationRevision(
      record.file.path
    );
    const data = normalizeExtractedTradeData(
      await deps.tradeService.extractTradeDataFromDisk(record.file)
    );
    throwIfAborted(signal);
    if (!data) throw new ActionPlanError('not_found', 'trade_id');
    const instrument = tradeInstrument(data);
    const media = getTradeMediaOwner(record.file.path, instrument);
    return {
      tradeId: record.tradeId,
      file: record.file,
      images: data.images ?? [],
      baseRevision: revision.tradeRevision,
      mediaFolder: media
        ? {
            directory: media.directory,
            namePrefix: media.fileNamePrefix.slice(0, -1),
          }
        : null,
      ownsUpload: (path) =>
        isManagedTradeMediaPath({
          mediaPath: path,
          tradeFilePath: record.file.path,
          instrument,
        }),
      writeImages: async (images) => {
        try {
          return (
            await deps.tradeService.updateTradeJournalEntry(
              record.file.path,
              { images },
              revision
            )
          ).tradeRevision;
        } catch (error) {
          if (error instanceof TradeJournalPartialWriteError) {
            throw new ActionExecutionError('outcome_unknown', false);
          }
          if (error instanceof TradeRevisionConflictError) {
            throw new ActionExecutionError('conflict', false);
          }
          throw new ActionExecutionError('write_failed', true);
        }
      },
    };
  };

  const planOwner = async (
    tradeId: string,
    signal: AbortSignal
  ): Promise<ImageOwner | null> => {
    const found = await findPlan(planLookup, tradeId);
    if (!found) return null;
    const previewed = await previewPlan(planLookup, found, 'trade_id');
    const { plan } = previewed;
    const plans = await deps.getPlannedTradeService();
    const file = plans.getPlanFile(plan.path);
    throwIfAborted(signal);
    if (!file) throw new ActionPlanError('not_found', 'trade_id');
    const media = plans.mediaFolderFor(plan, plan.path);
    return {
      tradeId,
      file,
      images: plan.images,
      baseRevision: plan.tradeRevision ?? 0,
      mediaFolder: {
        directory: media.folder,
        namePrefix: media.fileNamePrefix,
      },
      ownsUpload: (path) => plans.ownsMedia(plan.path, path),
      writeImages: async (images) => {
        try {
          await plans.changeImages(plan.path, images, previewed.revision);
        } catch (error) {
          throw await planWriteError(planLookup, previewed, error);
        }
        const after = await findPlan(planLookup, tradeId).catch(
          () => undefined
        );
        if (!after) throw new ActionExecutionError('outcome_unknown', false);
        return after.tradeRevision ?? 0;
      },
    };
  };

  const readOwner = async (
    tradeId: string,
    signal: AbortSignal
  ): Promise<ImageOwner> => {
    const record = (
      await deps.tradeIdentityService.listTradeIdentitiesStrict()
    ).find((candidate) => candidate.tradeId === tradeId);
    throwIfAborted(signal);
    const owner = record
      ? await tradeOwner(record, signal)
      : await planOwner(tradeId, signal);
    if (!owner) throw new ActionPlanError('not_found', 'trade_id');
    return owner;
  };

  
  const ownMedia = async (
    stored: ImageOwner,
    installationId: string
  ): Promise<Map<string, { source: string; file: TFile }>> =>
    new Map(
      (
        await listAgentOwnerMedia({
          owner: { file: stored.file, sources: stored.images },
          installationId,
          resolveMediaFile: (path, sourcePath) =>
            deps.resolveMediaFile(path, sourcePath),
        })
      ).map((media) => [
        media.mediaId,
        { source: media.source, file: media.file },
      ])
    );

  
  const saveIntoTrade = async (
    stored: ImageOwner,
    data: ArrayBuffer,
    fileName: string
  ): Promise<string> => {
    const folder = stored.mediaFolder;
    if (!folder) throw new Error('The trade has no media folder');
    return normalizePath(
      await imageService.saveImage(
        new File([data], fileName),
        folder.directory,
        folder.namePrefix
      )
    );
  };

  const saveImage = async (
    stored: ImageOwner,
    image: PlannedTradeImage
  ): Promise<string> => {
    switch (image.kind) {
      case 'url':
        return image.entry;
      case 'copy':
        return saveIntoTrade(
          stored,
          await deps.app.vault.readBinary(image.file),
          image.file.name
        );
      case 'upload': {
        const planned = image.upload;
        let upload: AgentImageUpload;
        try {
          upload = await deps.downloadImageUpload(planned.uploadId);
        } catch (error) {
          
          if (error instanceof AgentImageUploadNotFoundError) {
            throw new ActionExecutionError('not_found', false);
          }
          throw error;
        }
        if (
          upload.mediaType !== planned.mediaType ||
          upload.data.byteLength !== planned.byteSize ||
          (await uploadDigest(upload)) !== planned.sha256
        ) {
          throw new ActionExecutionError('conflict', false);
        }
        return saveIntoTrade(
          stored,
          upload.data,
          `image.${agentImageUploadExtension(upload.mediaType)}`
        );
      }
    }
  };

  const trashFiles = async (files: TFile[], purpose: string): Promise<void> => {
    await Promise.all(
      files.map((file) =>
        deps.app.fileManager
          .trashFile(file)
          .catch((error: unknown) =>
            console.warn(`[Journalit] Could not ${purpose}:`, error)
          )
      )
    );
  };

  const add: ActionDefinition<'trade.add_images'> = {
    async plan(input, context) {
      const { signal, installationId } = context;
      throwIfAborted(signal);
      if (installationId === undefined) {
        throw new ActionPlanError('unsupported_capability', 'sources');
      }
      const stored = await readOwner(input.trade_id, signal);
      const sourcePath = stored.file.path;
      
      
      
      const uploadIds = input.sources.flatMap((source) =>
        'upload_id' in source ? [source.upload_id] : []
      );
      if (new Set(uploadIds).size !== uploadIds.length) {
        throw new ActionPlanError('invalid_request', 'sources');
      }
      if (stored.images.length + input.sources.length > MAX_TRADE_IMAGES) {
        throw new ActionPlanError('limit_exceeded', 'sources');
      }
      if (
        input.sources.some((source) => !('url' in source)) &&
        !stored.mediaFolder
      ) {
        throw new ActionPlanError('invalid_request', 'sources');
      }
      
      
      
      
      const added: PlannedTradeImage[] = [];
      for (const source of input.sources) {
        throwIfAborted(signal);
        if ('url' in source) {
          try {
            const entry = await deps.resolveImageUrl(source.url, sourcePath);
            added.push({ kind: 'url', entry });
          } catch {
            throw new ActionPlanError('invalid_request', 'sources');
          }
          continue;
        }
        if ('upload_id' in source) {
          let upload: AgentImageUpload;
          try {
            upload = await deps.downloadImageUpload(source.upload_id);
          } catch (error) {
            if (error instanceof AgentImageUploadNotFoundError) {
              throw new ActionPlanError('not_found', 'sources');
            }
            throw error;
          }
          added.push({
            kind: 'upload',
            upload: {
              uploadId: upload.uploadId,
              mediaType: upload.mediaType,
              byteSize: upload.data.byteLength,
              sha256: await uploadDigest(upload),
            },
          });
          continue;
        }
        const owner = await deps.tradeMedia(source.trade_id, signal);
        if (!owner) throw new ActionPlanError('not_found', 'sources');
        const match = (
          await listAgentOwnerMedia({
            owner,
            installationId,
            resolveMediaFile: (path, ownerPath) =>
              deps.resolveMediaFile(path, ownerPath),
          })
        ).find((media) => media.mediaId === source.media_id);
        if (!match) throw new ActionPlanError('not_found', 'sources');
        added.push({ kind: 'copy', entry: match.file.path, file: match.file });
      }
      throwIfAborted(signal);
      
      
      
      const shown = new Set(stored.images);
      for (const media of (await ownMedia(stored, installationId)).values()) {
        shown.add(media.file.path);
      }
      const entries = added.flatMap((image) =>
        image.kind === 'upload' ? [] : [image.entry]
      );
      if (
        entries.some((entry) => shown.has(entry)) ||
        new Set(entries).size !== entries.length
      ) {
        throw new ActionPlanError('invalid_request', 'sources');
      }
      const uploads = added.flatMap((image) =>
        image.kind === 'upload'
          ? [
              {
                upload_id: image.upload.uploadId,
                media_type: image.upload.mediaType,
                byte_size: image.upload.byteSize,
              },
            ]
          : []
      );
      return {
        target: `trade:${stored.tradeId}:images`,
        writes: [`note:${sourcePath}`],
        summary: {
          trade_id: input.trade_id,
          base_revision: stored.baseRevision,
          image_count: added.length,
          ...(uploads.length > 0 ? { uploads } : {}),
        },
        affectedNotes: 1,
        display: {
          target: stored.file.basename,
          changes: [tPlural('actions.review.images.add', added.length)],
        },
        execute: async (executionSignal) => {
          throwIfAborted(executionSignal);
          
          const written: string[] = [];
          const copies: string[] = [];
          
          const discardCopies = () =>
            trashFiles(
              copies.flatMap((path) => {
                const copy = deps.app.vault.getAbstractFileByPath(path);
                return copy instanceof TFile ? [copy] : [];
              }),
              'remove an unused trade image copy'
            );
          for (const image of added) {
            let path: string;
            try {
              
              path = await saveImage(stored, image);
            } catch (error) {
              await discardCopies();
              if (error instanceof ActionExecutionError) throw error;
              throw new ActionExecutionError('write_failed', true);
            }
            written.push(path);
            if (image.kind !== 'url') copies.push(path);
          }
          let revision: number;
          try {
            revision = await stored.writeImages({ add: written });
          } catch (error) {
            if (
              !(error instanceof ActionExecutionError) ||
              error.code !== 'outcome_unknown'
            ) {
              await discardCopies();
            }
            throw error;
          }
          const urls = added.flatMap((image) =>
            image.kind === 'url' ? [image.entry] : []
          );
          return {
            trade_id: input.trade_id,
            trade_revision: revision,
            media_ids: await Promise.all(
              copies.map((path) => agentMediaId(installationId, path))
            ),
            ...(urls.length > 0 ? { urls } : {}),
          };
        },
      };
    },
  };

  const remove: ActionDefinition<'trade.remove_images'> = {
    async plan(input, context) {
      const { signal, installationId } = context;
      throwIfAborted(signal);
      if (installationId === undefined) {
        throw new ActionPlanError('unsupported_capability', 'media_ids');
      }
      const stored = await readOwner(input.trade_id, signal);
      const media = await ownMedia(stored, installationId);
      const removed = new Set<string>();
      const uploads: TFile[] = [];
      for (const mediaId of input.media_ids ?? []) {
        const found = media.get(mediaId);
        if (!found) throw new ActionPlanError('not_found', 'media_ids');
        removed.add(found.source);
        
        
        if (stored.ownsUpload(found.file.path)) {
          uploads.push(found.file);
        }
      }
      const storedImages = new Set(stored.images);
      for (const url of input.urls ?? []) {
        if (!storedImages.has(url)) {
          throw new ActionPlanError('not_found', 'urls');
        }
        removed.add(url);
      }
      const count = (input.media_ids?.length ?? 0) + (input.urls?.length ?? 0);
      return {
        target: `trade:${stored.tradeId}:images`,
        writes: [`note:${stored.file.path}`],
        summary: {
          trade_id: input.trade_id,
          base_revision: stored.baseRevision,
          image_count: count,
        },
        affectedNotes: 1,
        display: {
          target: stored.file.basename,
          changes: [tPlural('actions.review.images.remove', count)],
        },
        execute: async (executionSignal) => {
          throwIfAborted(executionSignal);
          const revision = await stored.writeImages({ remove: [...removed] });
          
          
          await trashFiles(uploads, 'move a removed trade image to the trash');
          return { trade_id: input.trade_id, trade_revision: revision };
        },
      };
    },
  };

  return { 'trade.add_images': add, 'trade.remove_images': remove };
}
