import { ApiClient } from '../backend/ApiClient';
import { eventBus } from '../events/EventBus';
import { ApiError } from '../../types/errors';
import type { AliasProblem } from './alias';
import {
  authHeaders,
  handleTradeSyncHttpError,
  requestTradeSyncWithAuthRetry,
  tradeSyncApiErrorCode,
} from '../tradeSync/http';
import type { AnalyticsDateBasis } from '../../settings/types';

interface VerifiedShareTrade {
  symbol: string;
  direction: string;
  status: string;
  currency: string | null;
  entryTime: string | null;
  exitTime: string | null;
  netProfitLoss: number | null;
}

export type VerifiedReviewPeriodKind =
  | 'day'
  | 'week'
  | 'month'
  | 'quarter'
  | 'year';

export interface VerifiedReviewPeriod {
  kind: VerifiedReviewPeriodKind;
  firstDay: string;
  lastDay: string;
  start: string;
  end: string;
  timeZone: string;
  dateBasis: AnalyticsDateBasis;
}

type VerifiedReviewGroupType = 'prop_firm' | 'sim' | 'live' | 'unknown';

export interface VerifiedReviewGroup {
  type: VerifiedReviewGroupType;
  firm: string | null;
  broker: string | null;
  accounts: number;
  trades: number;
  currency: string | null;
  netProfitLoss: number | null;
}

export interface VerifiedReviewClaim {
  groups: VerifiedReviewGroup[];
  accounts: number;
  verifiedTrades: number;
  unverifiedTrades: number;
  unsyncedTrades: number;
  currency: string | null;
  netProfitLoss: number | null;
}

interface VerifiedShareLinkBase {
  code: string;
  url: string;
  hideDollars: boolean;
  showHandle: boolean;
  createdAt: string;
  revokedAt: string | null;
}

interface VerifiedTradeShareLink extends VerifiedShareLinkBase {
  kind: 'trade';
  tradeId: string;
  tradeVersion: number;
  trade: VerifiedShareTrade;
}

export interface VerifiedReviewShareLink extends VerifiedShareLinkBase {
  kind: 'review';
  review: { period: VerifiedReviewPeriod; claim: VerifiedReviewClaim };
}

export type VerifiedShareLink =
  | VerifiedTradeShareLink
  | VerifiedReviewShareLink;

export interface CreateVerifiedReviewShareRequest {
  period: VerifiedReviewPeriod;
  tradeIds: string[];
  netProfitLoss: number;
  unsyncedTrades: number;
  hideDollars: boolean;
  showHandle: boolean;
}

export interface CreateVerifiedShareRequest {
  tradeId: string;
  tradeVersion: number;
  netProfitLoss: number | null;
  hideDollars: boolean;
  showHandle: boolean;
}

type VerifiedShareRefusal =
  | 'not_verified'
  | 'values_differ'
  | 'trade_changed'
  | 'trade_not_found';

export type CreateVerifiedShareResult =
  | { kind: 'created'; link: VerifiedTradeShareLink }
  | { kind: 'refused'; reason: VerifiedShareRefusal };

export type VerifiedReviewRefusal = 'not_verified' | 'invalid_period';

export interface VerifiedReviewDifference {
  missingFromCard: number;
  notInBrokerRecord: number;
}

export type CreateVerifiedReviewShareResult =
  | { kind: 'created'; link: VerifiedReviewShareLink }
  | { kind: 'refused'; reason: VerifiedReviewRefusal }
  | { kind: 'differs'; difference: VerifiedReviewDifference };

export type SetPublicNameResult =
  | { kind: 'saved'; publicName: string | null }
  | { kind: 'refused'; reason: AliasProblem };

const REFUSALS: readonly VerifiedShareRefusal[] = [
  'not_verified',
  'values_differ',
  'trade_changed',
  'trade_not_found',
];

const GATEWAY_STATUSES = new Set([502, 503, 504]);
const GATEWAY_RETRY_DELAYS_MS = [1000, 2000, 4000, 8000, 15000, 15000];

const CODE_PATTERN = /^[0-9A-Za-z]{12}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return isRecord(value) ? value : null;
}

const nullableString = (value: unknown): value is string | null =>
  value === null || typeof value === 'string';

