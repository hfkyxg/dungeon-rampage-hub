import type { HeroId } from './heroes';

export type WeaponRarity = 'Vintage' | 'Common' | 'Uncommon' | 'Rare' | 'Legendary';

export interface StandardModifier {
  id: number;
  name: string;
  category: string;
  iconUrl?: string;
  tiers: { stars: 1 | 2 | 3 | 4 | 5; label: string; value: string }[];
}

export type LegendaryModifierName =
  | 'Buster Gen'
  | 'Midas Touch'
  | 'Brain Trust'
  | 'Barrier'
  | 'Cover'
  | 'Comprehend'
  | 'Stamina'
  | 'Aptitude'
  | 'Acceleration'
  | 'Beast Master'
  | 'Animal Fury'
  | "Admiral's Luck";

export interface LegendaryModifier {
  name: LegendaryModifierName;
  effect: string;
  stacks: boolean;
  iconUrl?: string;
  scaleFormula?: (weaponLevel: number) => number;
  scaleUnit?: string;
}

export interface WeaponItem {
  id: string;
  name: string;
  heroId: HeroId;
  category: string;
  subType: string;
  rarity: WeaponRarity;
  imageUrl?: string;
  recommendedRoll?: string;
  minLevel: number;
  maxLevel: 100;
  modifiers: { name: string; stars: 1 | 2 | 3 | 4 | 5; effect: string }[];
  legendaryModifier?: LegendaryModifier;
}

export const WEAPON_CATALOG_STATS = {
  totalUsableWeapons: 689,
  totalTypes: 23,
  totalSubTypes: 65,
} as const;

