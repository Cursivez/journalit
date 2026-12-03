const HOST_CLASS = 'journalit-bottom-left-notifications';
const ABOVE_MODAL_CLASS = 'is-above-modal';

type BottomLeftNotificationLayer = 'notice' | 'chrome';

const hostClassFor = (layer: BottomLeftNotificationLayer): string =>
  `${HOST_CLASS}--${layer}`;

export function ensureBottomLeftNotificationHost(
  layer: BottomLeftNotificationLayer = 'notice'
): HTMLElement {
  const document = window.activeDocument;
  const layerClass = hostClassFor(layer);
  const existing = document.body.querySelector<HTMLElement>(`.${layerClass}`);
  if (existing) {
    existing.setAttribute('aria-live', 'polite');
    existing.setAttribute('aria-atomic', 'false');
    return existing;
  }

  const host = document.body.createDiv({
    cls: [HOST_CLASS, layerClass],
    attr: {
      'aria-live': 'polite',
      'aria-atomic': 'false',
    },
  });
  if (layer === 'notice') trackOpenModals(host);
  return host;
}

function trackOpenModals(host: HTMLElement): void {
  const body = host.ownerDocument.body;
  const sync = (): void => {
    host.classList.toggle(
      ABOVE_MODAL_CLASS,
      body.querySelector(':scope > .modal-container') !== null
    );
  };
  const observer = new MutationObserver(() => {
    if (!host.isConnected) {
      observer.disconnect();
      return;
    }
    sync();
  });
  observer.observe(body, { childList: true });
  sync();
}

export function mountBottomLeftNotification(
  className: string,
  layer: BottomLeftNotificationLayer = 'notice'
): HTMLElement {
  return ensureBottomLeftNotificationHost(layer).createDiv({ cls: className });
}

export function removeBottomLeftNotification(element: HTMLElement): void {
  const host = element.parentElement;
  element.remove();
  if (host?.classList.contains(HOST_CLASS) && host.childElementCount === 0) {
    host.remove();
  }
}

export function cleanupBottomLeftNotificationHost(): void {
  window.activeDocument.body
    .querySelectorAll<HTMLElement>(`.${HOST_CLASS}`)
    .forEach((host) => {
      if (host.childElementCount === 0) host.remove();
    });
}