function decodeTrade(value: unknown): VerifiedShareTrade | null {
  const trade = asRecord(value);
  if (
    !trade ||
    typeof trade.symbol !== 'string' ||
    typeof trade.direction !== 'string' ||
    typeof trade.status !== 'string' ||
    !nullableString(trade.currency) ||
    !nullableString(trade.entryTime) ||
    !nullableString(trade.exitTime) ||
    !(trade.netProfitLoss === null || typeof trade.netProfitLoss === 'number')
  ) {
    return null;
  }
  return {
    symbol: trade.symbol,
    direction: trade.direction,
    status: trade.status,
    currency: trade.currency,
    entryTime: trade.entryTime,
    exitTime: trade.exitTime,
    netProfitLoss: trade.netProfitLoss,
  };
}

const PERIOD_KINDS: readonly VerifiedReviewPeriodKind[] = [
  'day',
  'week',
  'month',
  'quarter',
  'year',
];

const DATE_BASES: readonly AnalyticsDateBasis[] = ['entry', 'exit'];

const GROUP_TYPES: readonly VerifiedReviewGroupType[] = [
  'prop_firm',
  'sim',
  'live',
  'unknown',
];

const count = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0;

const nullableNumber = (value: unknown): value is number | null =>
  value === null || (typeof value === 'number' && Number.isFinite(value));

function decodePeriod(value: unknown): VerifiedReviewPeriod | null {
  const period = asRecord(value);
  const kind = PERIOD_KINDS.find((candidate) => candidate === period?.kind);
  const dateBasis = DATE_BASES.find(
    (candidate) => candidate === period?.dateBasis
  );
  if (
    !period ||
    !kind ||
    !dateBasis ||
    typeof period.firstDay !== 'string' ||
    typeof period.lastDay !== 'string' ||
    typeof period.start !== 'string' ||
    typeof period.end !== 'string' ||
    typeof period.timeZone !== 'string'
  ) {
    return null;
  }
  return {
    kind,
    firstDay: period.firstDay,
    lastDay: period.lastDay,
    start: period.start,
    end: period.end,
    timeZone: period.timeZone,
    dateBasis,
  };
}

function decodeGroup(value: unknown): VerifiedReviewGroup | null {
  const group = asRecord(value);
  const type = GROUP_TYPES.find((candidate) => candidate === group?.type);
  if (
    !group ||
    !type ||
    !nullableString(group.firm) ||
    !nullableString(group.broker) ||
    !count(group.accounts) ||
    !count(group.trades) ||
    !nullableString(group.currency) ||
    !nullableNumber(group.netProfitLoss)
  ) {
    return null;
  }
  return {
    type,
    firm: group.firm,
    broker: group.broker,
    accounts: group.accounts,
    trades: group.trades,
    currency: group.currency,
    netProfitLoss: group.netProfitLoss,
  };
}

function decodeClaim(value: unknown): VerifiedReviewClaim | null {
  const claim = asRecord(value);
  if (
    !claim ||
    !Array.isArray(claim.groups) ||
    !count(claim.accounts) ||
    !count(claim.verifiedTrades) ||
    !count(claim.unverifiedTrades) ||
    !count(claim.unsyncedTrades) ||
    !nullableString(claim.currency) ||
    !nullableNumber(claim.netProfitLoss)
  ) {
    return null;
  }
  const groups = claim.groups.map(decodeGroup);
  if (groups.some((group) => group === null)) return null;
  return {
    groups: groups.filter((group) => group !== null),
    accounts: claim.accounts,
    verifiedTrades: claim.verifiedTrades,
    unverifiedTrades: claim.unverifiedTrades,
    unsyncedTrades: claim.unsyncedTrades,
    currency: claim.currency,
    netProfitLoss: claim.netProfitLoss,
  };
}

function invalidLink(): never {
  throw new ApiError('Invalid verified share response', 502);
}

