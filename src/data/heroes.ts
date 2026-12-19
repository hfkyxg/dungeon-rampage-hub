export type HeroId =
  | 'berserker'
  | 'ranger'
  | 'sorcerer'
  | 'battle_chef'
  | 'vampire_hunter'
  | 'ghost_samurai'
  | 'pyromancer'
  | 'dragon_knight';

export type DamageType = 'Melee' | 'Shooting' | 'Magic';

export interface TrainableStat {
  statName: string;
  maxPoints: 75;
  perPointEffect: string;
}

export interface MetaBuild {
  name: string;
  mode: 'Ultimate Rampage' | 'Campaign' | 'Support';
  allocation: Record<string, number>;
  notes?: string;
}

export interface HeroDefinition {
  id: HeroId;
  name: string;
  role: string;
  recruitCost: string;
  damageTypes: DamageType[];
  weaponCategories: string[];
  dungeonBuster: {
    name: string;
    durationSeconds?: number;
    description: string;
  };
  trainableStats: TrainableStat[];
  metaBuilds: MetaBuild[];
  skins: string[];
}

export const PROGRESSION_RULES = {
  maxHeroLevel: 100,
  totalHeroes: 8,
  maxAccountLevel: 800,
  pointsPerLevel: 2,
  maxTrainingPoints: 200,
  maxPointsPerStat: 75,
  retrainCostGems: 20,
  defenseCapSteam: 75,
  defenseCapClassic: 50,
} as const;

