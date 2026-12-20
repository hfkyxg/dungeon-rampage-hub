'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Shield,
  Flame,
  Share2,
  RotateCcw,
  Check,
  ListOrdered,
  Swords,
  Lightbulb,
  Sparkles,
  Maximize2,
  X,
  Coins,
  Play,
  Compass,
  GitBranch,
  Gem,
} from 'lucide-react';
import { GameAssetImage } from '@/components/GameAssetImage';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { HERO_FARMING_GUIDES } from '@/data/farmingGuides';
import { PETS } from '@/data/pets';
import { CONSUMABLES, POWER_UP_LOADOUTS } from '@/data/consumables';
import { STANDARD_MODIFIERS, LEGENDARY_MODIFIERS } from '@/data/weapons';
import { getLegalStandardModifiers } from '@/data/weaponModifierPools';
import {
  HEROES,
  PROGRESSION_RULES,
  calculateAvailableTrainingPoints,
  calculateDefenseCap,
  calculateTrainingTotal,
  type HeroDefinition,
} from '@/data/heroes';
import { eventBus } from '@/events/eventBus';

interface HeroBuildCalculatorProps {
  selectedHeroId: HeroDefinition['id'];
  onSelectHero: (id: HeroDefinition['id']) => void;
  activeSkinUrl?: string | null;
  onSelectSkin?: (url: string | null) => void;
  level: number;
  onLevelChange: (lvl: number) => void;
  isAscended: boolean;
  onAscendedChange: (ascended: boolean) => void;
  onApplyFullCombo?: (petId: string, quickSlots: (string | null)[]) => void;
}

