import { HEROES, type HeroId } from '@/data/heroes';
import {
  CONFIRMED_WEAPONS,
  LEGENDARY_MODIFIERS,
  type WeaponItem,
} from '@/data/weapons';
import { getLegalStandardModifiers } from '@/data/weaponModifierPools';
import { HERO_META_COMBOS } from '@/data/metaGuides';
import { PETS, type PetDefinition } from '@/data/pets';
import { CONSUMABLES, type ConsumableItem } from '@/data/consumables';

export interface ShopWeaponModifier {
  label: string;
  stars?: 4 | 5;
  effect: string;
  iconUrl?: string;
  isLegendary?: boolean;
}

export type ShopBuyVerdict = 'god_roll' | 'recommended' | 'situational' | 'skip';

export interface DailyShopWeapon extends WeaponItem {
  shopModifiers: ShopWeaponModifier[];
  buyVerdict: ShopBuyVerdict;
  buyReason: string;
  isGodRoll: boolean;
}

export interface DailyShopRotation {
  daySeed: string;
  resetHourUtc: number;
  nextResetIso: string;
  secondsRemaining: number;
  featuredWeapons: DailyShopWeapon[];
  weaponsByHero: Record<HeroId, DailyShopWeapon[]>;
  totalDailyWeapons: number;
  featuredPet: PetDefinition;
  featuredConsumables: ConsumableItem[];
}

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function buildDailyShopWeapon(weapon: WeaponItem, daySeed: string): DailyShopWeapon {
  const itemSeed = hashSeed(`${daySeed}:mods:${weapon.id}`);
  const legalPool = getLegalStandardModifiers(weapon.name);
  const heroCombo = HERO_META_COMBOS[weapon.heroId];
  const matchingSlot =
    heroCombo.weaponLoadout.find((slot) => slot.name === weapon.name) ??
    heroCombo.variants.flatMap((v) => v.weaponLoadout).find((slot) => slot.name === weapon.name);

  const isCoreMeta = heroCombo.weaponLoadout.some((slot) => slot.name === weapon.name);
  const isAvoidWeapon = weapon.id === 'apex-crossbows';

  // Deterministic daily roll: ~45% chance for meta weapons to hit their ideal 5★ + Legendary roll in the shop
  const hitMetaRoll = Boolean(matchingSlot && !isAvoidWeapon && itemSeed % 11 < 5);

  let shopModifiers: ShopWeaponModifier[];

  if (hitMetaRoll && matchingSlot) {
    shopModifiers = matchingSlot.modBadges.map((badge) => {
      if (badge.isLegendary) {
        const lgnd = LEGENDARY_MODIFIERS.find((m) => badge.label.includes(m.name));
        return {
          label: lgnd ? lgnd.name : badge.label,
          effect: lgnd ? lgnd.effect : badge.label,
          iconUrl: lgnd?.iconUrl ?? badge.iconUrl,
          isLegendary: true,
        };
      }
      const matchedStd = legalPool.find((m) => m.tiers.some((t) => badge.label.includes(t.label)));
      const tier5 = matchedStd?.tiers.find((t) => t.stars === 5);
      return {
        label: tier5 ? `5★ ${tier5.label}` : badge.label,
        stars: 5,
        effect: matchedStd && tier5 ? `${matchedStd.name}: ${tier5.value}` : badge.label,
        iconUrl: matchedStd?.iconUrl ?? badge.iconUrl,
        isLegendary: false,
      };
    });
  } else {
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
    shopModifiers = [
      ...pickedStd,
      {
        label: lgnd.name,
        effect: lgnd.effect,
        iconUrl: lgnd.iconUrl,
        isLegendary: true,
      },
    ];
  }

  const hasFiveStarBoth = shopModifiers.filter((m) => !m.isLegendary && m.stars === 5).length === 2;
  const lgndMod = shopModifiers.find((m) => m.isLegendary);
  const topLgndNames = new Set(['Buster Gen', 'Barrier', 'Cover', 'Comprehend', 'Midas Touch', 'Brain Trust', 'Aptitude', 'Stamina']);
  const hasTopLgnd = Boolean(lgndMod && topLgndNames.has(lgndMod.label));

  let buyVerdict: ShopBuyVerdict;
  let buyReason: string;
  let isGodRoll = false;

  if (isAvoidWeapon) {
    buyVerdict = 'skip';
    buyReason =
      'Pule esta oferta: Seeker Crossbows não roletam Piercing e têm DPS inferior a Twin Executioners / Blitz Crossbows.';
  } else if (hitMetaRoll && isCoreMeta) {
    buyVerdict = 'god_roll';
    isGodRoll = true;
    buyReason = `God Roll da build principal! Veio com os 2 modificadores 5★ ideais + ${lgndMod?.label ?? 'Lendário'}. ${matchingSlot?.whyUse ?? ''}`.trim();
  } else if (hitMetaRoll || (isCoreMeta && hasFiveStarBoth && hasTopLgnd)) {
    buyVerdict = 'recommended';
    buyReason = `Ótima compra hoje: ${matchingSlot?.whyUse ?? `arma meta (${weapon.subType})`} Veio com ${shopModifiers.map((m) => m.label).join(' + ')}.`;
  } else if (isCoreMeta || hasTopLgnd) {
    buyVerdict = 'recommended';
    buyReason = `Vale comprar pela base Lendária (${weapon.subType}) e por vir com ${lgndMod?.label ?? 'Mod Lendário'}. ${matchingSlot?.whyUse ?? ''}`.trim();
  } else {
    buyVerdict = 'situational';
    buyReason = `Situacional: ${matchingSlot?.whyUse ?? `boa opção secundária de ${weapon.subType}`}. Compre apenas se precisar completar slot ou farmar com ${lgndMod?.label ?? 'este lendário'}.`;
  }

  return {
    ...weapon,
    shopModifiers,
    buyVerdict,
    buyReason,
    isGodRoll,
  };
}

export function getDailyShopRotation(now: Date = new Date()): DailyShopRotation {
  const resetHourUtc = 9; // 09:00 UTC = 06:00 BRT
  const currentUtc = new Date(now.getTime());

  // Determine the active shop day (starts at 09:00 UTC)
  const shopDay = new Date(
    Date.UTC(currentUtc.getUTCFullYear(), currentUtc.getUTCMonth(), currentUtc.getUTCDate(), resetHourUtc, 0, 0, 0)
  );
  if (currentUtc.getTime() < shopDay.getTime()) {
    shopDay.setUTCDate(shopDay.getUTCDate() - 1);
  }

  const nextReset = new Date(shopDay.getTime());
  nextReset.setUTCDate(nextReset.getUTCDate() + 1);

  const daySeed = shopDay.toISOString().slice(0, 10);
  const seedNum = hashSeed(daySeed);

  // Multiple rotating weapons per hero (3 per hero across all 8 classes = 24 daily rotating items)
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
        picks.push(buildDailyShopWeapon(candidate, daySeed));
      }
    }
    weaponsByHero[hero.id] = picks;
    totalDailyWeapons += picks.length;
  }

  // Spotlight 3 weapons across distinct heroes for quick overview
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

  const secondsRemaining = Math.max(0, Math.floor((nextReset.getTime() - currentUtc.getTime()) / 1000));

  return {
    daySeed,
    resetHourUtc,
    nextResetIso: nextReset.toISOString(),
    secondsRemaining,
    featuredWeapons,
    weaponsByHero,
    totalDailyWeapons,
    featuredPet,
    featuredConsumables,
  };
}