function decodeVerifiedShareLink(value: unknown): VerifiedShareLink {
  const link = asRecord(value);
  if (
    !link ||
    typeof link.code !== 'string' ||
    !CODE_PATTERN.test(link.code) ||
    typeof link.url !== 'string' ||
    !link.url.endsWith(`/v/${link.code}`) ||
    typeof link.hideDollars !== 'boolean' ||
    typeof link.showHandle !== 'boolean' ||
    typeof link.createdAt !== 'string' ||
    !nullableString(link.revokedAt)
  ) {
    invalidLink();
  }
  const base: VerifiedShareLinkBase = {
    code: link.code,
    url: link.url,
    hideDollars: link.hideDollars,
    showHandle: link.showHandle,
    createdAt: link.createdAt,
    revokedAt: link.revokedAt,
  };
  if (link.kind === 'review') {
    const review = asRecord(link.review);
    const period = decodePeriod(review?.period);
    const claim = decodeClaim(review?.claim);
    if (!period || !claim) invalidLink();
    return { ...base, kind: 'review', review: { period, claim } };
  }
  const trade = decodeTrade(link.trade);
  if (
    link.kind !== 'trade' ||
    !trade ||
    typeof link.tradeId !== 'string' ||
    typeof link.tradeVersion !== 'number'
  ) {
    invalidLink();
  }
  return {
    ...base,
    kind: 'trade',
    tradeId: link.tradeId,
    tradeVersion: link.tradeVersion,
    trade,
  };
}

function createdTradeLink(value: unknown): VerifiedTradeShareLink {
  const link = decodeVerifiedShareLink(asRecord(value)?.share);
  if (link.kind !== 'trade') invalidLink();
  return link;
}

function createdReviewLink(value: unknown): VerifiedReviewShareLink {
  const link = decodeVerifiedShareLink(asRecord(value)?.share);
  if (link.kind !== 'review') invalidLink();
  return link;
}

function decodeDifference(value: unknown): VerifiedReviewDifference {
  const details = asRecord(asRecord(value)?.details);
  const count = (key: string) => {
    const raw = details?.[key];
    return typeof raw === 'number' && Number.isInteger(raw) && raw >= 0
      ? raw
      : 0;
  };
  return {
    missingFromCard: count('missingFromCard'),
    notInBrokerRecord: count('notInBrokerRecord'),
  };
}

function failed(
  status: number,
  token: string | null,
  operation: string
): never {
  handleTradeSyncHttpError(status, token, operation, false);
  throw new ApiError(`${operation} unavailable (${status})`, status);
}

export class VerifiedShareClient {
  async create(
    request: CreateVerifiedShareRequest
  ): Promise<CreateVerifiedShareResult> {
    const { response, requestAuthToken } = await requestTradeSyncWithAuthRetry(
      (authToken) => ({
        url: ApiClient.buildUrl('/api/v1/verified-shares'),
        method: 'POST',
        contentType: 'application/json',
        headers: authHeaders(authToken),
        body: JSON.stringify({
          kind: 'trade',
          tradeId: request.tradeId,
          tradeVersion: request.tradeVersion,
          ...(request.netProfitLoss === null
            ? {}
            : { netProfitLoss: request.netProfitLoss }),
          hideDollars: request.hideDollars,
          showHandle: request.showHandle,
        }),
        throw: false,
      })
    );
    if (
      response.status === 404 ||
      response.status === 409 ||
      response.status === 422
    ) {
      const code = tradeSyncApiErrorCode(response.json);
      const reason = REFUSALS.find((refusal) => refusal === code);
      if (reason) return { kind: 'refused', reason };
    }
    if (response.status < 200 || response.status >= 300) {
      failed(response.status, requestAuthToken, 'Verified share');
    }
    return { kind: 'created', link: createdTradeLink(response.json) };
  }

  async createReview(
    request: CreateVerifiedReviewShareRequest
  ): Promise<CreateVerifiedReviewShareResult> {
    const { response, requestAuthToken } = await requestTradeSyncWithAuthRetry(
      (authToken) => ({
        url: ApiClient.buildUrl('/api/v1/verified-shares'),
        method: 'POST',
        contentType: 'application/json',
        headers: authHeaders(authToken),
        body: JSON.stringify({
          kind: 'review',
          period: request.period,
          tradeIds: request.tradeIds,
          netProfitLoss: request.netProfitLoss,
          unsyncedTrades: request.unsyncedTrades,
          hideDollars: request.hideDollars,
          showHandle: request.showHandle,
        }),
        throw: false,
      })
    );
    const errorCode = tradeSyncApiErrorCode(response.json);
    if (response.status === 422 && errorCode === 'not_verified') {
      return { kind: 'refused', reason: 'not_verified' };
    }
    if (response.status === 400 && errorCode === 'invalid_review_period') {
      return { kind: 'refused', reason: 'invalid_period' };
    }
    if (response.status === 422 && errorCode === 'differs') {
      return { kind: 'differs', difference: decodeDifference(response.json) };
    }
    if (response.status < 200 || response.status >= 300) {
      failed(response.status, requestAuthToken, 'Verified review share');
    }
    return { kind: 'created', link: createdReviewLink(response.json) };
  }

