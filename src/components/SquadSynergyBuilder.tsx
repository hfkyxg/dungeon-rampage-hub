'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock, Crown, Map as MapIcon, RotateCcw, ShieldAlert, Skull, Sparkles, Swords, Users, Coins } from 'lucide-react';
import { GameAssetImage } from '@/components/GameAssetImage';
import { TEAM_COMPOSITIONS, PARTY_SIZE_GUIDES, type PartySizeGuide } from '@/data/metaGuides';
import { GLOBAL_FARMING_TIPS, BEST_FARMING_MAPS } from '@/data/farmingGuides';
import { HEROES, type HeroId } from '@/data/heroes';
import { PETS } from '@/data/pets';
import { CONSUMABLES } from '@/data/consumables';
import {
  KILL_SWITCHES,
  calculateUltimateRampageFloorReward,
  type KillSwitch,
} from '@/data/killSwitches';
import {
  ULTIMATE_RAMPAGE_MAPS,
  getMapWeaponModifierAdvice,
  getWeeklyRampageResetInfo,
  recommendCounterBuildsForMap,
} from '@/data/ultimateMaps';
import { eventBus } from '@/events/eventBus';
import { calculateSquadSynergy } from '@/services/squadSynergy';

const MAP_SWITCHES_STORAGE_KEY = 'dr_hub_ur_map_switches_v1';

interface SquadSynergyBuilderProps {
  activeHeroId: HeroId;
  onOpenHeroBuild?: (heroId: HeroId, petId: string, slots: [string, string, string]) => void;
}

