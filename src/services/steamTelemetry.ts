export interface SteamTelemetryResult {
  appId: number;
  playerCount: number | null;
  status: 'live' | 'cached' | 'unavailable';
  updatedAt: string;
}

const STEAM_APP_ID = 3053950;
const STEAM_ENDPOINT = `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${STEAM_APP_ID}`;
const CACHE_TTL_MS = 60_000;

let cachedResult: { playerCount: number; timestamp: number } | null = null;

export function clearSteamTelemetryCache(): void {
  cachedResult = null;
}

export async function getSteamPlayerCount(fetcher: typeof fetch = fetch): Promise<SteamTelemetryResult> {
  const now = Date.now();
  if (cachedResult && now - cachedResult.timestamp < CACHE_TTL_MS) {
    return {
      appId: STEAM_APP_ID,
      playerCount: cachedResult.playerCount,
      status: 'cached',
      updatedAt: new Date(cachedResult.timestamp).toISOString(),
    };
  }

  try {
    const res = await fetcher(STEAM_ENDPOINT, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Steam API HTTP ${res.status}`);
    }

    const data = (await res.json()) as { response?: { player_count?: number; result?: number } };
    const count = data?.response?.player_count;
    if (typeof count !== 'number' || !Number.isFinite(count) || count < 0) {
      throw new Error('Invalid player_count payload');
    }

    cachedResult = { playerCount: count, timestamp: now };
    return {
      appId: STEAM_APP_ID,
      playerCount: count,
      status: 'live',
      updatedAt: new Date(now).toISOString(),
    };
  } catch {
    if (cachedResult) {
      return {
        appId: STEAM_APP_ID,
        playerCount: cachedResult.playerCount,
        status: 'cached',
        updatedAt: new Date(cachedResult.timestamp).toISOString(),
      };
    }

    return {
      appId: STEAM_APP_ID,
      playerCount: null,
      status: 'unavailable',
      updatedAt: new Date(now).toISOString(),
    };
  }
}
