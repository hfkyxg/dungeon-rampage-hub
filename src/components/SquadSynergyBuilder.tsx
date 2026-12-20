'use client';

import { useEffect, useMemo, useState } from 'react';
import { Crown, Skull, Users, Coins } from 'lucide-react';
import { GameAssetImage } from '@/components/GameAssetImage';
import { TEAM_COMPOSITIONS, PARTY_SIZE_GUIDES, type PartySizeGuide } from '@/data/metaGuides';
import { GLOBAL_FARMING_TIPS, BEST_FARMING_MAPS } from '@/data/farmingGuides';
import { HEROES, type HeroId } from '@/data/heroes';
import {
  KILL_SWITCHES,
  calculateUltimateRampageFloorReward,
  type KillSwitch,
} from '@/data/killSwitches';
import { eventBus } from '@/events/eventBus';
import { calculateSquadSynergy } from '@/services/squadSynergy';

interface SquadSynergyBuilderProps {
  activeHeroId: HeroId;
}

export function SquadSynergyBuilder({ activeHeroId }: SquadSynergyBuilderProps) {
  const [squad, setSquad] = useState<HeroId[]>(() => {
    const others = (['berserker', 'ranger', 'sorcerer', 'battle_chef'] as HeroId[]).filter((h) => h !== activeHeroId);
    return [activeHeroId, ...others.slice(0, 3)];
  });
  useEffect(() => {
    setSquad((prev) => {
      if (prev[0] === activeHeroId) return prev;
      const existingIdx = prev.indexOf(activeHeroId);
      const next = [...prev];
      if (existingIdx > 0) {
        [next[0], next[existingIdx]] = [next[existingIdx], next[0]];
      } else {
        next[0] = activeHeroId;
      }
      return next;
    });
  }, [activeHeroId]);
  const [floor, setFloor] = useState<number>(25);
  const [activeSwitches, setActiveSwitches] = useState<string[]>(['no-regen', 'iron-armor']);
  const [ksCategory, setKsCategory] = useState<KillSwitch['category'] | 'ALL'>('ALL');
  const [partyMode, setPartyMode] = useState<PartySizeGuide['id']>('solo');

  const squadHeroes = useMemo(
    () => squad.map((id) => HEROES.find((h) => h.id === id) ?? HEROES[0]),
    [squad]
  );

  const synergy = useMemo(() => calculateSquadSynergy(squad), [squad]);

  const floorReward = useMemo(() => calculateUltimateRampageFloorReward(floor), [floor]);

  function updateSlot(index: number, heroId: HeroId) {
    const next = [...squad];
    next[index] = heroId;
    setSquad(next);
    eventBus.emit('TEAM_UPDATE', { squadSize: next.length, synergyScore: calculateSquadSynergy(next).score });
  }

  function toggleKillSwitch(id: string) {
    setActiveSwitches((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }

  return (
    <section className="space-y-6">
      {/* Guias por Tamanho de Grupo: Solo / Duo / Trio / Squad Full */}
      {(() => {
        const guide = PARTY_SIZE_GUIDES.find((g) => g.id === partyMode) ?? PARTY_SIZE_GUIDES[0];
        return (
          <div className="rpg-card rounded-2xl p-5 space-y-4 border-sky-500/30">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-white">Guias por Grupo: Solo, Duo, Trio & Squad Full</h2>
                <p className="text-xs text-zinc-400">{guide.headline}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PARTY_SIZE_GUIDES.map((g) => (
                  <button
                    type="button"
                    key={g.id}
                    onClick={() => setPartyMode(g.id)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      partyMode === g.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-white'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {guide.id === 'squad' ? (
              <div className="space-y-3">
                <p className="text-[11px] text-zinc-400">
                  Composições oficiais meta de 4 jogadores — clique em &quot;Aplicar Composição&quot; para carregar o
                  time completo nos slots abaixo.
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  {TEAM_COMPOSITIONS.map((comp) => (
                    <div key={comp.id} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 space-y-2.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-purple-300">{comp.mode}</span>
                          <h3 className="text-sm font-bold text-white">{comp.name}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const nextSquad = [...comp.heroes];
                            setSquad(nextSquad);
                            eventBus.emit('TEAM_UPDATE', {
                              squadSize: nextSquad.length,
                              synergyScore: calculateSquadSynergy(nextSquad).score,
                            });
                          }}
                          className="shrink-0 rounded-lg bg-purple-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-purple-500"
                        >
                          Aplicar Composição
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        {comp.heroes.map((hid, i) => {
                          const h = HEROES.find((x) => x.id === hid) ?? HEROES[0];
                          return (
                            <GameAssetImage
                              key={`${comp.id}-${i}`}
                              src={h.imageUrl}
                              alt={h.name}
                              fallbackLabel={h.name}
                              className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 object-cover object-top"
                            />
                          );
                        })}
                      </div>
                      <p className="text-zinc-300">{comp.description}</p>
                      <div className="text-[11px] text-amber-300">
                        <strong>Rotação de Busters:</strong> {comp.busterRotation}
                      </div>
                      <div className="text-[11px] text-emerald-300">
                        <strong>Power-Ups & Pets:</strong> {comp.recommendedPowerUps} • {comp.recommendedPets}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {guide.bestCombos.map((c) => (
                  <div key={c.name} className="min-w-0 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 space-y-2 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-white">{c.name}</div>
                      <button
                        type="button"
                        onClick={() => {
                          const filler = (['berserker', 'battle_chef', 'sorcerer', 'ranger'] as HeroId[]).filter(
                            (h) => !c.heroes.includes(h)
                          );
                          const nextSquad = [...c.heroes, ...filler].slice(0, 4);
                          setSquad(nextSquad);
                          eventBus.emit('TEAM_UPDATE', {
                            squadSize: nextSquad.length,
                            synergyScore: calculateSquadSynergy(nextSquad).score,
                          });
                        }}
                        className="shrink-0 rounded-lg border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-200 hover:bg-sky-500/25"
                      >
                        Carregar
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {c.heroes.map((hid) => {
                        const h = HEROES.find((x) => x.id === hid) ?? HEROES[0];
                        return (
                          <GameAssetImage
                            key={hid}
                            src={h.imageUrl}
                            alt={h.name}
                            fallbackLabel={h.name}
                            className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 object-cover object-top"
                          />
                        );
                      })}
                    </div>
                    <p className="text-[11px] leading-relaxed text-zinc-300">{c.whyItWorks}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 space-y-1">
                <div className="font-bold text-emerald-300">Estratégia ({guide.label})</div>
                <ul className="space-y-1 text-[11px] text-zinc-300">
                  {guide.strategyTips.map((t, i) => (
                    <li key={i}>• {t}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 space-y-1">
                <div className="font-bold text-purple-300">Pets Ideais</div>
                <p className="text-[11px] leading-relaxed text-zinc-300">{guide.petSetup}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 space-y-1">
                <div className="font-bold text-amber-300">Power-Ups & Poções</div>
                <p className="text-[11px] leading-relaxed text-zinc-300">{guide.powerUpSetup}</p>
              </div>
            </div>
          </div>
        );
      })()}

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Esquadrão Co-op (4 Jogadores)</h2>
              <p className="text-xs text-zinc-400">
                Cobertura: {synergy.types.join(' + ')} • Heróis únicos: {synergy.uniqueHeroes}/4
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-purple-500/40 bg-purple-500/15 px-3.5 py-1.5 text-sm font-bold text-purple-200">
            Sinergia: {synergy.score}%
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {squad.map((heroId, idx) => {
            const h = squadHeroes[idx];
            return (
              <div key={idx} className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 space-y-2">
                <div className="flex items-center gap-2.5">
                  <GameAssetImage
                    src={h.imageUrl}
                    alt={h.name}
                    fallbackLabel={h.name}
                    className="h-10 w-10 rounded-lg border border-zinc-700 bg-zinc-900 object-cover object-top"
                  />
                  <div className="text-xs font-semibold text-zinc-400">Slot {idx + 1}</div>
                </div>
                <select
                  value={heroId}
                  onChange={(e) => updateSlot(idx, e.target.value as HeroId)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-white"
                >
                  {HEROES.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-amber-300">Buster: {h.dungeonBuster.name}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-300">
              <Crown className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">Ultimate Rampage — Andar {floor}</h3>
            </div>
            <span className="text-xs text-zinc-400">
              Debuffs ativos neste andar: <strong className="text-red-300">{floorReward.activeKillSwitchSlots}/4</strong>
            </span>
          </div>

          <input
            type="range"
            min={1}
            max={30}
            value={floor}
            onChange={(e) => setFloor(Number(e.target.value))}
            className="w-full accent-amber-500"
          />

          <div className="grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-center text-xs sm:grid-cols-4">
            <div>
              <div className="text-zinc-400">Moedas / Andar</div>
              <div className="mt-0.5 text-base font-bold text-amber-300">{floorReward.coins.toLocaleString('pt-BR')}</div>
            </div>
            <div>
              <div className="text-zinc-400">Baú Bônus</div>
              <div className="mt-0.5 text-xs font-bold text-purple-300">
                {floorReward.bonusChest ?? 'Nenhum'}
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Gems (Andar 20+)</div>
              <div className="mt-0.5 text-xs font-bold text-sky-300">
                {floorReward.gemsReward > 0 ? `+${floorReward.gemsReward} Gems` : 'Andar 20+'}
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Troféu (25→26)</div>
              <div className="mt-0.5 text-xs font-bold text-emerald-300">
                {floorReward.unlocksTrophy ? 'Desbloqueado!' : 'Andar 25+'}
              </div>
            </div>
          </div>

          {/* Linha do Tempo de Rotações & Marcos */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Rotação de Debuffs & Recompensas (Clique para simular o andar)
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                { f: 3, label: 'F3 Small Box', cls: 'border-zinc-700 text-zinc-300' },
                { f: 4, label: 'F4 Debuff #1', cls: 'border-red-500/40 text-red-300' },
                { f: 7, label: 'F7 Royal Box', cls: 'border-amber-500/40 text-amber-300' },
                { f: 8, label: 'F8 Debuff #2', cls: 'border-red-500/40 text-red-300' },
                { f: 11, label: 'F11 Rare Chest', cls: 'border-amber-500/50 text-amber-200' },
                { f: 12, label: 'F12 Debuff #3', cls: 'border-red-500/40 text-red-300' },
                { f: 15, label: 'F15 Legendary Chest', cls: 'border-purple-500/50 text-purple-200' },
                { f: 16, label: 'F16 Debuff #4 (Máx)', cls: 'border-red-500/60 text-red-200' },
                { f: 20, label: 'F20 +25 Gems', cls: 'border-sky-500/50 text-sky-200' },
                { f: 24, label: 'F24 Cap 7.500 Coins', cls: 'border-amber-500/50 text-amber-200' },
                { f: 25, label: 'F25 Troféu', cls: 'border-emerald-500/50 text-emerald-200' },
              ].map((m) => (
                <button
                  type="button"
                  key={m.f}
                  onClick={() => setFloor(m.f)}
                  className={`rounded-lg border px-2 py-1 font-semibold transition ${
                    floor === m.f ? 'bg-zinc-800 ring-1 ring-white/40' : 'bg-zinc-950/80 hover:bg-zinc-900'
                  } ${m.cls}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-zinc-800 pt-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Coins className="h-3.5 w-3.5" /> Guia Global de Farm (Steam 1.0)
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {GLOBAL_FARMING_TIPS.map((item) => (
                <div key={item.title} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5 text-[11px]">
                  <div className="font-bold text-white">{item.title}</div>
                  <p className="mt-0.5 text-zinc-400">{item.tip}</p>
                </div>
              ))}
            </div>
            <details className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5 text-[11px]">
              <summary className="cursor-pointer font-bold text-sky-300">
                Melhores Mapas: 10 Biomas UR, Grindhouse & Gems de Chefes ({BEST_FARMING_MAPS.levelingGems})
              </summary>
              <div className="mt-2 space-y-2 text-zinc-300">
                <div>
                  <strong className="text-purple-300">Ultimate Rampage (10 biomas):</strong>{' '}
                  {BEST_FARMING_MAPS.ultimateBiomes.join(' • ')}
                </div>
                <div>
                  <strong className="text-amber-300">The Grindhouse:</strong> {BEST_FARMING_MAPS.grindhouseNote}
                </div>
                <div className="grid gap-1 sm:grid-cols-2">
                  {BEST_FARMING_MAPS.bossGems.map((b) => (
                    <div key={b.map} className="flex justify-between rounded bg-zinc-900/80 px-2 py-1">
                      <span className="truncate">{b.map}</span>
                      <strong className="ml-2 shrink-0 text-sky-300">+{b.gems} Gems</strong>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-red-400">
              <Skull className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">Todos os 30 Kill Switches (Máx 4 ativos)</h3>
            </div>
            <span className="text-xs text-zinc-400">{activeSwitches.length}/4 ativos</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'Sustain', 'Resistência', 'Controle', 'Perigo', 'Elite'] as const).map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setKsCategory(cat)}
                className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold transition ${
                  ksCategory === cat
                    ? 'border-red-400 bg-red-500/20 text-red-200'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                }`}
              >
                {cat === 'ALL' ? `Todos (${KILL_SWITCHES.length})` : cat}
              </button>
            ))}
          </div>

          <div className="flex max-h-48 flex-wrap gap-1.5 overflow-y-auto pr-1">
            {KILL_SWITCHES.filter((ks) => ksCategory === 'ALL' || ks.category === ksCategory).map((ks) => {
              const active = activeSwitches.includes(ks.id);
              return (
                <button
                  key={ks.id}
                  onClick={() => toggleKillSwitch(ks.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition ${
                    active
                      ? 'border-red-500/70 bg-red-500/20 text-red-200'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <GameAssetImage
                    src={ks.iconUrl}
                    alt={ks.name}
                    fallbackLabel={ks.name}
                    className="h-4 w-4 rounded object-contain"
                  />
                  {ks.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 pt-1">
            {KILL_SWITCHES.filter((ks) => activeSwitches.includes(ks.id)).map((ks) => (
              <div key={ks.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <GameAssetImage
                    src={ks.iconUrl}
                    alt={ks.name}
                    fallbackLabel={ks.name}
                    className="h-5 w-5 rounded object-contain"
                  />
                  <strong className="text-red-300">{ks.name}</strong>
                  <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400">{ks.category}</span>
                </div>
                <p className="mt-1 text-zinc-300">
                  {ks.effect} <span className="text-emerald-300">Counter: {ks.counterPlay}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
