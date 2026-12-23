import { HEROES, type HeroId } from '@/data/heroes';
import {
  CONFIRMED_WEAPONS,
  LEGENDARY_MODIFIERS,
  STANDARD_MODIFIERS,
  type WeaponItem,
  type WeaponRarity,
} from '@/data/weapons';
import { getLegalStandardModifiers } from '@/data/weaponModifierPools';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { PETS, type PetDefinition } from '@/data/pets';
import { CONSUMABLES, type ConsumableItem } from '@/data/consumables';

const LIVE_GAMEMASTER_URL = 'https://theyakuzi.github.io/shop_viewer/DB_GameMaster.json';
const LIVE_ICON_BASE_URL = 'https://theyakuzi.github.io/shop_viewer/icons/';
const CACHE_TTL_MS = 15 * 60 * 1000;

const HERO_ORDER: HeroId[] = [
  'berserker',
  'ranger',
  'sorcerer',
  'battle_chef',
  'vampire_hunter',
  'ghost_samurai',
  'pyromancer',
  'dragon_knight',
];

const MASTERTYPE_PRIMARY_HERO: Record<string, HeroId> = {
  AXE_TYPE: 'berserker',
  HAMMER_TYPE: 'berserker',
  HEAVY_THROWING_TYPE: 'berserker',
  BOW_TYPE: 'ranger',
  SWORD_TYPE: 'ranger',
  LIGHTNING_STAFF_TYPE: 'sorcerer',
  LIGHTNING_MAGIC_TYPE: 'sorcerer',
  SCROLL_TYPE: 'sorcerer',
  MEATCLEAVER_TYPE: 'battle_chef',
  COOKING_TYPE: 'battle_chef',
  FRYING_PAN_TYPE: 'battle_chef',
  CROSSBOW_TYPE: 'vampire_hunter',
  TRAP_TYPE: 'vampire_hunter',
  KATANA_TYPE: 'ghost_samurai',
  LIGHT_THROWING_TYPE: 'ghost_samurai',
  FIRE_ORB_TYPE: 'pyromancer',
  FIRE_RUNE_TYPE: 'pyromancer',
  FIRE_GLOVE_TYPE: 'pyromancer',
  FLAME_STAFF_TYPE: 'pyromancer',
  LIGHT_SPEAR_TYPE: 'dragon_knight',
  HEAVY_SPEAR_TYPE: 'dragon_knight',
  THROWING_SPEAR_TYPE: 'dragon_knight',
  DRAGON_CHARM_TYPE: 'dragon_knight',
};

export interface ShopWeaponModifier {
  label: string;
  stars?: 1 | 2 | 3 | 4 | 5;
  effect: string;
  iconUrl?: string;
  isLegendary?: boolean;
}

export type ShopBuyVerdict = 'god_roll' | 'recommended' | 'situational' | 'skip';

export interface DailyShopWeapon extends WeaponItem {
  priceCoins: number;
  requiredLevel: number;
  weaponPower?: number;
  shopModifiers: ShopWeaponModifier[];
  buyVerdict: ShopBuyVerdict;
  buyReason: string;
  isGodRoll: boolean;
}

export interface DailyShopRotation {
  source: 'live_gamemaster' | 'deterministic_fallback';
  daySeed: string;
  resetHourUtc: number;
  nextResetIso: string;
  secondsRemaining: number;
  featuredWeapons: DailyShopWeapon[];
  weaponsByHero: Record<HeroId, DailyShopWeapon[]>;
  totalDailyWeapons: number;
  totalLegendaryWeapons: number;
  featuredPet: PetDefinition;
  featuredConsumables: ConsumableItem[];
}

