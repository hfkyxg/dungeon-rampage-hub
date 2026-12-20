import type { HeroId } from './heroes';

export interface HeroMetaCombo {
  weaponLoadout: string[];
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
      'Battle Hammer (Devastating Stun + Swift + Buster Gen)',
      'Battle Hammer Secundário (Unyielding + Dire + Barrier)',
      'Boomerang / Heavy Throwing (Blastback para controle de horda)',
    ],
    bestPetId: 'war-rhino',
    petReason: '1.100 HP e 50% redução Melee — segura a linha de frente junto com o Berserk.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
    powerUpReason: 'Health Bomb salva após o fim dos 12s de Berserk; Buster Keg mantém fúria constante.',
    rotationTip: 'Ative Berserk (12s invulnerável abaixo de 10% HP) → esmague com Battle Hammers → use Boomerang para empurrar.',
  },
  ranger: {
    weaponLoadout: [
      "Artemis' Bow (Uber-Piercing + Multi + Dire)",
      'Healing Scroll (Ergonomic 60% Cooldown + Brilliant)',
      'Speed Scroll (Ergonomic + Aptitude)',
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) automaticamente enquanto você mantém distância.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'mana-booster'],
    powerUpReason: 'Mana Booster (+20%) garante spam contínuo de Healing & Speed Scrolls.',
    rotationTip: 'Mire as 3 ondas do Arrowstorm em leque para limpar corredores e use Scrolls nos aliados melee.',
  },
  sorcerer: {
    weaponLoadout: [
      'Polaris Staff / Nova Staff (Uber-Chaining + Blasting + Buster Gen)',
      'Electromancer Staff (Ergonomic + Brilliant)',
      'Healing Scroll (Clockwork + Magic Power escalam a cura)',
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta estrelas de Buster para manter Volt Shield ativo quase 100% do tempo.',
    bestQuickSlots: ['health-bomb', 'buster-potion', 'mana-booster'],
    powerUpReason: 'Buster Potion garante Volt Shield imediato em salas de mini-chefes.',
    rotationTip: 'Ative Volt Shield e encoste nos aliados Berserker/Dragon Knight para atordoar quem os cercar.',
  },
  battle_chef: {
    weaponLoadout: [
      "Porky's Revenge / Eviscerator (Epicure + Unyielding + Midas Touch)",
      'Cooking Pot — Brown Stew (+25% Defesa Steam 1.0 para o time)',
      'Cooking Pot — Red/Green Stew (Berserk ou Speed Up)',
    ],
    bestPetId: 'war-rhino',
    petReason: 'Tanque adicional enquanto você cozinha ensopados para o esquadrão.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
    powerUpReason: 'Brown Stew + Party Power-Ups levam o time inteiro ao Defense Cap (75% Steam).',
    rotationTip: 'Mantenha Brown Stew ativo em andares com Swift Attacks e use Meateors para curar em No Regen.',
  },
  vampire_hunter: {
    weaponLoadout: [
      'Apex Crossbows / Seeker (Multi + Uber-Piercing + Cover)',
      'The Needler (Swift + Dire + Buster Gen)',
      'Hunter Traps / Garlic Mines (Ergonomic)',
    ],
    bestPetId: 'red-dragon',
    petReason: 'DPS aéreo constante enquanto você faz kiting com Crossbows.',
    bestQuickSlots: ['health-bomb', 'attack-speed-up', 'move-speed-up'],
    powerUpReason: 'Move Speed-Up (+50%) facilita desviar de Poison Gas e Dangerous Deaths.',
    rotationTip: 'Plante Garlic Nukes em anel ao redor do time quando hordas ou mini-chefes fecharem o cerco.',
  },
  ghost_samurai: {
    weaponLoadout: [
      'Muramasa / AoE Katana (Swift + Dire + Buster Gen)',
      'Kusanagi / Teleport Katana (Unyielding + Stamina)',
      'Light Throwing (Puller/Grabber para agrupar)',
    ],
    bestPetId: 'vorpal-bunny',
    petReason: 'Explosão de dano crítico quando cercado junto com seus 3 clones.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Attack Power-Up (+100%) multiplica o burst da Katana e dos clones.',
    rotationTip: 'Invoque Iron Legion (3 clones por 30s) antes de teleportar com Kusanagi no meio dos inimigos.',
  },
  pyromancer: {
    weaponLoadout: [
      'Drake Glove / Giant Fire Blob (Blazing 15% + Mammoth AoE + Comprehend)',
      'Meteor Orb (Ergonomic + Brilliant)',
      'Flame Staff (Burning + Buster Gen)',
    ],
    bestPetId: 'red-dragon',
    petReason: 'Sinergia temática e dano à distância contínuo em segurança.',
    bestQuickSlots: ['health-bomb', 'mana-booster', 'buster-potion'],
    powerUpReason: 'Mana Booster sustenta Fire Gloves e Meteor Orb sem secar a mana.',
    rotationTip: 'Use Flame Vortex para puxar todos os inimigos ao centro e finalize com Meteor Orb.',
  },
  dragon_knight: {
    weaponLoadout: [
      'Heavy Spear / Poleaxe (Unyielding + Devastating Stun + Animal Fury)',
      'Light Spear / Dash (Swift + Stamina)',
      'Dragon Charms (Buffs de Ataque, Defesa e Velocidade em área)',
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
