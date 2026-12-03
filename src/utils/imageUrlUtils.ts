const IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.webp',
  '.bmp',
  '.svg',
];

const IMAGE_HOSTING_DOMAINS = [
  's3.tradingview.com',
  'i.imgur.com',
  'imgur.com',
  'pbs.twimg.com',
  'media.discordapp.net',
  'cdn.discordapp.com',
  'images.unsplash.com',
  'i.redd.it',
  'preview.redd.it',
];

const OPENMARKET_SHARE_HOST = 'share.openmarket.xyz';
export const OPENMARKET_SHARE_ORIGIN = 'https://share.openmarket.xyz';
const OPENMARKET_SNAPSHOT_HOST = 'snapshots.openmarket.xyz';

export function isOpenMarketShareUrl(url: string): boolean {
  if (!/^https:\/\//i.test(url)) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.origin === OPENMARKET_SHARE_ORIGIN &&
      !parsed.username &&
      !parsed.password
    );
  } catch {
    return false;
  }
}

export function isTradingViewUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === 'www.tradingview.com' ||
      parsed.hostname === 'tradingview.com' ||
      parsed.hostname === 's3.tradingview.com'
    );
  } catch {
    return false;
  }
}

export function convertTradingViewUrl(url: string): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    if (parsed.hostname === 's3.tradingview.com') {
      return url;
    }

    const match = parsed.pathname.match(/^\/x\/([a-zA-Z0-9]+)\/?$/);
    if (!match) {
      return null;
    }

    const snapshotId = match[1];
    const firstLetter = snapshotId[0].toLowerCase();

    return `https://s3.tradingview.com/snapshots/${firstLetter}/${snapshotId}.png`;
  } catch {
    return null;
  }
}

export function isValidImageUrl(url: string): boolean {
  if (!url) return false;

  try {
    const parsed = new URL(url);

    if (parsed.protocol === 'data:') {
      return /^data:image\//i.test(url);
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }

    const pathname = parsed.pathname.toLowerCase();
    const hostname = parsed.hostname;
    if (hostname === OPENMARKET_SHARE_HOST) return false;
    if (hostname === OPENMARKET_SNAPSHOT_HOST) {
      return (
        parsed.protocol === 'https:' &&
        !parsed.port &&
        !parsed.username &&
        !parsed.password &&
        pathname !== '/'
      );
    }

    if (IMAGE_EXTENSIONS.some((ext) => pathname.endsWith(ext))) {
      return true;
    }

    if (
      IMAGE_HOSTING_DOMAINS.some(
        (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
      )
    ) {
      return true;
    }

    if (hostname === 's3.tradingview.com' && pathname.includes('/snapshots/')) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}