export const HEROES: HeroDefinition[] = [
  {
    id: 'berserker',
    name: 'Berserker',
    role: 'Frontline Bruiser & Zone Control',
    recruitCost: 'Inicial / Gratuito (ou Moedas na Taverna)',
    damageTypes: ['Melee'],
    weaponCategories: ['Axes', 'Hammers', 'Heavy Throwing Weapons'],
    dungeonBuster: {
      name: 'Berserk',
      durationSeconds: 12,
      description:
        'Entra em fúria por 12 segundos, aplicando o buff Awesomer a si mesmo e aliados próximos (aumenta dano e velocidade de ataque; durante o efeito, a vida não pode cair abaixo de 10% do HP máximo).',
    },
    trainableStats: [
      {
        statName: 'Melee Power',
        maxPoints: 75,
        perPointEffect: '+3 de poder base por ponto (não afeta impacto no chão de Battle Hammers/Monster Axes)',
      },
      {
        statName: 'Fury',
        maxPoints: 75,
        perPointEffect: 'Aumenta velocidade de ataque e concede até +45 HP regen no máximo (75/75)',
      },
      {
        statName: 'Max Health',
        maxPoints: 75,
        perPointEffect: '+5 HP por ponto',
      },
      {
        statName: 'Ultimate Defense',
        maxPoints: 75,
        perPointEffect: '+0.66% redução de dano (Melee, Shooting e Magic) por ponto',
      },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage (Zone Control)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, Fury: 75, 'Max Health': 75, 'Ultimate Defense': 50 },
        notes: '2 Battle Hammers + Boomerang CC. Alternativa: Fury 50/75 e Ultimate Defense 75/75.',
      },
      {
        name: 'Campanha / Speed Farm',
        mode: 'Campaign',
        allocation: { 'Melee Power': 50, Fury: 75, 'Max Health': 75, 'Ultimate Defense': 0 },
      },
    ],
    skins: [
      'Highland Berserker',
      'Bravescar Berserker',
      'Iron Lion',
      'Amazon Berserker',
      'Chieftain Berserker',
      'The Great Khan',
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    role: 'Ranged DPS & Scroll Support',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Shooting', 'Melee'],
    weaponCategories: ['Bow Weapons (Long, Regular, Short)', 'Sword Weapons', 'Scroll Weapons'],
    dungeonBuster: {
      name: 'Arrowstorm',
      description:
        'Dispara 3 ondas de flechas perfurantes em cone amplo; cada onda pode ser mirada separadamente.',
    },
    trainableStats: [
      { statName: 'Shooting Power', maxPoints: 75, perPointEffect: '+3 dano base de disparo por ponto' },
      { statName: 'Shooting Speed', maxPoints: 75, perPointEffect: '+1% velocidade de disparo por ponto' },
      { statName: 'Movement Speed', maxPoints: 75, perPointEffect: '+1% velocidade de movimento por ponto' },
      {
        statName: 'Max Mana',
        maxPoints: 75,
        perPointEffect: '+1 mana por ponto (crucial para Healing Scrolls e Speed Scrolls)',
      },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage Support/DPS',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 75, 'Shooting Speed': 75, 'Movement Speed': 0, 'Max Mana': 50 },
        notes: 'Variante: Movement Speed 25/75 e Max Mana 25/75.',
      },
    ],
    skins: ['Flying Arrow', "Lil' Red", 'Sleigh-er'],
  },
  {
    id: 'sorcerer',
    name: 'Sorcerer',
    role: 'Arcane AoE & Utility Support',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Magic'],
    weaponCategories: ['Lightning Staves (Blast, Arc, Nova)', 'Lightning Magic Weapons', 'Scroll Weapons'],
    dungeonBuster: {
      name: 'Volt Shield',
      description:
        'Invoca 4 esferas elétricas ao redor do Sorcerer que eletrocutam e atordoam inimigos próximos, permitindo encostar nos aliados corpo a corpo para protegê-los.',
    },
    trainableStats: [
      {
        statName: 'Magic Power',
        maxPoints: 75,
        perPointEffect: '+3 dano mágico por ponto (também aumenta a cura de Scrolls)',
      },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: 'Regeneração acelerada de mana' },
      {
        statName: 'Clockwork',
        maxPoints: 75,
        perPointEffect: 'Redução de recarga (Steam) / Magic Defense (Clássico)',
      },
      { statName: 'Max Mana', maxPoints: 75, perPointEffect: '+1 mana por ponto' },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage Default',
        mode: 'Ultimate Rampage',
        allocation: { 'Magic Power': 75, 'Mana Regen': 50, Clockwork: 75, 'Max Mana': 0 },
      },
      {
        name: 'Full Support (2 Scrolls)',
        mode: 'Support',
        allocation: { 'Magic Power': 50, 'Mana Regen': 75, Clockwork: 75, 'Max Mana': 0 },
      },
    ],
    skins: ['Dark Mage (DLC Steam App ID 4444110)'],
  },
  {
    id: 'battle_chef',
    name: 'Battle Chef',
    role: 'Melee Sustain & Party Buffer',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Melee', 'Shooting'],
    weaponCategories: [
      'Meat Cleavers (Light, Normal, Heavy)',
      'Frying Pan Weapons (Normal, Fast, Heavy)',
      'Cooking Items (Food Pot, Buff Pot, Poison Pot)',
      'Light Throwing Weapons',
    ],
    dungeonBuster: {
      name: 'Meateors',
      description:
        'Faz chover vacas e meteoros de carne do céu que esmagam inimigos e geram Hambúrgueres de cura para todo o time.',
    },
    trainableStats: [
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+3 dano base por ponto' },
      { statName: 'Cooking', maxPoints: 75, perPointEffect: 'Melhora qualidade e frequência da comida/buffs' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP por ponto' },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: 'Regeneração acelerada de mana para panelas' },
    ],
    metaBuilds: [
      {
        name: 'Party Sustain & Stew Buffer',
        mode: 'Support',
        allocation: { 'Melee Power': 50, Cooking: 75, 'Max Health': 75, 'Mana Regen': 0 },
      },
    ],
    skins: ['Tetsujin Chef', 'Biker Chef'],
  },
  {
    id: 'vampire_hunter',
    name: 'Vampire Hunter',
    role: 'Tactical Ranged & Trap Control',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Shooting', 'Melee'],
    weaponCategories: [
      'Crossbows (Dual, Repeating, Heavy, Seeker)',
      'Hunter Traps (Minas e Bombas de Alho)',
      'Sword Weapons',
      'Light Throwing Weapons',
    ],
    dungeonBuster: {
      name: 'Garlic Nukes',
      description:
        'Espalha 6 minas explosivas de alho ao redor da heroína formando um anel defensivo que explode e atordoa chefes e hordas.',
    },
    trainableStats: [
      { statName: 'Shooting Power', maxPoints: 75, perPointEffect: '+3 dano de disparo por ponto' },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: 'Regeneração acelerada de mana para armadilhas' },
      { statName: 'Shooting Defense', maxPoints: 75, perPointEffect: 'Redução de dano de projéteis' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP por ponto' },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 50, 'Mana Regen': 75, 'Max Health': 75, 'Shooting Defense': 0 },
        notes: 'Defesa de projéteis suprida pelo modificador Cover ou Brown Stew do Battle Chef.',
      },
    ],
    skins: ['Leaping Tiger'],
  },
  {
    id: 'ghost_samurai',
    name: 'Ghost Samurai',
    role: 'High-Mobility Melee Assassin',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Melee', 'Shooting'],
    weaponCategories: ['Katana Blades (Teleport, AoE, Ground Strike)', 'Sword Weapons', 'Light Throwing Weapons'],
    dungeonBuster: {
      name: 'Iron Legion',
      durationSeconds: 30,
      description:
        'Invoca 3 Clones de Armadura que lutam ao seu lado por 30 segundos (em versões clássicas, Iron Legion pertencia ao Ghost Samurai).',
    },
    trainableStats: [
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+3 dano corpo a corpo por ponto' },
      { statName: 'Spirit Energy', maxPoints: 75, perPointEffect: 'Velocidade de ataque + regeneração de mana' },
      { statName: 'Movement Speed', maxPoints: 75, perPointEffect: '+1% velocidade de movimento por ponto' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP por ponto' },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 50, 'Spirit Energy': 75, 'Max Health': 75, 'Movement Speed': 0 },
      },
    ],
    skins: ['Inferno Samurai', 'Zombie Samurai', 'Ronin Samurai'],
  },
  {
    id: 'pyromancer',
    name: 'Pyromancer',
    role: 'Fire DoT & Burst Caster',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Magic'],
    weaponCategories: [
      'Flame Staves',
      'Fire Gloves (Giant Fire Blob, Spread Shot)',
      'Fire Runes',
      'Fire Orbs (ex: Meteor Orb)',
    ],
    dungeonBuster: {
      name: 'Flame Vortex',
      description:
        'Consome o Pyromancer em uma forma demoníaca de fogo que puxa inimigos para o centro, explode e derruba meteoros sobre eles.',
    },
    trainableStats: [
      { statName: 'Burning Damage', maxPoints: 75, perPointEffect: '+3 dano contínuo por ponto' },
      { statName: 'Fire Burst Damage', maxPoints: 75, perPointEffect: '+3 dano de explosão por ponto' },
      { statName: 'Mana Upgrade', maxPoints: 75, perPointEffect: 'Aumenta reserva e eficiência de mana' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+2 HP por ponto' },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage Burn',
        mode: 'Ultimate Rampage',
        allocation: { 'Burning Damage': 75, 'Fire Burst Damage': 0, 'Mana Upgrade': 50, 'Max Health': 75 },
      },
    ],
    skins: ['Hellspawn Pyro'],
  },
  {
    id: 'dragon_knight',
    name: 'Dragon Knight',
    role: 'Spear Bruiser & Team Aura',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Melee', 'Shooting'],
    weaponCategories: [
      'Light Spears (Dash Spear)',
      'Heavy Spears (Poleaxes / Snare Spear)',
      'Throwing Spears',
      'Dragon Charms (Buffs de Ataque, Defesa e Velocidade em área)',
    ],
    dungeonBuster: {
      name: 'Dragon Hatchlings',
      durationSeconds: 30,
      description: 'Invoca 4 dragões elementais filhotes que atacam inimigos ao seu lado por 30 segundos.',
    },
    trainableStats: [
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+4 dano corpo a corpo por ponto' },
      { statName: 'Super Speed', maxPoints: 75, perPointEffect: 'Velocidade de movimento e ataque' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: 'Aumenta vida máxima' },
      { statName: 'Max Mana', maxPoints: 75, perPointEffect: '+1 mana por ponto' },
    ],
    metaBuilds: [
      {
        name: 'Ultimate Rampage',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 75, 'Super Speed': 75, 'Max Health': 50, 'Max Mana': 0 },
        notes: 'Variante: Super Speed 50/75 e Max Health 75/75.',
      },
    ],
    skins: ['Fallen Valkyrie'],
  },
];

