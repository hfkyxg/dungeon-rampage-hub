'use client';

import { useState } from 'react';
import { Swords, ShieldAlert, PawPrint, ShoppingBag, Users } from 'lucide-react';
import { LiveTelemetryBar } from '@/components/LiveTelemetryBar';
import { HeroBuildCalculator } from '@/components/HeroBuildCalculator';
import { WeaponSynergyLab } from '@/components/WeaponSynergyLab';
import { PetCompendium } from '@/components/PetCompendium';
import { DailyShopTracker } from '@/components/DailyShopTracker';
import { SquadSynergyBuilder } from '@/components/SquadSynergyBuilder';

type TabId = 'heroes' | 'weapons' | 'pets' | 'shop' | 'squad';

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'heroes', label: 'Heróis & Builds', icon: ShieldAlert },
  { id: 'weapons', label: 'Armas & Forja', icon: Swords },
  { id: 'pets', label: 'Pets', icon: PawPrint },
  { id: 'shop', label: 'Loja & Poções', icon: ShoppingBag },
  { id: 'squad', label: 'Esquadrão & Rampage', icon: Users },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('heroes');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <LiveTelemetryBar />

      <main className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <section className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-purple-950/30 p-6 sm:p-8">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-300">
              Steam AppID 3053950 • Dados Reais Verificados
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Dungeon Rampage Hub
            </h1>
            <p className="text-sm text-zinc-300 sm:text-base">
              Calculadora de Training Points e Defense Cap, Laboratório de 689 Armas & Modificadores Lendários,
              Compêndio de Pets, Rotação Diária (09:00 UTC) e Simulador de Ultimate Rampage.
            </p>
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
      </main>
    </div>
  );
}
