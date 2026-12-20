'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  BookOpen,
  Swords,
  ShieldAlert,
  PawPrint,
  ShoppingBag,
  Users,
  Globe,
  Sparkles,
} from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { PETS } from '@/data/pets';
import { CONSUMABLES } from '@/data/consumables';
import { LiveTelemetryBar } from '@/components/LiveTelemetryBar';
import { GameAssetImage } from '@/components/GameAssetImage';
import { HeroBuildCalculator } from '@/components/HeroBuildCalculator';

type TabId = 'guides' | 'heroes' | 'weapons' | 'squad' | 'pets' | 'shop' | 'community';

function TabSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden="true">
      <div className="h-8 w-64 rounded-xl bg-zinc-900" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-28 rounded-xl bg-zinc-900/80" />
        ))}
      </div>
      <div className="h-64 rounded-2xl bg-zinc-900/60" />
    </div>
  );
}

const GuideCodex = dynamic(
  () => import('@/components/GuideCodex').then((m) => m.GuideCodex),
  { loading: TabSkeleton }
);
const WeaponSynergyLab = dynamic(
  () => import('@/components/WeaponSynergyLab').then((m) => m.WeaponSynergyLab),
  { loading: TabSkeleton }
);
const PetCompendium = dynamic(
  () => import('@/components/PetCompendium').then((m) => m.PetCompendium),
  { loading: TabSkeleton }
);
const DailyShopTracker = dynamic(
  () => import('@/components/DailyShopTracker').then((m) => m.DailyShopTracker),
  { loading: TabSkeleton }
);
const SquadSynergyBuilder = dynamic(
  () => import('@/components/SquadSynergyBuilder').then((m) => m.SquadSynergyBuilder),
  { loading: TabSkeleton }
);
const CommunityMediaHub = dynamic(
  () => import('@/components/CommunityMediaHub').then((m) => m.CommunityMediaHub),
  { loading: TabSkeleton }
);

const TABS: { id: TabId; label: string; badge?: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'heroes', label: 'Heróis & Builds', badge: '8 Classes', icon: ShieldAlert },
  { id: 'guides', label: 'Guias & Perfis', badge: 'Iniciante → Tryhard', icon: BookOpen },
  { id: 'weapons', label: 'Arsenal & Forja', badge: '689 Armas', icon: Swords },
  { id: 'squad', label: 'Rampage & Squad', badge: 'F1–F25+', icon: Users },
  { id: 'pets', label: 'Pets', badge: '8 Pets', icon: PawPrint },
  { id: 'shop', label: 'Loja & Poções', badge: '09:00 UTC', icon: ShoppingBag },
  { id: 'community', label: 'Comunidade & Vídeos', badge: 'Guias', icon: Globe },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('heroes');
  const [selectedHeroId, setSelectedHeroId] = useState<HeroId>('berserker');
  const [selectedSkinUrl, setSelectedSkinUrl] = useState<string | null>(null);
  const [heroLevel, setHeroLevel] = useState<number>(100);
  const [isAscended, setIsAscended] = useState<boolean>(false);
  const [equippedPetId, setEquippedPetId] = useState<string>('night-wolf');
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

      {/* Unified Top Command Header + Single Main Navigation */}
      <div className="border-b border-zinc-800/90 bg-zinc-950/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-3 space-y-3.5">
          {/* Brand + Active Loadout Pill Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-500/50 bg-zinc-900 shadow-md shadow-purple-500/10">
                <GameAssetImage
                  src={selectedSkinUrl ?? activeHero.imageUrl}
                  alt={activeHero.name}
                  fallbackLabel={activeHero.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                    Dungeon Rampage Hub
                  </h1>
                  <span className="hidden rounded-full border border-purple-500/40 bg-purple-500/10 px-2 py-0.5 text-[10px] font-semibold text-purple-300 sm:inline-block">
                    Steam 1.0+ Verificado
                  </span>
                </div>
                <p className="text-xs text-zinc-400">
                  Guia interativo de Builds, Armas Reais, Modificadores, Ultimate Rampage & Comunidade
                </p>
              </div>
            </div>

            {/* Compact Interactive Active Loadout Summary */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('heroes')}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-left transition hover:bg-zinc-800"
                title="Editar Herói & Nível"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-bold text-white">{activeHero.name}</span>
                <span className="text-amber-300">
                  Nv.{heroLevel}
                  {isAscended ? '★' : ''}
                </span>
              </button>

              <span className="h-4 w-px bg-zinc-800" />

              <button
                type="button"
                onClick={() => setActiveTab('pets')}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1 transition hover:bg-zinc-800"
                title="Trocar Pet Equipado"
              >
                <GameAssetImage
                  src={activePet.imageUrl}
                  alt={activePet.name}
                  fallbackLabel={activePet.name}
                  className="h-6 w-6 rounded border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                />
                <span className="hidden font-semibold text-zinc-200 sm:inline">{activePet.name}</span>
              </button>

              <span className="h-4 w-px bg-zinc-800" />

              <button
                type="button"
                onClick={() => setActiveTab('shop')}
                className="flex items-center gap-1 rounded-lg px-1.5 py-1 transition hover:bg-zinc-800"
                title="Configurar Poções & Power-Ups (Slots 1-3)"
              >
                {quickSlots.map((slotId, idx) => {
                  const item = CONSUMABLES.find((c) => c.id === slotId);
                  return (
                    <span
                      key={idx}
                      title={item?.name ?? `Slot ${idx + 1} vazio`}
                      className="flex h-6 w-6 items-center justify-center rounded border border-zinc-700/80 bg-zinc-950"
                    >
                      {item ? (
                        <GameAssetImage
                          src={item.imageUrl}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="h-5 w-5 object-contain"
                        />
                      ) : (
                        <span className="text-[9px] text-zinc-600">{idx + 1}</span>
                      )}
                    </span>
                  );
                })}
              </button>
            </div>
          </div>

          {/* ONE Single Clean Primary Navigation Bar */}
          <nav aria-label="Navegação principal" className="flex gap-1.5 overflow-x-auto pb-0.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-purple-500 bg-purple-600 text-white shadow-md shadow-purple-500/20'
                      : 'border-zinc-800/90 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                        active ? 'bg-white/20 text-white' : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Persistent 8-Hero Quick Switcher Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5">
            <span className="mr-1 shrink-0 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Herói:
            </span>
            {HEROES.map((h) => {
              const active = h.id === selectedHeroId;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    setSelectedHeroId(h.id);
                    setSelectedSkinUrl(null);
                    setActiveTab('heroes');
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-amber-400/80 bg-amber-500/15 text-amber-100 shadow-sm shadow-amber-500/10'
                      : 'border-zinc-800/80 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                  }`}
                >
                  <GameAssetImage
                    src={h.imageUrl}
                    alt={h.name}
                    fallbackLabel={h.name}
                    className="h-6 w-6 rounded-md border border-zinc-700 bg-zinc-950 object-cover object-top"
                  />
                  <span>{h.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Width 1280px Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {activeTab === 'guides' && (
          <GuideCodex
            onNavigate={(tab) => setActiveTab(tab as TabId)}
            onSelectHero={(id) => {
              setSelectedHeroId(id);
              setSelectedSkinUrl(null);
              setActiveTab('heroes');
            }}
          />
        )}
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

      <footer className="border-t border-zinc-900 bg-zinc-950 py-6 text-center text-xs text-zinc-500">
        Dungeon Rampage Hub • Dados verificados da Wiki Miraheze & Steam AppID 3053950 • Gamebreaking Studios Inc.
      </footer>
    </div>
  );
}
