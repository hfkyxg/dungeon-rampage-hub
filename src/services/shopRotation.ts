import { HEROES, type HeroId } from '@/data/heroes';
import { CONFIRMED_WEAPONS, type WeaponItem } from '@/data/weapons';
import { PETS, type PetDefinition } from '@/data/pets';
import { CONSUMABLES, type ConsumableItem } from '@/data/consumables';

export interface DailyShopRotation {
  daySeed: string;
  resetHourUtc: number;
  nextResetIso: string;
  secondsRemaining: number;
  featuredWeapons: WeaponItem[];
  weaponsByHero: Record<HeroId, WeaponItem[]>;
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
  const weaponsByHero = {} as Record<HeroId, WeaponItem[]>;
  let totalDailyWeapons = 0;

  for (const hero of HEROES) {
    const heroPool = CONFIRMED_WEAPONS.filter((w) => w.heroId === hero.id);
    const heroSeed = hashSeed(`${daySeed}:${hero.id}`);
    const picks: WeaponItem[] = [];
    const targetCount = Math.min(3, heroPool.length);

    for (let i = 0; i < heroPool.length && picks.length < targetCount; i += 1) {
      const idx = (heroSeed + i * 3) % heroPool.length;
      const candidate = heroPool[idx];
      if (candidate && !picks.some((w) => w.id === candidate.id)) {
        picks.push(candidate);
      }
    }
    weaponsByHero[hero.id] = picks;
    totalDailyWeapons += picks.length;
  }

  // Spotlight 3 weapons across distinct heroes for quick overview
  const featuredWeapons: WeaponItem[] = [];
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
