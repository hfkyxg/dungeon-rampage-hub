import type { HeroId } from './heroes';
import { CONFIRMED_WEAPONS, LEGENDARY_MODIFIERS, STANDARD_MODIFIERS } from './weapons';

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

/** Resolve imageUrl + subType de uma arma do catálogo oficial. */
function weaponRef(name: string): { imageUrl: string; subType?: string } {
  const w = CONFIRMED_WEAPONS.find((x) => x.name === name);
  return { imageUrl: w?.imageUrl ?? '', subType: w?.subType };
}

const STD_BADGE_ICONS = new Map<string, string>();
for (const m of STANDARD_MODIFIERS) {
  for (const t of m.tiers) {
    if (m.iconUrl && !STD_BADGE_ICONS.has(t.label)) STD_BADGE_ICONS.set(t.label, m.iconUrl);
  }
}

const LEG_BADGE_ICONS = new Map<string, string>();
for (const l of LEGENDARY_MODIFIERS) {
  if (l.iconUrl) LEG_BADGE_ICONS.set(l.name, l.iconUrl);
}

/** Badge padrão 5★ com ícone oficial resolvido do tier. */
function sb(label: string, effect: string): ModBadge {
  return { label: `5★ ${label} (${effect})`, iconUrl: STD_BADGE_ICONS.get(label) ?? MOD_ICONS.damage };
}

