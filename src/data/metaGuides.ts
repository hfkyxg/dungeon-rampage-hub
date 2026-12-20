import type { HeroId } from './heroes';

export interface ModBadge {
  label: string;
  isLegendary?: boolean;
  iconUrl: string;
}

export interface RecommendedWeaponSlot {
  slotLabel: string;
  name: string;
  subType?: string;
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
  poison: 'https://static.wikitide.net/dungeonrampagewiki/2/25/Poison_Modifier.png',
  shock: 'https://static.wikitide.net/dungeonrampagewiki/f/f6/Shock_Modifier.png',
  chilling: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Chilling_Modifier.png',
  root: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Stop_Modifier.png',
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
  acceleration: 'https://static.wikitide.net/dungeonrampagewiki/8/8c/Acceleration_Legendary_Modifier.png',
  animalFury: 'https://static.wikitide.net/dungeonrampagewiki/6/61/Animal_Fury_Legendary_Modifier.png',
};

export const HERO_META_COMBOS: Record<HeroId, HeroMetaCombo> = {
  berserker: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 (Z) • Battle Hammer',
        name: 'Wrath',
        subType: 'Battle Hammer',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
        whyUse: 'Impacto em linha no chão (CD base 3.5s → 1.4s com Ergonomic; não depende de Melee Power).',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • War Mallet',
        name: 'Stardestroyer',
        subType: 'War Mallet',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png',
        whyUse: 'Alterna o 2º impacto (CD base 2.5s) com área +35% maior (Mammoth’s) e ativa Barrier (-25% Melee).',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Battlerang CC',
        name: 'Champions Boomerang Legendary',
        subType: 'Battlerang',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png',
        whyUse: 'Ataque básico à distância em área que congela (Freezing) e agrupa (Trapper) inimigos para os martelos.',
        modBadges: [
          { label: '5★ Freezing (Gelo 6s)', iconUrl: MOD_ICONS.chilling },
          { label: '5★ Trapper (Pull 300")', iconUrl: MOD_ICONS.pull },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) automaticamente no meio da horda para manter Berserk (12s imortal >10% HP) quase 100% ativo.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
    powerUpReason: 'Health Bomb salva após o fim dos 12s de Berserk; Buster Potion garante fúria contínua.',
    rotationTip: 'Agrupe/desacelere com Champions Boomerang → alterne Wrath e Stardestroyer para Stun infinito → use Berserk nos picos de dano.',
    variants: [
      {
        id: 'berserker-ur',
        name: 'Zone Control (2 Martelos + Boomerang)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 0 / Fury 75 / Max Health 75 / Ultimate Defense 50 — Build oficial da Wiki para Ultimate Rampage.',
        whenToUse: 'Ultimate Rampage F10–F25+: controla salas inteiras e protege aliados ranged (Melee Power 0 pois Battle Hammer e War Mallet não escalam com Melee Power).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Battle Hammer',
            name: 'Wrath',
            subType: 'Battle Hammer',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
            whyUse: 'Reduz o Cooldown de 3.5s para 1.4s com Stun de 4s (Fury 75/75 já acelera a animação).',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • War Mallet',
            name: 'Stardestroyer',
            subType: 'War Mallet',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e5/Wpn_hammer04_lvlLgnd01.png',
            whyUse: 'Segundo martelo (2.5s CD) com área +35% ampliada para stun-lock permanente e Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Battlerang CC',
            name: 'Champions Boomerang Legendary',
            subType: 'Battlerang',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Weapon_windBoomerang_001.png',
            whyUse: 'Congela movimento/ataque por 6s e puxa inimigos alinhados para o impacto dos martelos.',
            modBadges: [
              { label: '5★ Freezing (Gelo 6s)', iconUrl: MOD_ICONS.chilling },
              { label: '5★ Trapper (Pull 300")', iconUrl: MOD_ICONS.pull },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'berserker-tank',
        name: 'Tank Defense Cap (74.5% Redução)',
        mode: 'Ultimate Rampage',
        allocationIndex: 1,
        summary: 'Melee Power 0 / Fury 50 / Max Health 75 / Ultimate Defense 75 — Tanque máximo para F20–F25+.',
        whenToUse: 'Andares altos com Swift Attacks, Dangerous Deaths ou Miniboss Mayhem: 49.5% Ultimate Defense + 25% Barrier = 74.5% fixo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Battle Hammer',
            name: 'Wrath',
            subType: 'Battle Hammer',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/12/Wpn_hammer03_lvlLgnd01.png',
            whyUse: 'Atordoa hordas e fecha 74.5% de redução Melee permanente com Barrier.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Heavy Hammer',
            name: "Robert's Hammer",
            subType: 'Heavy Hammer',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_hammer01_lvlLgnd01.png',
            whyUse: 'Esmaga em raio 360° ao redor do Berserker afastando tudo com Blastback.',
            modBadges: [
              { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Giant Rock',
            name: 'Rogue Planet',
            subType: 'Giant Rock',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/36/Wpn_throwingHeavy_boulder_lvlLgnd01.png',
            whyUse: 'Rocha pesada à distância com Stun + Knockback contra mini-chefes perigosos.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Blastback (250")', iconUrl: MOD_ICONS.knockback },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'berserker-speed',
        name: 'Campanha & Speed Farm (Machados)',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: "Melee Power 50 / Fury 75 / Max Health 75 / Ultimate Defense 0 — Tabarzin + Olaf's Justice + War Scythe.",
        whenToUse: 'Campanha (Rookie → Champion) e The Grindhouse para limpar salas rápido e farmar Ouro/XP.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Hand Axe',
            name: 'Tabarzin',
            subType: 'Hand Axe',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/ad/Wpn_axe01_lvlLgnd01.png',
            whyUse: 'Combo de 7 golpes que avança continuamente pela sala com +25% Ouro (Midas Touch).',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Battle Axe',
            name: "Olaf's Justice",
            subType: 'Battle Axe',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/db/Wpn_axe02_lvlLgnd01.png',
            whyUse: 'Ataque carregado duplo quase instantâneo para explodir elites.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Monster Axe',
            name: 'War Scythe',
            subType: 'Monster Axe',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2b/Wpn_axe03_lvlLgnd01.png',
            whyUse: 'Hold attack avança rachando o chão em linha (atravessa paredes).',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'move-speed-up'],
      },
    ],
  },

  ranger: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 (Z) • Long Bow',
        name: "Artemis' Bow",
        subType: 'Long Bow',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png',
        whyUse: 'Maior alcance do jogo e único arco capaz de roletar Uber-Piercing (atravessa 5 inimigos).',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Regular Bow',
        name: 'True Shot',
        subType: 'Regular Bow',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_bow02_lvlLgnd01.png',
        whyUse: 'Tiro alternativo em leque fechado que acerta múltiplas flechas no mesmo chefe de perto.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Heal Scroll',
        name: 'Forbidden Healing Scroll Legendary',
        subType: 'Scroll Heal',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
        whyUse: 'Cura a Ranger e aliados próximos aproveitando Max Mana 50/75.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
      },
    ],
    bestPetId: 'war-rhino',
    petReason: '1.100 HP e Knockback seguram inimigos longe para a Ranger disparar de longe com Artemis’ Bow.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'move-speed-up'],
    powerUpReason: 'Attack Power-Up (+100% dano) multiplica as 3 ondas perfurantes do Arrowstorm.',
    rotationTip: 'Limpe linhas de longe com Artemis’ Bow → use True Shot (leque) em chefes grandes → mire cada onda do Arrowstorm separadamente.',
    variants: [
      {
        id: 'ranger-ur',
        name: 'Default DPS & Cura (Ultimate Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: "Shooting Power 75 / Shooting Speed 75 / Movement Speed 0 / Max Mana 50 — Artemis' Bow + True Shot + Heal Scroll.",
        whenToUse: 'Build padrão recomendada pela Wiki para Ultimate Rampage solo ou em grupo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Long Bow',
            name: "Artemis' Bow",
            subType: 'Long Bow',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png',
            whyUse: 'Único arco com acesso ao modificador Piercing para limpar corredores a distância segura.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Regular Bow',
            name: 'True Shot',
            subType: 'Regular Bow',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_bow02_lvlLgnd01.png',
            whyUse: 'Burst contra chefes grandes com tiro triplo/leque do ataque carregado.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Heal Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            subType: 'Scroll Heal',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Sustentação própria e para aliados em andares com No Regen.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'move-speed-up'],
      },
      {
        id: 'ranger-support',
        name: 'Support (2 Scrolls)',
        mode: 'Support',
        allocationIndex: 1,
        summary: "Shooting Power 75 / Shooting Speed 50 / Movement Speed 25 / Max Mana 50 — Artemis' Bow + Heal & Speed Scrolls.",
        whenToUse: 'Trio/Squad Full: os 25 pts em Movement Speed permitem alcançar aliados rapidamente para curar e dar Speed Boost (40s).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Long Bow',
            name: "Artemis' Bow",
            subType: 'Long Bow',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/Wpn_bow03_lvlLgnd01.png',
            whyUse: 'Dano contínuo sem custo de mana para economizar toda a mana para os 2 Scrolls.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Heal Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            subType: 'Scroll Heal',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Cura em área para os tanques da linha de frente.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Speed Scroll',
            name: 'Forbidden Speed Boost Scroll Legendary',
            subType: 'Scroll Speed',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Aumenta a velocidade de movimento de todos os aliados próximos por 40 segundos.',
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
        name: 'Short Bow Burst & Escape',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: 'Shooting Power 75 / Shooting Speed 0 / Movement Speed 75 / Max Mana 50 — Onyx Bow + Claidheamh Mor + Speed Scroll.',
        whenToUse: 'Build oficial de Short Bow da Wiki: Short Bow já tem velocidade base máxima (0 Shooting Speed), usando Long Sword para saltar para trás!',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Short Bow',
            name: 'Onyx Bow',
            subType: 'Short Bow',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Wpn_bow01_lvlLgnd01.png',
            whyUse: 'Dispara leque largo com +5 flechas extras (Plethora) para derreter alvos grandes de perto.',
            modBadges: [
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Long Sword (Escape)',
            name: 'Claidheamh Mor',
            subType: 'Long Sword',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f9/Wpn_sword03_lvlLgnd01.png',
            whyUse: 'O ataque básico lança a Ranger para trás a grande distância, reposicionando após o burst de Short Bow.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Speed Scroll',
            name: 'Forbidden Speed Boost Scroll Legendary',
            subType: 'Scroll Speed',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Soma com Movement Speed 75/75 (+50% base) para cruzar qualquer masmorra em segundos.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-power-up'],
      },
      {
        id: 'ranger-rush',
        name: 'Rush Build — Speedrun (0 / 75 / 75 / 50)',
        mode: 'Speed Farm',
        allocationIndex: 3,
        summary: 'Shooting Power 0 / Shooting Speed 75 / Movement Speed 75 / Max Mana 50 — Onyx Bow + Claidheamh Mor + Speed Scroll.',
        whenToUse: '4ª build oficial da Wiki: velocidade extrema de movimento e cadência para rushar objetivos, baús e saídas na Campanha/Grindhouse.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Short Bow (Rush)',
            name: 'Onyx Bow',
            subType: 'Short Bow',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Wpn_bow01_lvlLgnd01.png',
            whyUse: 'Limpa bloqueios à queima-roupa com +5 flechas extras e concede +10% Move Speed (Acceleration).',
            modBadges: [
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Acceleration (+10% Move)', isLegendary: true, iconUrl: MOD_ICONS.acceleration },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Long Sword (Backflip)',
            name: 'Claidheamh Mor',
            subType: 'Long Sword',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f9/Wpn_sword03_lvlLgnd01.png',
            whyUse: 'Salto instantâneo para trás para atravessar cercos sem perder ritmo e manter Cover (-25% Ranged).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Speed Scroll',
            name: 'Forbidden Speed Boost Scroll Legendary',
            subType: 'Scroll Speed',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Mantém buff de velocidade de 40s ativo continuamente sobre si e aliados em raio +35% maior.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['move-speed-up', 'health-bomb', 'buster-potion'],
      },
    ],
  },

  sorcerer: {
    weaponLoadout: [
      {
        slotLabel: 'Slot 1 (Z) • Lightning Blast Staff',
        name: 'Electromancer Staff',
        subType: 'Lightning Blast Staff',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_boltStaff02_lvlLgnd01.png',
        whyUse: 'Ataque básico sem custo de mana com Uber-Piercing e ataque carregado em arco que acerta múltiplas vezes.',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Lightning Book (CC)',
        name: 'The Bolt-onomicon',
        subType: 'Lightning Book',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Wpn_spellBook_lightning_lvlLgnd01.png',
        whyUse: 'Raio teleguiado com Shock nativo que encadeia 5 saltos (6 alvos) a cada 1.2s (CD base 3.0s com Ergonomic -60%).',
        modBadges: [
          { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Heal Scroll',
        name: 'Forbidden Healing Scroll Legendary',
        subType: 'Scroll Heal',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
        whyUse: 'Cura explosiva máxima: Unyielding (+50% Poder) multiplica a cura do Scroll junto com Magic Power 75/75.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Unyielding (+50% Cura)', iconUrl: MOD_ICONS.damage },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Empurra inimigos que tentam cercar o Sorcerer quando Volt Shield está recarregando.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'mana-booster'],
    powerUpReason: 'Volt Shield dura até 60s (25.200 dano total) e pode acumular esferas extras se ativado novamente!',
    rotationTip: 'Ative Volt Shield assim que encher → trave grupos com The Bolt-onomicon → dispare Electromancer Staff e cure com Heal Scroll.',
    variants: [
      {
        id: 'sorcerer-ur',
        name: 'Default Staff + Book + Heal (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Magic Power 75 / Mana Regen 50 / Clockwork 75 / Max Mana 0 — Electromancer Staff + The Bolt-onomicon + Heal Scroll.',
        whenToUse: 'Build padrão de Ultimate Rampage: combina DPS perfurante (0 mana), CC em cadeia (Shock 2.5s) e cura forte.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Lightning Blast Staff',
            name: 'Electromancer Staff',
            subType: 'Lightning Blast Staff',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_boltStaff02_lvlLgnd01.png',
            whyUse: 'Cajados roletam Piercing + Attack Speed (custo zero de mana no tiro básico).',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Lightning Book (CC)',
            name: 'The Bolt-onomicon',
            subType: 'Lightning Book',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Wpn_spellBook_lightning_lvlLgnd01.png',
            whyUse: 'Choque nativo em cadeia para 6 alvos a cada 1.2s (Ergonomic reduz o CD base de 3.0s em 60%).',
            modBadges: [
              { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Heal Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            subType: 'Scroll Heal',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Maior cura instantânea do jogo: Unyielding (+50%) escala diretamente a cura do Heal Scroll com Magic Power 75/75.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Unyielding (+50% Cura)', iconUrl: MOD_ICONS.damage },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'mana-booster'],
      },
      {
        id: 'sorcerer-grimoire',
        name: 'Full Support (Book/Nova + 2 Scrolls)',
        mode: 'Support',
        allocationIndex: 1,
        summary: 'Magic Power 50 / Mana Regen 75 / Clockwork 75 / Max Mana 0 — The Bolt-onomicon + Heal & Speed Scrolls.',
        whenToUse: 'Squad Full F20–F25+: Mana Regen 75/75 + Clockwork 75/75 permitem spammar choque em cadeia, cura e velocidade.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Lightning Book',
            name: 'The Bolt-onomicon',
            subType: 'Lightning Book',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Wpn_spellBook_lightning_lvlLgnd01.png',
            whyUse: 'Trava grupos inteiros com Chaining + Cooldown reduzido.',
            modBadges: [
              { label: '5★ Uber-Chaining (5 saltos)', iconUrl: MOD_ICONS.chain },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Heal Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            subType: 'Scroll Heal',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cb/Wpn_scroll_heal_lvlLgnd01.png',
            whyUse: 'Mantém os aliados corpo a corpo vivos em No Regen.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Speed Scroll',
            name: 'Forbidden Speed Boost Scroll Legendary',
            subType: 'Scroll Speed',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c8/Wpn_scroll_speed_lvlLgnd01.png',
            whyUse: 'Compensa a baixa mobilidade natural do Sorcerer e acelera todo o time por 40s.',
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
        slotLabel: "Slot 1 (Z) • Butcher's Knife (Speed 1.5)",
        name: 'Dragon Dicer',
        subType: "Butcher's Knife",
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_cleaver01_lvlLgnd01.png',
        whyUse: 'Cadência base 50% mais rápida (Speed 1.5 vs 1.0): com Sous (7% On-Hit) + Cooking 75/75 gera 50% mais Perus (100% HP)!',
        modBadges: [
          { label: '5★ Sous (7% Comida On-Hit)', iconUrl: MOD_ICONS.food },
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Heavy Frying Pan',
        name: 'Hot Rod Fryer Legendary',
        subType: 'Heavy Frying Pan',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e9/Wpn_pan01_lvl50.png',
        whyUse: 'Única frigideira que roleta Stun (Devastating 4s) para interromper mini-chefes com Barrier (-25% Melee).',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Buff Cooking Pot',
        name: 'Power-Up Master Chef Pot Legendary',
        subType: 'Buff Cooking Pot',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
        whyUse: 'Cozinha Brown Stew (+25% Defesa Steam 1.0), Red Stew (Berserk) e Green Stew (Speed) para todo o time.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Coleta Star Items (Buster) para spammar Meateors e encher a sala de Hambúrgueres de cura.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
    powerUpReason: 'Deixe uma parte da comida gerada para o próprio Chef recuperar Mana — Chef sem mana é time sem comida!',
    rotationTip: 'Sirva Buff Pot antes da onda → bata ultra rápido com Dragon Dicer (Speed 1.5 + Sous) para gerar Perus → trave elites com Hot Rod Fryer.',
    variants: [
      {
        id: 'chef-ur',
        name: 'Default Sustain & Stews (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 0 / Cooking 75 / Max Health 75 / Mana Regen 50 — Dragon Dicer + Hot Rod Fryer + Power-Up Pot.',
        whenToUse: 'Build padrão oficial de Ultimate Rampage (Melee 0): Butcher’s Knife bate 50% mais rápido (Speed 1.5) para maximizar procs de Sous.',
        weaponLoadout: [
          {
            slotLabel: "Slot 1 (Z) • Butcher's Knife (Speed 1.5)",
            name: 'Dragon Dicer',
            subType: "Butcher's Knife",
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/Wpn_cleaver01_lvlLgnd01.png',
            whyUse: 'Speed 1.5 + Speedy + Sous (7% On-Hit) gera 50% mais Perus de 100% HP mesmo contra 1 único chefe!',
            modBadges: [
              { label: '5★ Sous (7% Comida On-Hit)', iconUrl: MOD_ICONS.food },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Heavy Frying Pan',
            name: 'Hot Rod Fryer Legendary',
            subType: 'Heavy Frying Pan',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e9/Wpn_pan01_lvl50.png',
            whyUse: 'Atordoa por 4s com recarga 60% menor e Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Buff Cooking Pot',
            name: 'Power-Up Master Chef Pot Legendary',
            subType: 'Buff Cooking Pot',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
            whyUse: 'Gera +1 porção extra graças ao Cooking 75/75.',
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
        name: 'Full Support (2 Panelas + Heavy Pan)',
        mode: 'Support',
        allocationIndex: 1,
        summary: 'Melee Power 0 / Cooking 50 / Max Health 75 / Mana Regen 75 — Food Pot + Buff Pot + Hot Rod Fryer.',
        whenToUse: 'Squad Full F20–F25+ com Health Scare e No Regen: garante comida e ensopados mesmo sem bater de perto.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Food Cooking Pot',
            name: 'Master Chef Pot Legendary',
            subType: 'Food Cooking Pot',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/af/Wpn_pot_health_lvl01.png',
            whyUse: 'Cozinha refeições completas de cura diretamente no chão para a equipe.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Buff Cooking Pot',
            name: 'Power-Up Master Chef Pot Legendary',
            subType: 'Buff Cooking Pot',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/38/Wpn_pot_buff_lvl01.png',
            whyUse: 'Mantém Brown Stew (+25% Defesa) e Red Stew (Berserk) ativos 100% do tempo.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Heavy Frying Pan',
            name: 'Hot Rod Fryer Legendary',
            subType: 'Heavy Frying Pan',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e9/Wpn_pan01_lvl50.png',
            whyUse: 'Autodefesa com Stun 4s + Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
      },
      {
        id: 'chef-melee',
        name: 'Melee Cleaver & Ranged Knives',
        mode: 'Boss DPS',
        allocationIndex: 2,
        summary: 'Melee Power 75 / Cooking 0 / Max Health 75 / Mana Regen 50 — The Eviscerator + Frying Pan Legendary + Iron Rain.',
        whenToUse: 'Solo na Campanha ou Grindhouse: The Eviscerator (+16 Base Damage) escala pesado com Melee Power 75/75 + facas Ranged.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Meat Cleaver (+16 Base)',
            name: 'The Eviscerator',
            subType: 'Meat Cleaver',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/Wpn_cleaver02_lvlLgnd01.png',
            whyUse: 'Possui +16 de Dano Base adicional, escalando muito mais forte com Melee Power 75/75 e Unyielding (+50%).',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Fast Frying Pan',
            name: 'Frying Pan Legendary',
            subType: 'Fast Frying Pan',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b1/Wpn_pan01_lvl30.png',
            whyUse: 'Única frigideira que roleta Unyielding + Dire para burst crítico corpo a corpo.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Throwing Knives',
            name: 'Iron Rain',
            subType: 'Light Throwing Knives',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/82/Wpn_throwingLight01_lvlLgnd01.png',
            whyUse: 'Arma ranged recomendada pela Wiki para contornar Iron Armor e acertar à distância.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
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
        slotLabel: 'Slot 1 (Z) • Heavy Crossbows',
        name: 'Twin Executioners',
        subType: 'Heavy Crossbows',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
        whyUse: 'Dispara 2 virotes pesados por clique com perfuração de 5 alvos — muito superior às Seeker Crossbows.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Garlic Trap (Stun)',
        name: 'Nasal Buster Garlic Legendary',
        subType: 'Trap Garlic',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
        whyUse: 'Atordoa chefes e hordas no contato escalando com Trap Power 75/75.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Mine Trap (Burst)',
        name: 'Napalm Mines Legendary',
        subType: 'Trap Mines',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png',
        whyUse: 'Minas duram minutos no chão e explodem com +50% Dano (Unyielding) + Trap Power 75/75.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Bloqueia corredores e empurra inimigos diretamente para cima das suas Napalm Mines e Garlic Traps.',
    bestQuickSlots: ['health-bomb', 'attack-speed-up', 'move-speed-up'],
    powerUpReason: 'Nunca colete comida no chão com HP cheio — guarde cada comida para quando sofrer dano (regeneração natural mínima).',
    rotationTip: 'Plante Napalm Mines em corredores estreitos → atraia e trave o chefe na Garlic Trap → derreta com Twin Executioners.',
    variants: [
      {
        id: 'hunter-ur',
        name: 'Default Traps & Crossbow (Padrão Steam 1.0)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Shooting Power 50 / Mana Regen 75 / Trap Power 75 / Max Health 0 — 1 Crossbow + 1 Garlic + 1 Mine.',
        whenToUse: 'Build oficial nº 1 da Wiki para Ultimate Rampage: melhor heroína do modo infinito dominando corredores.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Heavy Crossbows',
            name: 'Twin Executioners',
            subType: 'Heavy Crossbows',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
            whyUse: 'Dano consistente a longa distância contra alvos travados pelas armadilhas.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Garlic Trap (Stun)',
            name: 'Nasal Buster Garlic Legendary',
            subType: 'Trap Garlic',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
            whyUse: 'Stun instantâneo no contato com área ampliada em +35%.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Mine Trap (Burst)',
            name: 'Napalm Mines Legendary',
            subType: 'Trap Mines',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png',
            whyUse: 'Dano explosivo massivo escalando com Trap Power 75/75 e Unyielding (+50%).',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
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
        summary: 'Shooting Power 75 / Mana Regen 50 / Trap Power 75 / Max Health 0 — Blitz Crossbows + The Needler + Napalm Mines.',
        whenToUse: 'Quando você quer maximizar o DPS direto dos virotes (Shooting 75/75) mantendo Minas no teto de dano (Trap Power 75/75).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Dual Crossbows',
            name: 'Blitz Crossbows',
            subType: 'Dual Crossbows',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/Wpn_crossbow02_lvlLgnd01.png',
            whyUse: 'Cadência dupla ultra veloz aproveitando Shooting Power 75/75.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Light Crossbows',
            name: 'The Needler',
            subType: 'Light Crossbows',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/Wpn_crossbow01_lvlLgnd01.png',
            whyUse: 'Perfura fileiras de inimigos enquanto recarrega Garlic Nukes.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Mine Trap',
            name: 'Napalm Mines Legendary',
            subType: 'Trap Mines',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/62/Weapon_mines_001.png',
            whyUse: 'Armadilha auxiliar de alto impacto contra chefes.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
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
        summary: 'Shooting Power 50 / Mana Regen 75 / Trap Power 0 / Max Health 75 — Foco defensivo antes da Ascensão.',
        whenToUse: 'Jogadores solo sem curandeiro que preferem +375 HP extras usando armadilhas apenas para controle (Stun + Root).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Heavy Crossbows',
            name: 'Twin Executioners',
            subType: 'Heavy Crossbows',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/Wpn_crossbow03_lvlLgnd01.png',
            whyUse: 'Fonte principal de dano seguro à distância.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: 'Cover (-25% Ranged)', isLegendary: true, iconUrl: MOD_ICONS.cover },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Garlic Trap (CC)',
            name: 'Nasal Buster Garlic Legendary',
            subType: 'Trap Garlic',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e7/Weapon_garlicTraps_001.png',
            whyUse: 'Stun nativo + Blasting (Choque 2.5s) para travar qualquer perseguidor.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Blasting (Choque 2.5s)', iconUrl: MOD_ICONS.shock },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Firebomb Trap (Root)',
            name: 'Monster Hotel Legendary',
            subType: 'Trap Firebombs',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5d/Weapon_firebombs_001.png',
            whyUse: 'Enraíza grupos por 6s (Suspending) impedindo avanço inimigo.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Suspending (Root 6s)', iconUrl: MOD_ICONS.root },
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
        slotLabel: 'Slot 1 (Z) • Regular Katana (AoE)',
        name: 'Muramasa',
        subType: 'Regular Katana',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
        whyUse: 'Única Katana com Mammoth’s (+35% AoE) e Hold Attack de dano Magic (contorna Iron Armor!) com Barrier (-25% Melee).',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Light Katana (Teleport)',
        name: 'Kusanagi',
        subType: 'Light Katana',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
        whyUse: 'Teleporte + Shadow Strike (após 5 cortes) com Speedy + Dire + Buster Gen para manter a Iron Legion ativa.',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Heavy Katana (Burst)',
        name: 'Shichiseiken',
        subType: 'Heavy Katana',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
        whyUse: 'Maior poder físico bruto do jogo + Hold Attack de dano Ranged (ignora Iron Armor) + Monstrous (400% Crit) + Stamina.',
        modBadges: [
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: '5★ Monstrous (400% Crit)', iconUrl: MOD_ICONS.critDamage },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'night-wolf',
    petReason: 'Acompanha a alta velocidade da Kusanagi coletando estrelas de Buster para manter os 3 clones da Iron Legion (488–635 dano/hit) ativos.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Samurai tem defesa frágil: entre, descarregue o combo com Iron Legion ativa, recupere-se e volte.',
    rotationTip: 'Invoque Iron Legion (3 clones por 30s) → teleporte com Kusanagi (5 cortes = Shadow Strike) → limpe com Muramasa.',
    variants: [
      {
        id: 'samurai-ur',
        name: 'Default Triple Katana (Ultimate Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 50 / Spirit Energy 75 / Movement Speed 0 / Max Health 75 — Muramasa + Kusanagi + Shichiseiken.',
        whenToUse: 'Build padrão oficial de Ultimate Rampage: cobre os 3 tipos de dano nos Hold Attacks (Muramasa = Magic, Kusanagi = Melee, Shichiseiken = Ranged) para furar Iron Armor!',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Regular Katana (AoE)',
            name: 'Muramasa',
            subType: 'Regular Katana',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
            whyUse: 'Única Katana com Mammoth’s (+35% AoE) e ataque carregado (Hold) de dano Mágico.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Light Katana (Teleport)',
            name: 'Kusanagi',
            subType: 'Light Katana',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
            whyUse: 'Ativa Shadow Strike rapidamente e recarrega Iron Legion.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Heavy Katana (Burst)',
            name: 'Shichiseiken',
            subType: 'Heavy Katana',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/97/Wpn_katana02_lvlLgnd01.png',
            whyUse: 'Finalizador de elites com crítico de 400% e ataque carregado (Hold) de dano Ranged contra Iron Armor.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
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
        name: 'Quick Build (Speed Farm & Hit-and-Run)',
        mode: 'Speed Farm',
        allocationIndex: 1,
        summary: "Melee Power 0 / Spirit Energy 75 / Movement Speed 50 / Max Health 75 — Kusanagi + Muramasa + Death's Stars.",
        whenToUse: 'Build rápida oficial da Wiki (+33.35% Move Speed + 25% Attack Speed): ideal para Speed Farm e hit-and-run seguro.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Light Katana (Teleport)',
            name: 'Kusanagi',
            subType: 'Light Katana',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fb/Wpn_katana03_lvlLgnd01.png',
            whyUse: 'Cruza salas em segundos com Midas Touch (+25% Ouro).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Midas Touch (+25% Ouro)', isLegendary: true, iconUrl: MOD_ICONS.midas },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Regular Katana (AoE)',
            name: 'Muramasa',
            subType: 'Regular Katana',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Wpn_katana01_lvlLgnd01.png',
            whyUse: 'Limpa grupos em movimento mantendo Barrier (-25% Melee).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Throwing Shurikens',
            name: "Death's Stars",
            subType: 'Light Throwing Shurikens',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3e/Wpn_throwingLight02_lvlLgnd01.png',
            whyUse: 'Finaliza inimigos explosivos à distância acumulando Veneno (Toxic 20%/8s).',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Toxic (Veneno 20% / 8s)', iconUrl: MOD_ICONS.poison },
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
        slotLabel: 'Slot 1 (Z) • Fireball Glove',
        name: 'Drake Glove',
        subType: 'Flame Fireball Glove',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
        whyUse: 'Ataque carregado dispara bola de plasma perfurante que atravessa fileiras inteiras escalando com Fire Burst 50/75.',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Flame Meteor Orb',
        name: 'Apophis',
        subType: 'Flame Meteor Orb',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
        whyUse: 'Invoca meteoro com Stun de 4s logo após agrupar a sala com o Flame Vortex.',
        modBadges: [
          { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Flame Pulse Rune',
        name: 'Ignis Impulsio Rune',
        subType: 'Flame Pulse Rune',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/84/Wpn_rune03_lvlLgnd01.png',
        whyUse: 'Explosão defensiva ao redor do Pyromancer com Mammoth’s (+35% AoE) contra inimigos corpo a corpo.',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
    ],
    bestPetId: 'war-rhino',
    petReason: 'Mantém inimigos melee afastados enquanto o Pyromancer dispara Drake Glove e Apophis em segurança.',
    bestQuickSlots: ['health-bomb', 'mana-booster', 'buster-potion'],
    powerUpReason: 'Pyromancer é imune a armadilhas de fogo no chão — use-as a seu favor para atrair hordas!',
    rotationTip: 'Dispare Drake Glove de longe → quando cercado, ative Flame Vortex para puxar tudo e solte Apophis + Ignis Impulsio.',
    variants: [
      {
        id: 'pyro-ur',
        name: 'Default Burst & Controle (Ultimate Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Burning Damage 0 / Fire Burst Damage 50 / Mana Upgrade 75 / Max Health 75 — Drake Glove + Apophis + Ignis Impulsio.',
        whenToUse: 'Build padrão oficial de Ultimate Rampage: equilibra HP máximo (+150 HP), mana alta e Stun em área.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Fireball Glove',
            name: 'Drake Glove',
            subType: 'Flame Fireball Glove',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Plasma perfurante de longo alcance escalando com Fire Burst 50/75.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Flame Meteor Orb',
            name: 'Apophis',
            subType: 'Flame Meteor Orb',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
            whyUse: 'Atordoa toda a sala por 4s após o puxão do Flame Vortex.',
            modBadges: [
              { label: '5★ Devastating (Stun 4s)', iconUrl: MOD_ICONS.stun },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Flame Pulse Rune',
            name: 'Ignis Impulsio Rune',
            subType: 'Flame Pulse Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/84/Wpn_rune03_lvlLgnd01.png',
            whyUse: 'Única Runa de Fogo que roleta Mammoth’s (+35% AoE) + Ergonomic.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'defense-up', 'buster-potion'],
      },
      {
        id: 'pyro-dps',
        name: 'Full DPS (Spread Glove + Staff + Dive Rune)',
        mode: 'Boss DPS',
        allocationIndex: 1,
        summary: 'Burning Damage 50 / Fire Burst Damage 75 / Mana Upgrade 75 / Max Health 0 — Dragon Glove + Inferno Staff + Ignis Ictus.',
        whenToUse: 'Com tanque/Battle Chef na frente: maior explosão mágica do jogo somando Fire Burst 75 + Burning 50.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Spread Shot Glove',
            name: 'Dragon Glove',
            subType: 'Spread Shot Glove',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Dispara rajada espalhada com +5 projéteis (Plethora) e queimadura máxima.',
            modBadges: [
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Flame Staff',
            name: 'Inferno Staff',
            subType: 'Flame Thrower Staff',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7d/Wpn_staffPyro02_lvlLgnd01.png',
            whyUse: 'Lança-chamas contínuo de altíssimo DPS a média distância.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Flame Dive Rune',
            name: 'Ignis Ictus Rune',
            subType: 'Flame Dive Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/50/Wpn_rune02_lvlLgnd01.png',
            whyUse: 'Mergulho explosivo com recarga reduzida em 60%.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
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
        summary: 'Burning Damage 75 / Fire Burst Damage 0 / Mana Upgrade 50 / Max Health 75 — Drake Glove + Ignis Moirus + Apophis.',
        whenToUse: 'Para kitar chefes e hordas grandes deixando paredes de fogo e queimadura contínua (+225 DoT).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Fireball Glove',
            name: 'Drake Glove',
            subType: 'Flame Fireball Glove',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/d7/Wpn_gloves01_lvlLgnd01.png',
            whyUse: 'Aplica Blazing em fileiras inteiras com Uber-Piercing.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
              { label: 'Comprehend (-25% Magic)', isLegendary: true, iconUrl: MOD_ICONS.comprehend },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Flame Wall Rune',
            name: 'Ignis Moirus Rune',
            subType: 'Flame Wall Rune',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/dc/Wpn_rune01_lvlLgnd01.png',
            whyUse: 'Incendeia paredes e corredores com baixo custo de mana.',
            modBadges: [
              { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
              { label: '5★ Brilliant (-60% Mana)', iconUrl: MOD_ICONS.manaCost },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Flame Meteor Orb',
            name: 'Apophis',
            subType: 'Flame Meteor Orb',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/Wpn_orbs01_lvlLgnd01.png',
            whyUse: 'Meteoro com queimadura e recarga reduzida.',
            modBadges: [
              { label: '5★ Blazing (50%/5s)', iconUrl: MOD_ICONS.burning },
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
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
        slotLabel: 'Slot 1 (Z) • Dash Spear',
        name: 'Spear of the Heavens',
        subType: 'Dash Spear',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
        whyUse: 'Investida devastadora de 5 hits que elimina mini-chefes e permite hit-and-run veloz com Super Speed 75/75.',
        modBadges: [
          { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
          { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
          { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
        ],
      },
      {
        slotLabel: 'Slot 2 (X) • Snare Spear (Pull + Stun)',
        name: 'Legendary Snare Spear',
        subType: 'Snare Spear',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b0/Wpn_dragonSpear04_lvlLgnd01.png',
        whyUse: 'Custa só 4 de mana: Plethora (+5 projéteis) + Uber-Piercing lança um leque que puxa e aplica Stun nativo (1–2s) no grupo inteiro!',
        modBadges: [
          { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
          { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
          { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
        ],
      },
      {
        slotLabel: 'Slot 3 (C) • Defense Dragon Charm',
        name: "Tch'lok'vuu Lorx'nar's Scale",
        subType: 'Defense Charm',
        imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
        whyUse: 'Quanto mais inimigos a explosão atingir, mais forte é o buff de Defesa — Mammoth’s (+35% AoE) + Ergonomic (CD 10s → 4s)!',
        modBadges: [
          { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
          { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
          { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
        ],
      },
    ],
    bestPetId: 'vorpal-bunny',
    petReason: 'Ataca junto aos 4 Dragon Hatchlings (30s) aproveitando os buffs em área dos Dragon Charms.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'attack-power-up'],
    powerUpReason: 'Quanto mais inimigos o Dragon Charm atingir ao explodir, maior o ganho do buff para o grupo!',
    rotationTip: 'Puxe e atordoe com Legendary Snare Spear → estoure o Dragon Charm no grupo puxado → finalize com o charge de 5 hits da Spear of the Heavens.',
    variants: [
      {
        id: 'dk-ur',
        name: 'Semi-Ofensivo / Semi-Suporte (Padrão Wiki)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: "Melee Power 0 / Super Speed 75 / Max Health 75 / Max Mana 50 — Dash Spear + Snare Spear + Defense Charm.",
        whenToUse: 'Loadout mais efetivo da Wiki para Ultimate Rampage: combina investida de 5 hits, puxão com stun nativo e buff de Defesa.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Dash Spear',
            name: 'Spear of the Heavens',
            subType: 'Dash Spear',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
            whyUse: 'Arma principal obrigatória (Z): alta cadência + charge de 5 hits.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Snare Spear',
            name: 'Legendary Snare Spear',
            subType: 'Snare Spear',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b0/Wpn_dragonSpear04_lvlLgnd01.png',
            whyUse: 'Leque com +5 lanças perfurantes (custo 4 mana) que puxam múltiplos alvos e aplicam Stun nativo de 1–2s.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Plethora (+5 projéteis)', iconUrl: MOD_ICONS.piercing },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Defense Dragon Charm',
            name: "Tch'lok'vuu Lorx'nar's Scale",
            subType: 'Defense Charm',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
            whyUse: 'Raio +35% maior atinge todo o grupo puxado pela Snare Spear, maximizando o bônus de Defesa do time a cada 4s.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Stamina (+HP)', isLegendary: true, iconUrl: MOD_ICONS.stamina },
            ],
          },
        ],
        bestPetId: 'vorpal-bunny',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'attack-power-up'],
      },
      {
        id: 'dk-support',
        name: 'Full Support (Dash Spear + 2 Dragon Charms)',
        mode: 'Support',
        allocationIndex: 1,
        summary: "Melee Power 0 / Super Speed 75 / Max Health 50 / Max Mana 75 — Dash Spear + Scale Charm + Claw Charm.",
        whenToUse: 'Estilo oficial "Fully Support" da Wiki para Trio/Squad: mantém buffs de Defesa e Ataque ativos o tempo inteiro.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Dash Spear',
            name: 'Spear of the Heavens',
            subType: 'Dash Spear',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/d/df/Wpn_dragonSpear01_lvlLgnd01.png',
            whyUse: 'Mobilidade e autodefesa entre as rotações dos dois Dragon Charms.',
            modBadges: [
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: '5★ Dire (25% Crit)', iconUrl: MOD_ICONS.critChance },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Defense Charm',
            name: "Tch'lok'vuu Lorx'nar's Scale",
            subType: 'Defense Charm',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/a4/Wpn_dragonArtifact01_lvlLgnd01.png',
            whyUse: 'Prioridade nº 1 do suporte: reduz drasticamente o dano recebido pelo esquadrão.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Barrier (-25% Melee)', isLegendary: true, iconUrl: MOD_ICONS.barrier },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Attack Charm',
            name: "S'nar'ga'bleth Fler'darg's Claw",
            subType: 'Attack Charm',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/13/Wpn_dragonArtifact02_lvlLgnd01.png',
            whyUse: 'Segundo Charm com área +35% ampliada para acertar mais inimigos e multiplicar o Ataque do grupo e dos 4 dragões.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
              { label: 'Aptitude (+Mana)', isLegendary: true, iconUrl: MOD_ICONS.aptitude },
            ],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'dk-melee',
        name: 'Full Ofensivo (Halberd + Strike Spear + Claw Charm)',
        mode: 'Boss DPS',
        allocationIndex: 2,
        summary: "Melee Power 75 / Super Speed 75 / Max Health 50 / Max Mana 0 — Gunnar's Atgeir + Strike Spear + Claw Charm.",
        whenToUse: 'Estilo oficial "Fully Offensive" da Wiki: cobre dano Melee e Ranged (contra Iron Armor) com buff de Ataque.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Halberd',
            name: "Gunnar's Atgeir",
            subType: 'Halberd',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9c/Wpn_dragonBlade01_lvlLgnd01.png',
            whyUse: 'Escala com Melee Power 75/75 e fortalece o pet e os 4 dragões com Animal Fury.',
            modBadges: [
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: '5★ Speedy (+50% Vel)', iconUrl: MOD_ICONS.attackSpeed },
              { label: 'Animal Fury (+Pet Dano)', isLegendary: true, iconUrl: MOD_ICONS.animalFury },
            ],
          },
          {
            slotLabel: 'Slot 2 (X) • Strike Throwing Spear',
            name: 'Legendary Strike Spear',
            subType: 'Strike Spear',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/87/Wpn_dragonSpear03_lvlLgnd01.png',
            whyUse: 'Lança de arremesso de alto dano contra inimigos resistentes a Melee.',
            modBadges: [
              { label: '5★ Uber-Piercing (5 alvos)', iconUrl: MOD_ICONS.piercing },
              { label: '5★ Unyielding (+50% Dano)', iconUrl: MOD_ICONS.damage },
              { label: 'Buster Gen', isLegendary: true, iconUrl: MOD_ICONS.busterGen },
            ],
          },
          {
            slotLabel: 'Slot 3 (C) • Attack Charm',
            name: "S'nar'ga'bleth Fler'darg's Claw",
            subType: 'Attack Charm',
            imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/13/Wpn_dragonArtifact02_lvlLgnd01.png',
            whyUse: 'Abre espaço em raio +35% maior (custo fixo de apenas 8 mana) e multiplica seu burst ofensivo a cada 4s.',
            modBadges: [
              { label: '5★ Ergonomic (-60% CD)', iconUrl: MOD_ICONS.cooldown },
              { label: "5★ Mammoth's (+35% AoE)", iconUrl: MOD_ICONS.aoe },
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
      'A composição mais estável para vencer o Andar 25 e alcançar o Andar 26: controle de área com Wrath + Stardestroyer, cura infinita do Chef, proteção elétrica do Sorcerer e DPS/Scrolls da Ranger.',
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
      'Focada em limpar salas em segundos com alta mobilidade (Kusanagi, Spear of the Heavens, Flame Vortex) e bônus de Midas Touch (+25% ouro) + Brain Trust (+25% XP).',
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
        whyItWorks: 'Twin Executioners + Nasal Buster Garlic (stun) + Napalm Mines. Controle total de corredores com Cover.',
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
        whyItWorks: 'Dupla mais segura do jogo: Wrath + Stardestroyer seguram as hordas enquanto o Chef cura (Peru 100% HP) e aplica Brown Stew (+25% Defesa Steam 1.0).',
      },
      {
        name: 'Vampire Hunter + Sorcerer',
        heroes: ['vampire_hunter', 'sorcerer'],
        whyItWorks: 'Volt Shield + The Bolt-onomicon protegem a Caçadora enquanto ela derrete chefes com Crossbows + Minas.',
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
      'Contra Miniboss Mayhem, juntem os inimigos com Wrath/Stardestroyer ou Flame Vortex antes do Burst.',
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
        whyItWorks: 'A composição mais estável do Ultimate Rampage: 2 Martelos + Stews/Cura + Volt Shield + Arrowstorm/Scrolls.',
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
