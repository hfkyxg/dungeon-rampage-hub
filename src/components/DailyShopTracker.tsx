'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Bell, CheckCircle2, Clock, Crown, Package, RefreshCw, Scale, ShoppingBag, Sparkles, TriangleAlert } from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { CONSUMABLES, CONSUMABLE_RULES } from '@/data/consumables';
import { CHEST_TIERS, CONFIRMED_WEAPONS, LEGENDARY_MODIFIERS, type LegendaryModifierName } from '@/data/weapons';
import { getLegalStandardModifiers } from '@/data/weaponModifierPools';
import { PETS } from '@/data/pets';
import { GameAssetImage } from '@/components/GameAssetImage';
import type { DailyShopRotation } from '@/services/shopRotation';
import { eventBus } from '@/events/eventBus';

const WISHLIST_STORAGE_KEY = 'dr_hub_wishlist_v1';

interface ShopEvalPreset {
  id: string;
  label: string;
  heroId: HeroId;
  weaponId: string;
  priceTier: '50k' | '150k';
  mod1Id: number;
  mod1Stars: 4 | 5;
  mod2Id: number;
  mod2Stars: 4 | 5;
  legendary: LegendaryModifierName;
}

const REAL_SHOP_PRESETS: ShopEvalPreset[] = [
  {
    id: 'dk-spear-150k',
    label: 'DK • Spear of the Heavens (150k)',
    heroId: 'dragon_knight',
    weaponId: 'spear-of-the-heavens',
    priceTier: '150k',
    mod1Id: 1,
    mod1Stars: 5,
    mod2Id: 3,
    mod2Stars: 5,
    legendary: 'Midas Touch',
  },
  {
    id: 'dk-gungnir-50k',
    label: 'DK • Gungnir (50k)',
    heroId: 'dragon_knight',
    weaponId: 'gungnir',
    priceTier: '50k',
    mod1Id: 4,
    mod1Stars: 4,
    mod2Id: 1,
    mod2Stars: 5,
    legendary: 'Barrier',
  },
  {
    id: 'pyro-moirus-150k',
    label: 'Pyro • Ignis Moirus Rune (150k)',
    heroId: 'pyromancer',
    weaponId: 'ignis-moirus-rune',
    priceTier: '150k',
    mod1Id: 3,
    mod1Stars: 5,
    mod2Id: 1,
    mod2Stars: 5,
    legendary: 'Buster Gen',
  },
  {
    id: 'pyro-apophis-50k',
    label: 'Pyro • Apophis (50k)',
    heroId: 'pyromancer',
    weaponId: 'apophis',
    priceTier: '50k',
    mod1Id: 19,
    mod1Stars: 5,
    mod2Id: 6,
    mod2Stars: 4,
    legendary: 'Cover',
  },
];

interface DailyShopTrackerProps {
  quickSlots: (string | null)[];
  onQuickSlotsChange: (slots: (string | null)[]) => void;
  activeHeroId: HeroId;
}

