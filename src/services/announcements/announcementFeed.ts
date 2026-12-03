import type { InternalBackend } from '../../config/internalBackend';

const ANNOUNCEMENT_SCHEMA_VERSION = 1;

export type AnnouncementAudience = 'signed_out' | 'free' | 'pro';
type AnnouncementPlatform = 'desktop' | 'mobile';
type AnnouncementButtonKind = 'primary' | 'secondary';

export interface AnnouncementButton {
  label: string;
  url: string;
  kind: AnnouncementButtonKind;
  icon?: string;
}

export interface AnnouncementText {
  kicker?: string;
  title: string;
  body?: string;
  buttons: AnnouncementButton[];
}

interface AnnouncementLocaleText {
  kicker?: string;
  title?: string;
  body?: string;
  buttonLabels?: string[];
}

export interface Announcement extends AnnouncementText {
  id: string;
  enabled: boolean;
  startsAt: number;
  endsAt: number;
  audience: AnnouncementAudience[];
  platforms: AnnouncementPlatform[];
  minPluginVersion?: string;
  maxPluginVersion?: string;
  locales: Record<string, AnnouncementLocaleText>;
}

export interface AnnouncementSelectionContext {
  now: number;
  audience: AnnouncementAudience;
  platform: AnnouncementPlatform;
  pluginVersion: string;
  seenIds: ReadonlySet<string>;
}

const LIMITS = {
  id: 64,
  kicker: 40,
  title: 90,
  body: 280,
  buttonLabel: 32,
  buttons: 2,
} as const;

const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const ICON_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const LOCALE_PATTERN = /^[a-z]{2}(?:-[a-z]{2,4})?$/i;
const OFFSET_DATE_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/;
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/;

const FEED_PATH = '/plugin/announcements.json';
const PRODUCTION_WEB_ORIGIN = 'https://journalit.co';
const PRODUCTION_LINK_HOSTNAMES: readonly string[] = [
  'journalit.co',
  'www.journalit.co',
  'discord.gg',
];

export interface AnnouncementSource {
  feedUrl: string;
  linkHostnames: readonly string[];
}

export function resolveAnnouncementSource(
  serverUrl: string | undefined,
  internal: InternalBackend | null
): AnnouncementSource {
  let hostname = '';
  try {
    hostname = serverUrl ? new URL(serverUrl).hostname : '';
  } catch {
    hostname = '';
  }
  if (internal && hostname === internal.apiHostname) {
    return {
      feedUrl: `${internal.webOrigin}${FEED_PATH}`,
      linkHostnames: [
        ...PRODUCTION_LINK_HOSTNAMES,
        new URL(internal.webOrigin).hostname,
      ],
    };
  }
  return {
    feedUrl: `${PRODUCTION_WEB_ORIGIN}${FEED_PATH}`,
    linkHostnames: PRODUCTION_LINK_HOSTNAMES,
  };
}

const AUDIENCES: readonly AnnouncementAudience[] = [
  'signed_out',
  'free',
  'pro',
];
const PLATFORMS: readonly AnnouncementPlatform[] = ['desktop', 'mobile'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readText(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length === 0 || text.length > max) return null;
  return text;
}

function readOptionalText(
  value: unknown,
  max: number
): string | undefined | null {
  if (value === undefined) return undefined;
  return readText(value, max);
}

function readDate(value: unknown): number | null {
  if (typeof value !== 'string' || !OFFSET_DATE_PATTERN.test(value)) {
    return null;
  }
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : null;
}

function readEnumList<T extends string>(
  value: unknown,
  allowed: readonly T[]
): T[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return null;
  const isAllowed = (item: unknown): item is T =>
    (allowed as readonly unknown[]).includes(item);
  const result = new Set<T>();
  for (const item of value) {
    if (!isAllowed(item)) return null;
    result.add(item);
  }
  return [...result];
}

function isAllowedAnnouncementUrl(
  value: string,
  linkHostnames: readonly string[]
): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) {
    return false;
  }
  return linkHostnames.includes(url.hostname);
}

function readButton(
  value: unknown,
  linkHostnames: readonly string[]
): AnnouncementButton | null {
  if (!isRecord(value)) return null;
  const label = readText(value.label, LIMITS.buttonLabel);
  const url = typeof value.url === 'string' ? value.url : null;
  if (!label || !url || !isAllowedAnnouncementUrl(url, linkHostnames))
    return null;
  const kind = value.kind ?? 'secondary';
  if (kind !== 'primary' && kind !== 'secondary') return null;
  if (
    value.icon !== undefined &&
    (typeof value.icon !== 'string' || !ICON_PATTERN.test(value.icon))
  ) {
    return null;
  }
  return {
    label,
    url,
    kind,
    ...(typeof value.icon === 'string' ? { icon: value.icon } : {}),
  };
}

function readLocales(
  value: unknown,
  buttonCount: number
): Record<string, AnnouncementLocaleText> | null {
  if (value === undefined) return {};
  if (!isRecord(value)) return null;
  const locales: Record<string, AnnouncementLocaleText> = {};
  for (const [code, raw] of Object.entries(value)) {
    if (!LOCALE_PATTERN.test(code) || !isRecord(raw)) return null;
    const kicker = readOptionalText(raw.kicker, LIMITS.kicker);
    const title = readOptionalText(raw.title, LIMITS.title);
    const body = readOptionalText(raw.body, LIMITS.body);
    if (kicker === null || title === null || body === null) return null;
    let buttonLabels: string[] | undefined;
    if (raw.buttons !== undefined) {
      if (!Array.isArray(raw.buttons) || raw.buttons.length !== buttonCount) {
        return null;
      }
      buttonLabels = [];
      for (const rawLabel of raw.buttons) {
        const label = readText(rawLabel, LIMITS.buttonLabel);
        if (!label) return null;
        buttonLabels.push(label);
      }
    }
    locales[code.toLowerCase()] = { kicker, title, body, buttonLabels };
  }
  return locales;
}

