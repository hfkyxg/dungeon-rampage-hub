'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Activity, Clock, ExternalLink, Sparkles } from 'lucide-react';
import { eventBus } from '@/events/eventBus';

interface SteamData {
  playerCount: number | null;
  status: 'live' | 'cached' | 'unavailable';
}

function formatCountdown(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export function LiveTelemetryBar() {
  const [steam, setSteam] = useState<SteamData>({ playerCount: null, status: 'unavailable' });
  const [secondsToReset, setSecondsToReset] = useState<number>(0);
  const [shopTimerReady, setShopTimerReady] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const resetHandledRef = useRef<boolean>(false);

  const refreshShopTimer = useCallback(async (): Promise<string | null> => {
    try {
      const res = await fetch('/api/shop-rotation');
      if (res.ok) {
        const data = (await res.json()) as { secondsRemaining: number; nextResetIso: string };
        setSecondsToReset(data.secondsRemaining);
        setShopTimerReady(true);
        return data.nextResetIso;
      }
    } catch {
      // Keep previous state
    }
    return null;
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchTelemetry() {
      try {
        const res = await fetch('/api/steam-players');
        if (res.ok && active) {
          const data = (await res.json()) as SteamData;
          setSteam(data);
        }
      } catch {
        // Keep previous state
      }
    }

    fetchTelemetry();
    void refreshShopTimer();

    const steamInterval = setInterval(fetchTelemetry, 60_000);
    const tickInterval = setInterval(() => {
      setSecondsToReset((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const unsubWish = eventBus.on('WISHLIST_ALERT', ({ itemName, action }) => {
      setToast(`${itemName} ${action === 'added' ? 'adicionado à' : 'removido da'} Wishlist!`);
    });
    const unsubBuild = eventBus.on('BUILD_SAVED', ({ heroName, buildName }) => {
      setToast(`Build "${buildName}" (${heroName}) pronta para compartilhar!`);
    });
    const unsubTeam = eventBus.on('TEAM_UPDATE', ({ squadSize, synergyScore }) => {
      setToast(`Esquadrão atualizado: ${squadSize}/4 heróis • Sinergia ${synergyScore}%`);
    });

    return () => {
      active = false;
      clearInterval(steamInterval);
      clearInterval(tickInterval);
      unsubWish();
      unsubBuild();
      unsubTeam();
    };
  }, [refreshShopTimer]);

  // Dispara SHOP_RESET quando a contagem chega a 0 (09:00 UTC) e recarrega o timer.
  useEffect(() => {
    if (!shopTimerReady) return;
    if (secondsToReset > 0) {
      resetHandledRef.current = false;
      return;
    }
    if (resetHandledRef.current) return;
    resetHandledRef.current = true;
    void refreshShopTimer().then((nextResetIso) => {
      eventBus.emit('SHOP_RESET', { nextResetIso: nextResetIso ?? new Date().toISOString() });
    });
  }, [secondsToReset, shopTimerReady, refreshShopTimer]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-300">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            Steam (3053950):{' '}
            <strong>{steam.playerCount !== null ? `${steam.playerCount} online` : 'Offline / Cache'}</strong>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-medium text-amber-300">
            <Clock className="h-3.5 w-3.5" />
            Reset Loja (09:00 UTC): <strong>{formatCountdown(secondsToReset)}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://store.steampowered.com/app/3053950/Dungeon_Rampage/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-200 transition hover:border-purple-500/60 hover:text-white"
          >
            Steam <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://discord.gg/dungeonrampage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-200 transition hover:border-indigo-500/60 hover:text-white"
          >
            Discord <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://dungeonrampage.miraheze.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-200 transition hover:border-amber-500/60 hover:text-white"
          >
            Wiki <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {toast && (
        <div className="border-t border-purple-500/30 bg-purple-950/60 px-4 py-1.5 text-center text-xs font-medium text-purple-200">
          <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-purple-400" />
          {toast}
        </div>
      )}
    </header>
  );
}
