'use client';

import { useCallback, useEffect, useState } from 'react';
import { Bell, Package, RefreshCw, ShoppingBag, TriangleAlert } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { CONSUMABLES, CONSUMABLE_RULES } from '@/data/consumables';
import { GameAssetImage } from '@/components/GameAssetImage';
import type { DailyShopRotation } from '@/services/shopRotation';
import { eventBus } from '@/events/eventBus';

interface DailyShopTrackerProps {
  quickSlots: (string | null)[];
  onQuickSlotsChange: (slots: (string | null)[]) => void;
  activeHeroId: HeroId;
}

export function DailyShopTracker({ quickSlots, onQuickSlotsChange, activeHeroId }: DailyShopTrackerProps) {
  const [rotation, setRotation] = useState<DailyShopRotation | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);

  const loadRotation = useCallback(async () => {
    setLoadState('loading');
    try {
      const res = await fetch('/api/shop-rotation');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as DailyShopRotation;
      setRotation(data);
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

  function toggleWishlist(itemName: string) {
    setWishlist((prev) => {
      const exists = prev.includes(itemName);
      const next = exists ? prev.filter((x) => x !== itemName) : [...prev, itemName];
      eventBus.emit('WISHLIST_ALERT', { itemName, action: exists ? 'removed' : 'added' });
      return next;
    });
  }

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Rotação Diária da Loja (09:00 UTC / 06:00 BRT)</h2>
              <p className="text-xs text-zinc-400">
                Seed do dia:{' '}
                {loadState === 'error'
                  ? 'Falha ao carregar'
                  : (rotation?.daySeed ?? 'Carregando...')}{' '}
                • Marque itens na Wishlist para alertas
                {loadState === 'error' && (
                  <button
                    type="button"
                    onClick={() => void loadRotation()}
                    className="ml-2 inline-flex items-center gap-1 rounded border border-red-500/40 bg-red-500/10 px-2 py-0.5 text-[11px] font-semibold text-red-300 hover:bg-red-500/20"
                  >
                    <RefreshCw className="h-3 w-3" /> Tentar novamente
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>

        {loadState === 'error' && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-300">
            <TriangleAlert className="h-4 w-4 shrink-0" />
            Não foi possível carregar a rotação da loja. Verifique sua conexão e tente novamente.
          </div>
        )}

        {loadState === 'loading' && !rotation && (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-400">
            Carregando rotação da loja...
          </div>
        )}

        {rotation && (
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              {rotation.featuredWeapons.map((w) => {
                const wished = wishlist.includes(w.name);
                const owner = HEROES.find((h) => h.id === w.heroId);
                return (
                  <div key={w.id} className="rounded-xl border border-purple-500/40 bg-zinc-950/80 p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {(w.imageUrl || owner) && (
                          <GameAssetImage
                            src={w.imageUrl ?? owner!.imageUrl}
                            alt={w.name}
                            fallbackLabel={w.name}
                            className="h-11 w-11 shrink-0 rounded-lg border border-purple-500/40 bg-zinc-900 object-contain p-0.5"
                          />
                        )}
                        <div>
                          <span className="text-[11px] font-semibold uppercase text-purple-300">{w.rarity}</span>
                          <h3 className="text-sm font-bold text-white">{w.name}</h3>
                          <p className="text-xs text-zinc-400">
                            {w.subType} • {w.category}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWishlist(w.name)}
                        className={`rounded-lg border px-2 py-1 text-xs transition ${
                          wished
                            ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                            : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                        }`}
                      >
                        <Bell className="inline h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-[11px] text-amber-200">
                      {w.heroId === activeHeroId
                        ? '★ Combina com seu Herói Ativo! Busque 4★–5★ + Mod Lendário.'
                        : 'Dica: busque 4★–5★ + Mod Lendário se for seu herói principal.'}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-amber-500/30 bg-zinc-950/80 p-4">
                <span className="text-[11px] font-semibold uppercase text-amber-300">Pet em Destaque Hoje</span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <GameAssetImage
                      src={rotation.featuredPet.imageUrl}
                      alt={rotation.featuredPet.name}
                      fallbackLabel={rotation.featuredPet.name}
                      className="h-10 w-10 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                    />
                    <h4 className="text-sm font-bold text-white">{rotation.featuredPet.name}</h4>
                  </div>
                  <span className="text-xs font-semibold text-amber-300">{rotation.featuredPet.shopPrice}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{rotation.featuredPet.ability}</p>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-zinc-950/80 p-4">
                <span className="text-[11px] font-semibold uppercase text-emerald-300">Consumíveis Recomendados Hoje</span>
                <div className="mt-1.5 space-y-1.5">
                  {rotation.featuredConsumables.map((c) => (
                    <div key={c.id} className="text-xs">
                      <strong className="text-white">{c.name}</strong>{' '}
                      <span className="text-zinc-400">({c.cost})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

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
