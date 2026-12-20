'use client';

import { useState } from 'react';
import { Swords, ShieldAlert, PawPrint, ShoppingBag, Users, Globe } from 'lucide-react';
import { LiveTelemetryBar } from '@/components/LiveTelemetryBar';
import { HeroBuildCalculator } from '@/components/HeroBuildCalculator';
import { WeaponSynergyLab } from '@/components/WeaponSynergyLab';
import { PetCompendium } from '@/components/PetCompendium';
import { DailyShopTracker } from '@/components/DailyShopTracker';
import { SquadSynergyBuilder } from '@/components/SquadSynergyBuilder';
import { CommunityMediaHub } from '@/components/CommunityMediaHub';

type TabId = 'heroes' | 'weapons' | 'pets' | 'shop' | 'squad' | 'community';

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'heroes', label: 'Heróis & Builds', icon: ShieldAlert },
  { id: 'weapons', label: 'Armas & Forja', icon: Swords },
  { id: 'pets', label: 'Pets', icon: PawPrint },
  { id: 'shop', label: 'Loja & Poções', icon: ShoppingBag },
  { id: 'squad', label: 'Esquadrão & Rampage', icon: Users },
  { id: 'community', label: 'Comunidade & Vídeos', icon: Globe },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('heroes');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <LiveTelemetryBar />

      <main className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
          <img
            src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3053950/fbaba7766f2a8cfed0a87fc21c51e0884b16a861/header.jpg"
            alt="Dungeon Rampage Oficial"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-purple-950/40" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-300">
              Steam AppID 3053950 • Central Oficial da Comunidade
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Dungeon Rampage Hub
            </h1>
            <p className="text-sm text-zinc-300 sm:text-base">
              Calculadora de Training Points e Defense Cap, Laboratório de 689 Armas & Modificadores Lendários,
              Compêndio de Pets, Rotação Diária (09:00 UTC), Notícias da Steam, Taverna LFG e Central de Vídeos.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold text-zinc-300">
              <button onClick={() => setActiveTab('heroes')} className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 hover:border-purple-500/50">
                8 Heróis • Nível 100 → 150 (Ascensão)
              </button>
              <button onClick={() => setActiveTab('weapons')} className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 hover:border-purple-500/50">
                689 Armas • 12 Mods Lendários
              </button>
              <button onClick={() => setActiveTab('squad')} className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 hover:border-purple-500/50">
                105 Masmorras • 18 Kill Switches
              </button>
              <button onClick={() => setActiveTab('community')} className="rounded-lg border border-purple-500/40 bg-purple-500/10 px-2.5 py-1 text-purple-200 hover:bg-purple-500/20">
                Vídeos, Steam News & Taverna LFG
              </button>
            </div>
          </div>

          <nav className="mt-6 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'border-purple-500 bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                      : 'border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </section>

        {activeTab === 'heroes' && <HeroBuildCalculator />}
        {activeTab === 'weapons' && <WeaponSynergyLab />}
        {activeTab === 'pets' && <PetCompendium />}
        {activeTab === 'shop' && <DailyShopTracker />}
        {activeTab === 'squad' && <SquadSynergyBuilder />}
        {activeTab === 'community' && <CommunityMediaHub />}
      </main>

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