interface RawGameMasterDb {
  Offers?: {
    Id: number;
    Price: number;
    Name: string;
    CurrencyType?: string;
    Tab?: string;
    StartDate: string;
    EndDate: string;
    Rarity?: string;
  }[];
  OfferDetails?: {
    OfferId: number;
    Name?: string;
    WeaponId?: number;
    WeaponPower?: number;
    Level?: number;
    Rarity?: string;
    Modifier1?: string;
    Modifier2?: string;
    Modifier3?: string;
  }[];
  WeaponItem?: {
    Id: number;
    Constant: string;
    Name: string;
    Mastertype?: string;
  }[];
  WeaponAesthetics?: {
    WeaponItemConstant: string;
    Name?: string;
    MinLvl?: number;
    MaxLvl?: number;
    IsLegendary?: boolean;
    IconName?: string;
  }[];
  Modifiers?: {
    Constant: string;
    MODIFIER_LEVEL?: number;
    Name: string;
    Description?: string;
  }[];
  LegendaryModifiers?: {
    Constant: string;
    Name: string;
    Description?: string;
  }[];
}

let cachedDb: { data: RawGameMasterDb; fetchedAt: number } | null = null;

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function normalizeName(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function findConfirmedWeapon(offerName: string, subTypeName: string, heroId: HeroId): WeaponItem | undefined {
  const normOffer = normalizeName(offerName);
  const exact = CONFIRMED_WEAPONS.find((w) => normalizeName(w.name) === normOffer);
  if (exact) return exact;
  const starts = CONFIRMED_WEAPONS.find(
    (w) => normalizeName(w.name).startsWith(normOffer) || normOffer.startsWith(normalizeName(w.name))
  );
  if (starts) return starts;
  const normSub = normalizeName(subTypeName);
  return CONFIRMED_WEAPONS.find((w) => w.heroId === heroId && normalizeName(w.subType) === normSub);
}

function findModifierIcon(modName: string, isLegendary: boolean): string | undefined {
  const norm = normalizeName(modName);
  if (isLegendary) {
    return LEGENDARY_MODIFIERS.find((m) => normalizeName(m.name) === norm)?.iconUrl;
  }
  return STANDARD_MODIFIERS.find((m) => m.tiers.some((t) => normalizeName(t.label) === norm))?.iconUrl;
}

function evaluateOffer(params: {
  name: string;
  subType: string;
  heroId: HeroId;
  rarity: WeaponRarity;
  priceCoins: number;
  requiredLevel: number;
  shopModifiers: ShopWeaponModifier[];
  weaponId?: string;
}): { buyVerdict: ShopBuyVerdict; buyReason: string; isGodRoll: boolean } {
  const { name, subType, heroId, rarity, priceCoins, requiredLevel, shopModifiers, weaponId } = params;
  const heroCombo = HERO_META_COMBOS[heroId];
  const matchingSlot =
    heroCombo.weaponLoadout.find((s) => normalizeName(s.name) === normalizeName(name)) ??
    heroCombo.variants.flatMap((v) => v.weaponLoadout).find((s) => normalizeName(s.name) === normalizeName(name));
  const isCoreMeta = heroCombo.weaponLoadout.some((s) => normalizeName(s.name) === normalizeName(name));

  if (rarity !== 'Legendary') {
    return {
      buyVerdict: 'skip',
      buyReason: `Pule (${rarity} • ${priceCoins.toLocaleString('pt-BR')} Coins, Nv.${requiredLevel}): guarde Coins para Lendárias Nv.100 (150k) com roll forte ou Baú Lendário (125k).`,
      isGodRoll: false,
    };
  }

  // Regras rígidas de descarte: armas fora do meta ou subtipos fracos para a classe
  if (weaponId === 'apex-crossbows' || normalizeName(name).includes('apexcrossbow')) {
    return {
      buyVerdict: 'skip',
      buyReason: 'Pule: Seeker Crossbows não roletam Piercing e têm DPS bem inferior a Twin Executioners / Blitz Crossbows.',
      isGodRoll: false,
    };
  }

  if (!matchingSlot) {
    const lgndMod = shopModifiers.find((m) => m.isLegendary);
    if (lgndMod && (lgndMod.label === 'Brain Trust' || lgndMod.label === 'Midas Touch')) {
      return {
        buyVerdict: 'situational',
        buyReason: `Fora das builds principais deste herói, mas traz ${lgndMod.label} (${lgndMod.effect}). Só compre se precisar de um slot secundário barato para farm.`,
        isGodRoll: false,
      };
    }
    return {
      buyVerdict: 'skip',
      buyReason: `Pule: ${name} (${subType}) não entra nas builds meta deste herói — guarde suas ${priceCoins.toLocaleString('pt-BR')} Coins.`,
      isGodRoll: false,
    };
  }

  const stdMods = shopModifiers.filter((m) => !m.isLegendary);
  const lgndMod = shopModifiers.find((m) => m.isLegendary);
  const fiveStarCount = stdMods.filter((m) => m.stars === 5).length;

  const idealLabels = matchingSlot.modBadges.filter((b) => !b.isLegendary).map((b) => b.label);
  const idealMatches = stdMods.filter((m) => {
    const clean = m.label.replace(/^\d★\s*/, '');
    return idealLabels.some((lbl) => lbl.includes(clean));
  }).length;
  const idealFiveStarMatches = stdMods.filter((m) => {
    if (m.stars !== 5) return false;
    const clean = m.label.replace(/^\d★\s*/, '');
    return idealLabels.some((lbl) => lbl.includes(clean));
  }).length;

  const sTierLgnds = new Set([
    'Buster Gen',
    'Barrier',
    'Cover',
    'Comprehend',
    'Midas Touch',
    'Brain Trust',
    'Aptitude',
    'Stamina',
  ]);
  const aTierLgnds = new Set([...sTierLgnds, 'Acceleration']);
  const hasSTierLgnd = Boolean(lgndMod && sTierLgnds.has(lgndMod.label));
  const hasATierLgnd = Boolean(lgndMod && aTierLgnds.has(lgndMod.label));
  const isFarmLgnd = Boolean(lgndMod && (lgndMod.label === 'Brain Trust' || lgndMod.label === 'Midas Touch'));

  // Armas puramente de utilidade (Panelas/Scrolls) não dependem tanto de Power do Nv.100
  const isUtilityWeapon = /pot|scroll/i.test(subType) || /pot|scroll/i.test(name);

  // 1) GOD ROLL (apenas Nv.100 / 150k, 2/2 mods 5★ ideais da build + Lendário S-Tier)
  if (priceCoins >= 100000 && requiredLevel >= 95 && idealFiveStarMatches === 2 && hasSTierLgnd) {
    return {
      buyVerdict: 'god_roll',
      isGodRoll: true,
      buyReason: `★ GOD ROLL Nv.${requiredLevel}! Veio com os 2 modificadores 5★ exatos da build + ${lgndMod?.label} (${lgndMod?.effect}). Por 150k garantidos, vale muito mais que arriscar Baús Lendários (125k).`,
    };
  }

  // 2) RECOMENDADA (critério rígido):
  // - Nv.100 (150k): 2 mods 5★ + pelo menos 1 mod 5★ ideal da build + Lendário S/A-Tier
  // - 50k utilidade (Pot/Scroll): 2/2 mods ideais (pelo menos 1 5★) + Lendário S-Tier
  if (priceCoins >= 100000 && requiredLevel >= 95 && fiveStarCount === 2 && idealFiveStarMatches >= 1 && hasATierLgnd) {
    return {
      buyVerdict: 'recommended',
      isGodRoll: false,
      buyReason: `✓ Forte compra Nv.${requiredLevel} (150k): arma meta (${subType}) com dois mods 5★ (${stdMods.map((m) => m.label).join(' + ')}) e Lendário ${lgndMod?.label}. ${matchingSlot.whyUse}`,
    };
  }

  if (priceCoins <= 60000 && isUtilityWeapon && idealMatches === 2 && fiveStarCount >= 1 && hasSTierLgnd) {
    return {
      buyVerdict: 'recommended',
      isGodRoll: false,
      buyReason: `✓ Excelente utilidade por 50k: ${subType} não depende de Power Nv.100 e veio com os 2 mods ideais (${stdMods.map((m) => m.label).join(' + ')}) + ${lgndMod?.label}!`,
    };
  }

  // 3) SITUACIONAL: apenas se for arma meta com Farm Legendary (Brain Trust / Midas Touch) OU 150k com 1 mod ideal + 4★ + Lendário S-Tier
  if (isFarmLgnd && (isCoreMeta || idealMatches >= 1)) {
    return {
      buyVerdict: 'situational',
      isGodRoll: false,
      buyReason: `Situacional (Farm): não é roll perfeito (${idealMatches}/2 mods da build), mas traz ${lgndMod?.label} (${lgndMod?.effect}) — só compre se ainda não tiver esse bônus de farm.`,
    };
  }

  if (priceCoins >= 100000 && isCoreMeta && idealMatches >= 1 && hasSTierLgnd) {
    return {
      buyVerdict: 'situational',
      isGodRoll: false,
      buyReason: `Situacional (150k): é arma da build principal com ${lgndMod?.label}, mas faltou fechar 2 mods 5★ ideais (${matchingSlot.modBadges.map((b) => b.label).join(' + ')}).`,
    };
  }

  // 4) PULAR (todo o resto: 50k de dano com Power baixo, Lendário fraco como Admiral's Luck/Beast Master, ou 150k sem mods-chave)
  const missingReason =
    priceCoins <= 60000
      ? `Nv.${requiredLevel} (50k) tem bem menos Power que Nv.100 (150k) e não fechou os 2 mods ideais.`
      : !hasATierLgnd
      ? `Mod Lendário fraco (${lgndMod?.label ?? 'nenhum'}) para pagar 150k Coins.`
      : `Faltam os modificadores-chave da build (${idealLabels.join(' + ')}).`;

  return {
    buyVerdict: 'skip',
    isGodRoll: false,
    buyReason: `Pule (${priceCoins.toLocaleString('pt-BR')} Coins): ${missingReason} Guarde suas Coins para o próximo reset.`,
  };
}

function buildFallbackWeapon(weapon: WeaponItem, daySeed: string, priceCoins: number): DailyShopWeapon {
  const itemSeed = hashSeed(`${daySeed}:mods:${weapon.id}`);
  const legalPool = getLegalStandardModifiers(weapon.name);
  const pickedStd: ShopWeaponModifier[] = [];
  const usedIds = new Set<number>();

  for (let i = 0; i < legalPool.length && pickedStd.length < 2; i += 1) {
    const mod = legalPool[(itemSeed + i) % legalPool.length];
    if (!mod || usedIds.has(mod.id)) continue;
    usedIds.add(mod.id);
    const stars: 4 | 5 = (itemSeed + i) % 3 === 0 ? 4 : 5;
    const tier = mod.tiers.find((t) => t.stars === stars) ?? mod.tiers[mod.tiers.length - 1];
    pickedStd.push({
      label: `${stars}★ ${tier.label}`,
      stars,
      effect: `${mod.name}: ${tier.value}`,
      iconUrl: mod.iconUrl,
      isLegendary: false,
    });
  }

  const lgnd = LEGENDARY_MODIFIERS[(itemSeed >>> 3) % LEGENDARY_MODIFIERS.length];
  const shopModifiers: ShopWeaponModifier[] = [
    ...pickedStd,
    { label: lgnd.name, effect: lgnd.effect, iconUrl: lgnd.iconUrl, isLegendary: true },
  ];

  const requiredLevel = priceCoins >= 100000 ? 100 : 75;
  const evalRes = evaluateOffer({
    name: weapon.name,
    subType: weapon.subType,
    heroId: weapon.heroId,
    rarity: 'Legendary',
    priceCoins,
    requiredLevel,
    shopModifiers,
    weaponId: weapon.id,
  });

  return {
    ...weapon,
    priceCoins,
    requiredLevel,
    shopModifiers,
    ...evalRes,
  };
}

function computeShopWindow(now: Date) {
  const resetHourUtc = 9; // 09:00 UTC = 06:00 BRT
  const currentUtc = new Date(now.getTime());
  const shopDay = new Date(
    Date.UTC(currentUtc.getUTCFullYear(), currentUtc.getUTCMonth(), currentUtc.getUTCDate(), resetHourUtc, 0, 0, 0)
  );
  if (currentUtc.getTime() < shopDay.getTime()) {
    shopDay.setUTCDate(shopDay.getUTCDate() - 1);
  }
  const nextReset = new Date(shopDay.getTime());
  nextReset.setUTCDate(nextReset.getUTCDate() + 1);

  return {
    resetHourUtc,
    daySeed: shopDay.toISOString().slice(0, 10),
    nextResetIso: nextReset.toISOString(),
    secondsRemaining: Math.max(0, Math.floor((nextReset.getTime() - currentUtc.getTime()) / 1000)),
  };
}

export function getDailyShopRotation(now: Date = new Date()): DailyShopRotation {
  const { resetHourUtc, daySeed, nextResetIso, secondsRemaining } = computeShopWindow(now);
  const seedNum = hashSeed(daySeed);

  const weaponsByHero = {} as Record<HeroId, DailyShopWeapon[]>;
  let totalDailyWeapons = 0;

  for (const hero of HEROES) {
    const heroPool = CONFIRMED_WEAPONS.filter((w) => w.heroId === hero.id);
    const heroSeed = hashSeed(`${daySeed}:${hero.id}`);
    const picks: DailyShopWeapon[] = [];
    const targetCount = Math.min(3, heroPool.length);

    for (let i = 0; i < heroPool.length && picks.length < targetCount; i += 1) {
      const idx = (heroSeed + i) % heroPool.length;
      const candidate = heroPool[idx];
      if (candidate && !picks.some((w) => w.id === candidate.id)) {
        const priceCoins = picks.length === 0 ? 150000 : 50000;
        picks.push(buildFallbackWeapon(candidate, daySeed, priceCoins));
      }
    }
    weaponsByHero[hero.id] = picks;
    totalDailyWeapons += picks.length;
  }

  const featuredWeapons: DailyShopWeapon[] = [];
  for (let i = 0; i < HEROES.length && featuredWeapons.length < 3; i += 1) {
    const hero = HEROES[(seedNum + i * 3) % HEROES.length];
    const firstPick = weaponsByHero[hero.id]?.[0];
    if (firstPick && !featuredWeapons.some((w) => w.id === firstPick.id)) {
      featuredWeapons.push(firstPick);
    }
  }

  const featuredPet = PETS[seedNum % PETS.length];
  const featuredConsumables: ConsumableItem[] = [];
  for (let i = 0; i < CONSUMABLES.length && featuredConsumables.length < 4; i += 1) {
    const candidate = CONSUMABLES[(seedNum + i * 3) % CONSUMABLES.length];
    if (candidate && !featuredConsumables.some((c) => c.id === candidate.id)) {
      featuredConsumables.push(candidate);
    }
  }

  return {
    source: 'deterministic_fallback',
    daySeed,
    resetHourUtc,
    nextResetIso,
    secondsRemaining,
    featuredWeapons,
    weaponsByHero,
    totalDailyWeapons,
    totalLegendaryWeapons: totalDailyWeapons,
    featuredPet,
    featuredConsumables,
  };
}

function mapRarity(raw?: string): WeaponRarity {
  const upper = (raw ?? '').toUpperCase();
  if (upper === 'LEGENDARY') return 'Legendary';
  if (upper === 'RARE') return 'Rare';
  if (upper === 'UNCOMMON') return 'Uncommon';
  if (upper === 'VINTAGE') return 'Vintage';
  return 'Common';
}

export async function getLiveDailyShopRotation(
  now: Date = new Date(),
  fetcher: typeof fetch = fetch
): Promise<DailyShopRotation> {
  const fallback = getDailyShopRotation(now);

  try {
    let db: RawGameMasterDb;
    if (cachedDb && Date.now() - cachedDb.fetchedAt < CACHE_TTL_MS) {
      db = cachedDb.data;
    } else {
      const res = await fetcher(LIVE_GAMEMASTER_URL, {
        signal: AbortSignal.timeout(8000),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return fallback;
      db = (await res.json()) as RawGameMasterDb;
      cachedDb = { data: db, fetchedAt: Date.now() };
    }

    const activeOffers = (db.Offers ?? [])
      .filter((o) => {
        if (o.Tab !== 'WEAPON') return false;
        const start = new Date(o.StartDate).getTime();
        const end = new Date(o.EndDate).getTime();
        return start <= now.getTime() && end > now.getTime();
      })
      .sort((a, b) => a.Id - b.Id);

    if (activeOffers.length === 0) return fallback;

    const detailsByOffer = new Map<number, NonNullable<RawGameMasterDb['OfferDetails']>[number]>();
    for (const d of db.OfferDetails ?? []) {
      if (!detailsByOffer.has(d.OfferId)) detailsByOffer.set(d.OfferId, d);
    }
    const weaponById = new Map((db.WeaponItem ?? []).map((w) => [w.Id, w]));
    const aestheticsByConstant = new Map<string, NonNullable<RawGameMasterDb['WeaponAesthetics']>>();
    for (const aes of db.WeaponAesthetics ?? []) {
      const list = aestheticsByConstant.get(aes.WeaponItemConstant) ?? [];
      list.push(aes);
      aestheticsByConstant.set(aes.WeaponItemConstant, list);
    }
    const stdModByConst = new Map((db.Modifiers ?? []).map((m) => [m.Constant, m]));
    const lgndModByConst = new Map((db.LegendaryModifiers ?? []).map((m) => [m.Constant, m]));

    // Group offers by price tier to preserve exact 8-hero ordering (500, 2000, 10000, 50000, 150000)
    const byPrice = new Map<number, typeof activeOffers>();
    for (const offer of activeOffers) {
      const list = byPrice.get(offer.Price) ?? [];
      list.push(offer);
      byPrice.set(offer.Price, list);
    }

    const weaponsByHero: Record<HeroId, DailyShopWeapon[]> = {
      berserker: [],
      ranger: [],
      sorcerer: [],
      battle_chef: [],
      vampire_hunter: [],
      ghost_samurai: [],
      pyromancer: [],
      dragon_knight: [],
    };

    let totalDailyWeapons = 0;
    let totalLegendaryWeapons = 0;

    for (const [, tierOffers] of byPrice) {
      tierOffers.forEach((offer, idx) => {
        const detail = detailsByOffer.get(offer.Id);
        if (!detail || !detail.WeaponId) return;
        const wItem = weaponById.get(detail.WeaponId);
        if (!wItem) return;

        // Exact 8-hero slot order when 8 offers exist for a tier, fallback to Mastertype mapping
        const heroId: HeroId =
          tierOffers.length === 8
            ? HERO_ORDER[idx]
            : (MASTERTYPE_PRIMARY_HERO[wItem.Mastertype ?? ''] ?? 'berserker');

        const rarity = mapRarity(detail.Rarity || offer.Rarity);
        const requiredLevel = detail.Level ?? 1;
        const aesList = aestheticsByConstant.get(wItem.Constant) ?? [];
        const isLgnd = rarity === 'Legendary';
        const matchedAes =
          aesList.find((a) => {
            if (isLgnd && a.IsLegendary) return true;
            if (!isLgnd && !a.IsLegendary) {
              const min = a.MinLvl ?? 0;
              const max = a.MaxLvl ?? 999;
              return requiredLevel >= min && requiredLevel <= max;
            }
            return false;
          }) ?? aesList[0];

        const displayName = (detail.Name || matchedAes?.Name || offer.Name || wItem.Name).trim();
        const confirmed = findConfirmedWeapon(displayName, wItem.Name, heroId);
        const ownerHero = HEROES.find((h) => h.id === heroId);
        const exactIconUrl = matchedAes?.IconName
          ? `${LIVE_ICON_BASE_URL}${matchedAes.IconName}.png`
          : confirmed?.imageUrl ?? ownerHero?.imageUrl;

        const shopModifiers: ShopWeaponModifier[] = [];
        for (const modConst of [detail.Modifier1, detail.Modifier2, detail.Modifier3]) {
          if (!modConst) continue;
          const lgnd = lgndModByConst.get(modConst);
          if (lgnd) {
            shopModifiers.push({
              label: lgnd.Name,
              effect: lgnd.Description || lgnd.Name,
              iconUrl: findModifierIcon(lgnd.Name, true),
              isLegendary: true,
            });
            continue;
          }
          const std = stdModByConst.get(modConst);
          if (std) {
            const stars = Math.max(1, Math.min(5, std.MODIFIER_LEVEL ?? 1)) as 1 | 2 | 3 | 4 | 5;
            shopModifiers.push({
              label: `${stars}★ ${std.Name}`,
              stars,
              effect: std.Description || std.Name,
              iconUrl: findModifierIcon(std.Name, false),
              isLegendary: false,
            });
          }
        }

        const evalRes = evaluateOffer({
          name: displayName,
          subType: wItem.Name,
          heroId,
          rarity,
          priceCoins: offer.Price,
          requiredLevel,
          shopModifiers,
          weaponId: confirmed?.id,
        });

        const entry: DailyShopWeapon = {
          id: `live-${offer.Id}`,
          name: displayName,
          heroId,
          category: confirmed?.category ?? (wItem.Mastertype?.replace(/_TYPE$/, '').replace(/_/g, ' ') ?? 'Weapon'),
          subType: confirmed?.subType ?? wItem.Name,
          rarity,
          imageUrl: exactIconUrl,
          recommendedRoll: confirmed?.recommendedRoll,
          minLevel: 1,
          maxLevel: 100,
          modifiers: [],
          priceCoins: offer.Price,
          requiredLevel,
          weaponPower: detail.WeaponPower,
          shopModifiers,
          ...evalRes,
        };

        weaponsByHero[heroId].push(entry);
        totalDailyWeapons += 1;
        if (rarity === 'Legendary') totalLegendaryWeapons += 1;
      });
    }

    // Sort each hero's offers: 150k Legendary -> 50k Legendary -> 10k Rare -> 2k Uncommon -> 500 Common
    for (const heroId of HERO_ORDER) {
      weaponsByHero[heroId].sort((a, b) => b.priceCoins - a.priceCoins);
    }

    const allLegendaries = HERO_ORDER.flatMap((h) =>
      weaponsByHero[h].filter((w) => w.rarity === 'Legendary')
    );
    const featuredWeapons = [
      ...allLegendaries.filter((w) => w.buyVerdict === 'god_roll'),
      ...allLegendaries.filter((w) => w.buyVerdict === 'recommended'),
      ...allLegendaries,
    ]
      .filter((w, i, arr) => arr.findIndex((x) => x.id === w.id) === i)
      .slice(0, 3);

    return {
      ...fallback,
      source: 'live_gamemaster',
      featuredWeapons: featuredWeapons.length > 0 ? featuredWeapons : fallback.featuredWeapons,
      weaponsByHero,
      totalDailyWeapons,
      totalLegendaryWeapons,
    };
  } catch {
    return fallback;
  }
}
