'use client';

import { useMemo, useState } from 'react';
import { Swords, ShieldAlert, PawPrint, ShoppingBag, Users, Globe } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { PETS } from '@/data/pets';
import { CONSUMABLES } from '@/data/consumables';
import { LiveTelemetryBar } from '@/components/LiveTelemetryBar';
import { GameAssetImage } from '@/components/GameAssetImage';
import { HeroBuildCalculator } from '@/components/HeroBuildCalculator';
import { WeaponSynergyLab } from '@/components/WeaponSynergyLab';
import { PetCompendium } from '@/components/PetCompendium';
import { DailyShopTracker } from '@/components/DailyShopTracker';
import { SquadSynergyBuilder } from '@/components/SquadSynergyBuilder';
import { CommunityMediaHub } from '@/components/CommunityMediaHub';

type TabId = 'heroes' | 'weapons' | 'pets' | 'shop' | 'squad' | 'community';

const TABS: { id: TabId; label: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'heroes', label: 'Heróis & Builds', subtitle: 'Skills, Ascensão & Cap', icon: ShieldAlert },
  { id: 'weapons', label: 'Armas & Forja', subtitle: '689 Armas & Baús', icon: Swords },
  { id: 'pets', label: 'Pets', subtitle: 'Companheiros & Bônus', icon: PawPrint },
  { id: 'shop', label: 'Loja & Power-Ups', subtitle: 'Reset 09:00 UTC', icon: ShoppingBag },
  { id: 'squad', label: 'Esquadrão & Rampage', subtitle: 'Co-op & Kill Switches', icon: Users },
  { id: 'community', label: 'Comunidade & Vídeos', subtitle: 'Steam News, LFG & Clipes', icon: Globe },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('heroes');
  const [selectedHeroId, setSelectedHeroId] = useState<HeroId>('berserker');
  const [selectedSkinUrl, setSelectedSkinUrl] = useState<string | null>(null);
  const [heroLevel, setHeroLevel] = useState<number>(100);
  const [isAscended, setIsAscended] = useState<boolean>(false);
  const [equippedPetId, setEquippedPetId] = useState<string>('war-rhino');
  const [quickSlots, setQuickSlots] = useState<(string | null)[]>([
    'health-bomb',
    'party-power-ups',
    'buster-potion',
  ]);

  const activeHero = useMemo(() => HEROES.find((h) => h.id === selectedHeroId) ?? HEROES[0], [selectedHeroId]);
  const activePet = useMemo(() => PETS.find((p) => p.id === equippedPetId) ?? PETS[0], [equippedPetId]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <LiveTelemetryBar />

      <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
        {/* Compact Atmospheric Header */}
        <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-5">
          <img
            src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3053950/fbaba7766f2a8cfed0a87fc21c51e0884b16a861/header.jpg"
            alt="Dungeon Rampage Oficial"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-purple-950/35" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                Steam AppID 3053950 • Central Oficial da Comunidade
              </span>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Dungeon Rampage Hub
              </h1>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
              <span className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1">8 Heróis • Nível 150</span>
              <span className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1">689 Armas</span>
              <span className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1">105 Masmorras</span>
            </div>
          </div>
        </section>

        {/* Unified 2-Column Command Center */}
        <div className="grid gap-6 lg:grid-cols-[270px_1fr] lg:items-start">
          {/* Left Sticky Sidebar: Active Loadout + Navigation */}
          <aside className="space-y-4 lg:sticky lg:top-16">
            <div className="rpg-card rounded-2xl p-4 space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-purple-300">
                Seu Loadout Ativo
              </div>
              <div className="flex items-center gap-3">
                <GameAssetImage
                  src={selectedSkinUrl ?? activeHero.imageUrl}
                  alt={activeHero.name}
                  fallbackLabel={activeHero.name}
                  className="h-12 w-12 rounded-xl border border-purple-500/50 bg-zinc-900 object-cover object-top"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-white">{activeHero.name}</div>
                  <div className="text-xs text-amber-300">
                    Nível {heroLevel} {isAscended ? '• Ascendido' : ''}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('pets')}
                className="flex w-full items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2 text-left transition hover:border-purple-500/50"
              >
                <GameAssetImage
                  src={activePet.imageUrl}
                  alt={activePet.name}
                  fallbackLabel={activePet.name}
                  className="h-8 w-8 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                />
                <div className="min-w-0 text-xs">
                  <div className="text-[10px] text-zinc-400">Pet Equipado (trocar)</div>
                  <div className="truncate font-semibold text-white">{activePet.name}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('shop')}
                className="grid w-full grid-cols-3 gap-1.5 text-left"
                title="Abrir Loja & Power-Ups"
              >
                {quickSlots.map((slotId, idx) => {
                  const item = CONSUMABLES.find((c) => c.id === slotId);
                  return (
                    <div
                      key={idx}
                      title={item?.name ?? 'Vazio'}
                      className="flex flex-col items-center rounded-lg border border-zinc-800 bg-zinc-950/80 p-1.5"
                    >
                      {item ? (
                        <GameAssetImage
                          src={item.imageUrl}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="h-7 w-7 rounded object-contain"
                        />
                      ) : (
                        <span className="text-[10px] text-zinc-600">—</span>
                      )}
                      <span className="mt-0.5 text-[9px] text-zinc-400">[{idx + 1}]</span>
                    </div>
                  );
                })}
              </button>
            </div>

            <nav className="rpg-card rounded-2xl p-2 space-y-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                        : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{tab.label}</div>
                      <div className={`truncate text-[10px] ${active ? 'text-purple-200' : 'text-zinc-500'}`}>
                        {tab.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Workspace */}
          <main className="min-w-0 space-y-4">
            {/* Barra Guiada de 4 Passos (Fluxo Intuitivo) */}
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-2 sm:grid-cols-4">
              {[
                { step: '1', label: 'Herói & Build', tab: 'heroes' as TabId, activeMatch: ['heroes'] },
                { step: '2', label: 'Armas & Baús', tab: 'weapons' as TabId, activeMatch: ['weapons'] },
                { step: '3', label: 'Pet & Power-Ups', tab: 'pets' as TabId, activeMatch: ['pets', 'shop'] },
                { step: '4', label: 'Rampage & Vídeos', tab: 'squad' as TabId, activeMatch: ['squad', 'community'] },
              ].map((g) => {
                const isActive = g.activeMatch.includes(activeTab);
                return (
                  <button
                    key={g.step}
                    type="button"
                    onClick={() => setActiveTab(g.tab)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      isActive
                        ? 'border-amber-400/70 bg-amber-500/15 text-amber-100'
                        : 'border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                        isActive ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {g.step}
                    </span>
                    <span className="truncate">{g.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-purple-500 bg-purple-600 text-white'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            {activeTab === 'heroes' && (
              <HeroBuildCalculator
                selectedHeroId={selectedHeroId}
                onSelectHero={(id) => {
                  setSelectedHeroId(id);
                  setSelectedSkinUrl(null);
                }}
                activeSkinUrl={selectedSkinUrl}
                onSelectSkin={setSelectedSkinUrl}
                level={heroLevel}
                onLevelChange={setHeroLevel}
                isAscended={isAscended}
                onAscendedChange={setIsAscended}
                onApplyFullCombo={(petId, slots) => {
                  setEquippedPetId(petId);
                  setQuickSlots(slots);
                }}
              />
            )}
            {activeTab === 'weapons' && (
              <WeaponSynergyLab activeHeroId={selectedHeroId} activeLevel={heroLevel} />
            )}
            {activeTab === 'pets' && (
              <PetCompendium
                equippedPetId={equippedPetId}
                onEquipPet={setEquippedPetId}
                activeLevel={heroLevel}
                activeHeroId={selectedHeroId}
              />
            )}
            {activeTab === 'shop' && (
              <DailyShopTracker
                quickSlots={quickSlots}
                onQuickSlotsChange={setQuickSlots}
                activeHeroId={selectedHeroId}
              />
            )}
            {activeTab === 'squad' && <SquadSynergyBuilder activeHeroId={selectedHeroId} />}
            {activeTab === 'community' && <CommunityMediaHub />}
          </main>
        </div>
      </div>

      <footer className="mt-12 border-t border-zinc-800/80 bg-zinc-950/90 py-6 text-center text-xs text-zinc-500">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4">
          <span>Dungeon Rampage Hub • Dados reais verificados (Steam AppID 3053950)</span>
          <div className="flex items-center gap-4">
            <a href="https://store.steampowered.com/app/3053950/Dungeon_Rampage/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
              Steam Store
            </a>
            <a href="https://discord.gg/dungeonrampage" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
              Discord Oficial
            </a>
            <a href="https://www.youtube.com/@TX-LUCDR/videos" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300">
              @TX-LUCDR
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
