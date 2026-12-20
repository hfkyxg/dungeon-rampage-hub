'use client';

import { useEffect, useMemo, useState } from 'react';
import { Crown, Skull, Users, Sparkles } from 'lucide-react';
import { GameAssetImage } from '@/components/GameAssetImage';
import { TEAM_COMPOSITIONS } from '@/data/metaGuides';
import { HEROES, type HeroId } from '@/data/heroes';
import {
  DUNGEON_PROGRESSION,
  KILL_SWITCHES,
  calculateUltimateRampageFloorReward,
} from '@/data/killSwitches';
import { eventBus } from '@/events/eventBus';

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

  const squadHeroes = useMemo(
    () => squad.map((id) => HEROES.find((h) => h.id === id) ?? HEROES[0]),
    [squad]
  );

  const synergy = useMemo(() => {
    const types = new Set(squadHeroes.flatMap((h) => h.damageTypes));
    const uniqueHeroes = new Set(squad).size;
    const hasChef = squad.includes('battle_chef');
    const score = Math.min(100, uniqueHeroes * 18 + types.size * 8 + (hasChef ? 10 : 0));
    return { types: Array.from(types), uniqueHeroes, hasChef, score };
  }, [squad, squadHeroes]);

  const floorReward = useMemo(() => calculateUltimateRampageFloorReward(floor), [floor]);

  function updateSlot(index: number, heroId: HeroId) {
    const next = [...squad];
    next[index] = heroId;
    setSquad(next);
    const unique = new Set(next).size;
    eventBus.emit('TEAM_UPDATE', { squadSize: next.length, synergyScore: Math.min(100, unique * 25) });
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
      {/* Guias de Composições de Time (Meta 4-Player) */}
      <div className="rpg-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <div>
            <h2 className="text-base font-bold text-white">Guias de Composições de Time (Meta 4 Jogadores)</h2>
            <p className="text-xs text-zinc-400">Clique em &quot;Aplicar Composição&quot; para carregar o time completo nos slots abaixo</p>
          </div>
        </div>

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
                    setSquad([...comp.heroes]);
                    eventBus.emit('TEAM_UPDATE', { squadSize: 4, synergyScore: 100 });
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

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-300">
              <Crown className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">Ultimate Rampage — Andar {floor}</h3>
            </div>
            <span className="text-xs text-zinc-400">
              {DUNGEON_PROGRESSION.totalDungeons} masmorras ({DUNGEON_PROGRESSION.bossFights} chefes)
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

          <div className="grid grid-cols-3 gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-center text-xs">
            <div>
              <div className="text-zinc-400">Moedas / Andar</div>
              <div className="mt-0.5 text-base font-bold text-amber-300">{floorReward.coins}</div>
            </div>
            <div>
              <div className="text-zinc-400">Baú Bônus</div>
              <div className="mt-0.5 text-sm font-bold text-purple-300">
                {floorReward.bonusChest ?? 'Nenhum'}
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Troféu (Andar 25→26)</div>
              <div className="mt-0.5 text-sm font-bold text-emerald-300">
                {floorReward.unlocksTrophy ? 'Desbloqueado!' : 'Andar 25+'}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-red-400">
              <Skull className="h-5 w-5" />
              <h3 className="text-base font-bold text-white">Kill Switches (Máx 4 simultâneos)</h3>
            </div>
            <span className="text-xs text-zinc-400">{activeSwitches.length}/4 ativos</span>
          </div>

          <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto">
            {KILL_SWITCHES.map((ks) => {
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
                  {ks.iconUrl && (
                    <GameAssetImage
                      src={ks.iconUrl}
                      alt={ks.name}
                      fallbackLabel={ks.name}
                      className="h-4 w-4 rounded object-contain"
                    />
                  )}
                  {ks.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 pt-1">
            {KILL_SWITCHES.filter((ks) => activeSwitches.includes(ks.id)).map((ks) => (
              <div key={ks.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs">
                <strong className="text-red-300">{ks.name}:</strong> {ks.effect}{' '}
                <span className="text-emerald-300">Counter: {ks.counterPlay}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