export const CHEST_TIERS = [
  { rarity: 'Common' as WeaponRarity, name: 'Baú Comum', costCoins: '1.000 Coins', modCount: 0, starsRange: '0★', aura: 'Sem aura', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Common_Chest.png' },
  { rarity: 'Uncommon' as WeaponRarity, name: 'Baú Incomum', costCoins: '4.000 Coins', modCount: 1, starsRange: '1★ a 2★', aura: 'Aura Azul', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/09/Uncommon_Chest.png' },
  { rarity: 'Rare' as WeaponRarity, name: 'Baú Raro', costCoins: '20.000–25.000 Coins', modCount: 2, starsRange: '1★ a 4★', aura: 'Aura Dourada', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/95/Rare_Chest.png' },
  { rarity: 'Legendary' as WeaponRarity, name: 'Baú Lendário', costCoins: '125.000 Coins', modCount: 2, starsRange: '4★ a 5★ + 1 Lendário', aura: 'Aura Roxa', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7e/Legendary_Chest.png' },
] as const;

export const LEGENDARY_MODIFIERS: LegendaryModifier[] = [
  { name: 'Buster Gen', effect: 'Ganha +1 Buster Point por inimigo abatido', stacks: true, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/66/Buster_Generator_Legendary_Modifier.png' },
  { name: 'Midas Touch', effect: 'Aumenta em +25% todo o ouro obtido (Steam) / +5% drop (Clássico)', stacks: false, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5b/Midas_Touch_Legendary_Modifier.png' },
  { name: 'Brain Trust', effect: 'Aumenta em +25% toda a experiência (XP) obtida (Steam) / +5% drop (Clássico)', stacks: false, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5e/Brain_Trust_Legendary_Modifier.png' },
  { name: 'Barrier', effect: 'Reduz dano Melee recebido em 25% (Steam) / +50% Defesa Melee (Clássico)', stacks: false, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/61/Barrier_Legendary_Modifier.png' },
  { name: 'Cover', effect: 'Reduz dano Ranged recebido em 25% (Steam) / +50% Defesa Ranged (Clássico)', stacks: false, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/30/Cover_Legendary_Modifier.png' },
  { name: 'Comprehend', effect: 'Reduz dano Magic recebido em 25% (Steam) / +50% Defesa Magic (Clássico)', stacks: false, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Comprehension_Legendary_Modifier.png' },
  {
    name: 'Stamina',
    effect: 'Aumenta HP do jogador em 10 + (Nível da Arma * 0.9)',
    stacks: true,
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b5/Stamina_Legendary_Modifier.png',
    scaleFormula: (lvl) => Math.round(10 + lvl * 0.9),
    scaleUnit: 'HP',
  },
  {
    name: 'Aptitude',
    effect: 'Aumenta Mana do jogador em 10 + (Nível da Arma * 0.4)',
    stacks: true,
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b7/Aptitude_Legendary_Modifier.png',
    scaleFormula: (lvl) => Math.round(10 + lvl * 0.4),
    scaleUnit: 'Mana',
  },
  { name: 'Acceleration', effect: 'Aumenta velocidade de movimento em +10%', stacks: true, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/8c/Acceleration_Legendary_Modifier.png' },
  {
    name: 'Beast Master',
    effect: 'Aumenta HP do Pet em 10 + (Nível da Arma * 0.9)',
    stacks: true,
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/13/Beast_Master_Legendary_Modifier.png',
    scaleFormula: (lvl) => Math.round(10 + lvl * 0.9),
    scaleUnit: 'Pet HP',
  },
  {
    name: 'Animal Fury',
    effect: 'Aumenta dano do Pet em 20 + (Nível da Arma * 1.8)',
    stacks: true,
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/61/Animal_Fury_Legendary_Modifier.png',
    scaleFormula: (lvl) => Math.round(20 + lvl * 1.8),
    scaleUnit: 'Pet Dano',
  },
  { name: "Admiral's Luck", effect: 'Reduz dano recebido de armadilhas em 25%', stacks: true, iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/54/Admiral%27s_Wisdom_Legendary_Modifier.png' },
];

export const STANDARD_MODIFIERS: StandardModifier[] = [
  {
    id: 1,
    name: 'Dano Extra',
    category: 'Ofensivo',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d1/Damage_Modifier.png',
    tiers: [
      { stars: 1, label: 'Sturdy', value: '+10%' },
      { stars: 2, label: 'Beefy', value: '+20%' },
      { stars: 3, label: 'Hearty', value: '+30%' },
      { stars: 4, label: 'Mighty', value: '+40%' },
      { stars: 5, label: 'Unyielding', value: '+50%' },
    ],
  },
  {
    id: 2,
    name: 'Chance Crítica (+100% dano)',
    category: 'Ofensivo',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/53/Crit-Chance_Modifier.png',
    tiers: [
      { stars: 1, label: 'Critical', value: '10%' },
      { stars: 2, label: 'Crucial', value: '12.5%' },
      { stars: 3, label: 'Decisive', value: '15%' },
      { stars: 4, label: 'Severe', value: '20%' },
      { stars: 5, label: 'Dire', value: '25%' },
    ],
  },
  {
    id: 3,
    name: 'Multiplicador Crítico (+5% chance)',
    category: 'Ofensivo',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e6/Crit-Damage_Modifier.png',
    tiers: [
      { stars: 1, label: 'Vicious', value: '200%' },
      { stars: 2, label: 'Barbaric', value: '250%' },
      { stars: 3, label: 'Brutal', value: '300%' },
      { stars: 4, label: 'Nefarious', value: '350%' },
      { stars: 5, label: 'Monstrous', value: '400%' },
    ],
  },
  {
    id: 4,
    name: 'Velocidade de Ataque',
    category: 'Cadência',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/AttackSpeed_Modifier.png',
    tiers: [
      { stars: 1, label: 'Speedy', value: '+10%' },
      { stars: 2, label: 'Quick', value: '+20%' },
      { stars: 3, label: 'Sprightly', value: '+30%' },
      { stars: 4, label: 'Swift', value: '+40%' },
      { stars: 5, label: 'Speedy', value: '+50%' },
    ],
  },
  {
    id: 5,
    name: 'Redução de Recarga (Cooldown)',
    category: 'Utilidade',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/ca/Cooldown-Reduction_Modifier.png',
    tiers: [
      { stars: 1, label: 'Snappy', value: '10%' },
      { stars: 2, label: 'Hasty', value: '20%' },
      { stars: 3, label: 'Snappy', value: '30%' },
      { stars: 4, label: 'Sprightly', value: '45%' },
      { stars: 5, label: 'Ergonomic', value: '60%' },
    ],
  },
  {
    id: 6,
    name: 'Redução de Custo de Mana',
    category: 'Utilidade',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/be/Mana-Cost_Modifier.png',
    tiers: [
      { stars: 1, label: 'Clever', value: '10%' },
      { stars: 2, label: 'Studious', value: '20%' },
      { stars: 3, label: 'Brilliant', value: '30%' },
      { stars: 4, label: 'Studious', value: '45%' },
      { stars: 5, label: 'Brilliant', value: '60%' },
    ],
  },
  {
    id: 7,
    name: 'Tamanho de Área (AoE)',
    category: 'Área',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/87/CollisionSize_Modifier.png',
    tiers: [
      { stars: 1, label: "Brute's", value: '+15%' },
      { stars: 2, label: "Giant's", value: '+20%' },
      { stars: 3, label: "Orc's", value: '+25%' },
      { stars: 4, label: "Troll's", value: '+30%' },
      { stars: 5, label: "Mammoth's", value: '+35%' },
    ],
  },
  {
    id: 8,
    name: 'Perfuração (Ranged)',
    category: 'Projétil',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/40/Piercing_Modifier.png',
    tiers: [
      { stars: 1, label: 'Piercing', value: '1 alvo' },
      { stars: 2, label: 'Double-Piercing', value: '2 alvos' },
      { stars: 3, label: 'Triple-Piercing', value: '3 alvos' },
      { stars: 4, label: 'Quad-Piercing', value: '4 alvos' },
      { stars: 5, label: 'Uber-Piercing', value: '5 alvos' },
    ],
  },
  {
    id: 9,
    name: 'Corrente Elétrica (Sorcerer)',
    category: 'Elemental',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a9/Chain_Modifier.png',
    tiers: [
      { stars: 1, label: 'Chaining', value: '1 salto' },
      { stars: 2, label: 'Double-Chaining', value: '2 saltos' },
      { stars: 3, label: 'Triple-Chaining', value: '3 saltos' },
      { stars: 4, label: 'Quad-Chaining', value: '4 saltos' },
      { stars: 5, label: 'Uber-Chaining', value: '5 saltos' },
    ],
  },
  {
    id: 10,
    name: 'Tiros Extras (Carregado)',
    category: 'Projétil',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/40/Piercing_Modifier.png',
    tiers: [
      { stars: 1, label: 'Split', value: '+1 projétil' },
      { stars: 2, label: 'Multi', value: '+2 projéteis' },
      { stars: 3, label: 'Poly', value: '+3 projéteis' },
      { stars: 4, label: 'Multiplex', value: '+4 projéteis' },
      { stars: 5, label: 'Plethora', value: '+5 projéteis' },
    ],
  },
  {
    id: 11,
    name: 'Atordoamento (Stun)',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Stun_Modifier.png',
    tiers: [
      { stars: 1, label: 'Stunning', value: '1s' },
      { stars: 2, label: 'Dazing', value: '1.5s' },
      { stars: 3, label: 'Muddling', value: '2s' },
      { stars: 4, label: 'Paralyzing', value: '3s' },
      { stars: 5, label: 'Devastating', value: '4s' },
    ],
  },
  {
    id: 12,
    name: 'Queimadura (Pyro/Chef/VH)',
    category: 'Elemental',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b7/Burning_Modifier.png',
    tiers: [
      { stars: 1, label: 'Burning', value: '10% / 5s' },
      { stars: 2, label: 'Sizzling', value: '20% / 5s' },
      { stars: 3, label: 'Flaming', value: '30% / 5s' },
      { stars: 4, label: 'Searing', value: '40% / 5s' },
      { stars: 5, label: 'Blazing', value: '50% / 5s' },
    ],
  },
  {
    id: 13,
    name: 'Veneno (8s acumulável)',
    category: 'Elemental',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/25/Poison_Modifier.png',
    tiers: [
      { stars: 1, label: 'Noxious', value: '2.5% / 8s' },
      { stars: 2, label: 'Sickening', value: '5% / 8s' },
      { stars: 3, label: 'Infectious', value: '10% / 8s' },
      { stars: 4, label: 'Poisoning', value: '15% / 8s' },
      { stars: 5, label: 'Toxic', value: '20% / 8s' },
    ],
  },
  {
    id: 14,
    name: 'Choque Elétrico (Sorcerer)',
    category: 'Elemental',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f6/Shock_Modifier.png',
    tiers: [
      { stars: 1, label: 'Zapping', value: '0.5s' },
      { stars: 2, label: 'Electrifying', value: '1s' },
      { stars: 3, label: 'Shocking', value: '1.5s' },
      { stars: 4, label: 'Energizing', value: '2s' },
      { stars: 5, label: 'Blasting', value: '2.5s' },
    ],
  },
  {
    id: 15,
    name: 'Gelo (Slow movimento + ataque)',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Chilling_Modifier.png',
    tiers: [
      { stars: 1, label: 'Cooling', value: '2s' },
      { stars: 2, label: 'Chilling', value: '3s' },
      { stars: 3, label: 'Numbing', value: '4s' },
      { stars: 4, label: 'Biting', value: '5s' },
      { stars: 5, label: 'Freezing', value: '6s' },
    ],
  },
  {
    id: 16,
    name: 'Lentidão de Movimento',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/10/Slow_Modifier.png',
    tiers: [
      { stars: 1, label: 'Slowing', value: '2s' },
      { stars: 2, label: 'Stalling', value: '3s' },
      { stars: 3, label: 'Lagging', value: '4s' },
      { stars: 4, label: 'Abating', value: '5s' },
      { stars: 5, label: 'Impeding', value: '6s' },
    ],
  },
  {
    id: 17,
    name: 'Lentidão de Ataque',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fe/Cripple_Modifier.png',
    tiers: [
      { stars: 1, label: 'Binding', value: '2s' },
      { stars: 2, label: 'Hampering', value: '3s' },
      { stars: 3, label: 'Hindering', value: '4s' },
      { stars: 4, label: 'Restraining', value: '5s' },
      { stars: 5, label: 'Muzzling', value: '6s' },
    ],
  },
  {
    id: 18,
    name: 'Enraizamento (Root)',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Stop_Modifier.png',
    tiers: [
      { stars: 1, label: 'Sticky', value: '2s' },
      { stars: 2, label: 'Stopping', value: '3s' },
      { stars: 3, label: 'Rooting', value: '4s' },
      { stars: 4, label: 'Holding', value: '5s' },
      { stars: 5, label: 'Suspending', value: '6s' },
    ],
  },
  {
    id: 19,
    name: 'Repulsão (Knockback)',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a7/Knockback_Modifier.png',
    tiers: [
      { stars: 1, label: 'Hitback', value: '50"' },
      { stars: 2, label: 'Knockback', value: '100"' },
      { stars: 3, label: 'Smackback', value: '150"' },
      { stars: 4, label: 'Blowback', value: '200"' },
      { stars: 5, label: 'Blastback', value: '250"' },
    ],
  },
  {
    id: 20,
    name: 'Puxão (Pull)',
    category: 'Controle',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/30/Pull_Modifier.png',
    tiers: [
      { stars: 1, label: 'Grabber', value: '100"' },
      { stars: 2, label: 'Puller', value: '150"' },
      { stars: 3, label: 'Yanker', value: '200"' },
      { stars: 4, label: 'Snarer', value: '250"' },
      { stars: 5, label: 'Trapper', value: '300"' },
    ],
  },
  {
    id: 21,
    name: 'Culinária On-Hit (Battle Chef)',
    category: 'Suporte',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fc/SpawnFood_Modifier.png',
    tiers: [
      { stars: 1, label: 'Saucier', value: '3%' },
      { stars: 2, label: 'Grillardin', value: '4%' },
      { stars: 3, label: 'Friturier', value: '5%' },
      { stars: 4, label: 'Boucher', value: '6%' },
      { stars: 5, label: 'Sous', value: '7%' },
    ],
  },
  {
    id: 22,
    name: 'Comida ao Abater (Death-Food)',
    category: 'Suporte',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f7/SpawnFood_Death_Modifier.png',
    tiers: [
      { stars: 1, label: "Cook's", value: '5%' },
      { stars: 2, label: "Chef's", value: '10%' },
      { stars: 3, label: "Gastronomist's", value: '15%' },
      { stars: 4, label: "Gourmand's", value: '20%' },
      { stars: 5, label: "Epicure's", value: '25%' },
    ],
  },
  {
    id: 23,
    name: 'Dano Escalado (Scaling Damage)',
    category: 'Carregado',
    iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/0e/Chargetime_Reduction_Modifier.png',
    tiers: [
      { stars: 1, label: 'Charged', value: '+15%' },
      { stars: 2, label: 'Overcharged', value: '+30%' },
      { stars: 3, label: 'Wound Up', value: '+45%' },
      { stars: 4, label: 'Supercharged', value: '+60%' },
      { stars: 5, label: 'Hypercharged', value: '+75%' },
    ],
  },
];

export const CONFIRMED_WEAPONS: WeaponItem[] = [
  // Ghost Samurai (Katanas & Shurikens)
  { id: 'muramasa', name: 'Muramasa', heroId: 'ghost_samurai', category: 'Katana Blades', subType: 'Regular Katana (AoE Spin)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png', recommendedRoll: "Unyielding (+50% Dano) + Mammoth's (+35% AoE) + Barrier", minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'kusanagi', name: 'Kusanagi', heroId: 'ghost_samurai', category: 'Katana Blades', subType: 'Light Katana (Teleport)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png', recommendedRoll: 'Speedy (+50% Vel) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'shichiseiken', name: 'Shichiseiken', heroId: 'ghost_samurai', category: 'Katana Blades', subType: 'Heavy Katana (Ground Strike)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Monstrous (400% Crit) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'deaths-stars', name: "Death's Stars", heroId: 'ghost_samurai', category: 'Light Throwing Weapons', subType: 'Light Throwing Shurikens', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3e/Wpn_throwingLight02_lvlLgnd01.png', recommendedRoll: 'Speedy (+50% Vel) + Toxic (Veneno 20%) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Sorcerer (Lightning Staves & Books)
  { id: 'electromancer-staff', name: 'Electromancer Staff', heroId: 'sorcerer', category: 'Lightning Staves', subType: 'Lightning Blast Staff', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_boltStaff02_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Speedy (+50% Vel) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'warlock-staff', name: 'Warlock Staff', heroId: 'sorcerer', category: 'Lightning Staves', subType: 'Lightning Arc Staff', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c1/Wpn_boltStaff01_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Unyielding (+50% Dano) + Comprehend', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'polaris-staff', name: 'Polaris Staff', heroId: 'sorcerer', category: 'Lightning Staves', subType: 'Lightning Nova Staff', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/06/Wpn_boltStaff03_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Speedy (+50% Vel) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'the-bolt-onomicon', name: 'The Bolt-onomicon', heroId: 'sorcerer', category: 'Lightning Magic Weapons', subType: 'Lightning Book', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Wpn_spellBook_lightning_lvlLgnd01.png', recommendedRoll: 'Uber-Chaining (5 saltos) + Blasting (Choque 2.5s) + Comprehend', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'thunderstorms-tesla', name: "'Thunderstorms & You' by Nikola Tesla", heroId: 'sorcerer', category: 'Lightning Magic Weapons', subType: 'Thunderstorm Book', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fe/Wpn_spellBook_thunder_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Blasting (Choque 2.5s) + Comprehend', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Ranger (Bows, Swords & Scrolls)
  { id: 'artemis-bow', name: "Artemis' Bow", heroId: 'ranger', category: 'Bow Weapons', subType: 'Long Bow', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Unyielding (+50% Dano) + Cover', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'true-shot', name: 'True Shot', heroId: 'ranger', category: 'Bow Weapons', subType: 'Regular Bow', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_bow02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'onyx-bow', name: 'Onyx Bow', heroId: 'ranger', category: 'Bow Weapons', subType: 'Short Bow', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/1e/Wpn_bow01_lvl50.png', recommendedRoll: 'Plethora (+5 projéteis) + Unyielding (+50% Dano) + Midas Touch', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'claidheamh-mor', name: 'Claidheamh Mor', heroId: 'ranger', category: 'Sword Weapons', subType: 'Long Sword (Escape Backflip)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f9/Wpn_sword03_lvlLgnd01.png', recommendedRoll: 'Speedy (+50% Vel) + Brilliant (-60% Mana) + Cover', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'healing-scroll', name: 'Forbidden Healing Scroll Legendary', heroId: 'ranger', category: 'Scroll Weapons', subType: 'Scroll Heal', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Aptitude', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'speed-scroll-lgnd', name: 'Forbidden Speed Boost Scroll Legendary', heroId: 'ranger', category: 'Scroll Weapons', subType: 'Scroll Speed', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'snare-scroll-lgnd', name: 'Forbidden Magic Snare Scroll legendary', heroId: 'ranger', category: 'Scroll Weapons', subType: 'Scroll Snare (Restaura Mana)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/8c/Wpn_scroll_magic_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Suspending (Root 6s) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Vampire Hunter (Crossbows & Traps)
  { id: 'twin-executioners', name: 'Twin Executioners', heroId: 'vampire_hunter', category: 'Crossbows', subType: 'Heavy Crossbows', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Uber-Piercing (5 alvos) + Cover', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'blitz-crossbows', name: 'Blitz Crossbows', heroId: 'vampire_hunter', category: 'Crossbows', subType: 'Dual Crossbows', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/Wpn_crossbow02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Cover', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'the-needler', name: 'The Needler', heroId: 'vampire_hunter', category: 'Crossbows', subType: 'Light Crossbows', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_crossbow01_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'apex-crossbows', name: 'Apex Crossbows', heroId: 'vampire_hunter', category: 'Crossbows', subType: 'Seeker Crossbows', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6b/Weapon_seekerCrossbow_005.png', recommendedRoll: 'Não roleta Piercing — evite como arma principal', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'nasal-buster-garlic', name: 'Nasal Buster Garlic Legendary', heroId: 'vampire_hunter', category: 'Hunter Traps', subType: 'Trap Garlic (Stun Nativo)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png', recommendedRoll: "Ergonomic (-60% CD) + Mammoth's (+35% AoE) + Buster Gen", minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'napalm-mines-lgnd', name: 'Napalm Mines Legendary', heroId: 'vampire_hunter', category: 'Hunter Traps', subType: 'Trap Mines', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png', recommendedRoll: 'Unyielding (+50% Dano) + Ergonomic (-60% CD) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'monster-hotel-lgnd', name: 'Monster Hotel Legendary', heroId: 'vampire_hunter', category: 'Hunter Traps', subType: 'Trap Firebombs', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Weapon_firebombs_001.png', recommendedRoll: 'Ergonomic (-60% CD) + Suspending (Root 6s) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Battle Chef (Meat Cleavers, Pans, Pots & Knives)
  { id: 'the-eviscerator', name: 'The Eviscerator', heroId: 'battle_chef', category: 'Meat Cleavers', subType: 'Meat Cleaver', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/Wpn_cleaver02_lvlLgnd01.png', recommendedRoll: 'Sous (7% Comida On-Hit) + Speedy (+50% Vel) + Midas Touch', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'dragon-dicer', name: 'Dragon Dicer', heroId: 'battle_chef', category: 'Meat Cleavers', subType: "Butcher's Knife", rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_cleaver01_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Barrier', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'porkys-revenge', name: "Porky's Revenge", heroId: 'battle_chef', category: 'Meat Cleavers', subType: 'Bacon Booster', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f5/Wpn_cleaver03_lvlLgnd01.png', recommendedRoll: 'Sous (7% Comida On-Hit) + Speedy (+50% Vel) + Brain Trust', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'hot-rod-fryer', name: 'Hot Rod Fryer Legendary', heroId: 'battle_chef', category: 'Frying Pan Weapons', subType: 'Heavy Frying Pan', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e9/Wpn_pan01_lvl50.png', recommendedRoll: 'Devastating (Stun 4s) + Ergonomic (-60% CD) + Barrier', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'frying-pan-lgnd', name: 'Frying Pan Legendary', heroId: 'battle_chef', category: 'Frying Pan Weapons', subType: 'Fast Frying Pan', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b1/Wpn_pan01_lvl30.png', recommendedRoll: 'Unyielding (+50% Dano) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'gordos-pan', name: "Gordo's Pan", heroId: 'battle_chef', category: 'Frying Pan Weapons', subType: 'Frying Pan', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Blastback (250") + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'power-up-master-chef-pot', name: 'Power-Up Master Chef Pot Legendary', heroId: 'battle_chef', category: 'Cooking Items', subType: 'Buff Cooking Pot', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'master-chef-pot', name: 'Master Chef Pot Legendary', heroId: 'battle_chef', category: 'Cooking Items', subType: 'Food Cooking Pot', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/af/Wpn_pot_health_lvl01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Aptitude', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'iron-rain', name: 'Iron Rain', heroId: 'battle_chef', category: 'Light Throwing Weapons', subType: 'Light Throwing Knives', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/82/Wpn_throwingLight01_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Unyielding (+50% Dano) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Pyromancer (Gloves, Orbs, Runes & Staves)
  { id: 'drake-glove', name: 'Drake Glove', heroId: 'pyromancer', category: 'Fire Gloves', subType: 'Flame Fireball Glove', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Unyielding (+50% Dano) + Comprehend', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'dragon-glove', name: 'Dragon Glove', heroId: 'pyromancer', category: 'Fire Gloves', subType: 'Spread Shot Glove', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png', recommendedRoll: 'Plethora (+5 projéteis) + Blazing (50%/5s) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'apophis', name: 'Apophis', heroId: 'pyromancer', category: 'Fire Orbs', subType: 'Flame Meteor Orb', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png', recommendedRoll: 'Devastating (Stun 4s) + Ergonomic (-60% CD) + Aptitude', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'inferno-staff', name: 'Inferno Staff', heroId: 'pyromancer', category: 'Flame Staves', subType: 'Flame Thrower Staff', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7d/Wpn_staffPyro02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Comprehend', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'ignis-impulsio-rune', name: 'Ignis Impulsio Rune', heroId: 'pyromancer', category: 'Fire Runes', subType: 'Flame Pulse Rune', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/84/Wpn_rune03_lvlLgnd01.png', recommendedRoll: "Ergonomic (-60% CD) + Mammoth's (+35% AoE) + Buster Gen", minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'ignis-ictus-rune', name: 'Ignis Ictus Rune', heroId: 'pyromancer', category: 'Fire Runes', subType: 'Flame Dive Rune', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/50/Wpn_rune02_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Blazing (50%/5s) + Aptitude', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'ignis-moirus-rune', name: 'Ignis Moirus Rune', heroId: 'pyromancer', category: 'Fire Runes', subType: 'Flame Wall Rune', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/Wpn_rune01_lvlLgnd01.png', recommendedRoll: 'Blazing (50%/5s) + Brilliant (-60% Mana) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Berserker (Axes, Hammers & Heavy Throwing)
  { id: 'wrath-hammer', name: 'Wrath', heroId: 'berserker', category: 'Hammers', subType: 'Battle Hammer', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png', recommendedRoll: 'Devastating (Stun 4s) + Speedy (+50% Vel) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'stardestroyer', name: 'Stardestroyer', heroId: 'berserker', category: 'Hammers', subType: 'War Mallet', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png', recommendedRoll: 'Devastating (Stun 4s) + Ergonomic (-60% CD) + Barrier', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'roberts-hammer', name: "Robert's Hammer", heroId: 'berserker', category: 'Hammers', subType: 'Heavy Hammer', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_hammer01_lvlLgnd01.png', recommendedRoll: 'Blastback (250") + Ergonomic (-60% CD) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'odins-fist', name: "Odin's Fist", heroId: 'berserker', category: 'Hammers', subType: 'Heavier Hammer', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3c/Wpn_hammer02_lvlLgnd01.png', recommendedRoll: 'Devastating (Stun 4s) + Ergonomic (-60% CD) + Barrier', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'champions-boomerang', name: 'Champions Boomerang Legendary', heroId: 'berserker', category: 'Heavy Throwing Weapons', subType: 'Battlerang', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png', recommendedRoll: 'Freezing (6s) + Trapper (Pull 300") + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'rogue-planet', name: 'Rogue Planet', heroId: 'berserker', category: 'Heavy Throwing Weapons', subType: 'Giant Rock', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Wpn_throwingHeavy_boulder_lvlLgnd01.png', recommendedRoll: 'Devastating (Stun 4s) + Blastback (250") + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'tabarzin', name: 'Tabarzin', heroId: 'berserker', category: 'Axes', subType: 'Hand Axe', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/ad/Wpn_axe01_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Midas Touch', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'olafs-justice', name: "Olaf's Justice", heroId: 'berserker', category: 'Axes', subType: 'Battle Axe', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/db/Wpn_axe02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'war-scythe', name: 'War Scythe', heroId: 'berserker', category: 'Axes', subType: 'Monster Axe', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2b/Wpn_axe03_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },

  // Dragon Knight (Spears & Dragon Charms)
  { id: 'spear-of-the-heavens', name: 'Spear of the Heavens', heroId: 'dragon_knight', category: 'Light Spears', subType: 'Dash Spear', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png', recommendedRoll: 'Speedy (+50% Vel) + Unyielding (+50% Dano) + Barrier', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'gungnir', name: 'Gungnir', heroId: 'dragon_knight', category: 'Light Spears', subType: 'Storm Spear', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png', recommendedRoll: 'Speedy (+50% Vel) + Dire (25% Crit) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'legendary-snare-spear', name: 'Legendary Snare Spear', heroId: 'dragon_knight', category: 'Throwing Spears', subType: 'Snare Spear (Puxão + Stun Nativo)', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b0/Wpn_dragonSpear04_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Brilliant (-60% Mana) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'legendary-strike-spear', name: 'Legendary Strike Spear', heroId: 'dragon_knight', category: 'Throwing Spears', subType: 'Strike Spear', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/87/Wpn_dragonSpear03_lvlLgnd01.png', recommendedRoll: 'Uber-Piercing (5 alvos) + Unyielding (+50% Dano) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'gunnars-atgeir', name: "Gunnar's Atgeir", heroId: 'dragon_knight', category: 'Heavy Spears', subType: 'Halberd', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9c/Wpn_dragonBlade01_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Animal Fury', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'moon-blade', name: 'Moon Blade', heroId: 'dragon_knight', category: 'Heavy Spears', subType: 'Glaive', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_dragonBlade02_lvlLgnd01.png', recommendedRoll: 'Unyielding (+50% Dano) + Speedy (+50% Vel) + Buster Gen', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'tchlokvuu-scale', name: "Tch'lok'vuu Lorx'nar's Scale", heroId: 'dragon_knight', category: 'Dragon Charms', subType: 'Defense Charm', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Stamina', minLevel: 1, maxLevel: 100, modifiers: [] },
  { id: 'snargableth-claw', name: "S'nar'ga'bleth Fler'darg's Claw", heroId: 'dragon_knight', category: 'Dragon Charms', subType: 'Attack Charm', rarity: 'Legendary', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/13/Wpn_dragonArtifact02_lvlLgnd01.png', recommendedRoll: 'Ergonomic (-60% CD) + Brilliant (-60% Mana) + Aptitude', minLevel: 1, maxLevel: 100, modifiers: [] },
];
