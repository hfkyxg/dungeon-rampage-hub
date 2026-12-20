import { CONFIRMED_WEAPONS, type WeaponItem } from '@/data/weapons';
import { PETS, type PetDefinition } from '@/data/pets';
import { CONSUMABLES, type ConsumableItem } from '@/data/consumables';

export interface DailyShopRotation {
  daySeed: string;
  resetHourUtc: number;
  nextResetIso: string;
  secondsRemaining: number;
  featuredWeapons: WeaponItem[];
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

  const featuredWeapons: WeaponItem[] = [];
  for (let i = 0; i < 3; i += 1) {
    const idx = (seedNum + i * 7) % CONFIRMED_WEAPONS.length;
    const candidate = CONFIRMED_WEAPONS[idx];
    if (candidate && !featuredWeapons.some((w) => w.id === candidate.id)) {
      featuredWeapons.push(candidate);
    }
  }

  const featuredPet = PETS[seedNum % PETS.length];
  // double-exp e mana-booster não são obtíveis na era Steam atual — nunca recomendados.
  const obtainableConsumables = CONSUMABLES.filter((c) => c.id !== 'double-exp' && c.id !== 'mana-booster');
  const featuredConsumables = [
    obtainableConsumables[seedNum % obtainableConsumables.length],
    obtainableConsumables[(seedNum + 3) % obtainableConsumables.length],
  ];

  const secondsRemaining = Math.max(0, Math.floor((nextReset.getTime() - currentUtc.getTime()) / 1000));

  return {
    daySeed,
    resetHourUtc,
    nextResetIso: nextReset.toISOString(),
    secondsRemaining,
    featuredWeapons,
    featuredPet,
    featuredConsumables,
  };
}