export function calculateTrainingTotal(allocation: Record<string, number>): number {
  return Object.values(allocation).reduce((sum, val) => sum + Math.max(0, Math.min(75, val)), 0);
}

export interface DefenseCapResult {
  rawTotal: number;
  effectiveDefense: number;
  cap: number;
  isOvercapped: boolean;
  wastedPercent: number;
}

export function calculateDefenseCap(params: {
  mode: 'steam' | 'classic';
  trainingDefensePoints: number;
  hasLegendaryDefenseMod: boolean;
  hasChefBrownStew: boolean;
  hasDefensePotion: boolean;
}): DefenseCapResult {
  const cap = params.mode === 'steam' ? PROGRESSION_RULES.defenseCapSteam : PROGRESSION_RULES.defenseCapClassic;
  const fromTraining = Math.max(0, Math.min(75, params.trainingDefensePoints)) * 0.66;
  const fromLegendary = params.hasLegendaryDefenseMod ? (params.mode === 'steam' ? 25 : 50) : 0;
  const fromStew = params.hasChefBrownStew ? 50 : 0;
  const fromPotion = params.hasDefensePotion ? 25 : 0;

  const rawTotal = Number((fromTraining + fromLegendary + fromStew + fromPotion).toFixed(1));
  const effectiveDefense = Math.min(cap, rawTotal);
  const wastedPercent = Number(Math.max(0, rawTotal - cap).toFixed(1));

  return {
    rawTotal,
    effectiveDefense,
    cap,
    isOvercapped: rawTotal > cap,
    wastedPercent,
  };
}
