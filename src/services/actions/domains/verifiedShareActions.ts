import { t } from '../../../lang/helpers';
import { ApiError } from '../../../types/errors';
import type { VerifiedShareLink } from '../../share/VerifiedShareClient';
import { VERIFIED_REVIEW_LINK_LABELS } from '../../share/verifiedReviewPeriod';
import { VerifiedSharesUnavailableError } from '../../agent/configuration/verifiedShareConfiguration';
import { ActionExecutionError, ActionPlanError } from '../ActionErrors';
import type { ActionDefinition, ActionDefinitions } from '../ActionTypes';
import { throwIfAborted } from './tradeActionSupport';

export interface VerifiedShareActionDependencies {
  list(
    before: string | null
  ): Promise<{ links: VerifiedShareLink[]; nextBefore: string | null }>;
  revoke(code: string): Promise<void>;
  now(): Date;
}

async function findLink(
  deps: VerifiedShareActionDependencies,
  code: string,
  signal: AbortSignal
): Promise<VerifiedShareLink | null> {
  let before: string | null = null;
  for (;;) {
    throwIfAborted(signal);
    const result = await deps.list(before);
    const link = result.links.find((candidate) => candidate.code === code);
    if (link) return link;
    if (!result.nextBefore) return null;
    before = result.nextBefore;
  }
}

export function createVerifiedShareActions(
  deps: VerifiedShareActionDependencies
): Pick<ActionDefinitions, 'verified_share.revoke'> {
  const revoke: ActionDefinition<'verified_share.revoke'> = {
    async plan(input, context) {
      throwIfAborted(context.signal);
      const link = await findLink(deps, input.code, context.signal);
      if (!link) throw new ActionPlanError('not_found', 'code');
      const alreadyRevoked = link.revokedAt !== null;
      const subject =
        link.kind === 'trade'
          ? link.trade.symbol
          : t(VERIFIED_REVIEW_LINK_LABELS[link.review.period.kind]);
      return {
        target: `verified_share:${link.code}`,
        summary: {
          code: link.code,
          ...(link.kind === 'trade' ? { instrument: link.trade.symbol } : {}),
          created_at: link.createdAt,
          already_revoked: alreadyRevoked,
        },
        affectedNotes: 0,
        display: {
          target: `${subject} · ${link.code}`,
          changes: alreadyRevoked ? [] : [t('actions.verified-share.revoke')],
        },
        execute: async (signal) => {
          let current: VerifiedShareLink | null;
          try {
            current = await findLink(deps, link.code, signal);
          } catch (error) {
            throwIfAborted(signal);
            const signedOut =
              error instanceof VerifiedSharesUnavailableError &&
              error.signedOut;
            throw new ActionExecutionError('write_failed', !signedOut);
          }
          throwIfAborted(signal);
          if (!current) throw new ActionExecutionError('not_found', false);
          if (current.revokedAt !== null) {
            return { code: current.code, revoked_at: current.revokedAt };
          }
          try {
            await deps.revoke(current.code);
          } catch (error) {
            if (error instanceof ApiError && error.statusCode === 404) {
              throw new ActionExecutionError('not_found', false);
            }
            throw new ActionExecutionError('write_failed', true);
          }
          return { code: current.code, revoked_at: deps.now().toISOString() };
        },
      };
    },
  };
  return { 'verified_share.revoke': revoke };
}
