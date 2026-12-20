'use client';

import { useEffect, useMemo, useState } from 'react';
import { Shield, Flame, Share2, RotateCcw, Check, ListOrdered, Swords, Lightbulb, Sparkles, Maximize2, X, Coins, Play } from 'lucide-react';
import { GameAssetImage } from '@/components/GameAssetImage';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { HERO_FARMING_GUIDES } from '@/data/farmingGuides';
import { PETS } from '@/data/pets';
import { CONSUMABLES } from '@/data/consumables';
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
  onSelectHero,
  activeSkinUrl,
  onSelectSkin,
  level,
  onLevelChange,
  isAscended,
  onAscendedChange,
  onApplyFullCombo,
}: HeroBuildCalculatorProps) {
  const hero = useMemo(() => HEROES.find((h) => h.id === selectedHeroId) ?? HEROES[0], [selectedHeroId]);

  const [allocation, setAllocation] = useState<Record<string, number>>(() => ({
    ...hero.metaBuilds[0].allocation,
  }));
  const [mode, setMode] = useState<'steam' | 'classic'>('steam');
  const [hasLegendaryDefenseMod, setHasLegendaryDefenseMod] = useState(true);
  const [hasChefBrownStew, setHasChefBrownStew] = useState(false);
  const [hasDefensePotion, setHasDefensePotion] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [heroSubTab, setHeroSubTab] = useState<'build' | 'skins' | 'guide'>('build');
  const [lightboxSkin, setLightboxSkin] = useState<{ name: string; imageUrl: string } | null>(null);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setAllocation({ ...hero.metaBuilds[0].allocation });
    setShareStatus(null);
  }, [hero]);

  const combo = HERO_META_COMBOS[hero.id];
  const activeVariant = combo.variants[selectedVariantIdx] ?? combo.variants[0];

  function handleSelectVariant(idx: number) {
    setSelectedVariantIdx(idx);
    const v = combo.variants[idx] ?? combo.variants[0];
    const targetMeta = hero.metaBuilds[v?.allocationIndex ?? 0] ?? hero.metaBuilds[0];
    if (level < 100) onLevelChange(100);
    setAllocation({ ...targetMeta.allocation });
  }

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

  function handleSelectHero(id: HeroDefinition['id']) {
    const nextHero = HEROES.find((h) => h.id === id) ?? HEROES[0];
    onSelectHero(id);
    setSelectedVariantIdx(0);
    setAllocation({ ...nextHero.metaBuilds[0].allocation });
    setShareStatus(null);
  }

  function handleStatChange(statName: string, value: number) {
    const clamped = Math.max(0, Math.min(75, value));
    setAllocation((prev) => ({ ...prev, [statName]: clamped }));
  }

  async function handleShareBuild() {
    const summary = hero.trainableStats
      .map((s) => `${s.statName}: ${allocation[s.statName] ?? 0}/75`)
      .join(' | ');

    eventBus.emit('BUILD_SAVED', { heroName: hero.name, buildName: `Nível ${level}` });

    try {
      const res = await fetch('/api/discord-share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'build',
          title: `${hero.name} — Build Nível ${level}`,
          description: `Dungeon Buster: **${hero.dungeonBuster.name}**\n${summary}`,
          fields: [
            { name: 'Modo', value: mode === 'steam' ? 'Steam (Cap 75%)' : 'Clássico (Cap 50%)', inline: true },
            { name: 'Defesa Efetiva', value: `${defenseResult.effectiveDefense}%`, inline: true },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { delivered: boolean };
        await navigator.clipboard?.writeText(`${hero.name} (Lvl ${level}): ${summary}`);
        setShareStatus(
          data.delivered ? 'Enviado ao Discord e copiado!' : 'Copiado para a área de transferência!'
        );
      }
    } catch {
      setShareStatus('Copiado localmente!');
    }
    setTimeout(() => setShareStatus(null), 3500);
  }

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {HEROES.map((h) => {
          const active = h.id === hero.id;
          return (
            <button
              key={h.id}
              onClick={() => handleSelectHero(h.id)}
              className={`group flex flex-col items-center rounded-xl border p-2.5 text-center transition ${
                active
                  ? 'border-purple-500 bg-purple-500/15 text-white shadow-lg shadow-purple-500/15'
                  : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900'
              }`}
            >
              <GameAssetImage
                src={h.imageUrl}
                alt={h.name}
                fallbackLabel={h.name}
                className="h-14 w-14 rounded-lg border border-zinc-700/80 bg-zinc-950 object-cover object-top"
              />
              <div className="mt-1.5 text-xs font-semibold">{h.name}</div>
              <div className="text-[10px] text-zinc-400">{h.damageTypes.join(' / ')}</div>
            </button>
          );
        })}
      </div>

      {/* Sub-Navegação Interna do Herói */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-2">
        {[
          { id: 'build' as const, label: 'Skills, Armas & Combo' },
          { id: 'skins' as const, label: `Skins Oficiais (${hero.skinGallery.length})` },
          { id: 'guide' as const, label: 'Ordem de Up, Dicas & Farm' },
        ].map((sub) => (
          <button
            key={sub.id}
            type="button"
            onClick={() => setHeroSubTab(sub.id)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              heroSubTab === sub.id
                ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                : 'text-zinc-400 hover:bg-zinc-800/80 hover:text-white'
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      {heroSubTab === 'build' && (
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <GameAssetImage
                src={activeSkinUrl ?? hero.imageUrl}
                alt={hero.name}
                fallbackLabel={hero.name}
                className="h-16 w-16 rounded-xl border border-purple-500/40 bg-zinc-950 object-cover object-top"
              />
              <div>
                <h2 className="text-xl font-bold text-white">{hero.name}</h2>
                <p className="text-xs text-zinc-400">
                  {hero.role} • Armas: {hero.weaponCategories.join(', ')}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {hero.guideVideoUrl && (
                <a
                  href={hero.guideVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-200 transition hover:bg-red-500/20"
                >
                  <Play className="h-3 w-3" /> Guia @TX-LUCDR
                </a>
              )}
              <span
                className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  remainingPoints < 0
                    ? 'bg-red-500/20 text-red-300'
                    : 'bg-purple-500/20 text-purple-200'
                }`}
              >
                Pontos: {usedPoints} / {availablePoints} (Restam {remainingPoints})
              </span>
              <button
                onClick={() => setAllocation({})}
                title="Simular Retrain (20 Gems)"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs text-zinc-200 hover:bg-zinc-700"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retrain (20 Gems)
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300">
              <span>Nível do Herói (Base 100 • Ascensão 150)</span>
              <div className="flex items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                  <input
                    type="checkbox"
                    checked={isAscended}
                    onChange={(e) => {
                      const next = e.target.checked;
                      onAscendedChange(next);
                      if (!next && level > 100) onLevelChange(100);
                    }}
                    className="accent-amber-500"
                  />
                  Ascensão (10x = +100 pts, até Nível 150)
                </label>
                <span className="font-bold text-amber-300">Nível {effectiveLevel}</span>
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

          <div className="grid gap-4 sm:grid-cols-2">
            {hero.trainableStats.map((stat) => {
              const val = allocation[stat.statName] ?? 0;
              return (
                <div key={stat.statName} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-zinc-100">{stat.statName}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStatChange(stat.statName, val - 5)}
                        className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-zinc-300 hover:border-purple-500/60"
                      >
                        -5
                      </button>
                      <span className="min-w-[46px] text-center text-sm font-bold text-purple-300">{val} / 75</span>
                      <button
                        type="button"
                        onClick={() => handleStatChange(stat.statName, val + 5)}
                        className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-zinc-300 hover:border-purple-500/60"
                      >
                        +5
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatChange(stat.statName, 75)}
                        className="rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-300 hover:bg-amber-500/20"
                      >
                        MAX
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={75}
                    value={val}
                    onChange={(e) => handleStatChange(stat.statName, Number(e.target.value))}
                    className="mt-2 w-full accent-purple-500"
                  />
                  <p className="mt-1.5 text-[11px] text-zinc-400">{stat.perPointEffect}</p>
                  {stat.maxEffectAt75 && (
                    <p className="mt-0.5 text-[10px] font-semibold text-amber-300/90">{stat.maxEffectAt75}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 border-t border-zinc-800 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Builds Meta &amp; Vídeos ({combo.variants.length} estilos)
              </span>
              <div className="flex items-center gap-2">
                {onApplyFullCombo && (
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectVariant(selectedVariantIdx);
                      onApplyFullCombo(activeVariant.bestPetId, [...activeVariant.bestQuickSlots]);
                      eventBus.emit('BUILD_SAVED', { heroName: hero.name, buildName: activeVariant.name });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/30"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Equipar Combo Completo
                  </button>
                )}
                <button
                  onClick={handleShareBuild}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-purple-500"
                >
                  {shareStatus ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                  {shareStatus ?? 'Compartilhar'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {combo.variants.map((v, idx) => (
                <button
                  type="button"
                  key={v.id}
                  onClick={() => handleSelectVariant(idx)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    idx === selectedVariantIdx
                      ? 'border-amber-400 bg-amber-500/20 text-amber-100 shadow-sm shadow-amber-500/15'
                      : 'border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  <span className="mr-1.5 text-[10px] uppercase opacity-75">{v.mode}</span>
                  {v.name}
                </button>
              ))}
            </div>

            {activeVariant?.whenToUse && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
                <strong className="text-emerald-300">Quando usar:</strong> {activeVariant.whenToUse}
              </div>
            )}

            {(() => {
              const pet = PETS.find((p) => p.id === activeVariant.bestPetId) ?? PETS[0];
              const slots = activeVariant.bestQuickSlots
                .map((id) => CONSUMABLES.find((c) => c.id === id))
                .filter(Boolean);
              return (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-500/30 bg-zinc-950/80 px-3.5 py-2 text-xs">
                  <div className="flex items-center gap-2">
                    <GameAssetImage
                      src={pet.imageUrl}
                      alt={pet.name}
                      fallbackLabel={pet.name}
                      className="h-7 w-7 rounded-md border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                    />
                    <span className="text-zinc-300">
                      <strong className="text-purple-300">Pet Ideal:</strong> {pet.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-zinc-400">Slots:</span>
                    {slots.map((item) => (
                      <span
                        key={item!.id}
                        title={item!.name}
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-200"
                      >
                        <GameAssetImage
                          src={item!.imageUrl}
                          alt={item!.name}
                          fallbackLabel={item!.name}
                          className="h-4 w-4 rounded object-contain"
                        />
                        {item!.name.split(' (')[0]}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-amber-500/30 bg-zinc-900/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-300">
              <Flame className="h-4 w-4" />
              <h3 className="text-sm font-bold">Dungeon Buster: {hero.dungeonBuster.name}</h3>
            </div>
            {hero.busterGifUrl && (
              <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-amber-500/20 bg-black/80 p-1">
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

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-300">
                <Shield className="h-4 w-4" />
                <h3 className="text-sm font-bold">Simulador de Defense Cap</h3>
              </div>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'steam' | 'classic')}
                className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-200"
              >
                <option value="steam">Steam (Cap 75%)</option>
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
                Mod Lendário (Barrier / Cover / Comprehend)
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasChefBrownStew}
                  onChange={(e) => setHasChefBrownStew(e.target.checked)}
                  className="accent-purple-500"
                />
                Brown Stew do Battle Chef ({mode === 'steam' ? '+25% Steam 1.0' : '+50% Clássico'})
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
                <span className="text-lg font-bold text-sky-300">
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
                <p className="mt-1 text-[11px] text-amber-400">
                  Overcap de +{defenseResult.wastedPercent}%! Realoque pontos de defesa para dano ou vida.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Árvore de Skills — {hero.name}
              </h3>
              <span className="text-[10px] text-zinc-400">{usedPoints} / {availablePoints} pts</span>
            </div>
            <div className="space-y-2">
              {hero.trainableStats.map((stat, idx) => {
                const val = allocation[stat.statName] ?? 0;
                const pct = Math.round((val / 75) * 100);
                return (
                  <div key={stat.statName} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white">
                        {idx + 1}. {stat.statName}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleStatChange(stat.statName, val - 5)}
                          className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-zinc-300 hover:border-purple-500/60"
                        >
                          -
                        </button>
                        <span className="min-w-[40px] text-center font-bold text-purple-300">{val}/75</span>
                        <button
                          type="button"
                          onClick={() => handleStatChange(stat.statName, val + 5)}
                          className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-bold text-zinc-300 hover:border-purple-500/60"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <details className="pt-1">
              <summary className="cursor-pointer text-[11px] font-semibold text-zinc-400 hover:text-zinc-200">
                Ver print original da Wiki ({hero.name})
              </summary>
              <div className="mt-2">
                <GameAssetImage
                  src={hero.trainingTreeImageUrl}
                  alt={`Árvore de Treinamento de ${hero.name}`}
                  fallbackLabel={hero.name}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 object-contain"
                />
              </div>
            </details>
          </div>
        </div>
      </div>
      )}

      {/* Galeria Visual Ampliada de Skins Oficiais */}
      {heroSubTab === 'skins' && (
      <div className="rpg-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white">
              Galeria de Skins Oficiais — {hero.name} ({hero.skinGallery.length})
            </h3>
            <p className="text-[11px] text-zinc-400">
              Clique em uma skin para equipar no seu Loadout Ativo ou use a lupa para visualizar em tamanho ampliado
            </p>
          </div>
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

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
          {hero.skinGallery.map((skin) => {
            const skinSrc = skin.imageUrl ?? hero.imageUrl;
            const isSelected = activeSkinUrl === skinSrc && Boolean(skin.imageUrl);
            return (
              <div
                key={skin.name}
                className={`group relative flex flex-col overflow-hidden rounded-xl border bg-zinc-950/90 transition hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-purple-500 ring-1 ring-purple-400/60 shadow-lg shadow-purple-500/15'
                    : 'border-zinc-800 hover:border-zinc-600'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxSkin({ name: skin.name, imageUrl: skinSrc })}
                  title="Ampliar skin"
                  className="absolute right-2 top-2 z-10 rounded-lg border border-zinc-700/80 bg-zinc-950/80 p-1.5 text-zinc-300 opacity-85 transition hover:border-purple-400 hover:text-white"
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
                    {isSelected ? '✓ Equipada no Loadout' : 'Clique para equipar'}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {lightboxSkin && (
        <div
          onClick={() => setLightboxSkin(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-2xl border border-purple-500/40 bg-zinc-950 p-5 text-center space-y-3 shadow-2xl"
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

      {/* Guia de Progressão: Ordem de Skills, Armas para Comprar/Roletar & Dicas */}
      {heroSubTab === 'guide' && (
      <>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-purple-500/30 bg-zinc-900/60 p-5 space-y-3">
          <div className="flex items-center gap-2 text-purple-300">
            <ListOrdered className="h-4 w-4" />
            <h3 className="text-sm font-bold text-white">Ordem para Upar Skills ({hero.name})</h3>
          </div>
          <ol className="space-y-2 text-xs text-zinc-300">
            {hero.progressionGuide.skillUpgradeOrder.map((step, i) => (
              <li key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2.5">
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-zinc-900/60 p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-300">
            <Swords className="h-4 w-4" />
            <h3 className="text-sm font-bold text-white">Armas para Comprar & Roletar</h3>
          </div>
          <div className="space-y-2.5 text-xs">
            {hero.progressionGuide.weaponsToBuyAndRoll.map((w, i) => (
              <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 space-y-1">
                <div className="font-bold text-amber-200">{w.weapon}</div>
                <div className="text-zinc-300">
                  <strong className="text-purple-300">Roletar:</strong> {w.targetMods}
                </div>
                <div className="text-[11px] text-zinc-400">{w.chestTip}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300">
            <Lightbulb className="h-4 w-4" />
            <h3 className="text-sm font-bold text-white">Status Base, Prós/Contras & Dicas</h3>
          </div>
          {hero.baseStats && (
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-[11px]">
              <div className="text-zinc-300">HP Base: <strong className="text-white">{hero.baseStats.hp}</strong> (+{hero.baseStats.hpPerLevel}/lvl)</div>
              <div className="text-zinc-300">MP Base: <strong className="text-sky-300">{hero.baseStats.mp}</strong></div>
              <div className="text-zinc-300">HP Regen: <strong className="text-emerald-300">{hero.baseStats.hpRegen}</strong></div>
              <div className="text-zinc-300">MP Regen: <strong className="text-purple-300">{hero.baseStats.mpRegen}</strong></div>
            </div>
          )}
          {hero.pros && hero.cons && (
            <div className="grid gap-1.5 text-[11px]">
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2 text-emerald-200">
                <strong>Prós:</strong> {hero.pros.join(' • ')}
              </div>
              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-2 text-red-200">
                <strong>Contras:</strong> {hero.cons.join(' • ')}
              </div>
            </div>
          )}
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {hero.progressionGuide.proTips.map((tip, i) => (
              <li key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-2 leading-relaxed">
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Guia de Farm: Ouro, XP, Gems & Baús por Herói */}
      {(() => {
        const farm = HERO_FARMING_GUIDES[hero.id];
        return (
          <div className="rpg-card rounded-2xl p-5 space-y-3 border-amber-500/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-300">
                <Coins className="h-4 w-4" />
                <h3 className="text-sm font-bold text-white">Guia de Farm — {hero.name} (Ouro, XP, Gems & Baús)</h3>
              </div>
              <span className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                Melhor Modo: {farm.bestMode}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-1">
                <div className="font-bold text-amber-300">Ouro (Coins)</div>
                <p className="text-zinc-300 leading-relaxed">{farm.goldTip}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-1">
                <div className="font-bold text-purple-300">XP & Ascensão</div>
                <p className="text-zinc-300 leading-relaxed">{farm.xpTip}</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 space-y-1">
                <div className="font-bold text-sky-300">Gems & Baús Lendários</div>
                <p className="text-zinc-300 leading-relaxed">{farm.gemChestTip}</p>
              </div>
            </div>
          </div>
        );
      })()}
      </>
      )}

      {/* Combo Meta Completo: Múltiplas Builds de Armas + Pet + Power-Ups */}
      {heroSubTab === 'build' && (() => {
        const combo = HERO_META_COMBOS[hero.id];
        const variant = combo.variants[selectedVariantIdx] ?? combo.variants[0];
        const activeWeapons = variant?.weaponLoadout ?? combo.weaponLoadout;
        const activePetId = variant?.bestPetId ?? combo.bestPetId;
        const activeSlots = variant?.bestQuickSlots ?? combo.bestQuickSlots;
        const bestPet = PETS.find((p) => p.id === activePetId) ?? PETS[0];
        const bestItems = activeSlots.map((id) => CONSUMABLES.find((c) => c.id === id)).filter(Boolean);
        return (
          <div className="rpg-card rounded-2xl p-5 space-y-4 border-purple-500/35">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Builds de Armas & Combos — {hero.name} ({combo.variants.length} opções)
                  </h3>
                  <p className="text-[11px] text-zinc-400">{variant?.summary ?? combo.rotationTip}</p>
                </div>
              </div>
              {onApplyFullCombo && (
                <button
                  type="button"
                  onClick={() => {
                    if (level < 100) onLevelChange(100);
                    const targetMeta = hero.metaBuilds[variant?.allocationIndex ?? 0] ?? hero.metaBuilds[0];
                    setAllocation({ ...targetMeta.allocation });
                    onApplyFullCombo(activePetId, [...activeSlots]);
                    eventBus.emit('BUILD_SAVED', { heroName: hero.name, buildName: variant?.name ?? 'Combo Meta' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-purple-500"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Equipar Esta Build no Loadout
                </button>
              )}
            </div>

            {combo.variants.length > 1 && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  {combo.variants.map((v, idx) => (
                    <button
                      type="button"
                      key={v.id}
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        idx === selectedVariantIdx
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:border-zinc-600 hover:text-white'
                      }`}
                    >
                      <span className="mr-1.5 text-[10px] uppercase opacity-80">{v.mode}</span>
                      {v.name}
                    </button>
                  ))}
                </div>
                {variant?.whenToUse && (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
                    <strong className="text-emerald-300">Quando utilizar esta build:</strong> {variant.whenToUse}
                  </div>
                )}
              </div>
            )}

            {/* Armas Recomendadas (3 Slots) — Full Width com Ícones dos Melhores Modificadores */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Armas Recomendadas & Melhores Modificadores (3 Slots)
              </div>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 text-xs">
                {activeWeapons.map((w, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-xl border border-purple-500/35 bg-zinc-950/85 p-3.5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <GameAssetImage
                        src={w.imageUrl}
                        alt={w.name}
                        fallbackLabel={w.name}
                        className="h-14 w-14 shrink-0 rounded-xl border border-purple-500/40 bg-zinc-900 object-contain p-1"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase text-amber-300">{w.slotLabel}</div>
                        <div className="text-sm font-bold text-white leading-snug">{w.name}</div>
                        <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">{w.whyUse}</p>
                      </div>
                    </div>

                    <div className="space-y-1.5 border-t border-zinc-800/80 pt-2.5">
                      <div className="text-[10px] font-semibold uppercase text-zinc-500">Melhores Modificadores:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {w.modBadges.map((mod) => (
                          <span
                            key={mod.label}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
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
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-2">
                <div className="font-bold text-purple-300">Melhor Pet: {bestPet.name}</div>
                <div className="flex items-center gap-3">
                  <GameAssetImage
                    src={bestPet.imageUrl}
                    alt={bestPet.name}
                    fallbackLabel={bestPet.name}
                    className="h-12 w-12 rounded-xl border border-zinc-700 bg-zinc-900 object-contain p-1"
                  />
                  <p className="text-xs leading-relaxed text-zinc-300">{combo.petReason}</p>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5 space-y-2">
                <div className="font-bold text-emerald-300">Melhores Power-Ups (Slots 1–3)</div>
                <div className="flex items-center gap-2.5">
                  {bestItems.map((item) => (
                    <div key={item!.id} className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2 py-1">
                      <GameAssetImage
                        src={item!.imageUrl}
                        alt={item!.name}
                        fallbackLabel={item!.name}
                        className="h-7 w-7 rounded object-contain"
                      />
                      <span className="text-[11px] font-medium text-zinc-200">{item!.name.split(' (')[0]}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-zinc-300">{combo.powerUpReason}</p>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