/** Badge lendário com ícone oficial resolvido do catálogo. */
function lb(name: string, effect?: string): ModBadge {
  const iconUrl = LEG_BADGE_ICONS.get(name) ?? MOD_ICONS.busterGen;
  return { label: effect ? `${name} (${effect})` : name, isLegendary: true, iconUrl };
}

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
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Health Bomb salva após o Berserk; Buster Potion mantém a fúria.',
    rotationTip: 'Agrupe/desacelere com Champions Boomerang → alterne Wrath e Stardestroyer para Stun infinito → use Berserk nos picos de dano.',
    variants: [
      {
        id: 'berserker-ur',
        name: 'Zone Control (2 Martelos + Boomerang)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 0 / Fury 75 / Max Health 75 / Ultimate Defense 50 — Build oficial da Wiki para Ultimate Rampage.',
        whenToUse: 'UR F10–F25+: controla salas e protege o time. Battle Hammer/War Mallet não escalam com Melee Power.',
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
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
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
        bestQuickSlots: ['health-bomb', 'defense-up', 'buster-potion'],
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
      {
        id: 'berserker-odin',
        name: 'Tri-Hammer Stun-lock (3 Martelos)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary:
          'Zone Control (Melee 0 / Fury 75 / HP 75 / UltDef 50) com 3 martelos — CDs de Stun 4s alternados sem o Boomerang.',
        whenToUse:
          'UR F4+ com CC no squad: maximiza stun-lock melee. Substitui o Boomerang quando Sorcerer/VH já travam a sala.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Battle Hammer',
            name: 'Wrath',
            ...weaponRef('Wrath'),
            whyUse: 'Impacto em linha — Ergonomic derruba o CD de 3.5s para 1.4s e Devastating atordoa 4s.',
            modBadges: [sb('Devastating', 'Stun 4s'), sb('Ergonomic', '-60% CD'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Heavier Hammer',
            name: "Odin's Fist",
            ...weaponRef("Odin's Fist"),
            whyUse: 'Devastating + Blastback empurra a horda para longe enquanto recarrega — 3º CD de Stun na rotação.',
            modBadges: [sb('Devastating', 'Stun 4s'), sb('Blastback', '250" Knockback'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 3 (C) • War Mallet',
            name: 'Stardestroyer',
            ...weaponRef('Stardestroyer'),
            whyUse: 'Fecha a rotação com o 2º impacto (CD 2.5s) e área +35% maior (Mammoth’s).',
            modBadges: [sb('Devastating', 'Stun 4s'), sb("Mammoth's", '+35% AoE'), lb('Stamina', '+HP')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'defense-up', 'buster-potion'],
      },
      {
        id: 'berserker-skirmisher',
        name: 'Skirmisher (Machado + Boomerang + Rocha)',
        mode: 'Speed Farm',
        allocationIndex: 3,
        summary:
          'Melee 75/75 (+225) + Fury 75/75 com os 3 tipos de arma do Berserker — Hand Axe é o baseline de DPS da wiki em M75F75.',
        whenToUse:
          'Campanha/Grindhouse: Tabarzin com Midas Touch (+25% ouro). Não use em UR alto (0 Ultimate Defense).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Hand Axe',
            name: 'Tabarzin',
            ...weaponRef('Tabarzin'),
            whyUse: 'Combo de 7 golpes que avança pela sala — melhor DPS da tabela wiki em M75F75 + farm de ouro.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Speedy', '+50% Vel'), lb('Midas Touch', '+25% Ouro')],
          },
          {
            slotLabel: 'Slot 2 (X) • Battlerang',
            name: 'Champions Boomerang Legendary',
            ...weaponRef('Champions Boomerang Legendary'),
            whyUse: 'Ataque básico ranged em AoE — limpa fileiras à distância sem parar o avanço do machado.',
            modBadges: [sb('Dire', '25% Crit'), sb('Speedy', '+50% Vel'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Giant Rock',
            name: 'Rogue Planet',
            ...weaponRef('Rogue Planet'),
            whyUse: 'Ranged cooldown de alto dano single-target para elites com Stun 4s + Knockback.',
            modBadges: [sb('Devastating', 'Stun 4s'), sb('Blastback', '250" Knockback'), lb('Stamina', '+HP')],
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
    petReason: '1.100 HP e Knockback mantêm inimigos longe para a Ranger disparar.',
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
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'ranger-shortbow',
        name: 'Short Bow Burst & Escape',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: 'Shooting Power 75 / Shooting Speed 0 / Movement Speed 75 / Max Mana 50 — Onyx Bow + Claidheamh Mor + Speed Scroll.',
        whenToUse: 'Short Bow da wiki: velocidade base máxima (0 Shooting Speed) — use Long Sword para recuar.',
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
      {
        id: 'ranger-snare',
        name: 'Snare Mana Engine (2 Scrolls)',
        mode: 'Support',
        allocationIndex: 1,
        summary:
          'Support oficial (Shooting 75 / Speed 50 / Move 25 / Mana 50) com Snare Scroll — roda sem custo de mana e devolve mana ao acertar.',
        whenToUse:
          'Squad em UR com kill switches (No Regen/Swift): você vira a mana do time, prendendo e curando sem acabar.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Regular Bow',
            name: "Artemis' Bow",
            ...weaponRef("Artemis' Bow"),
            whyUse: 'Dano de longe sem custo de mana para reservar todo o pool de mana para os scrolls.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Unyielding', '+50% Dano'), lb('Cover', '-25% Ranged')],
          },
          {
            slotLabel: 'Slot 2 (X) • Magic Scroll',
            name: 'Forbidden Magic Snare Scroll legendary',
            ...weaponRef('Forbidden Magic Snare Scroll legendary'),
            whyUse: 'Sem mana, perfura e restaura mana ao acertar (5 mana/alvo, até 25 por uso); Suspending trava 6s.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Suspending', 'Root 6s'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Magic Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            ...weaponRef('Forbidden Healing Scroll Legendary'),
            whyUse: 'Cura a Ranger e aliados próximos; Unyielding (+50%) multiplica a cura em área.',
            modBadges: [sb('Unyielding', '+50% Cura'), sb('Brilliant', '-60% Mana'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'defense-up'],
      },
      {
        id: 'ranger-arrowstorm',
        name: 'Arrowstorm Precision Volley (Buster Nuke)',
        mode: 'Boss DPS',
        allocationIndex: 0,
        summary:
          'Shooting 75/75: Arrowstorm = 3 ondas × 9 flechas × 693 no 1º hit, com Buster Gen em 2 armas.',
        whenToUse:
          'Chefes e minibosses de UR/Grindhouse: preencha o buster durante a sala e descarregue as 3 ondas com Attack Power-Up ativo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Regular Bow',
            name: 'True Shot',
            ...weaponRef('True Shot'),
            whyUse: 'Tiro alternativo acerta múltiplas flechas no mesmo chefe de perto — melhor burst single-target com Shooting 75/75.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Dire', '25% Crit'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Regular Bow',
            name: "Artemis' Bow",
            ...weaponRef("Artemis' Bow"),
            whyUse: 'Maior alcance + Uber-Piercing para limpar o caminho até o chefe sem gastar mana.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Speedy', '+50% Vel'), lb('Cover', '-25% Ranged')],
          },
          {
            slotLabel: 'Slot 3 (C) • Magic Scroll',
            name: 'Forbidden Speed Boost Scroll Legendary',
            ...weaponRef('Forbidden Speed Boost Scroll Legendary'),
            whyUse: 'Buff de movimento de 40s para o time inteiro dodar o boss enquanto você mira o Arrowstorm.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Brilliant', '-60% Mana'), lb('Buster Gen', '+1 Buster/abate')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['buster-potion', 'attack-power-up', 'health-bomb'],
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
    petReason: 'Empurra quem tenta cercar o Sorcerer enquanto o Volt Shield recarrega.',
    bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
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
        bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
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
        bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
      },
      {
        id: 'sorcerer-storm',
        name: 'Storm Channeler (Thunderstorm)',
        mode: 'Boss DPS',
        allocationIndex: 0,
        summary:
          'Thunderstorms & You com Ergonomic (tap 3s → 1.2s) + Snare Scroll financiando o canal (0 mana, +5 por alvo) + Bolt-onomicon de CC.',
        whenToUse:
          'Chefe/elite com pressão mágica: a raiz do Snare prende o alvo dentro do Thunderstorm.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Thunderstorm Book',
            name: "'Thunderstorms & You' by Nikola Tesla",
            ...weaponRef("'Thunderstorms & You' by Nikola Tesla"),
            whyUse: 'Maior rajada mágica de área: hold CD 0.5s por 45 mana + choque; tap cai de 3s para 1.2s com Ergonomic.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Blasting', 'Choque 2.5s'), lb('Comprehend', '-25% Magic')],
          },
          {
            slotLabel: 'Slot 2 (X) • Lightning Book',
            name: 'The Bolt-onomicon',
            ...weaponRef('The Bolt-onomicon'),
            whyUse: 'CC de cadeia (5 saltos) a cada 1.2s segura a horda enquanto o Thunderstorm cai; Shock nativo.',
            modBadges: [sb('Uber-Chaining', '5 saltos'), sb('Ergonomic', '-60% CD'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Magic Scroll',
            name: 'Forbidden Magic Snare Scroll legendary',
            ...weaponRef('Forbidden Magic Snare Scroll legendary'),
            whyUse: 'Única fonte de mana: 0 de custo, perfura 5 alvos e devolve 5 mana por alvo + Root 6s.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Suspending', 'Root 6s'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'mana-potion', 'attack-power-up'],
      },
      {
        id: 'sorcerer-arc',
        name: 'Arc Warden (Cajados de Suporte)',
        mode: 'Support',
        allocationIndex: 1,
        summary:
          'Support (Mana Regen 75/75): Warlock (tap 0 mana) + Polaris (knockback) — básicos sem custo de mana.',
        whenToUse:
          'Squad Full F20–F25+ onde o time melee precisa sair do cerco: Slow + Nova criam espaço e o Heal Scroll cobre o burst curativo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Lightning Arc Staff',
            name: 'Warlock Staff',
            ...weaponRef('Warlock Staff'),
            whyUse: 'Básico/carga sem custo de mana com Slow 2s e perfuração de 10 alvos — peel à distância.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Unyielding', '+50% Dano'), lb('Comprehend', '-25% Magic')],
          },
          {
            slotLabel: 'Slot 2 (X) • Lightning Nova Staff',
            name: 'Polaris Staff',
            ...weaponRef('Polaris Staff'),
            whyUse: 'Lightning Nova do hold empurra com knockback 60 (20 mana) para re-posicionar aliados; tap é de graça.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Speedy', '+50% Vel'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Magic Scroll',
            name: 'Forbidden Healing Scroll Legendary',
            ...weaponRef('Forbidden Healing Scroll Legendary'),
            whyUse: 'Cura em área para os aliados melee; Ergonomic derruba o CD do canal em 60%.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Unyielding', '+50% Cura'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'mana-potion', 'move-speed-up'],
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
    petReason: 'Coleta Star Items (Buster) para spammar Meateors e curar a sala.',
    bestQuickSlots: ['health-bomb', 'party-power-ups', 'brown-stew'],
    powerUpReason: 'Guarde comida para o Chef recuperar Mana — sem mana, sem comida!',
    rotationTip: 'Buff Pot antes da onda → Dragon Dicer ultra rápido gera Perus → trave elites com Hot Rod Fryer.',
    variants: [
      {
        id: 'chef-ur',
        name: 'Default Sustain & Stews (Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 0 / Cooking 75 / Max Health 75 / Mana Regen 50 — Dragon Dicer + Hot Rod Fryer + Power-Up Pot.',
        whenToUse: 'UR padrão (Melee 0): Butcher’s Knife bate 50% mais rápido (Speed 1.5) para procs de Sous.',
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
      {
        id: 'chef-bacon',
        name: 'Bacon Reaper (Burst de Chefe)',
        mode: 'Boss DPS',
        allocationIndex: 2,
        summary:
          'Melee Build oficial com Porky’s Revenge (+123/+284 base, hold Repeater) + Hot Rod Fryer (Stun 4s) para abrir janelas de burst.',
        whenToUse:
          'Solo Boss DPS (campanha/Grindhouse): a família Bacon Booster dá o maior base damage do Chef.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Bacon Booster',
            name: "Porky's Revenge",
            ...weaponRef("Porky's Revenge"),
            whyUse: 'Maior dano base do jogo (+123/+284 por hit) e hold Repeater acelera a cadência a cada golpe.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Speedy', '+50% Vel'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Heavy Frying Pan',
            name: 'Hot Rod Fryer Legendary',
            ...weaponRef('Hot Rod Fryer Legendary'),
            whyUse: 'Stun 4s para congelar o chefe/mini-boss enquanto o Repeater acelera; Barrier no face-tank.',
            modBadges: [sb('Devastating', 'Stun 4s'), sb('Ergonomic', '-60% CD'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 3 (C) • Crossbow',
            name: 'Iron Rain',
            ...weaponRef('Iron Rain'),
            whyUse: 'Cobertura ranged perfurante (5 alvos) para mobs imunes a melee — o Chef causa dano Melee e Ranged.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Unyielding', '+50% Dano'), lb('Stamina', '+HP')],
          },
        ],
        bestPetId: 'vorpal-bunny',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
      },
      {
        id: 'chef-slow',
        name: 'Slow Kitchen (Suporte de Controle)',
        mode: 'Support',
        allocationIndex: 1,
        summary:
          'Support (Cooking 50/75): Dragon Dicer + Gordo’s Pan + Food Pot — 2 armas gerando comida sempre.',
        whenToUse:
          'Squad em andares altos (Health Scare/No Regen): Slow/Root na entrada e Steak (75% HP) para o time.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Butcher’s Knife',
            name: 'Dragon Dicer',
            ...weaponRef('Dragon Dicer'),
            whyUse: 'Speed 1.5 (50% mais rápido) maximiza os procs de Sous (7%) para espalhar comidas de 75% HP.',
            modBadges: [sb('Sous', '7% Comida'), sb('Speedy', '+50% Vel'), lb('Midas Touch', '+25% Ouro')],
          },
          {
            slotLabel: 'Slot 2 (X) • Normal Pan',
            name: "Gordo's Pan",
            ...weaponRef("Gordo's Pan"),
            whyUse: 'CC da build: Slow 6s / Root 6s com Ergonomic mantendo o controle sempre ativo na entrada.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Impeding', 'Slow 6s'), lb('Stamina', '+HP')],
          },
          {
            slotLabel: 'Slot 3 (C) • Cooking Pot',
            name: 'Master Chef Pot Legendary',
            ...weaponRef('Master Chef Pot Legendary'),
            whyUse: 'Food Pot serve Steak (75% HP) no chão para os aliados; Ergonomic + Brilliant cortam custo e recarga.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb('Brilliant', '-60% Mana'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'green-stew'],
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
    petReason: 'Bloqueia corredores e joga inimigos em cima das Napalm Mines e Garlic Traps.',
    bestQuickSlots: ['health-bomb', 'attack-speed-up', 'move-speed-up'],
    powerUpReason: 'Não colete comida com HP cheio — guarde para quando tomar dano.',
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
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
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
      {
        id: 'vh-ascension',
        name: 'Ascensão Full-Stack (300 pts)',
        mode: 'Ultimate Rampage',
        allocationIndex: 3,
        summary:
          'Pós-10 Ascensões (4×75): +225 Shooting, +375 HP, Mina a 750.975 dmg e Garlic Nuke 6×662.',
        whenToUse:
          'Push de UR pós-10 Ascensões no F20–F25+/Troféu 26 — é a única alocação que pega os 4 atributos no teto ao mesmo tempo.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Repeating Crossbow',
            name: 'Blitz Crossbows',
            ...weaponRef('Blitz Crossbows'),
            whyUse: 'Cadência dupla escala melhor com Shooting 75/75 mantendo a regra da wiki (1 crossbow + 1 alho + 1 mina).',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Speedy', '+50% Vel'), lb('Cover', '-25% Ranged')],
          },
          {
            slotLabel: 'Slot 2 (X) • Garlic Trap',
            name: 'Nasal Buster Garlic Legendary',
            ...weaponRef('Nasal Buster Garlic Legendary'),
            whyUse: 'Stun no contato com área +35% (Mammoth’s) e CD −60% para travar chefes enquanto as minas carregam.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb("Mammoth's", '+35% AoE'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Mine Trap',
            name: 'Napalm Mines Legendary',
            ...weaponRef('Napalm Mines Legendary'),
            whyUse: 'Mina lendária com 750.975 de dano na tabela wiki a Trap Power 75/75, durando minutos no chão.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Ergonomic', '-60% CD'), lb('Stamina', '+HP')],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'vh-traps',
        name: 'Traps Build (Wiki — Armadilhas como Dano Principal)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary:
          'Armadias como dano principal (Mina 750.975 / Alho / Firebomb com Trap 75/75); crossbow lateral.',
        whenToUse:
          'Hordas densas e Miniboss Mayhem: minas + alho no spawn, atraia a onda e finalize com Needler.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Mine Trap',
            name: 'Napalm Mines Legendary',
            ...weaponRef('Napalm Mines Legendary'),
            whyUse: 'Dano principal da build: 750.975 por mina com Trap Power 75/75 + Unyielding (+50%).',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Ergonomic', '-60% CD'), lb('Stamina', '+HP')],
          },
          {
            slotLabel: 'Slot 2 (X) • Garlic Trap',
            name: 'Nasal Buster Garlic Legendary',
            ...weaponRef('Nasal Buster Garlic Legendary'),
            whyUse: 'Stun nativo no contato (Garlic Nuke 662×6) para conter o avanço enquanto as minas explodem.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb("Mammoth's", '+35% AoE'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Crossbow',
            name: 'The Needler',
            ...weaponRef('The Needler'),
            whyUse: 'Dano lateral perfurante (5 alvos) barato em mana; Cover porque o Buster Gen já está no Alho.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Dire', '25% Crit'), lb('Cover', '-25% Ranged')],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'move-speed-up'],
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
    petReason: 'Coleta estrelas de Buster para manter os 3 clones da Iron Legion (488–635 dano/hit) ativos.',
    bestQuickSlots: ['health-bomb', 'attack-power-up', 'buster-potion'],
    powerUpReason: 'Defesa frágil: entre, descarregue com Iron Legion, recupere-se e volte.',
    rotationTip: 'Invoque Iron Legion (3 clones por 30s) → teleporte com Kusanagi (5 cortes = Shadow Strike) → limpe com Muramasa.',
    variants: [
      {
        id: 'samurai-ur',
        name: 'Default Triple Katana (Ultimate Rampage)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee Power 50 / Spirit Energy 75 / Movement Speed 0 / Max Health 75 — Muramasa + Kusanagi + Shichiseiken.',
        whenToUse: 'UR padrão: os 3 Hold Attacks cobrem Magic/Melee/Ranged e furam Iron Armor.',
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
      {
        id: 'gs-ascension',
        name: 'Ascensão Full-Stack (300 pts)',
        mode: 'Ultimate Rampage',
        allocationIndex: 2,
        summary:
          'Pós-10 Ascensões (4×75): +225 Melee, +25% Vel. Ataque, +7 MP Regen, +50% Move, +375 HP.',
        whenToUse:
          'Push de UR pós-10 Ascensões (F25+/Troféu 26); +50% Move Speed substitui em parte a mobilidade do teleporte da Kusanagi.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Katana',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'Única Katana com AoE +35% (Mammoth’s) e hold Magic — essencial para hordas e inimigos com resistência.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb("Mammoth's", '+35% AoE'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 2 (X) • Katana',
            name: 'Kusanagi',
            ...weaponRef('Kusanagi'),
            whyUse: 'Teleporte + Shadow Strike após 5 cortes; Speedy + Dire aceleram o gerador de estrelas de Buster.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Dire', '25% Crit'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Katana',
            name: 'Shichiseiken',
            ...weaponRef('Shichiseiken'),
            whyUse: 'Maior poder físico bruto do jogo + hold Ranged (ignora Iron Armor) + crítico de 400% (Monstrous).',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Monstrous', '400% Crit'), lb('Stamina', '+HP')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'gs-mana-spam',
        name: 'Spam de Katanas (Mana Extra & -60% Custo)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Brilliant (-60% Custo Mana) + Aptitude (+Mana) nas Katanas para spammar Teleporte e Shadow Strike sem secar a barra.',
        whenToUse: 'Melhor build de uso contínuo: reduz o custo de mana das Katanas em 60% e soma +Mana máxima com Aptitude.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Regular Katana (AoE)',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'Cortes em área com -60% Custo de Mana (Brilliant) e +Mana máxima (Aptitude).',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Brilliant', '-60% Mana'), lb('Aptitude', '+Mana')],
          },
          {
            slotLabel: 'Slot 2 (X) • Light Katana (Teleport)',
            name: 'Kusanagi',
            ...weaponRef('Kusanagi'),
            whyUse: 'Teleporte e Shadow Strike quase gratuitos em mana mantendo Buster Gen ativo.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Brilliant', '-60% Mana'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Heavy Katana (Burst)',
            name: 'Shichiseiken',
            ...weaponRef('Shichiseiken'),
            whyUse: 'Golpe pesado econômico em mana (-60% custo) com Barrier (-25% Melee).',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Brilliant', '-60% Mana'), lb('Barrier', '-25% Melee')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'buster-potion'],
      },
      {
        id: 'gs-mana-ascension',
        name: 'Mana Infinita Pós-Ascensão (300 pts)',
        mode: 'Speed Farm',
        allocationIndex: 2,
        summary: '4×75 (300 pts) + Brilliant (-60% Mana) + Aptitude (+Mana) para mobilidade e spam infinito.',
        whenToUse: 'Pós-10 Ascensões: combina +50% Move Speed com custo mínimo de mana para limpar salas sem parar.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Light Katana (Teleport)',
            name: 'Kusanagi',
            ...weaponRef('Kusanagi'),
            whyUse: 'Teleporte contínuo com -60% Mana (Brilliant) e +Mana máxima (Aptitude).',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Brilliant', '-60% Mana'), lb('Aptitude', '+Mana')],
          },
          {
            slotLabel: 'Slot 2 (X) • Regular Katana (AoE)',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'Área +35% (Mammoth’s) com -60% Mana e Barrier (-25% Melee).',
            modBadges: [sb("Mammoth's", '+35% AoE'), sb('Brilliant', '-60% Mana'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 3 (C) • Throwing Shurikens',
            name: "Death's Stars",
            ...weaponRef("Death's Stars"),
            whyUse: 'Shurikens rápidas e econômicas para finalizar à distância e gerar Buster.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Brilliant', '-60% Mana'), lb('Buster Gen', '+1 Buster/abate')],
          },
        ],
        bestPetId: 'shadow-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-power-up'],
      },
      {
        id: 'gs-antiresist',
        name: 'Boss DPS Anti-Resistência (Venom Dragon)',
        mode: 'Boss DPS',
        allocationIndex: 0,
        summary:
          'Anti kill-switch: Muramasa (Magic) + Shichiseiken (Ranged) + Death’s Stars (Shooting) cobrem todos os tipos.',
        whenToUse:
          'Chefes com kill switches (Iron Armor/Quick Reflexes/Arcane): nenhum tipo de dano fica bloqueado.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Katana',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'Hold Magic + AoE +35% para furar Arcane Resistance e limpar os adds do chefe.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb("Mammoth's", '+35% AoE'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 2 (X) • Katana',
            name: 'Shichiseiken',
            ...weaponRef('Shichiseiken'),
            whyUse: 'Burst de chefe: maior poder físico bruto, hold Ranged (fura Iron Armor) e crítico de 400%.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Monstrous', '400% Crit'), lb('Stamina', '+HP')],
          },
          {
            slotLabel: 'Slot 3 (C) • Throwing Stars',
            name: "Death's Stars",
            ...weaponRef("Death's Stars"),
            whyUse: 'Pressão à distância com Veneno 20%/8s enquanto os clones da Iron Legion seguram o chefe.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Toxic', 'Veneno 20% / 8s'), lb('Buster Gen', '+1 Buster/abate')],
          },
        ],
        bestPetId: 'venom-dragon',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'party-power-ups'],
      },
      {
        id: 'gs-mana',
        name: 'Iron Legion Mana (Brilliant -60%)',
        mode: 'Ultimate Rampage',
        allocationIndex: 0,
        summary: 'Melee 50 / Spirit 75 / Move 0 / Health 75 — Brilliant nas 3 katanas + Aptitude (Mana extra).',
        whenToUse:
          'Spam de Iron Legion e skills: Spirit 75 = +7.5 MP Regen e Brilliant corta o custo de mana pela metade.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Katana (AoE)',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'AoE +35% com hold Magic; Brilliant mantém o combo barato.',
            modBadges: [sb('Brilliant', '-60% Mana'), sb("Mammoth's", '+35% AoE'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 2 (X) • Katana (Teleport)',
            name: 'Kusanagi',
            ...weaponRef('Kusanagi'),
            whyUse: 'Teleporte e Shadow Strike gastando pouca mana.',
            modBadges: [sb('Brilliant', '-60% Mana'), sb('Speedy', '+50% Vel'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Katana (Burst)',
            name: 'Shichiseiken',
            ...weaponRef('Shichiseiken'),
            whyUse: 'Maior dano bruto do jogo; Aptitude adiciona Mana extra.',
            modBadges: [sb('Brilliant', '-60% Mana'), sb('Unyielding', '+50% Dano'), lb('Aptitude', '+Mana extra')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
      },
      {
        id: 'gs-mana-speed',
        name: 'Sustain Rápido (Mana + Speed)',
        mode: 'Speed Farm',
        allocationIndex: 1,
        summary: 'Melee 0 / Spirit 75 / Move 50 / Health 75 — Brilliant + Speedy para farmar castando.',
        whenToUse: 'Speed farm com skills ativas: -60% de mana e +33% de velocidade.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Katana (Teleport)',
            name: 'Kusanagi',
            ...weaponRef('Kusanagi'),
            whyUse: 'Cruza salas rápido gastando pouca mana.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Brilliant', '-60% Mana'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Katana (AoE)',
            name: 'Muramasa',
            ...weaponRef('Muramasa'),
            whyUse: 'Limpa grupos em movimento com Barrier.',
            modBadges: [sb('Speedy', '+50% Vel'), sb("Mammoth's", '+35% AoE'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 3 (C) • Throwing',
            name: "Death's Stars",
            ...weaponRef("Death's Stars"),
            whyUse: 'Finaliza à distância com veneno.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Toxic', 'Veneno 20% / 8s'), lb('Buster Gen', '+1 Buster/abate')],
          },
        ],
        bestPetId: 'shadow-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'mana-potion'],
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
    bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
    powerUpReason: 'Imune a armaduras de fogo no chão — use-as para atrair hordas.',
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
        bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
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
        bestQuickSlots: ['health-bomb', 'mana-potion', 'buster-potion'],
      },
      {
        id: 'pyro-maxburn',
        name: 'Max Burn & Burst (Boss DPS)',
        mode: 'Boss DPS',
        allocationIndex: 3,
        summary:
          'Burning 75/75 (+225 DoT) + Fire Burst 75/75 (+75 base) no teto — Inferno Staff e Blazing escalam com as duas stats de dano.',
        whenToUse:
          'UR com tanque na frente: Pyromancer é late-game; Max Health 0 exige peel (não use sem tanque).',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Flame Thrower Staff',
            name: 'Inferno Staff',
            ...weaponRef('Inferno Staff'),
            whyUse: 'Lança-chamas contínuo citado pela wiki como principal armamento late-game; sustenta o DPS no stagger.',
            modBadges: [sb('Unyielding', '+50% Dano'), sb('Speedy', '+50% Vel'), lb('Comprehend', '-25% Magic')],
          },
          {
            slotLabel: 'Slot 2 (X) • Dragon Glove',
            name: 'Dragon Glove',
            ...weaponRef('Dragon Glove'),
            whyUse: 'Rajada com +5 projéteis (Plethora) aplica Blazing em todos os alvos de uma vez no burst.',
            modBadges: [sb('Plethora', '+5 projéteis'), sb('Blazing', '50% / 5s'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Meteor',
            name: 'Apophis',
            ...weaponRef('Apophis'),
            whyUse: 'Meteoro com Stun 4s (CD −60%) cria a janela de DPS livre para o lança-chamas.',
            modBadges: [sb('Devastating', 'Stun 4s'), sb('Ergonomic', '-60% CD'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'war-rhino',
        bestQuickSlots: ['health-bomb', 'attack-power-up', 'mana-potion'],
      },
      {
        id: 'pyro-vortex',
        name: 'Flame Vortex Farm (Runas de Corredor)',
        mode: 'Speed Farm',
        allocationIndex: 4,
        summary:
          'Mana 75/75 sustenta spam de runas com Brilliant (−60% custo): parede de fogo + pulso limpam corredores inteiros no grind.',
        whenToUse:
          'Campanha/Grindhouse: parede de fogo + pulso limpam corredores; 3× Buster Gen enchem o Flame Vortex.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Flame Wall Rune',
            name: 'Ignis Moirus Rune',
            ...weaponRef('Ignis Moirus Rune'),
            whyUse: 'Flame Wall incendeia corredores com o Burning 75/75 (+225 DoT) por custo reduzido.',
            modBadges: [sb('Blazing', '50% / 5s'), sb('Brilliant', '-60% Mana'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Pulse Rune',
            name: 'Ignis Impulsio Rune',
            ...weaponRef('Ignis Impulsio Rune'),
            whyUse: 'Pulso defensivo com área +35% (Mammoth’s) e CD −60% limpa o que atravessa as paredes de fogo.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb("Mammoth's", '+35% AoE'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Dragon Glove',
            name: 'Dragon Glove',
            ...weaponRef('Dragon Glove'),
            whyUse: 'Rajada com +5 projéteis perfura fileiras para terminar o que as runas deixaram queimando.',
            modBadges: [sb('Plethora', '+5 projéteis'), sb('Blazing', '50% / 5s'), lb('Buster Gen', '+1 Buster/abate')],
          },
        ],
        bestPetId: 'night-wolf',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-speed-up'],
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
    rotationTip: 'Puxe com Snare Spear → estoure o Dragon Charm no grupo → finalize com o charge de 5 hits da Spear.',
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
      {
        id: 'dk-rush',
        name: 'Hit-and-Run Rush (Storm Spear Farm)',
        mode: 'Speed Farm',
        allocationIndex: 3,
        summary:
          'Super Speed 75/75 (+50.25% Move) para hit-and-run; um charge da Spear of the Heavens mata até minibosses.',
        whenToUse:
          'Farm em Campanha/Grindhouse: atravessa a borda das hordas e recua; 0/75 Max Mana nunca falta charge.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Dash Spear',
            name: 'Spear of the Heavens',
            ...weaponRef('Spear of the Heavens'),
            whyUse: 'Investida de 5 hits que costuma matar minibosses em um charge — ideal para atravessar salas sem parar.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Unyielding', '+50% Dano'), lb('Barrier', '-25% Melee')],
          },
          {
            slotLabel: 'Slot 2 (X) • Storm Spear',
            name: 'Gungnir',
            ...weaponRef('Gungnir'),
            whyUse: 'Storm Spear de alta cadência (Speedy + Dire) para varrer o que sobra do charge.',
            modBadges: [sb('Speedy', '+50% Vel'), sb('Dire', '25% Crit'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Attack Charm',
            name: "S'nar'ga'bleth Fler'darg's Claw",
            ...weaponRef("S'nar'ga'bleth Fler'darg's Claw"),
            whyUse: 'Buff de Ataque em área +35% a cada 4s acelera a limpeza e fortalece pet e Dragon Hatchlings.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb("Mammoth's", '+35% AoE'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'red-dragon',
        bestQuickSlots: ['health-bomb', 'move-speed-up', 'attack-power-up'],
      },
      {
        id: 'dk-caster',
        name: 'Full-time Ranged Caster (Strike + Snare)',
        mode: 'Boss DPS',
        allocationIndex: 4,
        summary:
          'Range Casting (mana 75/75): Strike Spear em série + Snare (4 mana, stun) + Claw a cada 4s.',
        whenToUse:
          'Chefes e squads sem colar: o DK é “glassy cannon” — jogue à distância e só entre em melee se precisar do charge.',
        weaponLoadout: [
          {
            slotLabel: 'Slot 1 (Z) • Throwing Spear',
            name: 'Legendary Strike Spear',
            ...weaponRef('Legendary Strike Spear'),
            whyUse: 'Lança de arremesso perfurante (5 alvos) — principal DPS ranged, cobre resistência a Melee.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Unyielding', '+50% Dano'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 2 (X) • Throwing Spear',
            name: 'Legendary Snare Spear',
            ...weaponRef('Legendary Snare Spear'),
            whyUse: 'Custa só 4 de mana: leque de +5 lanças puxa e aplica Stun de 1–2s nos adds ao redor do chefe.',
            modBadges: [sb('Uber-Piercing', '5 alvos'), sb('Plethora', '+5 projéteis'), lb('Buster Gen', '+1 Buster/abate')],
          },
          {
            slotLabel: 'Slot 3 (C) • Attack Charm',
            name: "S'nar'ga'bleth Fler'darg's Claw",
            ...weaponRef("S'nar'ga'bleth Fler'darg's Claw"),
            whyUse: 'Buff de Ataque em área a cada 4s multiplica o seu burst de lanças e o do time a cada janela de dano.',
            modBadges: [sb('Ergonomic', '-60% CD'), sb("Mammoth's", '+35% AoE'), lb('Aptitude', '+Mana')],
          },
        ],
        bestPetId: 'dark-dragon',
        bestQuickSlots: ['health-bomb', 'party-power-ups', 'mana-potion'],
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
