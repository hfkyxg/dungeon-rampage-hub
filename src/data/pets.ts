export interface PetDefinition {
  id: string;
  name: string;
  type: string;
  imageUrl: string;
  powerStars: number;
  defenseStars: number;
  speedStars: number;
  shopPrice: string;
  isLimited: boolean;
  ability: string;
  bestForHeroes: string[];
}

export const PET_MECHANICS = {
  reviveSeconds: 60,
  equipRule: 'Compra única; pode ser equipado em qualquer herói (um por vez via Storage).',
} as const;

export const PETS: PetDefinition[] = [
  {
    id: 'war-rhino',
    name: 'War Rhino',
    type: 'Melee Tanker',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/32/DR-WarRhino-0.webp',
    powerStars: 3,
    defenseStars: 5,
    speedStars: 1,
    shopPrice: '1.250 Gems (Steam) / 60 (Clássico)',
    isLimited: false,
    ability: '1.100 HP, 50% redução Melee. Investida (Charge 5 hits com Slow) e cabeçada com Knockback.',
    bestForHeroes: ['Ranger', 'Sorcerer', 'Vampire Hunter', 'Pyromancer'],
  },
  {
    id: 'red-dragon',
    name: 'Flame Dragon (Red Dragon)',
    type: 'Ranged DPS',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/77/DR-RedDragon-0.webp',
    powerStars: 2,
    defenseStars: 5,
    speedStars: 5,
    shopPrice: '1.750 Gems (Steam) / 75 (Clássico)',
    isLimited: false,
    ability: 'Dispara rajadas de fogo à distância enquanto voa livremente.',
    bestForHeroes: ['Pyromancer', 'Dragon Knight'],
  },
  {
    id: 'night-wolf',
    name: 'Night Wolf',
    type: 'Melee / Coleta',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fc/DR-NightWolf.webp',
    powerStars: 3,
    defenseStars: 2,
    speedStars: 4,
    shopPrice: '68 Gems',
    isLimited: false,
    ability: 'Lobo ágil que coleta automaticamente Star Items (pontos de Buster) no chão.',
    bestForHeroes: ['Berserker', 'Battle Chef', 'Ghost Samurai', 'Sorcerer'],
  },
  {
    id: 'vorpal-bunny',
    name: 'Vorpal Bunny',
    type: 'Melee Burst',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/DR_VORPBUN_1-0.webp',
    powerStars: 5,
    defenseStars: 5,
    speedStars: 1,
    shopPrice: '100 Gems',
    isLimited: false,
    ability: 'Calmo até ser cercado; dano massivo de mordida crítica.',
    bestForHeroes: ['Dragon Knight', 'Berserker', 'Battle Chef'],
  },
  {
    id: 'shadow-wolf',
    name: 'Shadow Wolf',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/DR-ShadowWolf.webp',
    powerStars: 4,
    defenseStars: 3,
    speedStars: 5,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante sombria do Night Wolf.',
    bestForHeroes: ['Ghost Samurai', 'Berserker'],
  },
  {
    id: 'dark-dragon',
    name: 'Dark Dragon',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/71/DR-ClassicDarkDragon.webp',
    powerStars: 5,
    defenseStars: 4,
    speedStars: 4,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante abissal rara do Flame Dragon.',
    bestForHeroes: ['Dragon Knight', 'Pyromancer'],
  },
  {
    id: 'venom-dragon',
    name: 'Venom Dragon',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e1/Venom_dragon1.webp',
    powerStars: 5,
    defenseStars: 3,
    speedStars: 4,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante venenosa do Flame Dragon.',
    bestForHeroes: ['Vampire Hunter', 'Pyromancer'],
  },
];
