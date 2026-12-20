import type { HeroId } from './heroes';

export interface ModBadge {
  label: string;
  isLegendary?: boolean;
  iconUrl: string;
}

export interface RecommendedWeaponSlot {
  slotLabel: string;
  name: string;
  imageUrl: string;
  whyUse: string;
  modBadges: ModBadge[];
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

const MOD_ICONS = {
  damage: 'https://static.wikitide.net/dungeonrampagewiki/d/d1/Damage_Modifier.png',
  critChance: 'https://static.wikitide.net/dungeonrampagewiki/5/53/Crit-Chance_Modifier.png',
  critDamage: 'https://static.wikitide.net/dungeonrampagewiki/e/e6/Crit-Damage_Modifier.png',
  attackSpeed: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/AttackSpeed_Modifier.png',
  cooldown: 'https://static.wikitide.net/dungeonrampagewiki/c/ca/Cooldown-Reduction_Modifier.png',
  manaCost: 'https://static.wikitide.net/dungeonrampagewiki/b/be/Mana-Cost_Modifier.png',
  aoe: 'https://static.wikitide.net/dungeonrampagewiki/8/87/CollisionSize_Modifier.png',
  piercing: 'https://static.wikitide.net/dungeonrampagewiki/4/40/Piercing_Modifier.png',
  chain: 'https://static.wikitide.net/dungeonrampagewiki/a/a9/Chain_Modifier.png',
  stun: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Stun_Modifier.png',
  burning: 'https://static.wikitide.net/dungeonrampagewiki/b/b7/Burning_Modifier.png',
  shock: 'https://static.wikitide.net/dungeonrampagewiki/f/f6/Shock_Modifier.png',
  knockback: 'https://static.wikitide.net/dungeonrampagewiki/a/a7/Knockback_Modifier.png',
  pull: 'https://static.wikitide.net/dungeonrampagewiki/3/30/Pull_Modifier.png',
  food: 'https://static.wikitide.net/dungeonrampagewiki/f/fc/SpawnFood_Modifier.png',
  // Legendary
  busterGen: 'https://static.wikitide.net/dungeonrampagewiki/6/66/Buster_Generator_Legendary_Modifier.png',
  midas: 'https://static.wikitide.net/dungeonrampagewiki/5/5b/Midas_Touch_Legendary_Modifier.png',
  barrier: 'https://static.wikitide.net/dungeonrampagewiki/6/61/Barrier_Legendary_Modifier.png',
  cover: 'https://static.wikitide.net/dungeonrampagewiki/3/30/Cover_Legendary_Modifier.png',
  comprehend: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Comprehension_Legendary_Modifier.png',
  stamina: 'https://static.wikitide.net/dungeonrampagewiki/b/b5/Stamina_Legendary_Modifier.png',
  aptitude: 'https://static.wikitide.net/dungeonrampagewiki/b/b7/Aptitude_Legendary_Modifier.png',
  animalFury: 'https://static.wikitide.net/dungeonrampagewiki/6/61/Animal_Fury_Legendary_Modifier.png',
};

export const HERO_META_COMBOS: Record<HeroId, HeroMetaCombo> = {
  berserker: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • Controle de Área',
        name: 'Legendary Battle Hammer',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_hammer01_lvlLgnd01.png',
        whyUse: 'Impacto no chão atordoa hordas inteiras no Ultimate Rampage (não depende de Melee Power).',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 2 • Dano & Defesa',
        name: 'Battle Hammer Secundário',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3c/Wpn_hammer02_lvlLgnd01.png',
        whyUse: 'Permite alternar golpes pesados sem esperar animação e garante redução Melee para atingir o Defense Cap.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 • CC & Repulsão',
        name: 'Heavy Throwing / Boomerang',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Wpn_throwingHeavy_boulder_lvlLgnd01.png',
        whyUse: 'Empurra inimigos explosivos (Dangerous Deaths) e protege aliados à distância.',
        modBadges: [
          { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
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
        slotLabel: 'Slot 1 • DPS Principal',
        name: "Artemis' Bow (Long Bow)",
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Wpn_bow01_lvlLgnd01.png',
        whyUse: 'Maior alcance e perfuração em corredor para limpar ondas inteiras com Shooting Speed 75/75.',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 • Cura do Time',
        name: 'Legendary Healing Scroll',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
        whyUse: 'Mantém Berserkers e Chefes vivos em andares com Health Scare ou No Regen.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
      },
      {
        slotLabel: 'Slot 3 • Mobilidade',
        name: 'Legendary Speed Scroll',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
        whyUse: 'Acelera todo o grupo para fugir de Scary Speed e Poison Gas.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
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
        slotLabel: 'Slot 1 • Controle & AoE',
        name: 'Polaris Staff (Nova Staff)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/06/Wpn_boltStaff03_lvlLgnd01.png',
        whyUse: 'Explosão elétrica em 360° que ignora Thick Skin e paralisa hordas ao redor.',
        modBadges: [
          { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
          { label: '5★ Blasting (Choque 2.5s)', iconUrl: MOD_ICONS.shock },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 2 • Burst Mágico',
        name: 'Electromancer Staff (Blast)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c1/Wpn_boltStaff01_lvlLgnd01.png',
        whyUse: 'Maior crescimento de dano mágico após o buff da Steam 1.0 (crescimento 8→12).',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 3 • Suporte',
        name: 'Legendary Healing Scroll',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
        whyUse: 'Magic Power e Clockwork 75/75 transformam o Sorcerer no maior curandeiro do jogo.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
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
        slotLabel: 'Slot 1 • Cutelo Principal',
        name: 'The Eviscerator (Heavy Cleaver)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/Wpn_cleaver02_lvlLgnd01.png',
        whyUse: 'Gera comida continuamente (Peru 100% HP com Cooking 59–75) enquanto limpa inimigos.',
        modBadges: [
          { label: "5★ Epicure's (25% Comida)", iconUrl: MOD_ICONS.food },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
        ],
      },
      {
        slotLabel: 'Slot 2 • Stun & Defesa',
        name: 'Legendary Frying Pan',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png',
        whyUse: 'Atordoa chefes e garante Barrier para manter o Chef vivo cozinhando.',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 • Buff do Time',
        name: 'Cooking Pot (Brown & Red Stew)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/eb/Party_defense.webp',
        whyUse: 'Brown Stew (+25% Defesa Steam 1.0, até 26.75s com Cooking) leva o time ao cap de 75%.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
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
        slotLabel: 'Slot 1 • DPS Principal (Crossbow)',
        name: 'Twin Executioners (Heavy Crossbows)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
        whyUse: 'Dano físico à distância muito superior às Seeker Crossbows — derrete hordas e chefes de longe.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 • Cadência & Buster',
        name: 'Blitz Crossbows (Repeating)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/99/Blitz-Crossbows.webp',
        whyUse: 'Disparo contínuo veloz para recarregar Garlic Nukes rapidamente.',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Controle (Garlic Bomb + Mina)',
        name: 'Hunter Traps (Garlic Bomb / Mine)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_crossbow01_lvlLgnd01.png',
        whyUse: 'Atordoa chefes no contato com Garlic Bomb e atrai inimigos para Minas de alto dano.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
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
        slotLabel: 'Slot 1 • AoE & Sobrevivência',
        name: 'Muramasa (AoE Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
        whyUse: 'Cortes em área com Stun para travar hordas e Barrier (-25% Melee) para compensar a defesa baixa do Samurai.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 2 • Teleporte & Iron Legion',
        name: 'Kusanagi (Teleport Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
        whyUse: 'Teleporte + Shadow Strike (após 5 cortes) com Buster Gen para manter os 3 clones (488–635 dano/hit) sempre ativos.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Controle de Chão & HP',
        name: 'Shichiseiken (Ground Strike Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
        whyUse: 'Impacto em área no chão com Mammoth AoE e Stamina (+HP) para aguentar chefes no Ultimate Rampage.',
        modBadges: [
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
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
        slotLabel: 'Slot 1 • Explosão & Burn',
        name: 'Drake Glove (Fire Blob)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
        whyUse: 'Aplica queimadura em área gigante escalando com Fire Burst Damage (Steam 1.0).',
        modBadges: [
          { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 2 • Chuva de Meteoros',
        name: 'Meteor Orb (Fire Orb)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
        whyUse: 'Combo letal logo após puxar todos os inimigos com o Flame Vortex.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
      },
      {
        slotLabel: 'Slot 3 • Sustain de Buster',
        name: 'Legendary Flame Staff',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3a/Wpn_staffPyro01_lvlLgnd01.png',
        whyUse: 'Gera estrelas de Buster de forma segura a média distância.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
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
        slotLabel: 'Slot 1 • Controle & Pet DPS',
        name: 'Heavy Dragon Spear (Poleaxe)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
        whyUse: 'Alcance longo com Stun e Animal Fury para multiplicar o dano do Vorpal Bunny e dos Dragões.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: 'Animal Fury (+Pet Dano)', isLegendary: true, iconUrl: MOD_ICONS.animalFury },
        ],
      },
      {
        slotLabel: 'Slot 2 • Avanço Rápido',
        name: 'Light Dragon Spear (Dash)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png',
        whyUse: 'Combina com Super Speed 75/75 para cruzar a arena e reposicionar instantaneamente.',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Aura do Time',
        name: 'Legendary Dragon Charm',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
        whyUse: 'Aplica buffs de Ataque, Defesa e Velocidade em área para todo o esquadrão (inclui Horn Charm 1.0).',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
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
    recommendedPets: 'Night Wolf + Flame Dragon para limpar rápido sem parar para coletar.',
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
