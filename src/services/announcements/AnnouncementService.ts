import { Platform, requestUrl } from 'obsidian';
import { createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { AnnouncementCard } from '../../components/notifications/AnnouncementCard';
import {
  mountBottomLeftNotification,
  removeBottomLeftNotification,
} from '../../components/notifications/BottomLeftNotificationHost';
import { DemoSyncGate } from '../../demo/DemoSyncGate';
import { VIEW_GUIDE_SUSPENDING_SELECTOR } from '../../guides/suspendViewGuides';
import { getCurrentLanguage } from '../../lang/helpers';
import type JournalitPlugin from '../../main';
import { openExternalUrl } from '../../utils/externalLinks';
import { logger } from '../../utils/logger';
import { internalBackend } from '../../config/internalBackend';
import { BackendSecretStorage } from '../backend/BackendSecretStorage';
import {
  localizeAnnouncement,
  parseAnnouncementFeed,
  resolveAnnouncementSource,
  selectAnnouncement,
  type AnnouncementSource,
  type Announcement,
  type AnnouncementAudience,
  type AnnouncementButton,
} from './announcementFeed';

const REFRESH_INTERVAL_MS = 6 * 60 * 60 * 1000;
const TICK_INTERVAL_MS = 60 * 1000;
const FIRST_SHOW_DELAY_MS = 10 * 1000;
const SEEN_AFTER_MS = 3 * 1000;
const MAX_SEEN_IDS = 100;

const CACHE_STORAGE_KEY = 'journalit-announcements-cache';

interface AnnouncementCache {
  text: string | null;
  attemptedAt: number;
}

const BLOCKING_SELECTOR = [
  '.modal-container',
  '.journalit-view-guide-overlay',
  '.journalit-view-guide-title',
  VIEW_GUIDE_SUSPENDING_SELECTOR,
  '.journalit-update-popup-host',
  '.journalit-bottom-left-notifications > :not(.journalit-announcement)',
].join(', ');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export class AnnouncementService {
  private announcements: Announcement[] = [];
  private cache: AnnouncementCache = { text: null, attemptedAt: 0 };
  private started = false;
  private disposed = false;
  private refreshing: Promise<void> | null = null;
  private showAllowedAt = Number.POSITIVE_INFINITY;
  private tickIntervalId: number | null = null;
  private firstShowTimeoutId: number | null = null;
  private seenTimeoutId: number | null = null;
  private cornerObserver: MutationObserver | null = null;
  private cornerCheckFrameId: number | null = null;

  private shown: {
    id: string;
    element: HTMLElement;
    root: Root;
    visibleMs: number;
    visibleSince: number | null;
  } | null = null;

  constructor(private readonly plugin: JournalitPlugin) {}

  start(): void {
    if (this.started || this.disposed) return;
    this.started = true;
    this.loadCache();

    this.showAllowedAt = Date.now() + FIRST_SHOW_DELAY_MS;
    this.firstShowTimeoutId = window.setTimeout(() => {
      this.firstShowTimeoutId = null;
      this.evaluate();
    }, FIRST_SHOW_DELAY_MS);
    this.tickIntervalId = this.plugin.registerInterval(
      window.setInterval(() => this.tick(), TICK_INTERVAL_MS)
    );
    this.tick();
  }

  handleSettingChanged(): void {
    if (!this.enabled()) {
      this.hide();
      return;
    }
    this.tick();
  }

  async refresh(): Promise<void> {
    if (!this.started || this.disposed || !this.enabled()) return;
    if (this.refreshing) return this.refreshing;
    this.refreshing = this.download().finally(() => {
      this.refreshing = null;
    });
    return this.refreshing;
  }

  cleanup(): void {
    this.disposed = true;
    if (this.tickIntervalId !== null) {
      window.clearInterval(this.tickIntervalId);
      this.tickIntervalId = null;
    }
    if (this.firstShowTimeoutId !== null) {
      window.clearTimeout(this.firstShowTimeoutId);
      this.firstShowTimeoutId = null;
    }
    this.hide();
  }

  private enabled(): boolean {
    return (
      this.plugin.settings.backendIntegration?.showAnnouncements !== false &&
      !DemoSyncGate.isActive()
    );
  }

  private tick(): void {
    if (this.disposed || !this.enabled()) return;
    if (Date.now() - this.cache.attemptedAt >= REFRESH_INTERVAL_MS) {
      void this.refresh();
    }
    this.evaluate();
  }

  private feedSource(): AnnouncementSource {
    return resolveAnnouncementSource(
      this.plugin.settings.backendIntegration?.serverUrl,
      internalBackend()
    );
  }

  private async download(): Promise<void> {
    const source = this.feedSource();
    const url = source.feedUrl;
    this.cache.attemptedAt = Date.now();
    try {
      const response = await requestUrl({ url, method: 'GET', throw: false });
      if (this.disposed) return;
      if (response.status !== 200) {
        logger.debug('[Announcements] Feed unavailable', response.status);
        return;
      }
      const announcements = parseAnnouncementFeed(
        response.text,
        source.linkHostnames
      );
      if (!announcements) {
        console.warn('[Journalit] Ignoring an unreadable announcements file');
        return;
      }
      this.announcements = announcements;
      this.cache.text = response.text;
    } catch (error) {
      logger.debug('[Announcements] Feed request failed', error);
    } finally {
      this.saveCache();
      this.evaluate();
    }
  }

  private loadCache(): void {
    const stored: unknown = this.plugin.app.loadLocalStorage(CACHE_STORAGE_KEY);
    if (!isRecord(stored)) return;
    const { text, attemptedAt } = stored;
    this.cache = {
      text: typeof text === 'string' ? text : null,
      attemptedAt:
        typeof attemptedAt === 'number' && Number.isFinite(attemptedAt)
          ? attemptedAt
          : 0,
    };
    this.announcements =
      (this.cache.text &&
        parseAnnouncementFeed(
          this.cache.text,
          this.feedSource().linkHostnames
        )) ||
      [];
  }

  private saveCache(): void {
    this.plugin.app.saveLocalStorage(CACHE_STORAGE_KEY, this.cache);
  }

  private audience(): AnnouncementAudience {
    if (!BackendSecretStorage.hasAuthToken(this.plugin)) return 'signed_out';
    return this.plugin.settings.backendIntegration?.subscriptionTier ===
      'premium'
      ? 'pro'
      : 'free';
  }

  private evaluate(): void {
    if (this.disposed) return;
    if (!this.enabled()) {
      this.hide();
      return;
    }
    const seenIds = new Set(
      this.plugin.settings.backendIntegration?.seenAnnouncementIds ?? []
    );
    if (this.shown) seenIds.delete(this.shown.id);
    const selected = selectAnnouncement(this.announcements, {
      now: Date.now(),
      audience: this.audience(),
      platform: Platform.isMobile ? 'mobile' : 'desktop',
      pluginVersion: this.plugin.manifest.version,
      seenIds,
    });
    if (this.shown && this.shown.id === selected?.id) {
      this.render(selected);
      this.syncCorner();
      void this.markSeenIfVisible();
      return;
    }
    this.hide();
    if (!selected || Date.now() < this.showAllowedAt) return;
    if (window.activeDocument.querySelector(BLOCKING_SELECTOR)) return;
    this.show(selected);
  }

  private show(announcement: Announcement): void {
    const element = mountBottomLeftNotification(
      'journalit-announcement',
      'chrome'
    );
    const root = createRoot(element);
    this.shown = {
      id: announcement.id,
      element,
      root,
      visibleMs: 0,
      visibleSince: null,
    };
    this.render(announcement);
    this.reveal();
    this.watchCorner(element.ownerDocument);
  }

  private watchCorner(doc: Document): void {
    this.stopWatchingCorner();
    const view = doc.defaultView ?? window;
    this.cornerObserver = new MutationObserver(() => {
      if (this.cornerCheckFrameId !== null) return;
      this.cornerCheckFrameId = view.requestAnimationFrame(() => {
        this.cornerCheckFrameId = null;
        this.syncCorner();
      });
    });
    this.cornerObserver.observe(doc.body, { childList: true, subtree: true });
  }

  private stopWatchingCorner(): void {
    this.cornerObserver?.disconnect();
    this.cornerObserver = null;
    if (this.cornerCheckFrameId !== null) {
      window.cancelAnimationFrame(this.cornerCheckFrameId);
      this.cornerCheckFrameId = null;
    }
  }

  private syncCorner(): void {
    const shown = this.shown;
    if (!shown) return;
    const blocked =
      shown.element.ownerDocument.querySelector(BLOCKING_SELECTOR) !== null;
    if (blocked && !shown.element.hidden) {
      this.conceal();
    } else if (!blocked && shown.element.hidden) {
      this.reveal();
    }
  }

  private conceal(): void {
    const shown = this.shown;
    if (!shown) return;
    this.clearSeenTimeout();
    if (shown.visibleSince !== null) {
      shown.visibleMs += Date.now() - shown.visibleSince;
      shown.visibleSince = null;
    }
    shown.element.hidden = true;
    shown.element.classList.remove('journalit-announcement--visible');
  }

  private reveal(): void {
    const shown = this.shown;
    if (!shown) return;
    const { element } = shown;
    element.hidden = false;
    shown.visibleSince = Date.now();
    window.requestAnimationFrame(() => {
      if (this.shown?.element === element && !element.hidden) {
        element.classList.add('journalit-announcement--visible');
      }
    });
    this.clearSeenTimeout();
    this.seenTimeoutId = window.setTimeout(
      () => {
        this.seenTimeoutId = null;
        void this.markSeenIfVisible();
      },
      Math.max(0, SEEN_AFTER_MS - shown.visibleMs)
    );
  }

  private async markSeenIfVisible(): Promise<void> {
    this.syncCorner();
    const shown = this.shown;
    if (!shown || shown.visibleSince === null) return;
    if (shown.visibleMs + Date.now() - shown.visibleSince < SEEN_AFTER_MS) {
      return;
    }
    if (window.activeDocument.visibilityState !== 'visible') return;
    await this.recordSeen(shown.id);
  }

  private render(announcement: Announcement): void {
    if (!this.shown) return;
    this.shown.root.render(
      createElement(AnnouncementCard, {
        text: localizeAnnouncement(announcement, getCurrentLanguage()),
        onButton: (button: AnnouncementButton) =>
          void this.openButton(announcement.id, button),
        onClose: () => void this.dismiss(announcement.id),
      })
    );
  }

  private clearSeenTimeout(): void {
    if (this.seenTimeoutId === null) return;
    window.clearTimeout(this.seenTimeoutId);
    this.seenTimeoutId = null;
  }

  private hide(): void {
    this.clearSeenTimeout();
    this.stopWatchingCorner();
    if (!this.shown) return;
    const { element, root } = this.shown;
    this.shown = null;
    root.unmount();
    removeBottomLeftNotification(element);
  }

  private async openButton(
    id: string,
    button: AnnouncementButton
  ): Promise<void> {
    openExternalUrl(button.url, this.feedSource().linkHostnames);
    await this.dismiss(id);
  }

  private async dismiss(id: string): Promise<void> {
    this.hide();
    await this.recordSeen(id);
  }

  private async recordSeen(id: string): Promise<void> {
    const settings = this.plugin.settings.backendIntegration;
    if (!settings) return;
    const seen = settings.seenAnnouncementIds ?? [];
    if (seen.includes(id)) return;
    settings.seenAnnouncementIds = [...seen, id].slice(-MAX_SEEN_IDS);
    await this.saveSettings();
  }

  private async saveSettings(): Promise<void> {
    try {
      await this.plugin.saveSettings();
    } catch (error) {
      console.error('[Journalit] Failed to save announcement settings:', error);
    }
  }
}
