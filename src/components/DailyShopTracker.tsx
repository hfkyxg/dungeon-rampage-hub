'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Bell, Clock, Crown, Package, RefreshCw, ShoppingBag, Sparkles, TriangleAlert } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { CONSUMABLES, CONSUMABLE_RULES } from '@/data/consumables';
import { CHEST_TIERS } from '@/data/weapons';
import { PETS } from '@/data/pets';
import { GameAssetImage } from '@/components/GameAssetImage';
import type { DailyShopRotation } from '@/services/shopRotation';
import { eventBus } from '@/events/eventBus';

const WISHLIST_STORAGE_KEY = 'dr_hub_wishlist_v1';

interface DailyShopTrackerProps {
  quickSlots: (string | null)[];
  onQuickSlotsChange: (slots: (string | null)[]) => void;
  activeHeroId: HeroId;
}

function formatCountdown(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export function DailyShopTracker({ quickSlots, onQuickSlotsChange, activeHeroId }: DailyShopTrackerProps) {
  const [rotation, setRotation] = useState<DailyShopRotation | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);
  const [shopHeroFilter, setShopHeroFilter] = useState<'ALL' | HeroId>('ALL');

  const activeHero = useMemo(
    () => HEROES.find((h) => h.id === activeHeroId) ?? HEROES[0],
    [activeHeroId]
  );
  const activeCombo = HERO_META_COMBOS[activeHeroId];
  const recommendedHeroPet = useMemo(
    () => PETS.find((p) => p.id === activeCombo.bestPetId) ?? PETS[0],
    [activeCombo.bestPetId]
  );

  // Top priority purchases across the entire game (verified Steam 1.0 economy)
  const topBuyConsumables = useMemo(
    () =>
      activeCombo.bestQuickSlots
        .map((id) => CONSUMABLES.find((c) => c.id === id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [activeCombo.bestQuickSlots]
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) setWishlist(JSON.parse(saved) as string[]);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const loadRotation = useCallback(async () => {
    setLoadState('loading');
    try {
      const res = await fetch('/api/shop-rotation', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as DailyShopRotation;
      setRotation(data);
      setSecondsLeft(data.secondsRemaining);
      setLoadState('ready');
    } catch {
      setLoadState('error');
    }
  }, []);

  useEffect(() => {
    void loadRotation();
    const unsub = eventBus.on('SHOP_RESET', () => {
      void loadRotation();
    });
    return unsub;
  }, [loadRotation]);

  useEffect(() => {
    if (loadState !== 'ready') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void loadRotation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loadState, loadRotation]);

  function toggleWishlist(itemName: string) {
    setWishlist((prev) => {
      const exists = prev.includes(itemName);
      const next = exists ? prev.filter((x) => x !== itemName) : [...prev, itemName];
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      eventBus.emit('WISHLIST_ALERT', { itemName, action: exists ? 'removed' : 'added' });
      return next;
    });
  }

  return (
    <section className="space-y-6">
      {/* 1. Rotação Diária Sincronizada (09:00 UTC / 06:00 BRT) */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Rotação Diária da Loja (09:00 UTC / 06:00 BRT)</h2>
              <p className="text-xs text-zinc-400">
                Ciclo ativo:{' '}
                <strong className="text-zinc-200">
                  {loadState === 'error' ? 'Falha ao sincronizar' : (rotation?.daySeed ?? 'Sincronizando...')}
                </strong>{' '}
                • Rotação renovada a cada 24h com vários itens para todos os 8 personagens
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rotation && (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-200">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                Próximo reset: {formatCountdown(secondsLeft)}
              </span>
            )}
            <button
              type="button"
              onClick={() => void loadRotation()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-purple-500/60 hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadState === 'loading' ? 'animate-spin' : ''}`} />
              Sincronizar
            </button>
          </div>
        </div>

        {loadState === 'error' && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-300">
            <span className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4 shrink-0" />
              Não foi possível carregar a rotação da loja. Verifique sua conexão e tente novamente.
            </span>
            <button
              type="button"
              onClick={() => void loadRotation()}
              className="rounded-lg border border-red-500/40 bg-red-500/15 px-2.5 py-1 font-semibold hover:bg-red-500/25"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {loadState === 'loading' && !rotation && (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-400">
            Sincronizando rotação diária da loja...
          </div>
        )}

        {rotation && (
          <div className="mt-4 space-y-4">
            {/* Explicação da rotação diária + filtro rápido para todos os 8 personagens */}
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 px-3.5 py-2.5 text-xs text-purple-100">
              <strong className="text-purple-200">Como funciona a rotação diária:</strong> todo dia às{' '}
              <strong>09:00 UTC (06:00 BRT)</strong> a loja renova automaticamente{' '}
              <strong>{rotation.totalDailyWeapons} armas</strong> (vários itens para cada um dos{' '}
              <strong>8 personagens</strong>), além do <strong>Pet em destaque</strong> e{' '}
              <strong>{rotation.featuredConsumables.length} consumíveis</strong>. Filtre abaixo por personagem ou veja a vitrine completa do dia:
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShopHeroFilter('ALL')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  shopHeroFilter === 'ALL'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                Todos os 8 Heróis ({rotation.totalDailyWeapons})
              </button>
              <button
                type="button"
                onClick={() => setShopHeroFilter(activeHeroId)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  shopHeroFilter === activeHeroId
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                ★ Meu Herói ({activeHero.name})
              </button>
              {HEROES.filter((h) => h.id !== activeHeroId).map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setShopHeroFilter(h.id)}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                    shopHeroFilter === h.id
                      ? 'border-purple-400 bg-purple-500/20 text-purple-100'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {h.name} ({rotation.weaponsByHero[h.id]?.length ?? 0})
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {(shopHeroFilter === 'ALL'
                ? HEROES.flatMap((h) => rotation.weaponsByHero[h.id] ?? [])
                : (rotation.weaponsByHero[shopHeroFilter] ?? [])
              ).map((w) => {
                const wished = wishlist.includes(w.name);
                const owner = HEROES.find((h) => h.id === w.heroId);
                const isForActiveHero = w.heroId === activeHeroId;
                const isSkip = w.buyVerdict === 'skip';
                const isGodRoll = w.buyVerdict === 'god_roll';
                const isRecommended = w.buyVerdict === 'recommended';

                return (
                  <div
                    key={w.id}
                    className={`flex flex-col justify-between rounded-xl border bg-zinc-950/85 p-4 space-y-3 ${
                      isSkip
                        ? 'border-red-500/45'
                        : isGodRoll
                        ? 'border-amber-400/80 shadow-md shadow-amber-500/15'
                        : isForActiveHero
                        ? 'border-emerald-500/60'
                        : 'border-purple-500/35'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          {(w.imageUrl || owner) && (
                            <GameAssetImage
                              src={w.imageUrl ?? owner!.imageUrl}
                              alt={w.name}
                              fallbackLabel={w.name}
                              className="h-12 w-12 shrink-0 rounded-lg border border-purple-500/40 bg-zinc-900 object-contain p-0.5"
                            />
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {isSkip ? (
                                <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-red-300">
                                  Pular
                                </span>
                              ) : isGodRoll ? (
                                <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-zinc-950">
                                  ★ Comprar Agora (God Roll)
                                </span>
                              ) : isRecommended ? (
                                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                                  ✓ Recomendada
                                </span>
                              ) : (
                                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-zinc-300">
                                  Situacional
                                </span>
                              )}
                              <span
                                className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                                  isForActiveHero
                                    ? 'bg-purple-500/25 text-purple-200'
                                    : 'bg-zinc-900 text-zinc-400'
                                }`}
                              >
                                {owner?.name ?? w.heroId}
                              </span>
                            </div>
                            <h3 className="mt-0.5 text-sm font-bold text-white">{w.name}</h3>
                            <p className="text-[11px] text-zinc-400">
                              {w.subType} • {w.category}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(w.name)}
                          title={wished ? 'Remover da Wishlist' : 'Adicionar à Wishlist'}
                          className={`rounded-lg border px-2 py-1 text-xs transition ${
                            wished
                              ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                              : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                          }`}
                        >
                          <Bell className="inline h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Modificadores carregados nesta arma hoje */}
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Modificadores na Arma Hoje:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {w.shopModifiers.map((mod) => (
                            <span
                              key={`${w.id}-${mod.label}`}
                              title={mod.effect}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                                mod.isLegendary
                                  ? 'border-purple-500/50 bg-purple-500/15 text-purple-200'
                                  : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                              }`}
                            >
                              {mod.iconUrl && (
                                <GameAssetImage
                                  src={mod.iconUrl}
                                  alt={mod.label}
                                  fallbackLabel={mod.label}
                                  className="h-3.5 w-3.5 shrink-0 object-contain"
                                />
                              )}
                              <span>{mod.label}</span>
                            </span>
                          ))}
                        </div>
                        <ul className="space-y-0.5 text-[10px] text-zinc-400">
                          {w.shopModifiers.map((mod) => (
                            <li key={`${w.id}-eff-${mod.label}`} className="truncate">
                              • <strong className={mod.isLegendary ? 'text-purple-300' : 'text-amber-300'}>{mod.label}:</strong>{' '}
                              {mod.effect}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Motivo do porquê comprar */}
                    <div
                      className={`rounded-lg border px-2.5 py-2 text-[11px] leading-relaxed ${
                        isSkip
                          ? 'border-red-500/30 bg-red-500/10 text-red-200'
                          : isGodRoll
                          ? 'border-amber-500/35 bg-amber-500/10 text-amber-100'
                          : 'border-zinc-800 bg-zinc-900/75 text-zinc-300'
                      }`}
                    >
                      <strong className={isSkip ? 'text-red-300' : isGodRoll ? 'text-amber-300' : 'text-emerald-300'}>
                        {isSkip ? 'Por que pular:' : 'Por que comprar:'}
                      </strong>{' '}
                      {w.buyReason}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-amber-500/35 bg-zinc-950/80 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase text-amber-300">Pet em Destaque Hoje</span>
                    {rotation.featuredPet.id === activeCombo.bestPetId ? (
                      <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-zinc-950">
                        ★ Ideal p/ {activeHero.name}
                      </span>
                    ) : rotation.featuredPet.id === 'war-rhino' || rotation.featuredPet.id === 'night-wolf' ? (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                        Top Tier Geral
                      </span>
                    ) : null}
                  </div>
                  <span className="text-xs font-bold text-amber-200">{rotation.featuredPet.shopPrice}</span>
                </div>
                <div className="flex items-center gap-3">
                  <GameAssetImage
                    src={rotation.featuredPet.imageUrl}
                    alt={rotation.featuredPet.name}
                    fallbackLabel={rotation.featuredPet.name}
                    className="h-11 w-11 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{rotation.featuredPet.name}</h4>
                    <p className="text-xs text-zinc-400">{rotation.featuredPet.ability}</p>
                  </div>
                </div>
                <p className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-[11px] text-zinc-300">
                  <strong className="text-amber-300">Por que comprar:</strong>{' '}
                  {rotation.featuredPet.id === activeCombo.bestPetId
                    ? activeCombo.petReason
                    : `${rotation.featuredPet.type} (Poder ${rotation.featuredPet.powerStars}★ / Defesa ${rotation.featuredPet.defenseStars}★) — excelente para ${rotation.featuredPet.bestForHeroes.join(', ')}.`}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/35 bg-zinc-950/80 p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase text-emerald-300">Consumíveis em Destaque Hoje</span>
                <div className="space-y-2">
                  {rotation.featuredConsumables.map((c) => {
                    const inHeroKit = activeCombo.bestQuickSlots.includes(c.id);
                    return (
                      <div
                        key={c.id}
                        className="rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-2 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <GameAssetImage
                              src={c.imageUrl}
                              alt={c.name}
                              fallbackLabel={c.name}
                              className="h-7 w-7 rounded border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                            />
                            <strong className="text-white">{c.name}</strong>
                            {inHeroKit && (
                              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                                ★ Kit {activeHero.name}
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 font-semibold text-emerald-300">{c.cost}</span>
                        </div>
                        <p className="text-[11px] text-zinc-400">
                          <strong className="text-emerald-300">Por que comprar:</strong> {c.effect}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Melhores Itens para Comprar Agora (Prioridade Real Steam 1.0) */}
      <div className="rounded-2xl border border-amber-500/35 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">
                Melhores Itens para Comprar — {activeHero.name} & Economia Geral
              </h3>
              <p className="text-xs text-zinc-400">
                Onde investir suas Coins e Gems primeiro para maior ganho de poder imediato
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onQuickSlotsChange([...activeCombo.bestQuickSlots])}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            <Sparkles className="h-3.5 w-3.5" /> Equipar Melhores Poções nos Slots 1–3
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Prioridade 1: Armas Meta do Herói Ativo */}
          <div className="rounded-xl border border-purple-500/35 bg-zinc-950/85 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
              1º Armas Prioritárias ({activeHero.name})
            </div>
            <div className="space-y-2">
              {activeCombo.weaponLoadout.map((slot) => (
                <div key={slot.name} className="flex items-start gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5">
                  <GameAssetImage
                    src={slot.imageUrl}
                    alt={slot.name}
                    fallbackLabel={slot.name}
                    className="h-9 w-9 shrink-0 rounded border border-purple-500/30 bg-zinc-950 object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-white">{slot.name}</div>
                    <div className="truncate text-[10px] text-amber-200">
                      {slot.modBadges.map((m) => m.label.replace(/^5★\s*/, '')).join(' + ')}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-zinc-400">{slot.whyUse}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prioridade 2: Melhor Pet & Baús */}
          <div className="rounded-xl border border-amber-500/35 bg-zinc-950/85 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              2º Melhor Pet (Gems) & Baús (Coins)
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5">
              <GameAssetImage
                src={recommendedHeroPet.imageUrl}
                alt={recommendedHeroPet.name}
                fallbackLabel={recommendedHeroPet.name}
                className="h-10 w-10 shrink-0 rounded-lg border border-amber-400/40 bg-zinc-950 object-contain p-0.5"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white">
                  {recommendedHeroPet.name}{' '}
                  <span className="text-amber-300">({recommendedHeroPet.shopPrice})</span>
                </div>
                <p className="line-clamp-2 text-[10px] text-zinc-300">{activeCombo.petReason}</p>
              </div>
            </div>
            <div className="space-y-1.5 text-[11px]">
              {CHEST_TIERS.slice(2).map((chest) => (
                <div
                  key={chest.rarity}
                  className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5"
                >
                  <div className="flex items-center gap-2">
                    <GameAssetImage
                      src={chest.imageUrl}
                      alt={chest.name}
                      fallbackLabel={chest.name}
                      className="h-6 w-6 object-contain"
                    />
                    <span className="font-bold text-white">{chest.name}</span>
                  </div>
                  <span className="text-amber-300 font-semibold">{chest.costCoins}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prioridade 3: Melhores Consumíveis para Estocar */}
          <div className="rounded-xl border border-emerald-500/35 bg-zinc-950/85 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              3º Melhores Power-Ups para Estocar
            </div>
            <div className="space-y-2">
              {topBuyConsumables.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <GameAssetImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="h-8 w-8 shrink-0 rounded border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">{item.name}</div>
                      <div className="truncate text-[10px] text-zinc-400">{item.effect}</div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] font-bold text-emerald-300">{item.cost}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Planejador de Atalhos Rápidos (Slots 1, 2, 3) */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">Planejador de Atalhos Rápidos (Slots 1, 2, 3)</h3>
              <p className="text-xs text-zinc-400">
                Máximo {CONSUMABLE_RULES.maxPerQuickSlot} unidades por slot • Estoque máximo {CONSUMABLE_RULES.maxInventoryStack}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {quickSlots.map((slotId, idx) => {
            const item = CONSUMABLES.find((c) => c.id === slotId);
            return (
              <div
                key={idx}
                onClick={() => setActiveSlotIdx(idx)}
                className={`cursor-pointer rounded-xl border bg-zinc-950 p-3 transition ${
                  activeSlotIdx === idx ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-zinc-800'
                }`}
              >
                <div className="mb-2 flex items-center gap-2.5">
                  {item && (
                    <GameAssetImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                    />
                  )}
                  <div className="text-xs font-bold text-amber-300">
                    Atalho [{idx + 1}] (9x) {activeSlotIdx === idx && '• Ativo'}
                  </div>
                </div>
                <select
                  value={slotId ?? ''}
                  onChange={(e) => {
                    const next = [...quickSlots];
                    next[idx] = e.target.value || null;
                    onQuickSlotsChange(next);
                  }}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-100"
                >
                  <option value="">— Vazio —</option>
                  {CONSUMABLES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-[11px] text-zinc-400">{item?.effect}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
            Galeria Interativa de Power-Ups (clique para equipar no Atalho [{activeSlotIdx + 1}])
          </h4>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSUMABLES.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => {
                  const next = [...quickSlots];
                  next[activeSlotIdx] = c.id;
                  onQuickSlotsChange(next);
                }}
                className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-left text-xs transition hover:-translate-y-0.5 hover:border-amber-500/50"
              >
                <GameAssetImage
                  src={c.imageUrl}
                  alt={c.name}
                  fallbackLabel={c.name}
                  className="h-10 w-10 shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                />
                <div className="min-w-0">
                  <div className="truncate font-bold text-white">{c.name}</div>
                  <div className="text-[10px] text-amber-300">{c.cost}</div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-zinc-400">{c.effect}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
