import type { HeroId } from './heroes';

export interface RecommendedWeaponSlot {
  name: string;
  mods: string;
  imageUrl: string;
}

export interface HeroMetaCombo {
  weaponLoadout: RecommendedWeaponSlot[];
  bestPetId: string;
  petReason: string;
  bestQuickSlots: [string, string, string];
  powerUpReason: string;
  rotationTip: string;
}

export interface TeamComposition {
  id: string;
  name: string;
  mode: string;
  heroes: [HeroId, HeroId, HeroId, HeroId];
  description: string;
  busterRotation: string;
  recommendedPowerUps: string;
  recommendedPets: string;
}

export const HERO_META_COMBOS: Record<HeroId, HeroMetaCombo> = {
  berserker: {
    weaponLoadout: [
      {
        name: 'Battle Hammer (Slot 1)',
        mods: 'Devastating (Stun) + Swift + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_hammer01_lvlLgnd01.png',
      },
      {
        name: 'Battle Hammer Secundário (Slot 2)',
        mods: 'Unyielding + Dire + Barrier',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3c/Wpn_hammer02_lvlLgnd01.png',
      },
      {
        name: 'Heavy Throwing / Boomerang (Slot 3)',
        mods: 'Blastback (Controle de Horda) + Stamina',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Wpn_throwingHeavy_boulder_lvlLgnd01.png',
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) automaticamente no meio da horda para manter Berserk (12s imortal >10% HP) quase 100% ativo. Alternativa: War Rhino.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
    powerUpReason: 'Health Bomb salva após o fim dos 12s de Berserk; Buster Keg mantém fúria constante.',
    rotationTip: 'Ative Berserk (12s invulnerável abaixo de 10% HP) → esmague com Battle Hammers → use Boomerang para empurrar.',
  },
  ranger: {
    weaponLoadout: [
      {
        name: "Artemis' Bow (Long Bow)",
        mods: 'Uber-Piercing + Multi + Dire',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Wpn_bow01_lvlLgnd01.png',
      },
      {
        name: 'Legendary Healing Scroll',
        mods: 'Ergonomic (60% Cooldown) + Brilliant',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
      },
      {
        name: 'Legendary Speed Scroll',
        mods: 'Ergonomic + Aptitude',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
      },
    ],
    bestPetId: 'war-rhino',
    petReason: '1.100 HP e 50% redução Melee — segura o aggro corpo a corpo protegendo o Ranger (HP baixo) para atirar livremente.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'mana-booster'],
    powerUpReason: 'Mana Booster (+20%) garante spam contínuo de Healing & Speed Scrolls.',
    rotationTip: 'Mire as 3 ondas do Arrowstorm em leque para limpar corredores e use Scrolls nos aliados melee.',
  },
  sorcerer: {
    weaponLoadout: [
      {
        name: 'Polaris Staff (Nova Staff)',
        mods: 'Uber-Chaining + Blasting + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/06/Wpn_boltStaff03_lvlLgnd01.png',
      },
      {
        name: 'Electromancer Staff (Blast Staff)',
        mods: 'Ergonomic + Brilliant + Comprehend',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c1/Wpn_boltStaff01_lvlLgnd01.png',
      },
      {
        name: 'Legendary Healing Scroll',
        mods: 'Clockwork + Magic Power escalam a cura',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Segura inimigos longe do Sorcerer frágil com Slow/Knockback; use Night Wolf em Ultimate Rampage para spammar Volt Shield.',
    bestQuickSlots: ['health-bomb', 'buster-potion', 'mana-booster'],
    powerUpReason: 'Buster Potion garante Volt Shield imediato em salas de mini-chefes.',
    rotationTip: 'Ative Volt Shield e encoste nos aliados Berserker/Dragon Knight para atordoar quem os cercar.',
  },
  battle_chef: {
    weaponLoadout: [
      {
        name: "Porky's Revenge / Eviscerator",
        mods: 'Epicure + Unyielding + Midas Touch',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/Wpn_cleaver02_lvlLgnd01.png',
      },
      {
        name: 'Frying Pan (Vintage / Lendária)',
        mods: 'Devastating (Stun) + Barrier',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png',
      },
      {
        name: 'Cooking Pot — Brown & Red Stew',
        mods: '+25% Defesa (Steam 1.0) & Berserk em área',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/eb/Party_defense.webp',
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) para spammar Meateors e curar todo o time em andares No Regen.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
    powerUpReason: 'Brown Stew (+25% Steam 1.0) + Party Power-Ups levam o time ao Defense Cap (75%).',
    rotationTip: 'Mantenha Brown Stew ativo em andares com Swift Attacks e use Meateors para curar em No Regen.',
  },
  vampire_hunter: {
    weaponLoadout: [
      {
        name: 'Apex Crossbows (Seeker)',
        mods: 'Multi + Uber-Piercing + Cover',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/Wpn_crossbow02_lvlLgnd01.png',
      },
      {
        name: 'Blitz Crossbows (Repeating)',
        mods: 'Swift + Dire + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/99/Blitz-Crossbows.webp',
      },
      {
        name: 'Twin Executioners / Hunter Traps',
        mods: 'Trap Power (+25% Steam 1.0) + Ergonomic',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Bloqueia e empurra hordas (Charge + Knockback) mantendo inimigos sobre suas Hunter Traps e Garlic Nukes.',
    bestQuickSlots: ['health-bomb', 'attack-speed-up', 'move-speed-up'],
    powerUpReason: 'Move Speed-Up (+50%) facilita desviar de Poison Gas e Dangerous Deaths.',
    rotationTip: 'Plante Garlic Nukes em anel ao redor do time quando hordas ou mini-chefes fecharem o cerco.',
  },
  ghost_samurai: {
    weaponLoadout: [
      {
        name: 'Muramasa (AoE Katana)',
        mods: 'Swift + Dire + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
      },
      {
        name: 'Kusanagi (Teleport Katana)',
        mods: 'Unyielding + Stamina + Midas Touch',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
      },
      {
        name: 'Light Throwing (Puller)',
        mods: 'Snarer/Trapper para agrupar inimigos',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/82/Wpn_throwingLight01_lvlLgnd01.png',
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Acompanha a mobilidade da Teleport Katana coletando estrelas de Buster para manter os 3 clones da Iron Legion ativos.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Attack Power-Up (+100%) multiplica o burst da Katana e dos clones.',
    rotationTip: 'Invoque Iron Legion (3 clones por 30s) antes de teleportar com Kusanagi no meio dos inimigos.',
  },
  pyromancer: {
    weaponLoadout: [
      {
        name: 'Drake Glove (Giant Fire Blob)',
        mods: 'Blazing (15% Burn) + Mammoth AoE + Comprehend',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
      },
      {
        name: 'Meteor Orb (Fire Orb)',
        mods: 'Ergonomic (60% Cooldown) + Brilliant',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
      },
      {
        name: 'Legendary Flame Staff',
        mods: 'Unyielding + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3a/Wpn_staffPyro01_lvlLgnd01.png',
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Segura inimigos agrupados dentro das áreas de fogo e Meteor Orb protegendo o Pyromancer; alternativa: Flame Dragon.',
    bestQuickSlots: ['health-bomb', 'mana-booster', 'buster-potion'],
    powerUpReason: 'Mana Booster sustenta Fire Gloves e Meteor Orb sem secar a mana.',
    rotationTip: 'Use Flame Vortex para puxar todos os inimigos ao centro e finalize com Meteor Orb.',
  },
  dragon_knight: {
    weaponLoadout: [
      {
        name: 'Heavy Dragon Spear (Poleaxe)',
        mods: 'Unyielding + Devastating (Stun) + Animal Fury',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
      },
      {
        name: 'Light Dragon Spear (Dash)',
        mods: 'Swift + Stamina + Buster Gen',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png',
      },
      {
        name: 'Legendary Dragon Charm',
        mods: 'Buffs de Ataque, Defesa e Velocidade em área',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
      },
    ],
    bestPetId: 'vorpal-bunny',
    petReason: 'Animal Fury na lança escala massivamente o dano do pet e dos Dragon Hatchlings.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'attack-power-up'],
    powerUpReason: 'Dragon Charms + Party Power-Ups criam o maior pico de DPS em grupo do jogo.',
    rotationTip: 'Ative Dragon Hatchlings (4 dragões por 30s) + Dragon Charms antes de iniciar o chefe.',
  },
};

export const TEAM_COMPOSITIONS: TeamComposition[] = [
  {
    id: 'ultimate-rampage-push',
    name: 'Ultimate Rampage Push (Andar 25+ / Troféu 26)',
    mode: 'Ultimate Rampage',
    heroes: ['berserker', 'battle_chef', 'sorcerer', 'ranger'],
    description:
      'A composição mais estável para vencer o Andar 25 e alcançar o Andar 26: controle de área com Battle Hammers, cura infinita do Chef, proteção elétrica do Sorcerer e DPS/Scrolls do Ranger.',
    busterRotation: '1º Volt Shield (Sorcerer) → 2º Berserk (Berserker) → 3º Meateors (Chef) → 4º Arrowstorm (Ranger).',
    recommendedPowerUps: 'Royal Item Box (Party Power-Ups) + Health Bombs + Brown Stew (+25% Defesa Steam 1.0).',
    recommendedPets: '2x War Rhino (linha de frente) + 2x Night Wolf (coleta de estrelas de Buster).',
  },
  {
    id: 'speed-farm-grindhouse',
    name: 'Speed Farm Moedas & XP (Campanha / Grindhouse)',
    mode: 'Speed Farm',
    heroes: ['ghost_samurai', 'dragon_knight', 'pyromancer', 'ranger'],
    description:
      'Focada em limpar salas em segundos com alta mobilidade (Teleport Katana, Dash Spear, Flame Vortex) e bônus de Midas Touch (+25% ouro) + Brain Trust (+25% XP).',
    busterRotation: 'Iron Legion + Dragon Hatchlings simultâneos nos chefes; Flame Vortex para agrupar hordas.',
    recommendedPowerUps: 'Midas Touch (+25% Ouro) + Brain Trust (+25% XP) + Move Speed-Up + Attack Power-Up.',
    recommendedPets: 'Night Wolf + Red Dragon para limpar rápido sem parar para coletar.',
  },
  {
    id: 'boss-melt-anti-switch',
    name: 'Boss Melt & Anti-Kill-Switch',
    mode: 'Anti-Kill-Switch',
    heroes: ['vampire_hunter', 'sorcerer', 'dragon_knight', 'battle_chef'],
    description:
      'Cobre os 3 tipos de dano (Melee, Shooting, Magic) para neutralizar Iron Armor, Quick Reflexes e Arcane Resistance simultaneamente.',
    busterRotation: 'Garlic Nukes para atordoar o chefe → Dragon Hatchlings + Dragon Charms para derreter o HP.',
    recommendedPowerUps: 'Party Attack Power-Up + Buster Keg + Health Bombs.',
    recommendedPets: 'Vorpal Bunny (burst em chefes) + War Rhino.',
  },
  {
    id: 'economic-starter',
    name: 'Progressão Econômica (Rookie → Champion)',
    mode: 'Campanha',
    heroes: ['berserker', 'battle_chef', 'sorcerer', 'vampire_hunter'],
    description:
      'Ideal para quem está subindo do Nível 1 ao 100 economizando Gems e Coins antes da Ascensão.',
    busterRotation: 'Berserk + Meateors garantem que ninguém morra mesmo sem itens lendários.',
    recommendedPowerUps: 'Health Bombs + Food Pots do Battle Chef.',
    recommendedPets: 'War Rhino (1.250 Gems Steam) como primeiro investimento.',
  },
];
