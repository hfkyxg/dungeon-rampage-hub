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
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/f/f4/DR-ImprovedWarRhino.png/revision/latest/scale-to-width-down/200',
    powerStars: 3,
    defenseStars: 5,
    speedStars: 1,
    shopPrice: '60 Gems (ou 1.250 Steam)',
    isLimited: false,
    ability: '1.100 HP, 50% redução Melee. Investida (Charge 5 hits com Slow) e cabeçada com Knockback.',
  },
  {
    id: 'red-dragon',
    name: 'Red Dragon',
    type: 'Ranged DPS',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/9/9d/DR-ImprovedRedDragon.png/revision/latest/scale-to-width-down/200',
    powerStars: 2,
    defenseStars: 5,
    speedStars: 5,
    shopPrice: '75 Gems',
    isLimited: false,
    ability: 'Dispara rajadas de fogo à distância enquanto voa livremente.',
  },
  {
    id: 'night-wolf',
    name: 'Night Wolf',
    type: 'Melee / Coleta',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/6/6b/DR-ImprovedNightWolf.png/revision/latest/scale-to-width-down/200',
    powerStars: 3,
    defenseStars: 2,
    speedStars: 4,
    shopPrice: '68 Gems',
    isLimited: false,
    ability: 'Lobo ágil que coleta automaticamente Star Items (pontos de Buster) no chão.',
  },
  {
    id: 'vorpal-bunny',
    name: 'Vorpal Bunny',
    type: 'Melee Burst',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/b/b6/DR_VORPBUN_1.png/revision/latest/scale-to-width-down/200',
    powerStars: 5,
    defenseStars: 5,
    speedStars: 1,
    shopPrice: '100 Gems',
    isLimited: false,
    ability: 'Calmo até ser cercado; dano massivo de mordida crítica.',
  },
  {
    id: 'shadow-wolf',
    name: 'Shadow Wolf',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/6/6b/DR-ImprovedNightWolf.png/revision/latest/scale-to-width-down/200',
    powerStars: 4,
    defenseStars: 3,
    speedStars: 5,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante sombria do Night Wolf.',
  },
  {
    id: 'dark-dragon',
    name: 'Dark Dragon',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/9/9d/DR-ImprovedRedDragon.png/revision/latest/scale-to-width-down/200',
    powerStars: 5,
    defenseStars: 4,
    speedStars: 4,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante abissal rara do Red Dragon.',
  },
  {
    id: 'venom-dragon',
    name: 'Venom Dragon',
    type: 'Edição Limitada',
    imageUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/9/9d/DR-ImprovedRedDragon.png/revision/latest/scale-to-width-down/200',
    powerStars: 5,
    defenseStars: 3,
    speedStars: 4,
    shopPrice: 'Evento / Limitado',
    isLimited: true,
    ability: 'Variante venenosa do Red Dragon.',
  },
];
