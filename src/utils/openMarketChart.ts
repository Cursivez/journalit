import { requestUrl } from 'obsidian';
import { isValidImageUrl, OPENMARKET_SHARE_ORIGIN } from './imageUrlUtils';

const SHARE_REQUEST_TIMEOUT_MS = 5_000;

function readChartImageUrl(html: string): string | null {
  const page = new DOMParser().parseFromString(html, 'text/html');
  const content = page.head
    .querySelector('meta[property="og:image"]')
    ?.getAttribute('content');
  if (!content) return null;

  try {
    const image = new URL(content);
    const isOpenMarket =
      image.hostname === 'openmarket.xyz' ||
      image.hostname.endsWith('.openmarket.xyz');
    return image.protocol === 'https:' &&
      isOpenMarket &&
      !image.username &&
      !image.password &&
      !image.port &&
      isValidImageUrl(image.href)
      ? image.href
      : null;
  } catch {
    return null;
  }
}

export async function resolveOpenMarketChart(
  url: string
): Promise<string | null> {
  const page = new URL(url);
  if (!/^\/[a-z0-9]+\/?$/i.test(page.pathname)) return null;

  let timer: number | undefined;
  try {
    const response = await Promise.race([
      requestUrl({
        url: OPENMARKET_SHARE_ORIGIN + page.pathname,
        throw: false,
      }),
      new Promise<null>((resolve) => {
        timer = window.setTimeout(resolve, SHARE_REQUEST_TIMEOUT_MS, null);
      }),
    ]);
    return response?.status === 200 ? readChartImageUrl(response.text) : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