function readAnnouncement(
  value: unknown,
  linkHostnames: readonly string[]
): Announcement | null {
  if (!isRecord(value)) return null;
  const id = readText(value.id, LIMITS.id);
  if (!id || !ID_PATTERN.test(id)) return null;
  if (value.enabled !== undefined && typeof value.enabled !== 'boolean') {
    return null;
  }
  const startsAt = readDate(value.startsAt);
  const endsAt = readDate(value.endsAt);
  if (startsAt === null || endsAt === null || endsAt <= startsAt) return null;

  const audience = readEnumList(value.audience, AUDIENCES);
  const platforms = readEnumList(value.platforms, PLATFORMS);
  if (!audience || !platforms) return null;

  for (const key of ['minPluginVersion', 'maxPluginVersion'] as const) {
    const version = value[key];
    if (
      version !== undefined &&
      (typeof version !== 'string' || !VERSION_PATTERN.test(version))
    ) {
      return null;
    }
  }

  const title = readText(value.title, LIMITS.title);
  const kicker = readOptionalText(value.kicker, LIMITS.kicker);
  const body = readOptionalText(value.body, LIMITS.body);
  if (!title || kicker === null || body === null) return null;

  const rawButtons = value.buttons ?? [];
  if (!Array.isArray(rawButtons) || rawButtons.length > LIMITS.buttons) {
    return null;
  }
  const buttons: AnnouncementButton[] = [];
  for (const rawButton of rawButtons) {
    const button = readButton(rawButton, linkHostnames);
    if (!button) return null;
    buttons.push(button);
  }

  const locales = readLocales(value.locales, buttons.length);
  if (!locales) return null;

  return {
    id,
    enabled: value.enabled !== false,
    startsAt,
    endsAt,
    audience,
    platforms,
    ...(typeof value.minPluginVersion === 'string'
      ? { minPluginVersion: value.minPluginVersion }
      : {}),
    ...(typeof value.maxPluginVersion === 'string'
      ? { maxPluginVersion: value.maxPluginVersion }
      : {}),
    kicker,
    title,
    body,
    buttons,
    locales,
  };
}

export function parseAnnouncementFeed(
  text: string,
  linkHostnames: readonly string[]
): Announcement[] | null {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (
    !isRecord(value) ||
    value.schemaVersion !== ANNOUNCEMENT_SCHEMA_VERSION ||
    !Array.isArray(value.announcements)
  ) {
    return null;
  }
  const seen = new Set<string>();
  const announcements: Announcement[] = [];
  for (const raw of value.announcements) {
    const announcement = readAnnouncement(raw, linkHostnames);
    if (!announcement || seen.has(announcement.id)) continue;
    seen.add(announcement.id);
    announcements.push(announcement);
  }
  return announcements;
}

function compareVersions(left: string, right: string): number {
  const a = left.split('.').map(Number);
  const b = right.split('.').map(Number);
  for (let index = 0; index < 3; index += 1) {
    if (a[index] !== b[index]) return a[index] - b[index];
  }
  return 0;
}

function pluginVersionMatches(
  announcement: Announcement,
  pluginVersion: string
): boolean {
  const version = pluginVersion.match(/^(\d+\.\d+\.\d+)/)?.[1];
  if (!version) {
    return !announcement.minPluginVersion && !announcement.maxPluginVersion;
  }
  if (
    announcement.minPluginVersion &&
    compareVersions(version, announcement.minPluginVersion) < 0
  ) {
    return false;
  }
  return !(
    announcement.maxPluginVersion &&
    compareVersions(version, announcement.maxPluginVersion) > 0
  );
}

function isAnnouncementActive(
  announcement: Announcement,
  context: AnnouncementSelectionContext
): boolean {
  return (
    announcement.enabled &&
    announcement.startsAt <= context.now &&
    context.now < announcement.endsAt &&
    !context.seenIds.has(announcement.id) &&
    (announcement.audience.length === 0 ||
      announcement.audience.includes(context.audience)) &&
    (announcement.platforms.length === 0 ||
      announcement.platforms.includes(context.platform)) &&
    pluginVersionMatches(announcement, context.pluginVersion)
  );
}

export function selectAnnouncement(
  announcements: readonly Announcement[],
  context: AnnouncementSelectionContext
): Announcement | null {
  let selected: Announcement | null = null;
  for (const announcement of announcements) {
    if (!isAnnouncementActive(announcement, context)) continue;
    if (!selected || announcement.endsAt < selected.endsAt) {
      selected = announcement;
    }
  }
  return selected;
}

export function localizeAnnouncement(
  announcement: Announcement,
  language: string
): AnnouncementText {
  const code = language.toLowerCase();
  const locale =
    announcement.locales[code] ?? announcement.locales[code.split('-')[0]];
  if (!locale) return announcement;
  return {
    kicker: locale.kicker ?? announcement.kicker,
    title: locale.title ?? announcement.title,
    body: locale.body ?? announcement.body,
    buttons: announcement.buttons.map((button, index) => ({
      ...button,
      label: locale.buttonLabels?.[index] ?? button.label,
    })),
  };
}
