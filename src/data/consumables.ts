export interface ConsumableItem {
  id: string;
  name: string;
  category: 'Potion' | 'Party Power-Up' | 'Booster' | 'Chef Stew';
  imageUrl: string;
  cost: string;
  effect: string;
  durationSeconds?: number;
}

export const CONSUMABLE_RULES = {
  quickSlots: 3,
  maxPerQuickSlot: 9,
  maxInventoryStack: 99,
  royalItemBoxCost: '5.000 Coins',
  smallItemBoxCost: '750 Coins',
} as const;

export const CONSUMABLES: ConsumableItem[] = [
  {
    id: 'health-bomb',
    name: 'Health Bombs',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/05/HealthBomb_small.png',
    cost: 'Loja / Gift / Item Box',
    effect: 'Ressuscita o herói com 100% de HP e Mana, causa dano em área e empurra (knockback) inimigos próximos.',
  },
  {
    id: 'attack-power-up',
    name: 'Attack Power-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cd/Atk_dmg_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Aumenta o dano causado em +200% (300% total) por 30 segundos.',
    durationSeconds: 30,
  },
  {
    id: 'attack-speed-up',
    name: 'Attack Speed-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/51/Atkspd_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Aumenta a velocidade de ataque em +100% (200% total) por 30 segundos.',
    durationSeconds: 30,
  },
  {
    id: 'move-speed-up',
    name: 'Move Speed-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fe/Mvspd_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Aumenta a velocidade de movimento em +50% por 30 segundos (não afeta velocidade de ataque).',
    durationSeconds: 30,
  },
  {
    id: 'defense-up',
    name: 'Defense-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f6/Defense_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Aumenta a redução de dano (Melee/Shooting/Magic) em +25% por 60 segundos (respeita o cap de 75%).',
    durationSeconds: 60,
  },
  {
    id: 'buster-potion',
    name: 'Buster Potion / Buster Keg',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b8/Buster_potion.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Restaura 100% da energia de Dungeon Buster instantaneamente (Potion: individual / Keg: grupo próximo).',
  },
  {
    id: 'party-power-ups',
    name: 'Party Power-Ups (Royal Item Box)',
    category: 'Party Power-Up',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/53/Royal_Item_Box.png',
    cost: '5.000 Coins (Royal Item Box)',
    effect: 'Caixa com drops aleatórios (Party Attack/Speed 30s, Party Move +50% 30s, Party Defense +25% 60s, Kegs e Poções).',
    durationSeconds: 30,
  },
  {
    id: 'double-exp',
    name: 'Double Experience Boosters (2x Exp)',
    category: 'Booster',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3c/Double_Xp_Booster.png',
    cost: 'Indisponível (Hotfix #3)',
    effect: 'Dobrava XP por 1 hora. Na era Steam atual (pós-Hotfix #3) não pode mais ser obtido — use Brain Trust (+25% XP).',
  },
  {
    id: 'mana-booster',
    name: 'Mana Boosters (Legado)',
    category: 'Booster',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/1d/DR-ManaBooster.webp',
    cost: 'Era Clássica / Legado',
    effect: 'Item legado que aumentava a mana máxima em +20% durante a masmorra.',
  },
  {
    id: 'red-stew',
    name: 'Red Stew (Battle Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/39/Party_atk_dmg.webp',
    cost: 'Cooking Pot',
    effect: 'Concede estado Berserk aos aliados.',
  },
  {
    id: 'green-stew',
    name: 'Green Stew (Battle Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/39/Party_mvspd.webp',
    cost: 'Cooking Pot',
    effect: 'Concede Speed Up aos aliados.',
  },
  {
    id: 'brown-stew',
    name: 'Brown Stew (Battle Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/eb/Party_defense.webp',
    cost: 'Cooking Pot',
    effect: 'Concede Defense Up de +25% (Steam 1.0) / +50% (Clássico) aos aliados (duração 15s–26.75s com Cooking).',
  },
];