  async list(
    before: string | null = null
  ): Promise<{ links: VerifiedShareLink[]; nextBefore: string | null }> {
    const query = before ? `?before=${encodeURIComponent(before)}` : '';
    const request = () =>
      requestTradeSyncWithAuthRetry((authToken) => ({
        url: ApiClient.buildUrl(`/api/v1/verified-shares${query}`),
        method: 'GET',
        headers: authHeaders(authToken),
        throw: false,
      }));
    let { response, requestAuthToken } = await request();
    for (const delay of GATEWAY_RETRY_DELAYS_MS) {
      if (!GATEWAY_STATUSES.has(response.status)) break;
      await new Promise((resolve) => window.setTimeout(resolve, delay));
      ({ response, requestAuthToken } = await request());
    }
    if (response.status < 200 || response.status >= 300) {
      failed(response.status, requestAuthToken, 'Verified share list');
    }
    const body = asRecord(response.json);
    const nextBefore = body?.nextBefore;
    if (
      !Array.isArray(body?.shares) ||
      !(
        nextBefore === null ||
        (typeof nextBefore === 'string' && CODE_PATTERN.test(nextBefore))
      )
    ) {
      throw new ApiError('Invalid verified share list response', 502);
    }
    return { links: body.shares.map(decodeVerifiedShareLink), nextBefore };
  }

  async revoke(code: string): Promise<void> {
    const { response, requestAuthToken } = await requestTradeSyncWithAuthRetry(
      (authToken) => ({
        url: ApiClient.buildUrl(
          `/api/v1/verified-shares/${encodeURIComponent(code)}`
        ),
        method: 'DELETE',
        headers: authHeaders(authToken),
        throw: false,
      })
    );
    if (response.status !== 204) {
      failed(response.status, requestAuthToken, 'Verified share revoke');
    }
    eventBus.publish('verified-share:changed');
  }

  async getPublicName(): Promise<string | null> {
    const { response, requestAuthToken } = await requestTradeSyncWithAuthRetry(
      (authToken) => ({
        url: ApiClient.buildUrl('/api/v1/me/public-name'),
        method: 'GET',
        headers: authHeaders(authToken),
        throw: false,
      })
    );
    if (response.status !== 200) {
      failed(response.status, requestAuthToken, 'Public name');
    }
    return decodePublicName(response.json);
  }

  async setPublicName(publicName: string | null): Promise<SetPublicNameResult> {
    const { response, requestAuthToken } = await requestTradeSyncWithAuthRetry(
      (authToken) => ({
        url: ApiClient.buildUrl('/api/v1/me/public-name'),
        method: 'PUT',
        contentType: 'application/json',
        headers: authHeaders(authToken),
        body: JSON.stringify({ publicName }),
        throw: false,
      })
    );
    if (response.status === 409) return { kind: 'refused', reason: 'taken' };
    if (response.status === 422) {
      return { kind: 'refused', reason: aliasRefusal(response.json) };
    }
    if (response.status !== 200) {
      failed(response.status, requestAuthToken, 'Public name');
    }
    const saved = decodePublicName(response.json);
    eventBus.publish('public-name:changed', { publicName: saved });
    return { kind: 'saved', publicName: saved };
  }
}

const ALIAS_REFUSALS: Readonly<Record<string, AliasProblem>> = {
  public_name_length: 'length',
  public_name_characters: 'characters',
  public_name_reserved: 'reserved',
};

function aliasRefusal(value: unknown): AliasProblem {
  const code = asRecord(value)?.error;
  return (typeof code === 'string' && ALIAS_REFUSALS[code]) || 'characters';
}

function decodePublicName(value: unknown): string | null {
  const publicName = asRecord(value)?.publicName;
  if (!nullableString(publicName)) {
    throw new ApiError('Invalid public name response', 502);
  }
  return publicName;
}