export function SquadSynergyBuilder({ activeHeroId, onOpenHeroBuild }: SquadSynergyBuilderProps) {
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
  const [selectedMapId, setSelectedMapId] = useState<string>(ULTIMATE_RAMPAGE_MAPS[0].id);
  const [selectedRecIdx, setSelectedRecIdx] = useState<number>(0);
  const [selectedHeroVariantIdx, setSelectedHeroVariantIdx] = useState<number>(0);
  const [customMapSwitches, setCustomMapSwitches] = useState<Record<string, [string, string, string, string]>>({});
  const [weekShareMsg, setWeekShareMsg] = useState<string | null>(null);

  const weeklyReset = useMemo(() => getWeeklyRampageResetInfo(), []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(MAP_SWITCHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { weekSeed?: string; maps?: Record<string, [string, string, string, string]> };
        if (parsed.weekSeed === weeklyReset.weekSeed && parsed.maps) {
          setCustomMapSwitches(parsed.maps);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [weeklyReset.weekSeed]);

  const selectedMap = useMemo(
    () => ULTIMATE_RAMPAGE_MAPS.find((m) => m.id === selectedMapId) ?? ULTIMATE_RAMPAGE_MAPS[0],
    [selectedMapId]
  );

  const selectedMapSwitchIds = useMemo<[string, string, string, string]>(
    () => customMapSwitches[selectedMap.id] ?? selectedMap.defaultKillSwitches,
    [customMapSwitches, selectedMap]
  );

  const mapAnalysis = useMemo(
    () => recommendCounterBuildsForMap(selectedMapSwitchIds),
    [selectedMapSwitchIds]
  );

  function updateMapFloorSwitch(floorIdx: number, newSwitchId: string) {
    setCustomMapSwitches((prev) => {
      const current = prev[selectedMap.id] ?? [...selectedMap.defaultKillSwitches];
      const nextTuple = [...current] as [string, string, string, string];
      nextTuple[floorIdx] = newSwitchId;
      const next = { ...prev, [selectedMap.id]: nextTuple };
      try {
        localStorage.setItem(
          MAP_SWITCHES_STORAGE_KEY,
          JSON.stringify({ weekSeed: weeklyReset.weekSeed, maps: next })
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function resetSelectedMapSwitches() {
    setCustomMapSwitches((prev) => {
      const next = { ...prev };
      delete next[selectedMap.id];
      try {
        localStorage.setItem(
          MAP_SWITCHES_STORAGE_KEY,
          JSON.stringify({ weekSeed: weeklyReset.weekSeed, maps: next })
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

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

  function copyMapSummary() {
    const swNames = selectedMapSwitchIds
      .map((id, i) => `F${(i + 1) * 4}: ${KILL_SWITCHES.find((k) => k.id === id)?.name ?? id}`)
      .join(' | ');
    const top3 = mapAnalysis.topBuilds
      .slice(0, 3)
      .map((b, i) => `#${i + 1} ${b.heroName} (${b.variant.name})`)
      .join(' • ');
    const text = `🗺️ ${selectedMap.name} (${weeklyReset.weekSeed})\nDebuffs: ${swNames}\nTop Builds: ${top3}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
    }
    setWeekShareMsg('Resumo copiado!');
    setTimeout(() => setWeekShareMsg(null), 2500);
  }

  return (
    <section className="space-y-6">
      {/* 0. Mapas do Ultimate Rampage, Debuffs (F4/F8/F12/F16) & Builds Variadas Anti-Debuff */}
      <div className="rpg-card rounded-2xl p-5 space-y-5 border-amber-500/35">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <MapIcon className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-white">
                Mapas do Ultimate Rampage — Debuffs & Builds Anti-Debuff
              </h2>
              <p className="text-xs text-zinc-400">
                Selecione o mapa semanal para ver os 4 Kill Switches (F4 / F8 / F12 / F16) e as melhores builds variadas para quebrar cada debuff
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-200">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              Novas Dungeons em: {weeklyReset.daysRemaining}d {weeklyReset.hoursRemaining}h
            </span>
            <button
              type="button"
              onClick={copyMapSummary}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25"
            >
              {weekShareMsg ?? 'Copiar Mapa & Top 3'}
            </button>
            {customMapSwitches[selectedMap.id] && (
              <button
                type="button"
                onClick={resetSelectedMapSwitches}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restaurar Padrão
              </button>
            )}
          </div>
        </div>

        {/* Grade de 9 Mapas Semanais */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ULTIMATE_RAMPAGE_MAPS.map((m) => {
            const active = m.id === selectedMap.id;
            const swIds = customMapSwitches[m.id] ?? m.defaultKillSwitches;
            const swObjs = swIds.map((id) => KILL_SWITCHES.find((k) => k.id === id)).filter(Boolean) as KillSwitch[];
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedMapId(m.id);
                  setSelectedRecIdx(0);
                  setSelectedHeroVariantIdx(0);
                  setActiveSwitches([...swIds]);
                }}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-amber-400 bg-amber-500/15 shadow-md shadow-amber-500/10'
                    : 'border-zinc-800 bg-zinc-950/80 hover:border-zinc-700 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-white">{m.name}</span>
                  {m.verifiedLive ? (
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                      ● Verificado
                    </span>
                  ) : (
                    <span className="text-[10px] text-zinc-500">{m.biome}</span>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  {swObjs.map((ks, i) => (
                    <span
                      key={`${m.id}-${ks.id}-${i}`}
                      title={`Floor ${(i + 1) * 4}: ${ks.name}`}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[9px] font-semibold text-zinc-300"
                    >
                      <GameAssetImage src={ks.iconUrl} alt={ks.name} fallbackLabel={ks.name} className="h-3.5 w-3.5 rounded object-contain" />
                      F{(i + 1) * 4}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detalhes dos 4 Kill Switches do Mapa Selecionado (Editáveis para sincronizar qualquer rotação semanal) */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-amber-200">
                {selectedMap.name} — Kill Switches Ativos (F4, F8, F12, F16)
              </h3>
              <p className="text-[11px] text-zinc-400">{selectedMap.mapNote}</p>
            </div>
            <span className="text-[10px] text-zinc-500">
              Pode ajustar qualquer andar abaixo para sincronizar com sua semana
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[4, 8, 12, 16].map((fl, idx) => {
              const currentId = selectedMapSwitchIds[idx];
              const ks = KILL_SWITCHES.find((k) => k.id === currentId) ?? KILL_SWITCHES[0];
              return (
                <div key={fl} className="rounded-xl border border-red-500/30 bg-zinc-900/80 p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <GameAssetImage
                      src={ks.iconUrl}
                      alt={ks.name}
                      fallbackLabel={ks.name}
                      className="h-8 w-8 shrink-0 rounded-lg border border-red-500/40 bg-zinc-950 object-contain p-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-extrabold uppercase text-red-300">Floor {fl}</div>
                      <select
                        value={currentId}
                        onChange={(e) => updateMapFloorSwitch(idx, e.target.value)}
                        aria-label={`Kill Switch do Floor ${fl}`}
                        className="mt-0.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-1.5 py-1 text-[11px] font-bold text-white"
                      >
                        {KILL_SWITCHES.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.name} ({opt.category})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p className="text-[10px] text-zinc-300">{ks.effect}</p>
                  <p className="text-[10px] text-emerald-300">
                    <strong>Counter:</strong> {ks.counterPlay}
                  </p>
                </div>
              );
            })}
          </div>

          {mapAnalysis.avoidNotes.length > 0 && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-red-300">
                <ShieldAlert className="h-3.5 w-3.5" /> O que evitar neste mapa:
              </div>
              <ul className="space-y-0.5 text-[11px] text-red-100">
                {mapAnalysis.avoidNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Builds Variadas Recomendadas para Quebrar os Debuffs (Clicáveis!) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <h3 className="text-sm font-extrabold text-white">
                Melhores Builds Variadas para Quebrar {selectedMap.name} ({mapAnalysis.topBuilds.length} Heróis)
              </h3>
            </div>
            <span className="text-[11px] text-amber-300 font-semibold">
              Clique em qualquer herói/build abaixo para ver os modificadores adaptados ao mapa
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {mapAnalysis.topBuilds.map((rec, rank) => {
              const isSelected = rank === selectedRecIdx;
              const heroVariantCount = mapAnalysis.variantsByHero[rec.heroId]?.length ?? 1;
              return (
                <button
                  type="button"
                  key={`${rec.heroId}-${rec.variant.id}`}
                  onClick={() => {
                    setSelectedRecIdx(rank);
                    setSelectedHeroVariantIdx(0);
                  }}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-xl border bg-zinc-950/85 p-3.5 text-left space-y-2.5 transition ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/50 shadow-lg shadow-amber-500/15'
                      : rank < 2
                      ? 'border-emerald-500/45 hover:border-amber-400/70 hover:bg-zinc-900'
                      : 'border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <GameAssetImage
                          src={rec.heroImageUrl}
                          alt={rec.heroName}
                          fallbackLabel={rec.heroName}
                          className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 object-cover object-top"
                        />
                        <div>
                          <div className="text-xs font-extrabold text-white">
                            #{rank + 1} {rec.heroName}{' '}
                            {heroVariantCount > 1 && (
                              <span className="ml-1 rounded bg-zinc-800 px-1.5 py-0.5 text-[9px] font-semibold text-amber-300">
                                {heroVariantCount} builds
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-semibold text-amber-300">{rec.variant.name}</div>
                        </div>
                      </div>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                          isSelected ? 'bg-amber-400 text-zinc-950' : 'bg-purple-500/20 text-purple-200'
                        }`}
                      >
                        {isSelected ? '✓ Aberta' : rec.tacticalRole}
                      </span>
                    </div>

                    {rec.counteredDebuffs.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {rec.counteredDebuffs.map((d) => (
                          <span
                            key={d}
                            className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300"
                          >
                            ✓ Quebra {d}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="text-[11px] leading-relaxed text-zinc-200">{rec.whyBreaksDebuffs}</p>

                    <div className="space-y-1 border-t border-zinc-800/80 pt-2">
                      {rec.variant.weaponLoadout.map((w) => (
                        <div key={w.name} className="flex items-center gap-2 text-[10px]">
                          <GameAssetImage
                            src={w.imageUrl}
                            alt={w.name}
                            fallbackLabel={w.name}
                            className="h-5 w-5 shrink-0 rounded bg-zinc-900 object-contain"
                          />
                          <span className="truncate font-semibold text-white">{w.name}</span>
                          <span className="truncate text-zinc-400">
                            ({w.modBadges.map((m) => m.label.replace(/^5★\s*/, '').split(' (')[0]).join(' + ')})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Painel Interativo Expandido da Build Selecionada para este Mapa (com múltiplas variações do mesmo herói!) */}
          {(() => {
            const baseRec = mapAnalysis.topBuilds[selectedRecIdx] ?? mapAnalysis.topBuilds[0];
            if (!baseRec) return null;
            const heroVariants = mapAnalysis.variantsByHero[baseRec.heroId] ?? [baseRec];
            const activeRec = heroVariants[selectedHeroVariantIdx] ?? heroVariants[0];
            const recHero = HEROES.find((h) => h.id === activeRec.heroId) ?? HEROES[0];
            const recMeta = recHero.metaBuilds[activeRec.variant.allocationIndex] ?? recHero.metaBuilds[0];
            const recPet = PETS.find((p) => p.id === activeRec.variant.bestPetId) ?? PETS[0];
            const recSlots = activeRec.variant.bestQuickSlots
              .map((id) => CONSUMABLES.find((c) => c.id === id))
              .filter(Boolean);

            return (
              <div className="rounded-2xl border border-amber-400/50 bg-zinc-950/95 p-5 space-y-4 shadow-xl shadow-amber-500/10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3.5">
                  <div className="flex items-center gap-3">
                    <GameAssetImage
                      src={recHero.imageUrl}
                      alt={recHero.name}
                      fallbackLabel={recHero.name}
                      className="h-12 w-12 rounded-xl border border-amber-400/60 bg-zinc-900 object-cover object-top"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-extrabold text-white">
                          {recHero.name} — {activeRec.variant.name}
                        </h4>
                        <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                          {activeRec.tacticalRole}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300">{activeRec.whyBreaksDebuffs}</p>
                    </div>
                  </div>

                  {onOpenHeroBuild && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenHeroBuild(
                          activeRec.heroId,
                          activeRec.variant.bestPetId,
                          [...activeRec.variant.bestQuickSlots] as [string, string, string]
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
                    >
                      Abrir na Calculadora & Equipar Loadout <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Seletor de Variações de Build para o MESMO Herói neste Mapa */}
                {heroVariants.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mr-1">
                      Variações de {recHero.name} neste mapa:
                    </span>
                    {heroVariants.map((hv, vIdx) => {
                      const activeVar = vIdx === selectedHeroVariantIdx;
                      return (
                        <button
                          key={hv.variant.id}
                          type="button"
                          onClick={() => setSelectedHeroVariantIdx(vIdx)}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                            activeVar
                              ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                              : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-purple-500/60 hover:text-white'
                          }`}
                        >
                          {vIdx === 0 ? '★ ' : `${vIdx + 1}ª `}
                          {hv.variant.name.split(' (')[0]}
                          <span className="ml-1.5 text-[10px] font-normal text-zinc-400">({hv.tacticalRole})</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* 3 Armas com Modificadores Visuais + Trocas Recomendadas para os Debuffs do Mapa */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <Swords className="h-4 w-4" /> Armas & Modificadores Recomendados para {selectedMap.name}
                  </div>
                  <div className="grid gap-3 lg:grid-cols-3">
                    {activeRec.variant.weaponLoadout.map((w) => {
                      const swapTips = getMapWeaponModifierAdvice(w.name, w.modBadges, selectedMapSwitchIds);
                      return (
                        <div
                          key={w.name}
                          className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/75 p-3.5 space-y-2.5"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center gap-2.5">
                              <GameAssetImage
                                src={w.imageUrl}
                                alt={w.name}
                                fallbackLabel={w.name}
                                className="h-11 w-11 shrink-0 rounded-lg border border-purple-500/40 bg-zinc-950 object-contain p-0.5"
                              />
                              <div className="min-w-0">
                                <div className="text-[10px] font-bold uppercase text-amber-300">{w.slotLabel}</div>
                                <div className="truncate text-sm font-extrabold text-white">{w.name}</div>
                              </div>
                            </div>
                            <p className="text-[11px] leading-relaxed text-zinc-300">{w.whyUse}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {w.modBadges.map((mod) => {
                                const isBlocked = swapTips.some((t) => t.blockedLabel === mod.label);
                                return (
                                  <span
                                    key={mod.label}
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                                      isBlocked
                                        ? 'border-red-500/50 bg-red-500/15 text-red-200 line-through'
                                        : mod.isLegendary
                                        ? 'border-purple-500/50 bg-purple-500/15 text-purple-200'
                                        : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                                    }`}
                                  >
                                    <GameAssetImage
                                      src={mod.iconUrl}
                                      alt={mod.label}
                                      fallbackLabel={mod.label}
                                      className="h-3.5 w-3.5 shrink-0 object-contain"
                                    />
                                    {mod.label}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          {swapTips.length > 0 && (
                            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2 text-[10px] text-amber-100 space-y-1">
                              {swapTips.map((tip) => (
                                <div key={tip.blockedLabel}>
                                  <strong className="text-amber-300">Ajuste ({tip.blockedBy}):</strong> troque{' '}
                                  <span className="line-through text-red-300">{tip.blockedLabel}</span> por{' '}
                                  <strong className="text-emerald-300">{tip.suggestedReplacement}</strong> neste mapa.
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Atributos, Pet & Poções da Build */}
                <div className="grid gap-3 md:grid-cols-3 border-t border-zinc-800/80 pt-3.5">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-purple-300">
                      Distribuição de Skills (Base 200 pts)
                    </div>
                    {recHero.trainableStats.map((st) => {
                      const val = recMeta.allocation[st.statName] ?? 0;
                      return (
                        <div key={st.statName} className="flex items-center gap-2 text-[11px]">
                          <span className="w-28 truncate text-zinc-400">{st.statName}</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400"
                              style={{ width: `${Math.round((val / 75) * 100)}%` }}
                            />
                          </div>
                          <span className="w-7 text-right font-bold text-amber-300">{val}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      Pet Recomendado
                    </div>
                    <div className="flex items-center gap-2.5">
                      <GameAssetImage
                        src={recPet.imageUrl}
                        alt={recPet.name}
                        fallbackLabel={recPet.name}
                        className="h-10 w-10 rounded-lg border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                      />
                      <div>
                        <div className="text-xs font-bold text-white">{recPet.name}</div>
                        <div className="text-[10px] text-zinc-400">{recPet.ability}</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      Power-Ups (Atalhos 1–3)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recSlots.map((item) => (
                        <span
                          key={item!.id}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-2 py-1 text-[10px] font-semibold text-zinc-200"
                        >
                          <GameAssetImage
                            src={item!.imageUrl}
                            alt={item!.name}
                            fallbackLabel={item!.name}
                            className="h-4 w-4 object-contain"
                          />
                          {item!.name.split(' (')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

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
