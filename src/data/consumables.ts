export interface ConsumableItem {
  id: string;
  name: string;
  category: 'Potion' | 'Party Power-Up' | 'Booster' | 'Chef Stew';
  cost: string;
  effect: string;
  durationSeconds?: number;
}

export const CONSUMABLE_RULES = {
  quickSlots: 3,
  maxPerQuickSlot: 9,
  maxInventoryStack: 99,
  royalItemBoxCost: '5.000 Coins',
} as const;

export const CONSUMABLES: ConsumableItem[] = [
  {
    id: 'health-bomb',
    name: 'Health Bombs',
    category: 'Potion',
    cost: '5 por 10 Gems / 10 por 18 Gems / 20 por 30 Gems',
    effect: 'Ressuscita o herói com 100% de HP, causa dano em área nos inimigos próximos e concede 5s de invulnerabilidade.',
    durationSeconds: 5,
  },
  {
    id: 'attack-power-up',
    name: 'Attack Power-Up',
    category: 'Potion',
    cost: 'Loja / Drop',
    effect: 'Aumenta o dano causado em +100% por 30 segundos.',
    durationSeconds: 30,
  },
  {
    id: 'attack-speed-up',
    name: 'Attack Speed-Up',
    category: 'Potion',
    cost: 'Loja / Drop',
    effect: 'Aumenta a velocidade de ataque por 30 segundos.',
    durationSeconds: 30,
  },
  {
    id: 'move-speed-up',
    name: 'Move Speed-Up',
    category: 'Potion',
    cost: 'Loja / Drop',
    effect: 'Aumenta a velocidade de movimento em +50% por 30 segundos (não afeta velocidade de ataque).',
    durationSeconds: 30,
  },
  {
    id: 'defense-up',
    name: 'Defense-Up',
    category: 'Potion',
    cost: 'Loja / Drop',
    effect: 'Aumenta a redução de dano por 30 segundos.',
    durationSeconds: 30,
  },
  {
    id: 'buster-potion',
    name: 'Buster Potion / Buster Keg',
    category: 'Potion',
    cost: 'Loja / Drop',
    effect: 'Restaura energia de Dungeon Buster instantaneamente (individual ou para todo o grupo).',
  },
  {
    id: 'party-power-ups',
    name: 'Party Power-Ups (Royal Item Box)',
    category: 'Party Power-Up',
    cost: '5.000 Coins (Royal Item Box)',
    effect: 'Party Attack Power-Up, Attack Speed-Up, Move Speed-Up e Defense-Up aplicados aos 4 jogadores simultaneamente.',
    durationSeconds: 30,
  },
  {
    id: 'double-exp',
    name: 'Double Experience Boosters (2x Exp)',
    category: 'Booster',
    cost: 'Loja',
    effect: 'Dobra toda a experiência ganha na masmorra e na tela de vitória.',
  },
  {
    id: 'mana-booster',
    name: 'Mana Boosters',
    category: 'Booster',
    cost: 'Loja',
    effect: 'Aumenta a mana máxima em +20% durante toda a masmorra.',
  },
  {
    id: 'red-stew',
    name: 'Red Stew (Battle Chef)',
    category: 'Chef Stew',
    cost: 'Cooking Pot',
    effect: 'Concede estado Berserk aos aliados.',
  },
  {
    id: 'green-stew',
    name: 'Green Stew (Battle Chef)',
    category: 'Chef Stew',
    cost: 'Cooking Pot',
    effect: 'Concede Speed Up aos aliados.',
  },
  {
    id: 'brown-stew',
    name: 'Brown Stew (Battle Chef)',
    category: 'Chef Stew',
    cost: 'Cooking Pot',
    effect: 'Concede Defense Up de 50% aos aliados.',
  },
];