function formatCountdown(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export function DailyShopTracker({ quickSlots, onQuickSlotsChange, activeHeroId }: DailyShopTrackerProps) {
  const [rotation, setRotation] = useState<DailyShopRotation | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);
  const [shopHeroFilter, setShopHeroFilter] = useState<'ALL' | HeroId>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'LEGENDARY' | 'ALL'>('LEGENDARY');

  // Avaliador real de "TODAY'S WEAPONS" (Página 2: 50k Lvl ~70 vs 150k Lvl 100)
  const [evalWeaponId, setEvalWeaponId] = useState<string>('spear-of-the-heavens');
  const [evalPriceTier, setEvalPriceTier] = useState<'50k' | '150k'>('150k');
  const [evalMod1Id, setEvalMod1Id] = useState<number>(1);
  const [evalMod1Stars, setEvalMod1Stars] = useState<4 | 5>(5);
  const [evalMod2Id, setEvalMod2Id] = useState<number>(3);
  const [evalMod2Stars, setEvalMod2Stars] = useState<4 | 5>(5);
  const [evalLgnd, setEvalLgnd] = useState<LegendaryModifierName>('Midas Touch');

  const evalWeapon = useMemo(
    () => CONFIRMED_WEAPONS.find((w) => w.id === evalWeaponId) ?? CONFIRMED_WEAPONS[0],
    [evalWeaponId]
  );
  const evalLegalMods = useMemo(() => getLegalStandardModifiers(evalWeapon.name), [evalWeapon.name]);

  const evalResult = useMemo(() => {
    const ownerCombo = HERO_META_COMBOS[evalWeapon.heroId];
    const matchingSlot =
      ownerCombo.weaponLoadout.find((s) => s.name === evalWeapon.name) ??
      ownerCombo.variants.flatMap((v) => v.weaponLoadout).find((s) => s.name === evalWeapon.name);
    const isCoreMeta = ownerCombo.weaponLoadout.some((s) => s.name === evalWeapon.name);
    const isAvoid = evalWeapon.id === 'apex-crossbows';

    const mod1 = evalLegalMods.find((m) => m.id === evalMod1Id) ?? evalLegalMods[0];
    const mod2 = evalLegalMods.find((m) => m.id === evalMod2Id) ?? evalLegalMods[1] ?? evalLegalMods[0];
    const mod1Tier = mod1?.tiers.find((t) => t.stars === evalMod1Stars) ?? mod1?.tiers[mod1.tiers.length - 1];
    const mod2Tier = mod2?.tiers.find((t) => t.stars === evalMod2Stars) ?? mod2?.tiers[mod2.tiers.length - 1];
    const lgndObj = LEGENDARY_MODIFIERS.find((l) => l.name === evalLgnd) ?? LEGENDARY_MODIFIERS[0];

    const idealLabels = matchingSlot
      ? matchingSlot.modBadges.filter((b) => !b.isLegendary).map((b) => b.label)
      : [];
    const mod1MatchesIdeal = Boolean(
      mod1 && mod1.tiers.some((t) => idealLabels.some((lbl) => lbl.includes(t.label)))
    );
    const mod2MatchesIdeal = Boolean(
      mod2 && mod2.tiers.some((t) => idealLabels.some((lbl) => lbl.includes(t.label)))
    );
    const topLgnds = new Set<LegendaryModifierName>([
      'Buster Gen',
      'Barrier',
      'Cover',
      'Comprehend',
      'Midas Touch',
      'Brain Trust',
      'Aptitude',
      'Stamina',
    ]);
    const lgndIsMeta = topLgnds.has(evalLgnd);
    const idealCount = (mod1MatchesIdeal ? 1 : 0) + (mod2MatchesIdeal ? 1 : 0);
    const fiveStarCount = (evalMod1Stars === 5 ? 1 : 0) + (evalMod2Stars === 5 ? 1 : 0);

    if (isAvoid) {
      return {
        tone: 'skip' as const,
        badge: '✗ PULAR (Guardar Coins)',
        summary: 'Seeker Crossbows não roletam Piercing e têm DPS inferior às Heavy/Dual Crossbows.',
        reasons: [
          'Economize suas Coins para Twin Executioners ou Blitz Crossbows.',
        ],
        mod1Tier,
        mod2Tier,
        mod1,
        mod2,
        lgndObj,
      };
    }

    if (evalPriceTier === '50k') {
      const strong50k = (isCoreMeta || Boolean(matchingSlot)) && lgndIsMeta && (idealCount >= 1 || fiveStarCount === 2);
      return {
        tone: strong50k ? ('buy' as const) : ('situational' as const),
        badge: strong50k ? '✓ BOA COMPRA POR 50k (Custo-Benefício)' : '⚠ PULAR (Esperar Nv.100 / 150k)',
        summary: strong50k
          ? `Por apenas 50.000 Coins (menos da metade de um Baú Lendário de 125k), vale comprar se você ainda está subindo de nível ou precisa do lendário ${evalLgnd}.`
          : `Armas de 50k têm nível reduzido (~Nv.70–75) e menos Power que a versão Nv.100 (150k). Sem 2 mods ideais, melhor guardar para 150k ou Baú Lendário (125k).`,
        reasons: [
          matchingSlot ? `Papel da arma: ${matchingSlot.whyUse}` : `Subtipo: ${evalWeapon.subType}.`,
          `Mod Lendário (${evalLgnd}): ${lgndObj.effect}.`,
          idealCount === 2
            ? 'Os 2 modificadores padrão batem com o meta da arma!'
            : `Mods padrão: ${idealCount}/2 batem com o roll alvo (${evalWeapon.recommendedRoll ?? 'ver aba Heróis'}).`,
        ],
        mod1Tier,
        mod2Tier,
        mod1,
        mod2,
        lgndObj,
      };
    }

    // 150k Coins (Level 100 Legendary)
    if (idealCount === 2 && fiveStarCount === 2 && lgndIsMeta) {
      return {
        tone: 'god' as const,
        badge: '★ COMPRAR AGORA! (Vale mais que Baú 125k)',
        summary: `Lendária Nv.100 com 2 mods 5★ do meta + ${evalLgnd}: pagar 150k garantidos economiza milhões em Baús Lendários aleatórios (125k cada)!`,
        reasons: [
          matchingSlot ? `Papel da arma: ${matchingSlot.whyUse}` : `Subtipo: ${evalWeapon.subType}.`,
          `Mod Lendário (${evalLgnd}): ${lgndObj.effect}.`,
          'Ambos os modificadores padrão são 5★ e encaixam perfeitamente na build.',
        ],
        mod1Tier,
        mod2Tier,
        mod1,
        mod2,
        lgndObj,
      };
    }

    if ((idealCount >= 1 || isCoreMeta) && fiveStarCount === 2 && lgndIsMeta) {
      return {
        tone: 'buy' as const,
        badge: '✓ VALE COMPRAR (Nv.100 Forte)',
        summary: `Boa oferta Nv.100: ${evalWeapon.name} com 2 mods 5★ + ${evalLgnd} (${lgndObj.effect}). Excelente se você ainda não tem uma versão melhor.`,
        reasons: [
          matchingSlot ? `Papel da arma: ${matchingSlot.whyUse}` : `Subtipo: ${evalWeapon.subType}.`,
          idealCount >= 1
            ? `Pelo menos 1 modificador padrão já é o ideal da build (${evalWeapon.recommendedRoll ?? ''}).`
            : `Para God Roll perfeito, busque: ${evalWeapon.recommendedRoll ?? 'ver aba Heróis'}.`,
          `Comparação: apenas +25k acima de um Baú Lendário (125k), sem depender da sorte do RNG.`,
        ],
        mod1Tier,
        mod2Tier,
        mod1,
        mod2,
        lgndObj,
      };
    }

    return {
      tone: 'skip' as const,
      badge: '✗ PULAR (150k caro para estes mods)',
      summary: `Guarde seus 150.000 Coins: os modificadores desta oferta não justificam o preço cheio frente ao roll ideal.`,
      reasons: [
        `Roll ideal para ${evalWeapon.name}: ${evalWeapon.recommendedRoll ?? 'ver aba Heróis'}.`,
        matchingSlot ? `Papel da arma: ${matchingSlot.whyUse}` : `Subtipo: ${evalWeapon.subType}.`,
        'Espere o próximo reset (09:00 UTC / 06:00 BRT) ou invista em Baú Lendário (125k).',
      ],
      mod1Tier,
      mod2Tier,
      mod1,
      mod2,
      lgndObj,
    };
  }, [evalWeapon, evalLegalMods, evalMod1Id, evalMod1Stars, evalMod2Id, evalMod2Stars, evalLgnd, evalPriceTier]);

  function applyPreset(preset: ShopEvalPreset) {
    setEvalWeaponId(preset.weaponId);
    setEvalPriceTier(preset.priceTier);
    setEvalMod1Id(preset.mod1Id);
    setEvalMod1Stars(preset.mod1Stars);
    setEvalMod2Id(preset.mod2Id);
    setEvalMod2Stars(preset.mod2Stars);
    setEvalLgnd(preset.legendary);
  }

  const activeHero = useMemo(
    () => HEROES.find((h) => h.id === activeHeroId) ?? HEROES[0],
    [activeHeroId]
  );
  const activeCombo = HERO_META_COMBOS[activeHeroId];
  const recommendedHeroPet = useMemo(
    () => PETS.find((p) => p.id === activeCombo.bestPetId) ?? PETS[0],
    [activeCombo.bestPetId]
  );

  // Top priority purchases across the entire game (verified Steam 1.0 economy)
  const topBuyConsumables = useMemo(
    () =>
      activeCombo.bestQuickSlots
        .map((id) => CONSUMABLES.find((c) => c.id === id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [activeCombo.bestQuickSlots]
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) setWishlist(JSON.parse(saved) as string[]);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const loadRotation = useCallback(async () => {
    setLoadState('loading');
    try {
      const res = await fetch('/api/shop-rotation', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as DailyShopRotation;
      setRotation(data);
      setSecondsLeft(data.secondsRemaining);
      setLoadState('ready');
    } catch {
      setLoadState('error');
    }
  }, []);

  useEffect(() => {
    void loadRotation();
    const unsub = eventBus.on('SHOP_RESET', () => {
      void loadRotation();
    });
    return unsub;
  }, [loadRotation]);

  useEffect(() => {
    if (loadState !== 'ready') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void loadRotation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loadState, loadRotation]);

  function toggleWishlist(itemName: string) {
    setWishlist((prev) => {
      const exists = prev.includes(itemName);
      const next = exists ? prev.filter((x) => x !== itemName) : [...prev, itemName];
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      eventBus.emit('WISHLIST_ALERT', { itemName, action: exists ? 'removed' : 'added' });
      return next;
    });
  }

  return (
    <section className="space-y-6">
      {/* 1. Rotação Diária Real Sincronizada (09:00 UTC / 06:00 BRT) — Todos os 8 Personagens */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-400" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-white">Loja Real de Hoje — TODAY&apos;S WEAPONS (09:00 UTC / 06:00 BRT)</h2>
                {rotation?.source === 'live_gamemaster' && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                    ● Ao Vivo • {rotation.totalDailyWeapons} Ofertas ({rotation.totalLegendaryWeapons} Lendárias)
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400">
                Ciclo ativo:{' '}
                <strong className="text-zinc-200">
                  {loadState === 'error' ? 'Falha ao sincronizar' : (rotation?.daySeed ?? 'Sincronizando...')}
                </strong>{' '}
                • Todas as armas disponíveis hoje para os 8 personagens com preço, nível, Power, modificadores reais e recomendação
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rotation && (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-200">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                Próximo reset: {formatCountdown(secondsLeft)}
              </span>
            )}
            <button
              type="button"
              onClick={() => void loadRotation()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-purple-500/60 hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadState === 'loading' ? 'animate-spin' : ''}`} />
              Sincronizar
            </button>
          </div>
        </div>

        {loadState === 'error' && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-300">
            <span className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4 shrink-0" />
              Não foi possível carregar a rotação da loja. Verifique sua conexão e tente novamente.
            </span>
            <button
              type="button"
              onClick={() => void loadRotation()}
              className="rounded-lg border border-red-500/40 bg-red-500/15 px-2.5 py-1 font-semibold hover:bg-red-500/25"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {loadState === 'loading' && !rotation && (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-400">
            Sincronizando loja real de todos os 8 personagens...
          </div>
        )}

        {rotation && (
          <div className="mt-4 space-y-4">
            {/* Filtro Página 2 (Lendárias 50k/150k) vs Todas as Páginas (500 → 150k) + Filtro por Herói */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setRarityFilter('LEGENDARY')}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                    rarityFilter === 'LEGENDARY'
                      ? 'border-purple-400 bg-purple-600 text-white'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white'
                  }`}
                >
                  Página 2: Lendárias 50k & 150k ({rotation.totalLegendaryWeapons})
                </button>
                <button
                  type="button"
                  onClick={() => setRarityFilter('ALL')}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                    rarityFilter === 'ALL'
                      ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white'
                  }`}
                >
                  Todas as Páginas: 500 → 150k ({rotation.totalDailyWeapons})
                </button>
              </div>
              <span className="text-[11px] text-zinc-400">
                {rotation.source === 'live_gamemaster'
                  ? 'Fonte: DB_GameMaster real (theyakuzi/shop_viewer)'
                  : 'Modo offline determinístico (09:00 UTC)'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShopHeroFilter('ALL')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  shopHeroFilter === 'ALL'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                Todos os 8 Heróis
              </button>
              <button
                type="button"
                onClick={() => setShopHeroFilter(activeHeroId)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  shopHeroFilter === activeHeroId
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                ★ Meu Herói ({activeHero.name})
              </button>
              {HEROES.filter((h) => h.id !== activeHeroId).map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setShopHeroFilter(h.id)}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                    shopHeroFilter === h.id
                      ? 'border-purple-400 bg-purple-500/20 text-purple-100'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {h.name}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {(shopHeroFilter === 'ALL'
                ? HEROES.flatMap((h) => rotation.weaponsByHero[h.id] ?? [])
                : (rotation.weaponsByHero[shopHeroFilter] ?? [])
              )
                .filter((w) => (rarityFilter === 'LEGENDARY' ? w.rarity === 'Legendary' : true))
                .map((w) => {
                  const wished = wishlist.includes(w.name);
                  const owner = HEROES.find((h) => h.id === w.heroId);
                  const isForActiveHero = w.heroId === activeHeroId;
                  const isSkip = w.buyVerdict === 'skip';
                  const isGodRoll = w.buyVerdict === 'god_roll';
                  const isRecommended = w.buyVerdict === 'recommended';

                  return (
                    <div
                      key={w.id}
                      className={`flex flex-col justify-between rounded-xl border bg-zinc-950/85 p-4 space-y-3 ${
                        isSkip
                          ? 'border-zinc-800 opacity-90'
                          : isGodRoll
                          ? 'border-amber-400/80 shadow-md shadow-amber-500/15'
                          : isForActiveHero
                          ? 'border-emerald-500/60'
                          : 'border-purple-500/35'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            {(w.imageUrl || owner) && (
                              <GameAssetImage
                                src={w.imageUrl ?? owner!.imageUrl}
                                alt={w.name}
                                fallbackLabel={w.name}
                                className="h-12 w-12 shrink-0 rounded-lg border border-purple-500/40 bg-zinc-900 object-contain p-0.5"
                              />
                            )}
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {isSkip ? (
                                  <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-red-300">
                                    Pular
                                  </span>
                                ) : isGodRoll ? (
                                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-zinc-950">
                                    ★ Comprar Agora
                                  </span>
                                ) : isRecommended ? (
                                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                                    ✓ Vale Comprar
                                  </span>
                                ) : (
                                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-zinc-300">
                                    Situacional
                                  </span>
                                )}
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                                    isForActiveHero
                                      ? 'bg-purple-500/25 text-purple-200'
                                      : 'bg-zinc-900 text-zinc-400'
                                  }`}
                                >
                                  {owner?.name ?? w.heroId}
                                </span>
                              </div>
                              <h3 className="mt-0.5 text-sm font-bold text-white">{w.name}</h3>
                              <p className="text-[11px] text-zinc-400">
                                {w.subType} • Req. Nv.{w.requiredLevel}
                                {w.weaponPower ? ` • Power ${w.weaponPower}` : ''}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-extrabold text-amber-200">
                              {w.priceCoins.toLocaleString('pt-BR')} Coins
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(w.name)}
                              title={wished ? 'Remover da Wishlist' : 'Adicionar à Wishlist'}
                              className={`rounded-lg border px-1.5 py-0.5 text-xs transition ${
                                wished
                                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                                  : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                              }`}
                            >
                              <Bell className="inline h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* Modificadores carregados nesta arma hoje */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            Modificadores na Loja Hoje:
                          </div>
                          {w.shopModifiers.length === 0 ? (
                            <p className="text-[11px] text-zinc-500">Sem modificadores (arma comum).</p>
                          ) : (
                            <>
                              <div className="flex flex-wrap gap-1.5">
                                {w.shopModifiers.map((mod) => (
                                  <span
                                    key={`${w.id}-${mod.label}`}
                                    title={mod.effect}
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                                      mod.isLegendary
                                        ? 'border-purple-500/50 bg-purple-500/15 text-purple-200'
                                        : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                                    }`}
                                  >
                                    {mod.iconUrl && (
                                      <GameAssetImage
                                        src={mod.iconUrl}
                                        alt={mod.label}
                                        fallbackLabel={mod.label}
                                        className="h-3.5 w-3.5 shrink-0 object-contain"
                                      />
                                    )}
                                    <span>{mod.label}</span>
                                  </span>
                                ))}
                              </div>
                              <ul className="space-y-0.5 text-[10px] text-zinc-400">
                                {w.shopModifiers.map((mod) => (
                                  <li key={`${w.id}-eff-${mod.label}`} className="truncate">
                                    • <strong className={mod.isLegendary ? 'text-purple-300' : 'text-amber-300'}>{mod.label}:</strong>{' '}
                                    {mod.effect}
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Motivo do porquê comprar */}
                      <div
                        className={`rounded-lg border px-2.5 py-2 text-[11px] leading-relaxed ${
                          isSkip
                            ? 'border-red-500/30 bg-red-500/10 text-red-200'
                            : isGodRoll
                            ? 'border-amber-500/35 bg-amber-500/10 text-amber-100'
                            : 'border-zinc-800 bg-zinc-900/75 text-zinc-300'
                        }`}
                      >
                        <strong className={isSkip ? 'text-red-300' : isGodRoll ? 'text-amber-300' : 'text-emerald-300'}>
                          {isSkip ? 'Por que pular:' : 'Por que comprar:'}
                        </strong>{' '}
                        {w.buyReason}
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-amber-500/35 bg-zinc-950/80 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase text-amber-300">Pet em Destaque Hoje</span>
                    {rotation.featuredPet.id === activeCombo.bestPetId ? (
                      <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-zinc-950">
                        ★ Ideal p/ {activeHero.name}
                      </span>
                    ) : rotation.featuredPet.id === 'war-rhino' || rotation.featuredPet.id === 'night-wolf' ? (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                        Top Tier Geral
                      </span>
                    ) : null}
                  </div>
                  <span className="text-xs font-bold text-amber-200">{rotation.featuredPet.shopPrice}</span>
                </div>
                <div className="flex items-center gap-3">
                  <GameAssetImage
                    src={rotation.featuredPet.imageUrl}
                    alt={rotation.featuredPet.name}
                    fallbackLabel={rotation.featuredPet.name}
                    className="h-11 w-11 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{rotation.featuredPet.name}</h4>
                    <p className="text-xs text-zinc-400">{rotation.featuredPet.ability}</p>
                  </div>
                </div>
                <p className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-[11px] text-zinc-300">
                  <strong className="text-amber-300">Por que comprar:</strong>{' '}
                  {rotation.featuredPet.id === activeCombo.bestPetId
                    ? activeCombo.petReason
                    : `${rotation.featuredPet.type} (Poder ${rotation.featuredPet.powerStars}★ / Defesa ${rotation.featuredPet.defenseStars}★) — excelente para ${rotation.featuredPet.bestForHeroes.join(', ')}.`}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/35 bg-zinc-950/80 p-4 space-y-2">
                <span className="text-[11px] font-bold uppercase text-emerald-300">Consumíveis em Destaque Hoje</span>
                <div className="space-y-2">
                  {rotation.featuredConsumables.map((c) => {
                    const inHeroKit = activeCombo.bestQuickSlots.includes(c.id);
                    return (
                      <div
                        key={c.id}
                        className="rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-2 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <GameAssetImage
                              src={c.imageUrl}
                              alt={c.name}
                              fallbackLabel={c.name}
                              className="h-7 w-7 rounded border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                            />
                            <strong className="text-white">{c.name}</strong>
                            {inHeroKit && (
                              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-300">
                                ★ Kit {activeHero.name}
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 font-semibold text-emerald-300">{c.cost}</span>
                        </div>
                        <p className="text-[11px] text-zinc-400">
                          <strong className="text-emerald-300">Por que comprar:</strong> {c.effect}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 1.5 Avaliador Manual Opcional */}
      <details className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-amber-200">
          <span className="inline-flex items-center gap-2">
            <Scale className="h-4 w-4 text-amber-400" />
            Avaliador Manual — Testar Qualquer Combinação de Arma & Mods (50k / 150k)
          </span>
          <span className="text-xs font-normal text-zinc-400">Clique para expandir</span>
        </summary>
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-zinc-400 mr-1">Exemplos rápidos:</span>
            {REAL_SHOP_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                  evalWeaponId === p.weaponId && evalPriceTier === p.priceTier
                    ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                    : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-purple-500/60 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-zinc-300">Arma na Loja</span>
                <select
                  value={evalWeaponId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setEvalWeaponId(nextId);
                    const w = CONFIRMED_WEAPONS.find((item) => item.id === nextId);
                    if (w) {
                      const mods = getLegalStandardModifiers(w.name);
                      if (mods[0]) setEvalMod1Id(mods[0].id);
                      if (mods[1]) setEvalMod2Id(mods[1].id);
                    }
                  }}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
                >
                  {CONFIRMED_WEAPONS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({HEROES.find((h) => h.id === w.heroId)?.name})
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-zinc-300">Preço na Página 2</span>
                <select
                  value={evalPriceTier}
                  onChange={(e) => setEvalPriceTier(e.target.value as '50k' | '150k')}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
                >
                  <option value="150k">150.000 Coins (Nv. 100 — Endgame)</option>
                  <option value="50k">50.000 Coins (Nv. ~70–75 — Intermediário)</option>
                </select>
              </label>

              <div className="flex gap-2 text-xs">
                <label className="flex-1 space-y-1">
                  <span className="font-semibold text-zinc-300">Modificador 1</span>
                  <select
                    value={evalMod1Id}
                    onChange={(e) => setEvalMod1Id(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-xs text-white"
                  >
                    {evalLegalMods.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.tiers[4]?.label})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="w-20 space-y-1">
                  <span className="font-semibold text-zinc-300">Tier</span>
                  <select
                    value={evalMod1Stars}
                    onChange={(e) => setEvalMod1Stars(Number(e.target.value) as 4 | 5)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-2 py-2 text-xs text-amber-300"
                  >
                    <option value={5}>5★</option>
                    <option value={4}>4★</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-2 text-xs">
                <label className="flex-1 space-y-1">
                  <span className="font-semibold text-zinc-300">Modificador 2</span>
                  <select
                    value={evalMod2Id}
                    onChange={(e) => setEvalMod2Id(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-xs text-white"
                  >
                    {evalLegalMods.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.tiers[4]?.label})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="w-20 space-y-1">
                  <span className="font-semibold text-zinc-300">Tier</span>
                  <select
                    value={evalMod2Stars}
                    onChange={(e) => setEvalMod2Stars(Number(e.target.value) as 4 | 5)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-2 py-2 text-xs text-amber-300"
                  >
                    <option value={5}>5★</option>
                    <option value={4}>4★</option>
                  </select>
                </label>
              </div>

              <label className="space-y-1 text-xs sm:col-span-2">
                <span className="font-semibold text-zinc-300">Modificador Lendário (Slot Roxo)</span>
                <select
                  value={evalLgnd}
                  onChange={(e) => setEvalLgnd(e.target.value as LegendaryModifierName)}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-purple-200"
                >
                  {LEGENDARY_MODIFIERS.map((l) => (
                    <option key={l.name} value={l.name}>
                      {l.name} — {l.effect}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div
              className={`lg:col-span-5 rounded-xl border p-4 space-y-2.5 ${
                evalResult.tone === 'god'
                  ? 'border-amber-400/80 bg-amber-500/15'
                  : evalResult.tone === 'buy'
                  ? 'border-emerald-500/60 bg-emerald-500/10'
                  : evalResult.tone === 'situational'
                  ? 'border-sky-500/50 bg-sky-500/10'
                  : 'border-red-500/50 bg-red-500/10'
              }`}
            >
              <div className="flex items-center gap-3">
                {evalWeapon.imageUrl && (
                  <GameAssetImage
                    src={evalWeapon.imageUrl}
                    alt={evalWeapon.name}
                    fallbackLabel={evalWeapon.name}
                    className="h-12 w-12 shrink-0 rounded-lg border border-purple-500/40 bg-zinc-950 object-contain p-0.5"
                  />
                )}
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wide text-white">{evalResult.badge}</div>
                  <div className="text-sm font-bold text-amber-200">
                    {evalWeapon.name} • {evalPriceTier === '150k' ? '150.000 Coins' : '50.000 Coins'}
                  </div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-zinc-100">{evalResult.summary}</p>
              <ul className="space-y-1 text-[11px] text-zinc-300">
                {evalResult.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </details>

      {/* 2. Melhores Itens para Comprar Agora (Prioridade Real Steam 1.0) */}
      <div className="rounded-2xl border border-amber-500/35 bg-zinc-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">
                Melhores Itens para Comprar — {activeHero.name} & Economia Geral
              </h3>
              <p className="text-xs text-zinc-400">
                Onde investir suas Coins e Gems primeiro para maior ganho de poder imediato
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onQuickSlotsChange([...activeCombo.bestQuickSlots])}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            <Sparkles className="h-3.5 w-3.5" /> Equipar Melhores Poções nos Slots 1–3
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Prioridade 1: Armas Meta do Herói Ativo */}
          <div className="rounded-xl border border-purple-500/35 bg-zinc-950/85 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
              1º Armas Prioritárias ({activeHero.name})
            </div>
            <div className="space-y-2">
              {activeCombo.weaponLoadout.map((slot) => (
                <div key={slot.name} className="flex items-start gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5">
                  <GameAssetImage
                    src={slot.imageUrl}
                    alt={slot.name}
                    fallbackLabel={slot.name}
                    className="h-9 w-9 shrink-0 rounded border border-purple-500/30 bg-zinc-950 object-contain p-0.5"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-white">{slot.name}</div>
                    <div className="truncate text-[10px] text-amber-200">
                      {slot.modBadges.map((m) => m.label.replace(/^5★\s*/, '')).join(' + ')}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-zinc-400">{slot.whyUse}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prioridade 2: Melhor Pet & Baús */}
          <div className="rounded-xl border border-amber-500/35 bg-zinc-950/85 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              2º Melhor Pet (Gems) & Baús (Coins)
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5">
              <GameAssetImage
                src={recommendedHeroPet.imageUrl}
                alt={recommendedHeroPet.name}
                fallbackLabel={recommendedHeroPet.name}
                className="h-10 w-10 shrink-0 rounded-lg border border-amber-400/40 bg-zinc-950 object-contain p-0.5"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white">
                  {recommendedHeroPet.name}{' '}
                  <span className="text-amber-300">({recommendedHeroPet.shopPrice})</span>
                </div>
                <p className="line-clamp-2 text-[10px] text-zinc-300">{activeCombo.petReason}</p>
              </div>
            </div>
            <div className="space-y-1.5 text-[11px]">
              {CHEST_TIERS.slice(2).map((chest) => (
                <div
                  key={chest.rarity}
                  className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5"
                >
                  <div className="flex items-center gap-2">
                    <GameAssetImage
                      src={chest.imageUrl}
                      alt={chest.name}
                      fallbackLabel={chest.name}
                      className="h-6 w-6 object-contain"
                    />
                    <span className="font-bold text-white">{chest.name}</span>
                  </div>
                  <span className="text-amber-300 font-semibold">{chest.costCoins}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prioridade 3: Melhores Consumíveis para Estocar */}
          <div className="rounded-xl border border-emerald-500/35 bg-zinc-950/85 p-4 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              3º Melhores Power-Ups para Estocar
            </div>
            <div className="space-y-2">
              {topBuyConsumables.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <GameAssetImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="h-8 w-8 shrink-0 rounded border border-zinc-700 bg-zinc-950 object-contain p-0.5"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">{item.name}</div>
                      <div className="truncate text-[10px] text-zinc-400">{item.effect}</div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] font-bold text-emerald-300">{item.cost}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Planejador de Atalhos Rápidos (Slots 1, 2, 3) */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">Planejador de Atalhos Rápidos (Slots 1, 2, 3)</h3>
              <p className="text-xs text-zinc-400">
                Máximo {CONSUMABLE_RULES.maxPerQuickSlot} unidades por slot • Estoque máximo {CONSUMABLE_RULES.maxInventoryStack}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {quickSlots.map((slotId, idx) => {
            const item = CONSUMABLES.find((c) => c.id === slotId);
            return (
              <div
                key={idx}
                onClick={() => setActiveSlotIdx(idx)}
                className={`cursor-pointer rounded-xl border bg-zinc-950 p-3 transition ${
                  activeSlotIdx === idx ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-zinc-800'
                }`}
              >
                <div className="mb-2 flex items-center gap-2.5">
                  {item && (
                    <GameAssetImage
                      src={item.imageUrl}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                    />
                  )}
                  <div className="text-xs font-bold text-amber-300">
                    Atalho [{idx + 1}] (9x) {activeSlotIdx === idx && '• Ativo'}
                  </div>
                </div>
                <select
                  value={slotId ?? ''}
                  onChange={(e) => {
                    const next = [...quickSlots];
                    next[idx] = e.target.value || null;
                    onQuickSlotsChange(next);
                  }}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-100"
                >
                  <option value="">— Vazio —</option>
                  {CONSUMABLES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-[11px] text-zinc-400">{item?.effect}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
            Galeria Interativa de Power-Ups (clique para equipar no Atalho [{activeSlotIdx + 1}])
          </h4>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSUMABLES.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => {
                  const next = [...quickSlots];
                  next[activeSlotIdx] = c.id;
                  onQuickSlotsChange(next);
                }}
                className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-2.5 text-left text-xs transition hover:-translate-y-0.5 hover:border-amber-500/50"
              >
                <GameAssetImage
                  src={c.imageUrl}
                  alt={c.name}
                  fallbackLabel={c.name}
                  className="h-10 w-10 shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 object-contain p-0.5"
                />
                <div className="min-w-0">
                  <div className="truncate font-bold text-white">{c.name}</div>
                  <div className="text-[10px] text-amber-300">{c.cost}</div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-zinc-400">{c.effect}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
