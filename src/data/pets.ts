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
    shopPrice: '1.250 Gems (Steam)',
    isLimited: false,
    ability: '1.100 HP, 50% redução Melee. Forte Knockback e investida (Charge) que atravessa grupos de inimigos aplicando Slow.',
    bestForHeroes: ['Ranger', 'Sorcerer', 'Vampire Hunter', 'Pyromancer'],
  },
  {
    id: 'red-dragon',
    name: 'Flame Dragon (Red Dragon)',
    type: 'Ranged DPS',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/77/DR-RedDragon-0.webp',
    powerStars: 4,
    defenseStars: 3,
    speedStars: 2,
    shopPrice: '1.750 Gems (Steam)',
    isLimited: false,
    ability: 'Pet resistente de longo alcance. Dispara rajadas de chamas nos inimigos enquanto voa.',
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
    shopPrice: '750 Gems (Steam)',
    isLimited: false,
    ability: 'Lobo ágil e leal que coleta automaticamente Star Items (pontos de Buster) por onde passa.',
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
    shopPrice: 'Restrito / Edição Especial',
    isLimited: true,
    ability: 'Normalmente calmo, mas extremamente perigoso quando cercado; dano massivo de mordida crítica.',
    bestForHeroes: ['Dragon Knight', 'Berserker', 'Battle Chef'],
  },
  {
    id: 'furball-destroyer',
    name: 'Furball The Destroyer',
    type: 'Edição Limitada Rara',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a2/DR_FURBALL_1.webp',
    powerStars: 5,
    defenseStars: 5,
    speedStars: 1,
    shopPrice: 'Restrito / Edição Limitada',
    isLimited: true,
    ability: 'Variante rara do Vorpal Bunny: mais fofo que um coelho comum e igualmente letal quando cercado.',
    bestForHeroes: ['Dragon Knight', 'Berserker', 'Battle Chef'],
  },
  {
    id: 'shadow-wolf',
    name: 'Shadow Wolf',
    type: 'Edição Limitada (Kickstarter / 1.0)',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/DR-ShadowWolf.webp',
    powerStars: 3,
    defenseStars: 2,
    speedStars: 4,
    shopPrice: 'Kickstarter / 1.0',
    isLimited: true,
    ability: 'Variante sombria do Night Wolf; ataca com teleporte sombrio (shadow-shifting).',
    bestForHeroes: ['Ghost Samurai', 'Berserker'],
  },
  {
    id: 'dark-dragon',
    name: 'Dark Dragon',
    type: 'Edição Limitada Rara',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/71/DR-ClassicDarkDragon.webp',
    powerStars: 3,
    defenseStars: 2,
    speedStars: 4,
    shopPrice: 'Edição Limitada (100 unid. Clássico)',
    isLimited: true,
    ability: 'Variante abissal do Flame Dragon; dispara raios sombrios que encadeiam (chain) entre vários inimigos.',
    bestForHeroes: ['Dragon Knight', 'Sorcerer', 'Pyromancer'],
  },
  {
    id: 'venom-dragon',
    name: 'Venom Dragon',
    type: 'Edição Limitada (Kickstarter / 1.0)',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e1/Venom_dragon1.webp',
    powerStars: 4,
    defenseStars: 3,
    speedStars: 2,
    shopPrice: 'Kickstarter / 1.0',
    isLimited: true,
    ability: 'Variante venenosa do Flame Dragon; dispara rajadas de veneno que aplicam dano contínuo nos inimigos.',
    bestForHeroes: ['Vampire Hunter', 'Pyromancer'],
  },
];
