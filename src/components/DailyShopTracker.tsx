'use client';

import { useEffect, useState } from 'react';
import { Bell, Package, ShoppingBag } from 'lucide-react';
import { CONSUMABLES, CONSUMABLE_RULES } from '@/data/consumables';
import type { DailyShopRotation } from '@/services/shopRotation';
import { eventBus } from '@/events/eventBus';

export function DailyShopTracker() {
  const [rotation, setRotation] = useState<DailyShopRotation | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickSlots, setQuickSlots] = useState<(string | null)[]>([
    'health-bomb',
    'party-power-ups',
    'buster-potion',
  ]);

  useEffect(() => {
    fetch('/api/shop-rotation')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: DailyShopRotation | null) => {
        if (data) setRotation(data);
      })
      .catch(() => {});
  }, []);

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
                Seed do dia: {rotation?.daySeed ?? 'Carregando...'} • Marque itens na Wishlist para alertas
              </p>
            </div>
          </div>
        </div>

        {rotation && (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {rotation.featuredWeapons.map((w) => {
              const wished = wishlist.includes(w.name);
              return (
                <div key={w.id} className="rounded-xl border border-purple-500/40 bg-zinc-950/80 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-purple-300">{w.rarity}</span>
                      <h3 className="text-sm font-bold text-white">{w.name}</h3>
                      <p className="text-xs text-zinc-400">{w.subType}</p>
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
                </div>
              );
            })}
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
          {quickSlots.map((slotId, idx) => (
            <div key={idx} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
              <div className="mb-1.5 text-xs font-bold text-amber-300">Atalho [{idx + 1}] (9x)</div>
              <select
                value={slotId ?? ''}
                onChange={(e) => {
                  const next = [...quickSlots];
                  next[idx] = e.target.value || null;
                  setQuickSlots(next);
                }}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-100"
              >
                {CONSUMABLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-[11px] text-zinc-400">
                {CONSUMABLES.find((c) => c.id === slotId)?.effect}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
