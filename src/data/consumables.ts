export interface ConsumableItem {
  id: string;
  name: string;
  category: 'Potion' | 'Party Power-Up' | 'Booster' | 'Chef Stew' | 'Shroom' | 'Explosive';
  imageUrl: string;
  cost: string;
  effect: string;
  durationSeconds?: number;
}

export interface PowerUpKit {
  id: string;
  label: string;
  hint: string;
  slots: [string, string, string];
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
    name: 'Health Bomb',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/05/HealthBomb_small.png',
    cost: 'Loja / Gift / Item Box',
    effect: 'Ressuscita com 100% de HP e Mana e empurra inimigos próximos.',
  },
  {
    id: 'attack-power-up',
    name: 'Attack Power-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cd/Atk_dmg_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: '+200% de dano por 30s.',
    durationSeconds: 30,
  },
  {
    id: 'attack-speed-up',
    name: 'Attack Speed-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/51/Atkspd_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: '+100% Vel. de Ataque por 30s.',
    durationSeconds: 30,
  },
  {
    id: 'move-speed-up',
    name: 'Move Speed-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fe/Mvspd_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: '+50% Vel. de Movimento por 30s.',
    durationSeconds: 30,
  },
  {
    id: 'defense-up',
    name: 'Defense-Up',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f6/Defense_up.webp',
    cost: 'Loja / Drop / Item Box',
    effect: '+25% de Defesa por 60s (respeita o cap de 75%).',
    durationSeconds: 60,
  },
  {
    id: 'buster-potion',
    name: 'Buster Potion / Keg',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b8/Buster_potion.webp',
    cost: 'Loja / Drop / Item Box',
    effect: 'Recarrega 100% do Dungeon Buster (Keg: aliados próximos também).',
  },
  {
    id: 'health-potion',
    name: 'Health Potion',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d4/Health_potion.webp',
    cost: 'Gift / Item Box',
    effect: 'Restaura 100% do HP (máx. 9 por masmorra).',
  },
  {
    id: 'mana-shot',
    name: 'Mana Shot',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/ea/Mana_shot.webp',
    cost: 'Gift',
    effect: 'Restaura 15 de mana.',
  },
  {
    id: 'mana-potion',
    name: 'Mana Potion',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2d/Mana_potion.webp',
    cost: 'Gift / Item Box',
    effect: 'Restaura 100% da mana (máx. 9 por masmorra).',
  },
  {
    id: 'mana-keg',
    name: 'Mana Keg',
    category: 'Potion',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/05/Mana_keg.webp',
    cost: 'Item Box',
    effect: 'Restaura 100% da mana de você e aliados próximos (máx. 5).',
  },
  {
    id: 'ye-olde-explosive',
    name: 'Ye Olde Explosive',
    category: 'Explosive',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/02/Ye_olde_explosive.webp',
    cost: 'Item Box',
    effect: 'Explode: 5.100 de dano + atordoamento (máx. 5 por masmorra).',
  },
  {
    id: 'small-shroom',
    name: 'Small Shroom',
    category: 'Shroom',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/00/Small_shroom.webp',
    cost: 'Drop',
    effect: '15s: ignora resistências (dano Super 200%) + Vel. Ataque 200% + Vel. Mov. 150%.',
    durationSeconds: 15,
  },
  {
    id: 'small-party-shroom',
    name: 'Small Party Shroom',
    category: 'Shroom',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/1e/Small_party_shroom.webp',
    cost: 'Drop',
    effect: 'Mesmo buff do Small Shroom, mas para todo o time (15s).',
    durationSeconds: 15,
  },
  {
    id: 'party-power-ups',
    name: 'Party Power-Ups',
    category: 'Party Power-Up',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/53/Royal_Item_Box.png',
    cost: 'Royal Item Box (5.000 Coins)',
    effect: 'Buffs de time: Ataque/Speed 30s, Move +50% 30s, Defesa +25% 60s.',
    durationSeconds: 30,
  },
  {
    id: 'red-stew',
    name: 'Red Stew (Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/39/Party_atk_dmg.webp',
    cost: 'Cooking Pot',
    effect: 'Berserk para os aliados.',
  },
  {
    id: 'green-stew',
    name: 'Green Stew (Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/39/Party_mvspd.webp',
    cost: 'Cooking Pot',
    effect: 'Speed Up para os aliados.',
  },
  {
    id: 'brown-stew',
    name: 'Brown Stew (Chef)',
    category: 'Chef Stew',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/eb/Party_defense.webp',
    cost: 'Cooking Pot',
    effect: 'Defense +25% (Steam) para os aliados.',
  },
];

/** Kits de power-ups por situação — escolha 1 e leve os 3 nos atalhos. */
export const POWER_UP_LOADOUTS: PowerUpKit[] = [
  {
    id: 'ur-push',
    label: 'Push de UR',
    hint: 'Ondas duras: revive, dano e Buster.',
    slots: ['health-bomb', 'attack-power-up', 'buster-potion'],
  },
  {
    id: 'speed-farm',
    label: 'Speed Farm',
    hint: 'Corredores rápidos e farm de ouro.',
    slots: ['health-bomb', 'move-speed-up', 'attack-speed-up'],
  },
  {
    id: 'boss-dps',
    label: 'Boss / DPS',
    hint: 'Dano máximo + atordoamento no chefe.',
    slots: ['health-bomb', 'attack-power-up', 'ye-olde-explosive'],
  },
  {
    id: 'caster',
    label: 'Casters (Mana)',
    hint: 'Spam de skills sem parar.',
    slots: ['health-bomb', 'mana-potion', 'buster-potion'],
  },
  {
    id: 'party',
    label: 'Party / Suporte',
    hint: 'Buffs e mana para o time inteiro.',
    slots: ['party-power-ups', 'mana-keg', 'health-bomb'],
  },
  {
    id: 'anti-resist',
    label: 'Anti-Resistência',
    hint: 'Shroom ignora armaduras e resistências.',
    slots: ['health-bomb', 'small-shroom', 'attack-power-up'],
  },
];
