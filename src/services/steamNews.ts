export interface SteamNewsItem {
  gid: string;
  title: string;
  url: string;
  author: string;
  contents: string;
  dateIso: string;
  feedlabel: string;
}

export interface SteamNewsResult {
  appId: number;
  items: SteamNewsItem[];
  status: 'live' | 'cached' | 'unavailable';
  updatedAt: string;
}

const STEAM_APP_ID = 3053950;
const STEAM_NEWS_ENDPOINT = `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${STEAM_APP_ID}&count=6&maxlength=360&format=json`;
const CACHE_TTL_MS = 5 * 60_000;

let cachedNews: { items: SteamNewsItem[]; timestamp: number } | null = null;

export function clearSteamNewsCache(): void {
  cachedNews = null;
}

export function sanitizeSteamText(raw: string): string {
  return raw
    .replace(/\[url=[^\]]*\]/gi, '')
    .replace(/\[\/url\]/gi, '')
    .replace(/\[img\][^\[]*\[\/img\]/gi, '')
    .replace(/\[[^\]]+\]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function getSteamNews(fetcher: typeof fetch = fetch): Promise<SteamNewsResult> {
  const now = Date.now();
  if (cachedNews && now - cachedNews.timestamp < CACHE_TTL_MS) {
    return {
      appId: STEAM_APP_ID,
      items: cachedNews.items,
      status: 'cached',
      updatedAt: new Date(cachedNews.timestamp).toISOString(),
    };
  }

  try {
    const res = await fetcher(STEAM_NEWS_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Steam News HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      appnews?: {
        newsitems?: Array<{
          gid?: string;
          title?: string;
          url?: string;
          author?: string;
          contents?: string;
          date?: number;
          feedlabel?: string;
        }>;
      };
    };

    const rawItems = data?.appnews?.newsitems ?? [];
    const items: SteamNewsItem[] = rawItems
      .filter((item) => typeof item.title === 'string' && typeof item.url === 'string' && item.url.startsWith('https://'))
      .map((item) => ({
        gid: String(item.gid ?? Math.random()),
        title: sanitizeSteamText(item.title ?? ''),
        url: item.url!,
        author: sanitizeSteamText(item.author ?? 'Gamebreaking Studios'),
        contents: sanitizeSteamText(item.contents ?? ''),
        dateIso: new Date((item.date ?? Math.floor(now / 1000)) * 1000).toISOString(),
        feedlabel: sanitizeSteamText(item.feedlabel ?? 'Steam News'),
      }));

    cachedNews = { items, timestamp: now };
    return {
      appId: STEAM_APP_ID,
      items,
      status: 'live',
      updatedAt: new Date(now).toISOString(),
    };
  } catch {
    if (cachedNews) {
      return {
        appId: STEAM_APP_ID,
        items: cachedNews.items,
        status: 'cached',
        updatedAt: new Date(cachedNews.timestamp).toISOString(),
      };
    }

    return {
      appId: STEAM_APP_ID,
      items: [],
      status: 'unavailable',
      updatedAt: new Date(now).toISOString(),
    };
  }
}