export function HeroBuildCalculator({
  selectedHeroId,
  activeSkinUrl,
  onSelectSkin,
  level,
  onLevelChange,
  isAscended,
  onAscendedChange,
  onApplyFullCombo,
}: HeroBuildCalculatorProps) {
  const hero = useMemo(() => HEROES.find((h) => h.id === selectedHeroId) ?? HEROES[0], [selectedHeroId]);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [allocation, setAllocation] = useState<Record<string, number>>(() => ({
    ...hero.metaBuilds[0].allocation,
  }));
  const [mode, setMode] = useState<'steam' | 'classic'>('steam');
  const [hasLegendaryDefenseMod, setHasLegendaryDefenseMod] = useState(true);
  const [hasChefBrownStew, setHasChefBrownStew] = useState(false);
  const [hasDefensePotion, setHasDefensePotion] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const [lowerTab, setLowerTab] = useState<'progression' | 'farming' | 'skins' | 'arvore' | 'runas'>('progression');
  const [powerKitId, setPowerKitId] = useState<string>('build');
  const [lightboxSkin, setLightboxSkin] = useState<{ name: string; imageUrl: string } | null>(null);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setAllocation({ ...hero.metaBuilds[0].allocation });
    setShareStatus(null);
    setPowerKitId('build');
  }, [hero]);

  useEffect(() => {
    setPowerKitId('build');
  }, [selectedVariantIdx]);

  const combo = HERO_META_COMBOS[hero.id];
  const activeVariant = combo.variants[selectedVariantIdx] ?? combo.variants[0];
  const activeWeapons = activeVariant?.weaponLoadout ?? combo.weaponLoadout;
  const activePetId = activeVariant?.bestPetId ?? combo.bestPetId;
  const activeSlots = activeVariant?.bestQuickSlots ?? combo.bestQuickSlots;
  const activeKit = POWER_UP_LOADOUTS.find((k) => k.id === powerKitId);
  const activeSlotIds = activeKit ? activeKit.slots : activeSlots;
  const bestPet = PETS.find((p) => p.id === activePetId) ?? PETS[0];
  const bestItems = activeSlotIds.map((id) => CONSUMABLES.find((c) => c.id === id)).filter(Boolean);
  const farm = HERO_FARMING_GUIDES[hero.id];
  const targetMetaForCard = hero.metaBuilds[activeVariant?.allocationIndex ?? 0] ?? hero.metaBuilds[0];

  const maxLevel = isAscended ? PROGRESSION_RULES.maxAscendedLevel : PROGRESSION_RULES.maxBaseLevel;
  const effectiveLevel = Math.min(level, maxLevel);
  const availablePoints = calculateAvailableTrainingPoints(effectiveLevel, isAscended);
  const usedPoints = calculateTrainingTotal(allocation);
  const remainingPoints = availablePoints - usedPoints;

  const defenseStatPoints = allocation['Ultimate Defense'] ?? 0;

  const defenseResult = useMemo(
    () =>
      calculateDefenseCap({
        mode,
        trainingDefensePoints: defenseStatPoints,
        hasLegendaryDefenseMod,
        hasChefBrownStew,
        hasDefensePotion,
      }),
    [mode, defenseStatPoints, hasLegendaryDefenseMod, hasChefBrownStew, hasDefensePotion]
  );

  function handleSelectVariant(idx: number) {
    setSelectedVariantIdx(idx);
    const v = combo.variants[idx] ?? combo.variants[0];
    const targetMeta = hero.metaBuilds[v?.allocationIndex ?? 0] ?? hero.metaBuilds[0];
    const targetSum = calculateTrainingTotal(targetMeta.allocation);
    if (level < 100) onLevelChange(100);
    if (targetSum > 200) {
      // Build de Ascensão (300 pts = 4×75): ativa automaticamente Nv.150/Ascendido.
      onAscendedChange(true);
      onLevelChange(150);
      setAllocation({ ...targetMeta.allocation });
    } else if (isAscended) {
      const fullAscended: Record<string, number> = {};
      for (const st of hero.trainableStats) fullAscended[st.statName] = 75;
      setAllocation(fullAscended);
    } else {
      setAllocation({ ...targetMeta.allocation });
    }
  }

  function handleStatChange(statName: string, value: number) {
    const clamped = Math.max(0, Math.min(75, value));
    setAllocation((prev) => ({ ...prev, [statName]: clamped }));
  }

  function handleMaxAllAscended() {
    onAscendedChange(true);
    onLevelChange(150);
    const maxed: Record<string, number> = {};
    for (const st of hero.trainableStats) maxed[st.statName] = 75;
    setAllocation(maxed);
  }

  async function handleShareBuild() {
    const summary = hero.trainableStats
      .map((s) => `${s.statName}: ${allocation[s.statName] ?? 0}/75`)
      .join(' | ');
    const weaponsSummary = activeWeapons.map((w) => w.name).join(' + ');

    eventBus.emit('BUILD_SAVED', { heroName: hero.name, buildName: activeVariant.name });

    try {
      const res = await fetch('/api/discord-share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'build',
          title: `${hero.name} — ${activeVariant.name} (Nv.${effectiveLevel})`,
          description: `**Skills:** ${summary}\n**Armas:** ${weaponsSummary}`,
          fields: [
            { name: 'Modo', value: activeVariant.mode, inline: true },
            { name: 'Pet Ideal', value: bestPet.name, inline: true },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { delivered: boolean };
        await navigator.clipboard?.writeText(
          `${hero.name} (${activeVariant.name} - Nv.${effectiveLevel}): ${summary} | Armas: ${weaponsSummary}`
        );
        setShareStatus(data.delivered ? 'Enviado ao Discord e copiado!' : 'Build copiada!');
      }
    } catch {
      setShareStatus('Copiado localmente!');
    }
    setTimeout(() => setShareStatus(null), 3500);
  }

  return (
    <section className="space-y-6">
      {/* 1. Hero Spotlight Header */}
      <div className="rpg-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <GameAssetImage
              src={activeSkinUrl ?? hero.imageUrl}
              alt={hero.name}
              fallbackLabel={hero.name}
              className="h-20 w-20 shrink-0 rounded-2xl border border-purple-500/50 bg-zinc-950 object-cover object-top shadow-lg shadow-purple-500/10"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white">{hero.name}</h2>
                <span className="rounded-full border border-purple-500/40 bg-purple-500/15 px-2.5 py-0.5 text-xs font-semibold text-purple-200">
                  {hero.role}
                </span>
                <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-xs text-zinc-300">
                  Dano: {hero.damageTypes.join(' + ')}
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                <strong className="text-zinc-300">Classes de Arma:</strong> {hero.weaponCategories.join(' • ')}
              </p>
              {hero.baseStats && (
                <div className="flex flex-wrap gap-2 pt-0.5 text-[11px]">
                  <span className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-zinc-300">
                    HP Base: <strong className="text-white">{hero.baseStats.hp}</strong> (+{hero.baseStats.hpPerLevel}/nv)
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-zinc-300">
                    MP Base: <strong className="text-sky-300">{hero.baseStats.mp}</strong>
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-zinc-300">
                    HP Regen: <strong className="text-emerald-300">{hero.baseStats.hpRegen}</strong>
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2 py-0.5 text-zinc-300">
                    MP Regen: <strong className="text-purple-300">{hero.baseStats.mpRegen}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hero.guideVideoUrl && (
              <a
                href={hero.guideVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2 text-xs font-bold text-red-200 transition hover:bg-red-500/25"
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Assistir Guia em Vídeo
              </a>
            )}
            {onApplyFullCombo && (
              <button
                type="button"
                onClick={() => {
                  onApplyFullCombo(activePetId, [...activeSlots]);
                  eventBus.emit('BUILD_SAVED', { heroName: hero.name, buildName: activeVariant.name });
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-100 transition hover:bg-amber-500/30"
              >
                <Sparkles className="h-3.5 w-3.5" /> Aplicar no Loadout
              </button>
            )}
            <button
              type="button"
              onClick={handleShareBuild}
              className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-purple-500"
            >
              {shareStatus ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {shareStatus ?? 'Copiar / Discord'}
            </button>
          </div>
        </div>

        {/* 2. Prominent Build Variant Cards */}
        <div className="mt-5 border-t border-zinc-800/90 pt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Escolha a Build Verificada ({combo.variants.length} Estilos Oficiais)
            </span>
            <span className="text-[11px] text-zinc-400">
              Selecionar uma build sincroniza automaticamente os 3 Slots de Armas, Atributos, Pet e Poções
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {combo.variants.map((v, idx) => {
              const active = idx === selectedVariantIdx;
              const targetMeta = hero.metaBuilds[v.allocationIndex] ?? hero.metaBuilds[0];
              const statLine = hero.trainableStats
                .map((st) => `${st.statName}: ${targetMeta.allocation[st.statName] ?? 0}`)
                .join(' • ');
              return (
                <button
                  type="button"
                  key={v.id}
                  onClick={() => handleSelectVariant(idx)}
                  aria-pressed={active}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'border-amber-400 bg-amber-500/15 shadow-md shadow-amber-500/10'
                      : 'border-zinc-800 bg-zinc-950/80 hover:border-zinc-700 hover:bg-zinc-900/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                          active ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {v.mode}
                      </span>
                      {active && <span className="text-[11px] font-bold text-amber-300">✓ Ativa</span>}
                    </div>
                    <div className="mt-2 text-sm font-bold text-white">{v.name}</div>
                    {/* Barras visuais dos 4 atributos (mais intuitivo que texto puro) */}
                    <div className="mt-2 space-y-1" aria-label={`Atributos: ${statLine}`}>
                      {hero.trainableStats.map((st) => {
                        const val = targetMeta.allocation[st.statName] ?? 0;
                        return (
                          <div key={st.statName} className="flex items-center gap-1.5">
                            <span className="w-24 shrink-0 truncate text-[9px] text-zinc-500">
                              {st.statName}
                            </span>
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  val >= 75
                                    ? 'bg-gradient-to-r from-amber-500 to-yellow-300'
                                    : 'bg-gradient-to-r from-purple-500 to-amber-400'
                                }`}
                                style={{ width: `${Math.round((val / 75) * 100)}%` }}
                              />
                            </div>
                            <span
                              className={`w-6 text-right text-[9px] font-bold ${
                                val >= 75 ? 'text-amber-300' : 'text-zinc-400'
                              }`}
                            >
                              {val}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mt-2.5 border-t border-zinc-800/80 pt-2 text-[11px] text-zinc-300">
                    {v.weaponLoadout.map((w) => w.name).join(' + ')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tactical Context Banner: When to Use & Combat Rotation */}
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-100">
              <strong className="text-emerald-300">Quando utilizar:</strong> {activeVariant.whenToUse}
            </div>
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2.5 text-xs text-purple-100">
              <strong className="text-purple-300">Rotação de Combate:</strong> {combo.rotationTip}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Side-by-Side Core Build Dashboard: Weapons/Combo (Left 7 cols) + Unified Skill Tree (Right 5 cols) */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN (7/12): 3 Recommended Weapon Slots + Best Pet & Quick Slots */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rpg-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Swords className="h-4 w-4 text-amber-400" />
                <h3 className="text-base font-bold text-white">
                  Armas & Modificadores
                </h3>
              </div>
              <span className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                100% Modificadores Válidos no Jogo
              </span>
            </div>

            <div className="space-y-3">
              {activeWeapons.map((w, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 transition hover:border-purple-500/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-purple-500/40 bg-zinc-900 p-1.5 shadow-inner">
                      <GameAssetImage
                        src={w.imageUrl}
                        alt={w.name}
                        fallbackLabel={w.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-amber-300">
                          {w.slotLabel}
                        </span>
                        {w.subType && (
                          <span className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] font-semibold text-zinc-300">
                            {w.subType}
                          </span>
                        )}
                      </div>
                      <div className="text-base font-extrabold text-white">{w.name}</div>
                      <p className="text-xs leading-relaxed text-zinc-300">{w.whyUse}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {w.modBadges.map((mod) => (
                          <span
                            key={mod.label}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                              mod.isLegendary
                                ? 'border-purple-500/50 bg-purple-500/15 text-purple-200'
                                : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                            }`}
                          >
                            <GameAssetImage
                              src={mod.iconUrl}
                              alt={mod.label}
                              fallbackLabel={mod.label}
                              className="h-4 w-4 shrink-0 rounded object-contain"
                            />
                            {mod.label}
                          </span>
                        ))}
                      </div>

                      {/* Pool de runas legais desta arma (explícito) */}
                      <details className="mt-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-2.5 py-1.5">
                        <summary className="cursor-pointer text-[11px] font-semibold text-zinc-400 hover:text-amber-300">
                          Ver pool de runas desta arma ({getLegalStandardModifiers(w.name).length} tipos)
                        </summary>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {getLegalStandardModifiers(w.name).map((m) => {
                            const t5 = m.tiers.find((t) => t.stars === 5);
                            return (
                              <span
                                key={m.id}
                                title={`${m.name} — 5★: ${t5?.label ?? ''} (${t5?.value ?? ''})`}
                                className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300"
                              >
                                <GameAssetImage
                                  src={m.iconUrl ?? ''}
                                  alt={m.name}
                                  fallbackLabel={m.name}
                                  className="h-3.5 w-3.5 shrink-0 rounded object-contain"
                                />
                                {t5 ? `${t5.label} (${t5.value})` : m.name}
                              </span>
                            );
                          })}
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Companion Pet + 3 Quick Slots */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rpg-card rounded-2xl p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Pet Recomendado
              </div>
              <div className="flex items-center gap-3">
                <GameAssetImage
                  src={bestPet.imageUrl}
                  alt={bestPet.name}
                  fallbackLabel={bestPet.name}
                  className="h-14 w-14 shrink-0 rounded-xl border border-zinc-700 bg-zinc-950 object-contain p-1"
                />
                <div>
                  <div className="text-sm font-bold text-white">{bestPet.name}</div>
                  <div className="text-[11px] text-amber-300">{bestPet.shopPrice}</div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-zinc-300">{combo.petReason}</p>
            </div>

            <div className="rpg-card rounded-2xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Power-Ups (Atalhos 1, 2, 3)
                </div>
                <span className="text-[10px] text-zinc-500">
                  {activeKit ? activeKit.hint : 'Kit da build selecionada'}
                </span>
              </div>

              {/* Kits por situação — clique para trocar os 3 atalhos */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setPowerKitId('build')}
                  aria-pressed={!activeKit}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                    !activeKit
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  Padrão da build
                </button>
                {POWER_UP_LOADOUTS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setPowerKitId(k.id)}
                    aria-pressed={powerKitId === k.id}
                    title={k.hint}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                      powerKitId === k.id
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600'
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {bestItems.map((item, i) => (
                  <div
                    key={item!.id}
                    className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-2.5 py-1.5"
                  >
                    <GameAssetImage
                      src={item!.imageUrl}
                      alt={item!.name}
                      fallbackLabel={item!.name}
                      className="h-7 w-7 rounded object-contain"
                    />
                    <div>
                      <div className="text-[10px] text-zinc-500">Slot {i + 1}</div>
                      <div className="text-xs font-semibold text-zinc-100">{item!.name.split(' (')[0]}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] leading-relaxed text-zinc-400">
                {activeKit ? activeKit.hint : combo.powerUpReason}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5/12): Unified Single Skill Tree + Dungeon Buster + Defense Cap */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rpg-card rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Árvore de Treinamento</h3>
                <p className="text-[11px] text-zinc-400">
                  Base Nv.100 = 200 pts • Ascensão 10x (Nv.150) = 300 pts (4×75)
                </p>
              </div>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  remainingPoints < 0
                    ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                    : 'bg-purple-500/20 text-purple-200 border border-purple-500/40'
                }`}
              >
                {usedPoints} / {availablePoints} pts
              </span>
            </div>

            {/* Level & Ascension Controls */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-zinc-200">
                  Nível Atual: <strong className="text-amber-300">{effectiveLevel}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                    <input
                      type="checkbox"
                      checked={isAscended}
                      onChange={(e) => {
                        const next = e.target.checked;
                        onAscendedChange(next);
                        if (!next && level > 100) {
                          onLevelChange(100);
                          // Build de Ascensão exige 300 pts: volta para a build padrão ao desativar.
                          const fallbackIdx = combo.variants[0]?.allocationIndex ?? 0;
                          const fallbackMeta = hero.metaBuilds[fallbackIdx] ?? hero.metaBuilds[0];
                          const fallbackSum = calculateTrainingTotal(fallbackMeta.allocation);
                          setSelectedVariantIdx(0);
                          setAllocation(
                            fallbackSum > 200
                              ? { ...hero.metaBuilds[0].allocation }
                              : { ...fallbackMeta.allocation }
                          );
                        }
                      }}
                      className="accent-amber-500"
                    />
                    Ascendido (Nv.150)
                  </label>
                  <button
                    type="button"
                    onClick={handleMaxAllAscended}
                    className="rounded-lg border border-purple-500/40 bg-purple-500/15 px-2 py-1 text-[11px] font-bold text-purple-200 hover:bg-purple-500/25"
                  >
                    4×75 Max
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllocation({})}
                    title="Resetar pontos (Retrain 20 Gems)"
                    className="rounded-lg border border-zinc-700 bg-zinc-900 p-1 text-zinc-300 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={maxLevel}
                value={effectiveLevel}
                onChange={(e) => onLevelChange(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>

            {/* Single Clean Interactive 4-Stat Tree */}
            <div className="space-y-3">
              {hero.trainableStats.map((stat) => {
                const val = allocation[stat.statName] ?? 0;
                const pct = Math.round((val / 75) * 100);
                return (
                  <div key={stat.statName} className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{stat.statName}</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleStatChange(stat.statName, val - 5)}
                          className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-xs font-bold text-zinc-300 hover:border-purple-500"
                        >
                          -5
                        </button>
                        <span className="min-w-[52px] text-center text-sm font-extrabold text-purple-300">
                          {val}/75
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStatChange(stat.statName, val + 5)}
                          className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-xs font-bold text-zinc-300 hover:border-purple-500"
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStatChange(stat.statName, 75)}
                          className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-300 hover:bg-amber-500/20"
                        >
                          75
                        </button>
                      </div>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={75}
                      value={val}
                      onChange={(e) => handleStatChange(stat.statName, Number(e.target.value))}
                      className="w-full accent-purple-500"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                      <span className="text-zinc-400">{stat.perPointEffect}</span>
                      {stat.maxEffectAt75 && (
                        <span className="font-semibold text-amber-300/90">{stat.maxEffectAt75}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <details className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
              <summary className="cursor-pointer text-xs font-semibold text-zinc-300 hover:text-white">
                Ver Árvore Original do Jogo ({hero.name})
              </summary>
              <div className="mt-3">
                <GameAssetImage
                  src={hero.trainingTreeImageUrl}
                  alt={`Árvore de Treinamento de ${hero.name}`}
                  fallbackLabel={hero.name}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 object-contain"
                />
              </div>
            </details>
          </div>

          {/* Dungeon Buster + Defense Cap Simulator */}
          <div className="rpg-card rounded-2xl p-4 space-y-3 border-amber-500/30">
            <div className="flex items-center gap-2 text-amber-300">
              <Flame className="h-4 w-4" />
              <h3 className="text-sm font-bold">Dungeon Buster: {hero.dungeonBuster.name}</h3>
            </div>
            {hero.busterGifUrl && (
              <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-amber-500/20 bg-black/85 p-1">
                <GameAssetImage
                  src={hero.busterGifUrl}
                  alt={`Dungeon Buster ${hero.dungeonBuster.name}`}
                  fallbackLabel={hero.dungeonBuster.name}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <p className="text-xs leading-relaxed text-zinc-300">{hero.dungeonBuster.description}</p>
          </div>

          <div className="rpg-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-300">
                <Shield className="h-4 w-4" />
                <h3 className="text-sm font-bold">Simulador de Defense Cap</h3>
              </div>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'steam' | 'classic')}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
              >
                <option value="steam">Steam 1.0 (Cap 75%)</option>
                <option value="classic">Clássico (Cap 50%)</option>
              </select>
            </div>

            <div className="space-y-1.5 text-xs text-zinc-300">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasLegendaryDefenseMod}
                  onChange={(e) => setHasLegendaryDefenseMod(e.target.checked)}
                  className="accent-purple-500"
                />
                Barrier / Cover / Comprehend (+25%)
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasChefBrownStew}
                  onChange={(e) => setHasChefBrownStew(e.target.checked)}
                  className="accent-purple-500"
                />
                Brown Stew do Chef ({mode === 'steam' ? '+25% Steam 1.0' : '+50% Clássico'})
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasDefensePotion}
                  onChange={(e) => setHasDefensePotion(e.target.checked)}
                  className="accent-purple-500"
                />
                Defense-Up Potion (+25%)
              </label>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-400">Redução Efetiva</span>
                <span className="text-base font-extrabold text-sky-300">
                  {defenseResult.effectiveDefense}% / {defenseResult.cap}%
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-900">
                <div
                  className={`h-full transition-all duration-300 ${
                    defenseResult.isOvercapped ? 'bg-amber-400' : 'bg-sky-400'
                  }`}
                  style={{ width: `${Math.min(100, (defenseResult.effectiveDefense / defenseResult.cap) * 100)}%` }}
                />
              </div>
              {defenseResult.isOvercapped && (
                <p className="mt-1.5 text-[11px] text-amber-400">
                  Overcap de +{defenseResult.wastedPercent}% acima do limite de {defenseResult.cap}%!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Organized Lower Reference Hub (Progression / Farming / Skins) */}
      <div className="rpg-card rounded-2xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white">
              Guias — {hero.name}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'progression' as const, label: 'Ordem de Up & Dicas Pro' },
              { id: 'arvore' as const, label: 'Árvore de Habilidades' },
              { id: 'runas' as const, label: 'Runas & Modificadores' },
              { id: 'farming' as const, label: 'Farm (Ouro, XP & Gems)' },
              { id: 'skins' as const, label: `Skins Oficiais (${hero.skinGallery.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLowerTab(tab.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  lowerTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {lowerTab === 'progression' && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                <ListOrdered className="h-4 w-4" /> Ordem para Upar Skills (Nv. 1 → 100)
              </div>
              <ol className="space-y-2 text-xs text-zinc-300">
                {hero.progressionGuide.skillUpgradeOrder.map((step, i) => (
                  <li key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Swords className="h-4 w-4" /> Regras de Roll & Armas Alvo
              </div>
              <div className="space-y-2.5 text-xs">
                {hero.progressionGuide.weaponsToBuyAndRoll.map((w, i) => (
                  <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-1.5">
                    <div className="font-bold text-amber-200">{w.weapon}</div>
                    <div className="text-zinc-300 leading-relaxed">
                      <strong className="text-purple-300">Modificadores Válidos:</strong> {w.targetMods}
                    </div>
                    <div className="text-[11px] text-emerald-300/90">{w.chestTip}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Lightbulb className="h-4 w-4" /> Prós, Contras & Dicas Avançadas
              </div>
              {hero.pros && hero.cons && (
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-emerald-100">
                    <strong className="text-emerald-300">Pontos Fortes:</strong> {hero.pros.join(' • ')}
                  </div>
                  <div className="rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-red-100">
                    <strong className="text-red-300">Pontos Fracos:</strong> {hero.cons.join(' • ')}
                  </div>
                </div>
              )}
              <ul className="space-y-2 text-xs text-zinc-300">
                {hero.progressionGuide.proTips.map((tip, i) => (
                  <li key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {lowerTab === 'arvore' && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                <GitBranch className="h-4 w-4" /> Árvore Oficial de Treinamento — {hero.name}
              </div>
              <GameAssetImage
                src={hero.trainingTreeImageUrl}
                alt={`Árvore de Treinamento de ${hero.name}`}
                fallbackLabel={hero.name}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 object-contain"
              />
              <p className="text-[11px] leading-relaxed text-zinc-400">
                Imagem oficial da árvore de skills do jogo. Distribua seus pontos nos sliders da seção
                &quot;Árvore de Treinamento&quot; acima — cada clique em +5/75 é aplicado em tempo real.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Lightbulb className="h-4 w-4" /> O que cada Atributo faz (0 → 75)
              </div>
              <div className="grid gap-2.5">
                {hero.trainableStats.map((st) => {
                  const val = allocation[st.statName] ?? 0;
                  const targetVal = targetMetaForCard?.allocation[st.statName] ?? 0;
                  return (
                    <div
                      key={st.statName}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-3.5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{st.statName}</span>
                        <span className="rounded-md border border-purple-500/40 bg-purple-500/15 px-2 py-0.5 text-[11px] font-bold text-purple-200">
                          {val}/75
                          {targetVal > 0 && targetVal !== val && (
                            <span className="text-zinc-400"> • build: {targetVal}</span>
                          )}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 transition-all"
                          style={{ width: `${Math.round((val / 75) * 100)}%` }}
                        />
                      </div>
                      <p className="text-[11px] leading-relaxed text-zinc-400">{st.perPointEffect}</p>
                      {st.maxEffectAt75 && (
                        <p className="text-[11px] font-semibold text-amber-300/90">
                          No 75/75: {st.maxEffectAt75}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {lowerTab === 'runas' && (
          <div className="space-y-6">
            {/* A. Pool de runas por arma da build ativa */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Swords className="h-4 w-4" /> Runas da Build Ativa — {activeVariant.name}
                </div>
                <span className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  Pool oficial Wiki Miraheze por arma
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {activeWeapons.map((w) => (
                  <div key={w.name} className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-3.5 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <GameAssetImage
                        src={w.imageUrl}
                        alt={w.name}
                        fallbackLabel={w.name}
                        className="h-9 w-9 shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-white">{w.name}</div>
                        <div className="text-[10px] text-zinc-500">{w.subType ?? w.slotLabel}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {getLegalStandardModifiers(w.name).map((m) => {
                        const t5 = m.tiers.find((t) => t.stars === 5);
                        return (
                          <span
                            key={m.id}
                            title={`${m.name} — ${t5?.label ?? ''} (${t5?.value ?? ''})`}
                            className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-200"
                          >
                            <GameAssetImage
                              src={m.iconUrl ?? ''}
                              alt={m.name}
                              fallbackLabel={m.name}
                              className="h-3.5 w-3.5 shrink-0 rounded object-contain"
                            />
                            {t5 ? `${t5.label} (${t5.value})` : m.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* B. Legenda completa das runas padrão */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                <Gem className="h-4 w-4" /> Legenda Completa — Runas Padrão ({STANDARD_MODIFIERS.length} tipos, tiers 1★–5★)
              </div>
              {Array.from(new Set(STANDARD_MODIFIERS.map((m) => m.category))).map((cat) => (
                <div key={cat} className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">{cat}</div>
                  <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {STANDARD_MODIFIERS.filter((m) => m.category === cat).map((m) => {
                      const t5 = m.tiers.find((t) => t.stars === 5);
                      return (
                        <div
                          key={m.id}
                          className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/85 p-3"
                        >
                          <GameAssetImage
                            src={m.iconUrl ?? ''}
                            alt={m.name}
                            fallbackLabel={m.name}
                            className="h-8 w-8 shrink-0 rounded object-contain"
                          />
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-xs font-bold text-white">{m.name}</div>
                            <div className="text-[11px] text-amber-300">
                              5★ {t5?.label} ({t5?.value})
                            </div>
                            <div className="text-[10px] text-zinc-500">
                              1★ {m.tiers[0].label} → 4★ {m.tiers[3].label}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* C. Runas lendárias */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                <Sparkles className="h-4 w-4" /> Runas Lendárias ({LEGENDARY_MODIFIERS.length} — rolam em Baús Lendários)
              </div>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {LEGENDARY_MODIFIERS.map((l) => (
                  <div
                    key={l.name}
                    className="flex items-start gap-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10 p-3"
                  >
                    <GameAssetImage
                      src={l.iconUrl ?? ''}
                      alt={l.name}
                      fallbackLabel={l.name}
                      className="h-8 w-8 shrink-0 rounded object-contain"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-purple-100">{l.name}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            l.stacks ? 'bg-emerald-500/20 text-emerald-300' : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {l.stacks ? 'Empilha' : 'Sem stacking'}
                        </span>
                      </div>
                      <div className="text-[11px] leading-relaxed text-zinc-300">{l.effect}</div>
                      {l.scaleUnit && (
                        <div className="text-[10px] text-amber-300">Escala com nível: {l.scaleUnit}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {lowerTab === 'farming' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-300">
                <Coins className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Rota Ideal de Farm com {hero.name}
                </span>
              </div>
              <span className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200">
                Melhor Modo: {farm.bestMode}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-3 text-xs">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-4 space-y-1.5">
                <div className="font-bold text-amber-300">Ouro (Coins)</div>
                <p className="text-zinc-300 leading-relaxed">{farm.goldTip}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-4 space-y-1.5">
                <div className="font-bold text-purple-300">XP & Ascensão (Nv. 100 → 150)</div>
                <p className="text-zinc-300 leading-relaxed">{farm.xpTip}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-4 space-y-1.5">
                <div className="font-bold text-sky-300">Gems Semanais & Baús Lendários</div>
                <p className="text-zinc-300 leading-relaxed">{farm.gemChestTip}</p>
              </div>
            </div>
          </div>
        )}

        {lowerTab === 'skins' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-zinc-400">
                Clique em uma skin oficial para visualizar no seu Loadout ou use o ícone de ampliar
              </p>
              {activeSkinUrl && onSelectSkin && (
                <button
                  type="button"
                  onClick={() => onSelectSkin(null)}
                  className="rounded-lg border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-200 hover:bg-purple-500/20"
                >
                  Restaurar Visual Padrão
                </button>
              )}
            </div>
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {hero.skinGallery.map((skin) => {
                const skinSrc = skin.imageUrl ?? hero.imageUrl;
                const isSelected = activeSkinUrl === skinSrc && Boolean(skin.imageUrl);
                return (
                  <div
                    key={skin.name}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border bg-zinc-950/90 transition hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-purple-500 ring-1 ring-purple-400/60'
                        : 'border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxSkin({ name: skin.name, imageUrl: skinSrc })}
                      title="Ampliar skin"
                      className="absolute right-2 top-2 z-10 rounded-lg border border-zinc-700/80 bg-zinc-950/80 p-1.5 text-zinc-300 hover:border-purple-400 hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectSkin?.(isSelected ? null : skinSrc)}
                      className="flex flex-1 flex-col items-center p-2.5 text-center"
                    >
                      <div className="flex h-32 w-full items-center justify-center rounded-lg bg-gradient-to-b from-zinc-900 to-black/80 p-1.5">
                        <GameAssetImage
                          src={skinSrc}
                          alt={skin.name}
                          fallbackLabel={skin.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="mt-2 text-xs font-bold text-white leading-snug">{skin.name}</div>
                      <div className={`mt-0.5 text-[10px] font-semibold ${isSelected ? 'text-purple-300' : 'text-zinc-500'}`}>
                        {isSelected ? '✓ Equipada' : 'Equipar visual'}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {lightboxSkin && (
        <div
          onClick={() => setLightboxSkin(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-purple-500/40 bg-zinc-950 p-5 text-center space-y-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxSkin(null)}
              className="absolute right-3 top-3 rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-base font-bold text-white">{lightboxSkin.name}</div>
            <div className="flex h-80 items-center justify-center rounded-xl bg-black/70 p-3">
              <GameAssetImage
                src={lightboxSkin.imageUrl}
                alt={lightboxSkin.name}
                fallbackLabel={lightboxSkin.name}
                className="h-full w-full object-contain"
              />
            </div>
            {onSelectSkin && (
              <button
                type="button"
                onClick={() => {
                  onSelectSkin(lightboxSkin.imageUrl);
                  setLightboxSkin(null);
                }}
                className="w-full rounded-xl bg-purple-600 py-2 text-xs font-semibold text-white hover:bg-purple-500"
              >
                Equipar esta Skin no Loadout
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
