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

export interface HeroWeaponBuildVariant {
  id: string;
  name: string;
  mode: 'Ultimate Rampage' | 'Speed Farm' | 'Support' | 'Boss DPS';
  allocationIndex: number;
  summary: string;
  whenToUse: string;
  weaponLoadout: RecommendedWeaponSlot[];
  bestPetId: string;
  bestQuickSlots: [string, string, string];
}

export interface HeroMetaCombo {
  weaponLoadout: RecommendedWeaponSlot[];
  variants: HeroWeaponBuildVariant[];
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
        name: 'Stardestroyer',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png',
        whyUse: 'Battle Hammer lendário: impacto no chão atordoa hordas inteiras no Ultimate Rampage (não depende de Melee Power).',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 2 • Stun & Defesa',
        name: 'Wrath',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
        whyUse: 'Alterna golpes pesados de atordoamento e garante redução Melee para atingir o Defense Cap de 75%.',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 • CC & Repulsão',
        name: 'Champions Boomerang Legendary',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png',
        whyUse: 'Empurra inimigos explosivos (Dangerous Deaths) e protege aliados à distância.',
        modBadges: [
          { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) automaticamente no meio da horda para manter Berserk (12s imortal >10% HP) quase 100% ativo. Alternativa: War Rhino.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
    powerUpReason: 'Health Bomb salva após o fim dos 12s de Berserk; Buster Keg mantém fúria constante.',
    rotationTip: 'Ative Berserk (12s invulnerável abaixo de 10% HP) → esmague com Battle Hammers → use Boomerang para empurrar.',
    variants: [
      {
        id: 'berserker-ur',
        name: 'Zone Control (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: '2 Battle Hammers com Stun/Barrier + Boomerang para empurrar hordas.',
        whenToUse: 'Ultimate Rampage F10–F25+, Miniboss Mayhem ou quando você precisa ser o tanque/CC do grupo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Controle de Área',
            name: 'Stardestroyer',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png',
            whyUse: 'Battle Hammer lendário: impacto no chão atordoa hordas inteiras no Ultimate Rampage.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Stun & Defesa',
            name: 'Wrath',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
            whyUse: '2º Battle Hammer com Devastating + Speedy + Barrier para atordoamento contínuo sem depender de Melee Power.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 • CC & Repulsão',
            name: 'Champions Boomerang Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png',
            whyUse: 'Empurra inimigos explosivos (Dangerous Deaths) e protege aliados.',
            modBadges: [
              { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'berserker-tank',
        name: 'Tank Defense Cap (75% Redução)',
        mode: 'Ultimate Rampage',
        allocationIndex: 1,
        summary: 'Fury 50 / Max Health 75 / Ultimate Defense 75: atinge 74.5% de redução global com Barrier.',
        whenToUse: 'Andares F20–F25+ com Swift Attacks ou Miniboss Mayhem onde sobreviver é prioridade absoluta.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Stun em Área',
            name: 'Stardestroyer',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png',
            whyUse: 'Mantém hordas paralisadas com impacto no chão.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cap de Defesa',
            name: 'Wrath',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
            whyUse: 'Barrier (-25% Melee) + Ultimate Defense 75/75 (49.5%) atingem o teto de 75% sem poções.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 • Repulsão',
            name: 'Champions Boomerang Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png',
            whyUse: 'Afasta bombas de Dangerous Deaths dos aliados.',
            modBadges: [
              { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'berserker-speed',
        name: 'Speed Farm (Machados)',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: "Tabarzin + Olaf's Justice + War Scythe com Midas Touch e Brain Trust para farm rápido.",
        whenToUse: 'Campanha (Rookie–Champion), The Grindhouse ou para farmar Ouro/XP antes da Ascensão.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Dano Bruto',
            name: 'Tabarzin (Hand Axe)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/ad/Wpn_axe01_lvlLgnd01.png',
            whyUse: 'Ataques rápidos de machado com +25% de ouro via Midas Touch.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 • AoE Melee',
            name: "Olaf's Justice",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/db/Wpn_axe02_lvlLgnd01.png',
            whyUse: 'Impacto em área com crítico explosivo para salas cheias.',
            modBadges: [
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Limpeza Rápida',
            name: 'War Scythe',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2b/Wpn_axe03_lvlLgnd01.png',
            whyUse: 'Excelente DPS contínuo para subir do nível 1 ao 100 rápido.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'move-speed-up'],
      },
    ],
  },
  ranger: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • DPS Principal',
        name: "Artemis' Bow (Long Bow)",
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png',
        whyUse: 'Maior alcance e perfuração em corredor para limpar ondas inteiras com Shooting Speed 75/75.',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 • Cura do Time',
        name: 'Forbidden Healing Scroll Legendary',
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
        name: 'Forbidden Speed Boost Scroll Legendary',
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
    variants: [
      {
        id: 'ranger-ur',
        name: 'DPS + Scrolls (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: "Artemis' Bow para perfuração máxima + Healing & Speed Scrolls.",
        whenToUse: 'Ultimate Rampage em Duo/Trio/Squad onde aliados melee seguram a linha de frente.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • DPS Principal',
            name: "Artemis' Bow (Long Bow)",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png',
            whyUse: 'Maior alcance e perfuração em corredor para limpar ondas inteiras.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cura do Time',
            name: 'Forbidden Healing Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Cura aliados melee em andares com Health Scare ou No Regen.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Mobilidade',
            name: 'Forbidden Speed Boost Scroll Legendary',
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
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
      },
      {
        id: 'ranger-support',
        name: 'Support (2 Scrolls)',
        mode: 'Support',
        allocationIndex: 1,
        summary: 'Shooting Power 75 / Shooting Speed 50 / Move Speed 25 / Max Mana 50: True Shot + 2 Scrolls.',
        whenToUse: 'Trio/Squad Full para manter o grupo vivo com Healing Scroll e acelerar rotações com Speed Boost Scroll.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Arco Principal',
            name: 'True Shot (Regular Bow)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_bow02_lvlLgnd01.png',
            whyUse: 'Alto dano consistente a média distância com Cover (-25% Ranged).',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cura do Grupo',
            name: 'Forbidden Healing Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Cura instantânea para anular No Regen e Health Scare.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Velocidade em Área',
            name: 'Forbidden Speed Boost Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Acelera todo o esquadrão para sair de armadilhas e chefes.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'mana-booster'],
      },
      {
        id: 'ranger-shortbow',
        name: 'Short Bow Speedrun',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: 'Onyx Bow + True Shot com máxima velocidade de movimento (+50%).',
        whenToUse: 'Runs solo rápidas, salas com Poison Gas / Scary Speed ou Rush Build na Campanha.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Kiting Rápido',
            name: 'Onyx Bow (Short Bow)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/1e/Wpn_bow01_lvl50.png',
            whyUse: 'Disparos rápidos em movimento para cruzar salas sem parar.',
            modBadges: [
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Swift (+40% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 • Precisão',
            name: 'True Shot (Regular Bow)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_bow02_lvlLgnd01.png',
            whyUse: 'Ótimo DPS equilibrado para finalizar mini-chefes no caminho.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 3 • Sprint',
            name: 'Forbidden Speed Boost Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Buff de velocidade contínuo em speedruns.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-power-up'],
      },
    ],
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
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_boltStaff02_lvlLgnd01.png',
        whyUse: 'Maior crescimento de dano mágico após o buff da Steam 1.0 (crescimento 8→12).',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 3 • Suporte',
        name: 'Forbidden Healing Scroll Legendary',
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
    variants: [
      {
        id: 'sorcerer-ur',
        name: 'Nova & Burst (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Polaris Staff + Electromancer Staff + Healing Scroll.',
        whenToUse: 'Andares com Iron Armor (resistência Melee) ou Thick Skin, quando o time precisa de dano mágico e CC.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Controle & AoE',
            name: 'Polaris Staff (Nova Staff)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/06/Wpn_boltStaff03_lvlLgnd01.png',
            whyUse: 'Explosão elétrica em 360° que ignora Thick Skin e paralisa hordas.',
            modBadges: [
              { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
              { label: '5★ Blasting (Choque 2.5s)', iconUrl: MOD_ICONS.shock },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Burst Mágico',
            name: 'Electromancer Staff (Blast)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_boltStaff02_lvlLgnd01.png',
            whyUse: 'Maior crescimento de dano mágico após buff da Steam 1.0 (8→12).',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 3 • Suporte',
            name: 'Forbidden Healing Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Magic Power e Clockwork 75/75 maximizam a cura do time.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'buster-potion', 'defense-up'],
      },
      {
        id: 'sorcerer-grimoire',
        name: 'Full Support (Grimoire + 2 Scrolls)',
        mode: 'Support',
        allocationIndex: 1,
        summary: 'The Bolt-onomicon para choque contínuo + 2 Scrolls para manter o time imortal.',
        whenToUse: 'Squad Full (4 jogadores) no Andar 20–25+, especialmente com No Regen ou Health Scare.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Livro de Raio',
            name: 'The Bolt-onomicon',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Wpn_spellBook_lightning_lvlLgnd01.png',
            whyUse: 'Dano mágico em cadeia buffed na Steam 1.0 (8→10) com ótima geração de Buster.',
            modBadges: [
              { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cura Massiva',
            name: 'Forbidden Healing Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Mantém Berserkers e Chef vivos em No Regen.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Velocidade',
            name: 'Forbidden Speed Boost Scroll Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Acelera todo o grupo para esquivar de armadilhas e chefes.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
    ],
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
        name: 'Hot Rod Fryer Legendary',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e9/Wpn_pan01_lvl50.png',
        whyUse: 'Atordoa chefes e garante Barrier para manter o Chef vivo cozinhando.',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 • Buff do Time',
        name: 'Power-Up Master Chef Pot Legendary',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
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
    variants: [
      {
        id: 'chef-ur',
        name: 'Suporte & Stews (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: "The Eviscerator + Gordo's Pan + Power-Up Master Chef Pot Legendary com Brown Stew (+25% Steam 1.0).",
        whenToUse: 'Duo/Trio/Squad em Ultimate Rampage F15–F25+, indispensável contra No Regen e Swift Attacks.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Cutelo Principal',
            name: 'The Eviscerator (Heavy Cleaver)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/Wpn_cleaver02_lvlLgnd01.png',
            whyUse: 'Gera comida continuamente (Peru 100% HP com Cooking 59–75) com velocidade máxima de corte.',
            modBadges: [
              { label: "5★ Epicure's (25% Comida)", iconUrl: MOD_ICONS.food },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 • Stun & Defesa',
            name: "Gordo's Pan",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png',
            whyUse: 'Atordoa chefes e garante Barrier para sobreviver cozinhando.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 • Buff do Time',
            name: 'Power-Up Master Chef Pot Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
            whyUse: 'Brown Stew (+25% Defesa Steam 1.0, até 26.75s com Cooking).',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
      },
      {
        id: 'chef-2pots',
        name: 'Full Support (2 Panelas)',
        mode: 'Support',
        allocationIndex: 1,
        summary: 'Cooking 50 / Max Health 75 / Mana Regen 75: cura infinita com Master Chef Pot + Buffs de Stew.',
        whenToUse: 'Squad Full F20–F25+ com No Regen ou Health Scare: mantém o time inteiro curado e sob Brown/Red Stew.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Panela de Cura',
            name: 'Master Chef Pot Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/af/Wpn_pot_health_lvl01.png',
            whyUse: 'Spawna comida de cura para o time inteiro mesmo sem inimigos por perto.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 2 • Panela de Buffs',
            name: 'Power-Up Master Chef Pot Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
            whyUse: 'Mantém Brown Stew (+25% Defesa) e Red Stew (Berserk) ativos no grupo.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Stun & Defesa',
            name: "Gordo's Pan",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png',
            whyUse: 'Atordoa chefes e garante Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
      },
      {
        id: 'chef-melee',
        name: 'Melee Cleaver DPS',
        mode: 'Boss DPS',
        allocationIndex: 2,
        summary: "Porky's Revenge + Dragon Dicer + The Eviscerator focados em dano bruto.",
        whenToUse: 'Solo na Campanha ou Grindhouse quando você quer subir de nível rápido sem depender de time.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Burst Pesado',
            name: "Porky's Revenge",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f5/Wpn_cleaver03_lvlLgnd01.png',
            whyUse: 'Alto dano corpo a corpo aproveitando Melee Power 75/75.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cadência',
            name: 'Dragon Dicer (Light Cleaver)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_cleaver01_lvlLgnd01.png',
            whyUse: 'Cortes rápidos para gerar estrelas de Buster e curar com Meateors.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: "5★ Epicure's (25% Comida)", iconUrl: MOD_ICONS.food },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Stun',
            name: "Gordo's Pan",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Wpn_pan01_lvlLgnd01.png',
            whyUse: 'Interrompe ataques de mini-chefes enquanto causa alto dano.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'vorpal-bunny',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'red-stew'],
      },
    ],
  },
  vampire_hunter: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • DPS Principal (Crossbow)',
        name: 'Twin Executioners (Heavy Crossbows)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
        whyUse: 'Dano físico à distância superior às Seeker Crossbows — finaliza alvos presos nas armadilhas.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 • Armadilha Stun (Garlic)',
        name: 'Nasal Buster Garlic Legendary',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
        whyUse: 'Escala com Trap Power 75/75 (Steam 1.0): atordoa chefes e hordas inteiras em área.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Armadilha DPS (Mina)',
        name: 'Napalm Mines Legendary',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png',
        whyUse: 'Explosão massiva escalando com Trap Power 75/75 e Mana Regen 75/75 em corredores.',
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
    rotationTip: 'Alterne Garlic Bomb (stun) + Everburner Mines no chão e finalize com Twin Executioners; guarde Garlic Nukes para cercos.',
    variants: [
      {
        id: 'hunter-ur',
        name: 'Traps & Crossbow (Padrão Steam 1.0)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Shooting 50 / Mana Regen 75 / Trap Power 75: Twin Executioners + Garlic Bomb + Mina.',
        whenToUse: 'Build padrão oficial da Wiki Steam 1.0 para Ultimate Rampage (F15–F25+): controle total de sala e altíssimo dano de armadilhas.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • DPS Principal (Crossbow)',
            name: 'Twin Executioners (Heavy Crossbows)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
            whyUse: 'Dano físico à distância superior às Seeker Crossbows.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 • Garlic Bomb (Stun AoE)',
            name: 'Nasal Buster Garlic Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
            whyUse: 'Atordoa chefes e hordas aproveitando Trap Power 75/75.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Mina Explosiva',
            name: 'Napalm Mines Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png',
            whyUse: 'Dano contínuo em área de baixo cooldown com Mana Regen 75/75.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-speed-up', 'move-speed-up'],
      },
      {
        id: 'hunter-boss',
        name: 'Crossbow Main + Trap Side',
        mode: 'Boss DPS',
        allocationIndex: 1,
        summary: 'Shooting 75 / Mana Regen 50 / Trap Power 75: Twin Executioners + Blitz Crossbows + Garlic Bomb.',
        whenToUse: 'Quando você prefere focar no dano contínuo das Crossbows contra chefes mantendo Trap Power 75/75 como suporte.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Burst Crítico',
            name: 'Twin Executioners (Heavy)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
            whyUse: 'Explosão de dano crítico contra chefes em Ultimate Rampage.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Cadência & Perfuração',
            name: 'Blitz Crossbows (Repeating)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/Wpn_crossbow02_lvlLgnd01.png',
            whyUse: 'Disparo rápido atravessando corredores inteiros.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 3 • Garlic Bomb (Stun)',
            name: 'Nasal Buster Garlic Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
            whyUse: 'Stun de emergência e dano extra escalando com Trap Power 75/75.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'attack-speed-up'],
      },
      {
        id: 'hunter-solo-hp',
        name: 'Sobrevivência Solo (Max Health 75)',
        mode: 'Ultimate Rampage',
        allocationIndex: 2,
        summary: 'Shooting 50 / Mana Regen 75 / Max Health 75: foco defensivo para jogar solo sem healer.',
        whenToUse: 'Para jogadores solo que sofrem com a baixa regeneração natural de HP da Caçadora antes de atingir Ascensão.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • DPS Seguro',
            name: 'Twin Executioners (Heavy Crossbows)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
            whyUse: 'Mantém dano consistente a longa distância com redução Ranged.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 • Dual Crossbows',
            name: 'The Needler',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_crossbow01_lvlLgnd01.png',
            whyUse: 'Recarrega Garlic Nukes rapidamente sem travar movimento.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Garlic Bomb (CC)',
            name: 'Nasal Buster Garlic Legendary',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
            whyUse: 'Usada puramente para atordoar e ganhar espaço.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'defense-up', 'move-speed-up'],
      },
    ],
  },
  ghost_samurai: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • AoE Crítico & Defesa',
        name: 'Muramasa (AoE Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
        whyUse: 'Cortes em 360° com Speedy + Dire (Crítico) para ativar Shadow Strike rapidamente e Barrier (-25% Melee).',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 2 • Teleporte & Iron Legion',
        name: 'Kusanagi (Teleport Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
        whyUse: 'Teleporte + Shadow Strike com Unyielding + Speedy + Buster Gen para manter os 3 clones da Iron Legion sempre ativos.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Burst de Chão & HP',
        name: 'Shichiseiken (Ground Strike Katana)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
        whyUse: 'Explosão em área com Mammoth (+35% AoE) + Monstrous (400% Crit) e Stamina (+HP) contra chefes.',
        modBadges: [
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: '5★ Monstrous (400% Crit)', iconUrl: MOD_ICONS.critDamage },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Acompanha a mobilidade da Teleport Katana coletando estrelas de Buster para manter os 3 clones da Iron Legion ativos.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Attack Power-Up (+100%) multiplica o burst da Katana e dos clones.',
    rotationTip: 'Invoque Iron Legion (3 clones por 30s) antes de teleportar com Kusanagi no meio dos inimigos.',
    variants: [
      {
        id: 'samurai-ur',
        name: 'Triple Katana Crit & Speed (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee 50 / Spirit 75 / Max Health 75: Muramasa + Kusanagi + Shichiseiken focados em Speedy, Dire/Monstrous e Barrier.',
        whenToUse: 'Ultimate Rampage em grupo (com tanque/cura): combina alta velocidade de ataque para Shadow Strike com proteção de Barrier/Stamina.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • AoE Crítico & Defesa',
            name: 'Muramasa (AoE Katana)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
            whyUse: 'Cortes em área velozes com crítico alto e Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 • Teleporte & Iron Legion',
            name: 'Kusanagi (Teleport Katana)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
            whyUse: 'Teleporte + Shadow Strike com Buster Gen para 3 clones sempre ativos.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Burst de Chão & HP',
            name: 'Shichiseiken (Ground Strike)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
            whyUse: 'Impacto em área com Mammoth AoE + Monstrous Crit e Stamina (+HP).',
            modBadges: [
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: '5★ Monstrous (400% Crit)', iconUrl: MOD_ICONS.critDamage },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
      },
      {
        id: 'samurai-speed',
        name: 'Quick Speed Farm (Kusanagi + Forbidden)',
        mode: 'Speed Farm',
        allocationIndex: 1,
        summary: 'Spirit 75 / Move Speed 50 / Max Health 75: alta mobilidade (+33% Move Speed) para farm rápido de Ouro e XP.',
        whenToUse: 'The Grindhouse e farm solo de Coins/XP aproveitando o teleporte da Kusanagi + Midas Touch.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Teleporte & Ouro',
            name: 'Kusanagi (Teleport Katana)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
            whyUse: 'Cruza salas em segundos e ativa Midas Touch (+25% Ouro).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 • Controle & Velocidade',
            name: 'Shichiseiken (Ground Strike)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
            whyUse: 'Limpa grupos em movimento com velocidade máxima e Barrier para não cair no farm rápido.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 • AoE',
            name: 'Muramasa (AoE Katana)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
            whyUse: 'Limpa hordas agrupadas enquanto recarrega Iron Legion.',
            modBadges: [
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'shadow-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-power-up'],
      },
    ],
  },
  pyromancer: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • Explosão & Burn',
        name: 'Drake Glove (Fire Blob)',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
        whyUse: 'Aplica queimadura em área gigante escalando com Fire Burst Damage (Steam 1.0).',
        modBadges: [
          { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
          { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 2 • Chuva de Meteoros',
        name: 'Apophis (Fire Orb)',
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
        name: 'Inferno Staff',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7d/Wpn_staffPyro02_lvlLgnd01.png',
        whyUse: 'Gera estrelas de Buster de forma segura a média distância.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Segura inimigos agrupados dentro das áreas de fogo e Meteor Orb protegendo o Pyromancer; alternativa: Flame Dragon.',
    bestQuickSlots: ['health-bomb', 'mana-booster', 'buster-potion'],
    powerUpReason: 'Mana Booster sustenta Fire Gloves e Meteor Orb sem secar a mana.',
    rotationTip: 'Use Flame Vortex para puxar todos os inimigos ao centro e finalize com Meteor Orb.',
    variants: [
      {
        id: 'pyro-ur',
        name: 'Burst & Controle (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Drake Glove + Apophis + Inferno Staff com Max Health 75/75.',
        whenToUse: 'Ultimate Rampage sem Flame Armor: sobrevive melhor com HP 75/75 enquanto agrupa hordas com Flame Vortex.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Explosão & Burn',
            name: 'Drake Glove (Fire Blob)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Escala com Fire Burst Damage 50/75 em área gigante.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 2 • Chuva de Meteoros',
            name: 'Apophis (Fire Orb)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
            whyUse: 'Combo letal logo após puxar todos com o Flame Vortex.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Sustain de Buster',
            name: 'Inferno Staff',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7d/Wpn_staffPyro02_lvlLgnd01.png',
            whyUse: 'Explosão contínua em área usando Fire Burst 50/75 e gerando Buster.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'defense-up', 'buster-potion'],
      },
      {
        id: 'pyro-dps',
        name: 'Full DPS (Glove + Runes)',
        mode: 'Boss DPS',
        allocationIndex: 1,
        summary: 'Dragon Glove + Ignis Moirus Rune + Ignis Ictus Rune para máximo dano de fogo.',
        whenToUse: 'Apenas com tanque/Battle Chef protegendo (HP baixo) ou em Speed Farm de Grindhouse.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Spread Shot',
            name: 'Dragon Glove',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Múltiplos projéteis de fogo que derretem chefes de perto.',
            modBadges: [
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Runa de Impacto',
            name: 'Ignis Moirus Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/Wpn_rune01_lvlLgnd01.png',
            whyUse: 'Dano explosivo contínuo aproveitando Fire Burst 75/75.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 3 • AoE',
            name: 'Ignis Ictus Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/50/Wpn_rune02_lvlLgnd01.png',
            whyUse: 'Alterna explosões de fogo sem pausa.',
            modBadges: [
              { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
              { label: '5★ Mammoth (+35% AoE)', iconUrl: MOD_ICONS.aoe },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
        ],
        bestPetId: 'red-dragon',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
      },
      {
        id: 'pyro-burn',
        name: 'Burning DoT Clássico (Fogo Contínuo)',
        mode: 'Ultimate Rampage',
        allocationIndex: 2,
        summary: 'Burning 75 / Fire Burst 0 / Mana 50 / Max Health 75: derrete hordas com queimadura prolongada.',
        whenToUse: 'Para kitar chefes e hordas grandes mantendo dano contínuo enquanto corre com Max Health 75/75.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Queimadura em Área',
            name: 'Drake Glove (Fire Blob)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Escala com Burning Damage 75/75 (+225 DoT).',
            modBadges: [
              { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 2 • Meteoro',
            name: 'Apophis (Fire Orb)',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
            whyUse: 'Combina com Flame Vortex para incendiar toda a sala.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Blazing (15%/5s)', iconUrl: MOD_ICONS.burning },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Runa de Fogo',
            name: 'Ignis Moirus Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/Wpn_rune01_lvlLgnd01.png',
            whyUse: 'Cria barreira de chamas contínua no chão.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'mana-booster', 'buster-potion'],
      },
    ],
  },
  dragon_knight: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 • Controle & Defesa',
        name: "Gunnar's Atgeir",
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9c/Wpn_dragonBlade01_lvlLgnd01.png',
        whyUse: 'Alcance longo com Stun e Barrier (-25% Melee) para segurar a linha de frente com Melee Power 0.',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 2 • Avanço & Buster',
        name: 'Gungnir',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png',
        whyUse: 'Combina com Super Speed 75/75 para cruzar a arena e gerar Dragon Hatchlings rapidamente.',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 • Aura do Time',
        name: "Tch'lok'vuu Lorx'nar's Scale",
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
    variants: [
      {
        id: 'dk-ur',
        name: 'Spears + Charm (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: "Gunnar's Atgeir + Gungnir + Tch'lok'vuu Lorx'nar's Scale.",
        whenToUse: 'Ultimate Rampage equilibrado: mobilidade com Dash Spear, Stun em chefes e buffs de Dragon Charm.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Controle & Defesa',
            name: "Gunnar's Atgeir",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9c/Wpn_dragonBlade01_lvlLgnd01.png',
            whyUse: 'Alcance longo com Stun e Barrier (-25% Melee) para segurar a linha de frente com Melee Power 0.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 • Avanço & Buster',
            name: 'Gungnir',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png',
            whyUse: 'Combina com Super Speed 75/75 para reposicionar e gerar Dragon Hatchlings rapidamente.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Aura do Time',
            name: "Tch'lok'vuu Lorx'nar's Scale",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
            whyUse: 'Buffs de Ataque, Defesa e Velocidade em área (inclui Horn Charm 1.0).',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'vorpal-bunny',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'attack-power-up'],
      },
      {
        id: 'dk-support',
        name: 'Double Charm & Snare (Support)',
        mode: 'Support',
        allocationIndex: 1,
        summary: "Spear of the Heavens + S'nar'ga'bleth Fler'darg's Claw + Tch'lok'vuu Lorx'nar's Scale com Max Mana 75/75.",
        whenToUse: 'Trio/Squad Full para Boss Melt: empilha Attack Charm + Dragon Charm + Party Power-Ups.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Snare Spear',
            name: 'Spear of the Heavens',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
            whyUse: 'Prende inimigos e chefes para o time inteiro acertar livremente.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 • Buff Ofensivo',
            name: "S'nar'ga'bleth Fler'darg's Claw",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/13/Wpn_dragonArtifact02_lvlLgnd01.png',
            whyUse: 'Empilha dano em área para todo o esquadrão durante chefes.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 • Aura Completa',
            name: "Tch'lok'vuu Lorx'nar's Scale",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
            whyUse: 'Alterna com o Attack Charm mantendo buffs quase infinitos.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'dk-melee',
        name: 'Campanha Melee Burst',
        mode: 'Boss DPS',
        allocationIndex: 2,
        summary: "Melee 75 / Super Speed 75 / Max Health 50: Gunnar's Atgeir + Moon Blade + Gungnir.",
        whenToUse: 'Campanha e Grindhouse: maximiza o dano físico de lanças mantendo velocidade de ataque máxima.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 • Dano Bruto',
            name: "Gunnar's Atgeir",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9c/Wpn_dragonBlade01_lvlLgnd01.png',
            whyUse: 'Escala diretamente com Melee Power 75/75 e fortalece os Dragon Hatchlings.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Animal Fury (+Pet Dano)', isLegendary: true, iconUrl: MOD_ICONS.animalFury },
            ],
          },
          {
            slotLabel: 'Slot 2 • Glaive AoE',
            name: 'Moon Blade',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_dragonBlade02_lvlLgnd01.png',
            whyUse: 'Cortes largos para limpar hordas rapidamente.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 • Dash Spear',
            name: 'Gungnir',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Wpn_dragonSpear02_lvlLgnd01.png',
            whyUse: 'Fecha distância instantaneamente com Stamina extra.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'vorpal-bunny',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'attack-speed-up'],
      },
    ],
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

export interface PartySizeGuide {
  id: 'solo' | 'duo' | 'trio' | 'squad';
  label: string;
  size: 1 | 2 | 3 | 4;
  headline: string;
  bestCombos: {
    name: string;
    heroes: HeroId[];
    whyItWorks: string;
  }[];
  strategyTips: string[];
  petSetup: string;
  powerUpSetup: string;
}

export const PARTY_SIZE_GUIDES: PartySizeGuide[] = [
  {
    id: 'solo',
    label: 'Solo (1)',
    size: 1,
    headline: 'Autossustentação, Controle de Área & Sobrevivência até F20/F25',
    bestCombos: [
      {
        name: 'Vampire Hunter (Melhor Solo UR)',
        heroes: ['vampire_hunter'],
        whyItWorks: 'Crossbows regulares/pesadas + Garlic Bombs (stun) + Minas. Sempre use Max Health 75/75 e Cover.',
      },
      {
        name: 'Berserker (Tanque Imortal)',
        heroes: ['berserker'],
        whyItWorks: 'Maior HP base (200 + 5/lvl), Ultimate Defense (49.5% no 75/75) e 12s de Berserk sem cair abaixo de 10% HP.',
      },
      {
        name: 'Ghost Samurai (Speed Farm)',
        heroes: ['ghost_samurai'],
        whyItWorks: 'Kusanagi (Teleport) + Muramasa (AoE) + Iron Legion (3 clones por 30s). Exige Barrier + Stamina.',
      },
    ],
    strategyTips: [
      'Nunca pegue comida no chão com HP cheio (especialmente de Vampire Hunter, que quase não regenera HP).',
      'Garanta pelo menos 1 arma com Buster Gen e 1 arma defensiva (Barrier ou Cover) para reduzir 25% do dano.',
      'Meta semanal solo: complete o Andar 20 (alcance o 21) para receber +25 Gems por herói e o Baú Lendário no Andar 15.',
    ],
    petSetup: 'War Rhino (1.250 Gems) para classes frágeis/ranged; Night Wolf (750 Gems) para Berserker/Samurai.',
    powerUpSetup: 'Health Bombs (revive HP+Mana) + Defense-Up (+25% por 60s) + Buster Potion.',
  },
  {
    id: 'duo',
    label: 'Duo (2)',
    size: 2,
    headline: 'Sinergia Tanque + Suporte ou DPS + Controle para Dominar UR',
    bestCombos: [
      {
        name: 'Berserker + Battle Chef',
        heroes: ['berserker', 'battle_chef'],
        whyItWorks: 'Dupla mais segura do jogo: Battle Hammers seguram as hordas enquanto o Chef cura (Peru 100% HP) e aplica Brown Stew (+25% Defesa Steam 1.0).',
      },
      {
        name: 'Vampire Hunter + Sorcerer',
        heroes: ['vampire_hunter', 'sorcerer'],
        whyItWorks: 'Volt Shield protege a Caçadora de perto enquanto ela derrete chefes com Crossbows + Garlic Nukes.',
      },
      {
        name: 'Dragon Knight + Battle Chef',
        heroes: ['dragon_knight', 'battle_chef'],
        whyItWorks: 'Dragon Charms + Red Stew (Berserk) criam altíssimo DPS mantendo o Dragon Knight vivo.',
      },
    ],
    strategyTips: [
      'Alternem os Dungeon Busters: nunca gastem os 2 Busters na mesma onda fraca — revezem entre salas difíceis.',
      'Em andares com Iron Armor ou Arcane Resistance, combinem pelo menos 2 tipos de dano diferentes (ex.: Melee + Shooting ou Magic).',
      'Royal Item Box (5.000 Coins) rende o dobro do valor em Duo/Trio/Squad com drops de Party Power-Ups.',
    ],
    petSetup: '1x War Rhino (para segurar aggro) + 1x Night Wolf (coleta automática de estrelas de Buster).',
    powerUpSetup: 'Royal Item Box (Party Defense 60s + Party Attack 30s) + Health Bombs + Brown Stew.',
  },
  {
    id: 'trio',
    label: 'Trio (3)',
    size: 3,
    headline: 'Cobertura Completa (Melee + Shooting + Magic) Anti-Kill-Switch',
    bestCombos: [
      {
        name: 'Trindade Clássica (UR)',
        heroes: ['berserker', 'battle_chef', 'ranger'],
        whyItWorks: 'Frontline com Stun, cura infinita + buffs de ensopado e DPS à distância com Healing/Speed Scrolls.',
      },
      {
        name: 'Anti-Resistência Total',
        heroes: ['dragon_knight', 'sorcerer', 'vampire_hunter'],
        whyItWorks: 'Cobre Melee, Magic e Shooting, anulando Iron Armor, Quick Reflexes e Arcane Resistance ao mesmo tempo.',
      },
    ],
    strategyTips: [
      'Definam um jogador para focar em Midas Touch (+25% ouro) e Brain Trust (+25% XP) nos slots secundários (não acumulam).',
      'Usem Healing Scroll (Ranger/Sorcerer) em conjunto com Meateors (Chef) para ignorar Health Scare e No Regen.',
      'Contra Miniboss Mayhem, juntem os inimigos com Battle Hammers ou Flame Vortex antes do Burst.',
    ],
    petSetup: '1x War Rhino + 2x Night Wolf (ou Flame Dragon/Vorpal Bunny se já houver bom controle de área).',
    powerUpSetup: 'Buster Keg (enche 100% do Buster de aliados próximos) + Party Power-Ups + Health Bombs.',
  },
  {
    id: 'squad',
    label: 'Squad Full (4)',
    size: 4,
    headline: 'Máxima Eficiência para Andar 25+ (Troféu 26) & Speed Farm',
    bestCombos: [
      {
        name: 'Meta Push Andar 25+ (Troféu)',
        heroes: ['berserker', 'battle_chef', 'sorcerer', 'ranger'],
        whyItWorks: 'A composição mais estável do Ultimate Rampage: 2 Battle Hammers + Stews/Cura + Volt Shield + Arrowstorm/Scrolls.',
      },
      {
        name: 'Speed Farm Grindhouse',
        heroes: ['ghost_samurai', 'dragon_knight', 'pyromancer', 'ranger'],
        whyItWorks: 'Mobilidade máxima para farmar o teto de 7.500 Coins/andar a partir do Andar 24.',
      },
    ],
    strategyTips: [
      'Rotação exata de Busters: 1º Volt Shield (Sorcerer) → 2º Berserk (Berserker) → 3º Meateors (Chef) → 4º Arrowstorm (Ranger).',
      'Mantenham o grupo próximo para que Volt Shield, Dragon Charms, Red/Brown Stew e Buster Keg atinjam todos os 4 jogadores.',
      'Cada jogador deve carregar apenas 1 slot de sobrevivência (Health Bomb) e alternar o uso de Royal Item Box.',
    ],
    petSetup: '2x War Rhino (linha de frente) + 2x Night Wolf (estrelas de Buster constantes para os 4).',
    powerUpSetup: 'Royal Item Box (Party Defense +25% 60s, Party Attack 30s, Party Speed 30s) + Buster Keg + Health Bombs.',
  },
];
