import { HEROES, type HeroId } from '@/data/heroes';

export interface SquadSynergy {
  types: string[];
  uniqueHeroes: number;
  hasChef: boolean;
  score: number;
}

/** Fonte única do score de sinergia do esquadrão (painel, toasts e emits). */
export function calculateSquadSynergy(squad: HeroId[]): SquadSynergy {
  const heroes = squad
    .map((id) => HEROES.find((h) => h.id === id))
    .filter((h): h is (typeof HEROES)[number] => h !== undefined);
  const types = new Set(heroes.flatMap((h) => h.damageTypes));
  const uniqueHeroes = new Set(squad).size;
  const hasChef = squad.includes('battle_chef');
  const score = Math.min(100, uniqueHeroes * 18 + types.size * 8 + (hasChef ? 10 : 0));
  return { types: Array.from(types), uniqueHeroes, hasChef, score };
}
