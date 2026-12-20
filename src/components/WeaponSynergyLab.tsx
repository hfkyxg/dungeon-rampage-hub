'use client';

import { useEffect, useMemo, useState } from 'react';
import { Dices, Search, Sparkles } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { GameAssetImage } from '@/components/GameAssetImage';
import {
  CHEST_TIERS,
  CONFIRMED_WEAPONS,
  LEGENDARY_MODIFIERS,
  STANDARD_MODIFIERS,
  WEAPON_CATALOG_STATS,
  type WeaponItem,
  type WeaponRarity,
} from '@/data/weapons';
import { getLegalModifierLabels, getLegalStandardModifiers } from '@/data/weaponModifierPools';

interface ForgedRoll {
  rarity: WeaponRarity;
  standardMods: { name: string; label: string; value: string; stars: number; iconUrl?: string }[];
  legendaryMod?: { name: string; effect: string; iconUrl?: string };
}

interface WeaponSynergyLabProps {
  activeHeroId: HeroId;
  activeLevel: number;
}

export function WeaponSynergyLab({ activeHeroId, activeLevel }: WeaponSynergyLabProps) {
  const [search, setSearch] = useState('');
  const [rarityFilter, setRarityFilter] = useState<string>('ALL');
  const [onlyMyHero, setOnlyMyHero] = useState<boolean>(false);
  const [weaponLevel, setWeaponLevel] = useState<number>(activeLevel);
  useEffect(() => {
    setWeaponLevel(activeLevel);
  }, [activeLevel]);
  const [rolled, setRolled] = useState<ForgedRoll | null>(null);
  const [selectedWeapon, setSelectedWeapon] = useState<WeaponItem | null>(CONFIRMED_WEAPONS[0]);
  const [modTab, setModTab] = useState<'legendary' | 'standard'>('standard');
  const [coinsSpent, setCoinsSpent] = useState<number>(0);
  const [legendaryCount, setLegendaryCount] = useState<number>(0);

  const activeHero = useMemo(() => HEROES.find((h) => h.id === activeHeroId) ?? HEROES[0], [activeHeroId]);

  const filteredWeapons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CONFIRMED_WEAPONS.filter((w) => {
      const matchesHero = !onlyMyHero || w.heroId === activeHeroId;
      const matchesRarity = rarityFilter === 'ALL' || w.rarity === rarityFilter;
      const matchesQuery =
        !q || w.name.toLowerCase().includes(q) || w.subType.toLowerCase().includes(q) || w.heroId.includes(q);
      return matchesHero && matchesRarity && matchesQuery;
    });
  }, [search, rarityFilter, onlyMyHero, activeHeroId]);

  function simulateChest(rarity: WeaponRarity) {
    const modCount = rarity === 'Common' ? 0 : rarity === 'Uncommon' ? 1 : 2;
    const minStar = rarity === 'Legendary' ? 4 : 1;
    const maxStar = rarity === 'Uncommon' ? 2 : rarity === 'Rare' ? 4 : 5;

    const weaponName = selectedWeapon?.name;
    const legalPool = weaponName ? getLegalStandardModifiers(weaponName) : STANDARD_MODIFIERS;

    const picked: ForgedRoll['standardMods'] = [];
    const usedIds = new Set<number>();
    for (let i = 0; i < modCount; i += 1) {
      const candidates = legalPool.filter((m) => !usedIds.has(m.id));
      const rollPool = candidates.length > 0 ? candidates : legalPool;
      const mod = rollPool[Math.floor(Math.random() * rollPool.length)];
      usedIds.add(mod.id);
      const star = Math.floor(Math.random() * (maxStar - minStar + 1)) + minStar;
      const tier = mod.tiers.find((t) => t.stars === star) ?? mod.tiers[0];
      picked.push({ name: mod.name, label: tier.label, value: tier.value, stars: tier.stars, iconUrl: mod.iconUrl });
    }

    const legendaryMod =
      rarity === 'Legendary'
        ? LEGENDARY_MODIFIERS[Math.floor(Math.random() * LEGENDARY_MODIFIERS.length)]
        : undefined;

    const costMap: Record<WeaponRarity, number> = {
      Common: 1000,
      Uncommon: 4000,
      Rare: 25000,
      Legendary: 125000,
      Vintage: 0,
    };
    setCoinsSpent((prev) => prev + costMap[rarity]);
    if (rarity === 'Legendary') setLegendaryCount((prev) => prev + 1);

    setRolled({ rarity, standardMods: picked, legendaryMod });
  }

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">Forja & Simulador de Baús</h2>
            <p className="text-xs text-zinc-400">
              {WEAPON_CATALOG_STATS.totalUsableWeapons} armas utilizáveis • {WEAPON_CATALOG_STATS.totalTypes} tipos •{' '}
              {WEAPON_CATALOG_STATS.totalSubTypes} subtipos
            </p>
            {coinsSpent > 0 && (
              <p className="mt-1 text-xs font-semibold text-amber-300">
                Moedas Gastas: {coinsSpent.toLocaleString('pt-BR')} Coins • Lendárias Obtidas: {legendaryCount}
              </p>
            )}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CHEST_TIERS.map((chest) => (
              <button
                key={chest.rarity}
                onClick={() => simulateChest(chest.rarity)}
                className={`group flex items-center gap-3 rounded-xl border bg-zinc-950/90 p-3 text-left transition hover:-translate-y-0.5 ${
                  chest.rarity === 'Legendary'
                    ? 'rarity-legendary'
                    : chest.rarity === 'Rare'
                      ? 'rarity-rare'
                      : chest.rarity === 'Uncommon'
                        ? 'rarity-uncommon'
                        : 'border-zinc-700 hover:border-zinc-500'
                }`}
              >
                <GameAssetImage
                  src={chest.imageUrl}
                  alt={chest.name}
                  fallbackLabel={chest.name}
                  className="h-12 w-12 shrink-0 rounded-lg bg-zinc-900 object-contain p-1"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white">{chest.name}</div>
                  <div className="text-[11px] font-semibold text-amber-300">{chest.costCoins}</div>
                  <div className="truncate text-[10px] text-zinc-400">{chest.starsRange}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {rolled && (
          <div
            className={`mt-4 rounded-xl border bg-zinc-950/90 p-4 ${
              rolled.rarity === 'Legendary'
                ? 'rarity-legendary'
                : rolled.rarity === 'Rare'
                  ? 'rarity-rare'
                  : rolled.rarity === 'Uncommon'
                    ? 'rarity-uncommon'
                    : 'border-zinc-700'
            }`}
          >
            <div className="text-sm font-bold text-white">Resultado do Baú: {rolled.rarity}</div>
            {selectedWeapon && getLegalModifierLabels(selectedWeapon.name).length > 0 && (
              <p className="mt-0.5 text-[11px] text-zinc-500">
                Pool legal do subtipo &quot;{selectedWeapon.subType}&quot; ({selectedWeapon.name}) — apenas mods
                roletáveis nesta arma.
              </p>
            )}
            {rolled.standardMods.length === 0 ? (
              <p className="mt-1 text-xs text-zinc-400">0 modificadores (Item Comum).</p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-xs text-zinc-200">
                {rolled.standardMods.map((m, idx) => (
                  <li key={`${m.name}-${idx}`} className="flex items-center gap-2">
                    <GameAssetImage
                      src={m.iconUrl}
                      alt={m.name}
                      fallbackLabel={m.label}
                      className="h-5 w-5 shrink-0 rounded bg-zinc-900 object-contain"
                    />
                    <span>
                      {'★'.repeat(m.stars)} <strong>{m.label}</strong> — {m.name} ({m.value})
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {rolled.legendaryMod && (
              <div className="mt-2 flex items-center gap-2.5 rounded-lg border border-purple-500/40 bg-purple-500/10 p-2 text-xs text-purple-200">
                <GameAssetImage
                  src={rolled.legendaryMod.iconUrl}
                  alt={rolled.legendaryMod.name}
                  fallbackLabel={rolled.legendaryMod.name}
                  className="h-7 w-7 shrink-0 rounded bg-zinc-900 object-contain p-0.5"
                />
                <div>
                  <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                  Modificador Lendário: <strong>{rolled.legendaryMod.name}</strong> — {rolled.legendaryMod.effect}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-white">Armas Lendárias & Vintage Confirmadas</h3>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyMyHero((prev) => !prev)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  onlyMyHero
                    ? 'border-purple-500 bg-purple-600/20 text-purple-200'
                    : 'border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-white'
                }`}
              >
                Apenas {activeHero.name}
              </button>
              <div className="relative">
                <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar arma..."
                  className="rounded-lg border border-zinc-700 bg-zinc-950 py-1.5 pl-8 pr-2.5 text-xs text-zinc-100"
                />
              </div>
              <select
                value={rarityFilter}
                onChange={(e) => setRarityFilter(e.target.value)}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1.5 text-xs text-zinc-200"
              >
                <option value="ALL">Todas</option>
                <option value="Legendary">Legendary</option>
                <option value="Vintage">Vintage</option>
              </select>
            </div>
          </div>

          {selectedWeapon && (
            <div className="rounded-xl border border-purple-500/40 bg-zinc-950/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <GameAssetImage
                  src={selectedWeapon.imageUrl}
                  alt={selectedWeapon.name}
                  fallbackLabel={selectedWeapon.name}
                  className="h-12 w-12 rounded-xl border border-purple-500/40 bg-zinc-900 object-contain p-1"
                />
                <div>
                  <div className="text-sm font-bold text-white">{selectedWeapon.name}</div>
                  <div className="text-[11px] text-zinc-400">
                    {HEROES.find((h) => h.id === selectedWeapon.heroId)?.name} • {selectedWeapon.category} ({selectedWeapon.subType}) • {selectedWeapon.rarity}
                  </div>
                  {selectedWeapon.recommendedRoll && (
                    <div className="mt-1 text-[11px] text-amber-300">
                      <strong>Atributos Ideais:</strong> {selectedWeapon.recommendedRoll}
                    </div>
                  )}
                  {getLegalModifierLabels(selectedWeapon.name).length > 0 && (
                    <div className="mt-0.5 text-[11px] text-zinc-400">
                      <strong className="text-emerald-300">Mods roletáveis:</strong>{' '}
                      {getLegalModifierLabels(selectedWeapon.name).join(' • ')}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => simulateChest(selectedWeapon.rarity === 'Vintage' ? 'Legendary' : selectedWeapon.rarity)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-500"
              >
                <Dices className="h-3.5 w-3.5" /> Roletar Mods
              </button>
            </div>
          )}

          <div className="grid max-h-80 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {filteredWeapons.map((w) => {
              const owner = HEROES.find((h) => h.id === w.heroId);
              const isSelected = selectedWeapon?.id === w.id;
              return (
                <button
                  type="button"
                  key={w.id}
                  onClick={() => setSelectedWeapon(w)}
                  className={`flex items-center gap-3 rounded-xl border bg-zinc-950/80 p-3 text-left transition ${
                    isSelected
                      ? 'border-purple-400 ring-1 ring-purple-400/50'
                      : w.rarity === 'Legendary'
                        ? 'rarity-legendary'
                        : 'rarity-vintage'
                  }`}
                >
                  {(w.imageUrl || owner) && (
                    <GameAssetImage
                      src={w.imageUrl ?? owner!.imageUrl}
                      alt={w.name}
                      fallbackLabel={w.name}
                      className="h-11 w-11 shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{w.name}</div>
                    <div className="truncate text-[11px] text-zinc-400">
                      {owner?.name} • {w.subType}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setModTab('standard')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  modTab === 'standard' ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50' : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                }`}
              >
                {STANDARD_MODIFIERS.length} Atributos Padrão (1★–5★)
              </button>
              <button
                type="button"
                onClick={() => setModTab('legendary')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  modTab === 'legendary' ? 'bg-purple-500/20 text-purple-200 border border-purple-500/50' : 'bg-zinc-950 text-zinc-400 border border-zinc-800'
                }`}
              >
                12 Mods Lendários
              </button>
            </div>
            {modTab === 'legendary' && <span className="text-xs text-purple-300">Nível da Arma: {weaponLevel}</span>}
          </div>

          {modTab === 'legendary' ? (
            <>
              <input
                type="range"
                min={1}
                max={150}
                value={weaponLevel}
                onChange={(e) => setWeaponLevel(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
              <div className="grid max-h-80 gap-2 overflow-y-auto pr-1">
                {LEGENDARY_MODIFIERS.map((mod) => (
                  <div key={mod.name} className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-xs">
                    <GameAssetImage
                      src={mod.iconUrl}
                      alt={mod.name}
                      fallbackLabel={mod.name}
                      className="h-8 w-8 shrink-0 rounded-lg border border-purple-500/30 bg-zinc-900 object-contain p-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-purple-300">{mod.name}</span>
                        <span className="text-[11px] text-zinc-400">
                          {mod.stacks ? 'Acumula' : 'Não acumula'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-zinc-300">{mod.effect}</p>
                      {mod.scaleFormula && (
                        <p className="mt-1 font-semibold text-amber-300">
                          Bônus no Nível {weaponLevel}: +{mod.scaleFormula(weaponLevel)} {mod.scaleUnit}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="grid max-h-96 gap-2 overflow-y-auto pr-1">
              {STANDARD_MODIFIERS.map((mod) => (
                <div key={mod.id} className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-xs">
                  <GameAssetImage
                    src={mod.iconUrl}
                    alt={mod.name}
                    fallbackLabel={mod.name}
                    className="h-8 w-8 shrink-0 rounded-lg border border-amber-500/30 bg-zinc-900 object-contain p-0.5"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white">{mod.name}</span>
                      <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400">{mod.category}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {mod.tiers.map((t) => (
                        <span
                          key={t.stars}
                          className="rounded border border-zinc-800 bg-zinc-900/90 px-1.5 py-0.5 text-[10px] text-amber-200"
                        >
                          {t.stars}★ {t.label} ({t.value})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
