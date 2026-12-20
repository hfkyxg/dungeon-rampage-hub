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
  maxEffectAt75?: string;
}

export interface HeroBaseStats {
  hp: number;
  hpPerLevel: number;
  mp: number;
  hpRegen: number;
  mpRegen: number;
}

export interface MetaBuild {
  name: string;
  mode: 'Ultimate Rampage' | 'Campaign' | 'Support';
  allocation: Record<string, number>;
  notes?: string;
}

export interface HeroProgressionGuide {
  skillUpgradeOrder: string[];
  weaponsToBuyAndRoll: {
    weapon: string;
    targetMods: string;
    chestTip: string;
  }[];
  proTips: string[];
}

export interface HeroSkin {
  name: string;
  imageUrl?: string;
}

export interface HeroDefinition {
  id: HeroId;
  name: string;
  role: string;
  imageUrl: string;
  trainingTreeImageUrl: string;
  busterGifUrl?: string;
  guideVideoUrl?: string;
  recruitCost: string;
  damageTypes: DamageType[];
  weaponCategories: string[];
  dungeonBuster: {
    name: string;
    durationSeconds?: number;
    description: string;
  };
  trainableStats: TrainableStat[];
  baseStats?: HeroBaseStats;
  pros?: string[];
  cons?: string[];
  metaBuilds: MetaBuild[];
  progressionGuide: HeroProgressionGuide;
  skins: string[];
  skinGallery: HeroSkin[];
}

export const PROGRESSION_RULES = {
  maxBaseLevel: 100,
  maxAscendedLevel: 150,
  maxHeroLevel: 150,
  totalHeroes: 8,
  maxAccountLevel: 1200,
  pointsPerLevel: 2,
  ascensionBonusPoints: 10,
  maxTrainingPointsBase: 200,
  maxTrainingPointsAscended: 300,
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
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/76/DR-BerserkerCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e0/TrainingBerserker.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6f/BerserkerUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=G_lul2_UL7A',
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
        perPointEffect: '+3 poder base/pt (não afeta impacto no chão de Battle Hammers, War Mallets ou Hold de Monster Axes)',
        maxEffectAt75: '+225 Melee Power no 75/75',
      },
      {
        statName: 'Fury',
        maxPoints: 75,
        perPointEffect: '+0.6 HP Regen & +0.33% Vel. Ataque/pt',
        maxEffectAt75: '+44 HP Regen & +24.98% Vel. Ataque no 75/75',
      },
      {
        statName: 'Max Health',
        maxPoints: 75,
        perPointEffect: '+5 HP/pt',
        maxEffectAt75: '+375 HP no 75/75',
      },
      {
        statName: 'Ultimate Defense',
        maxPoints: 75,
        perPointEffect: '+0.66% redução de dano (Melee, Shooting e Magic)/pt',
        maxEffectAt75: '+49.5% Redução Global no 75/75',
      },
    ],
    baseStats: { hp: 200, hpPerLevel: 5, mp: 60, hpRegen: 5, mpRegen: 3 },
    pros: ['Maior HP base do jogo (200 + 5/nível)', 'Único com redução global de dano (Ultimate Defense)', 'Berserk impede morte (HP ≥ 10%) por 12s'],
    cons: ['Curto alcance sem armas de arremesso', 'Melee Power não escala o golpe no chão dos Battle Hammers'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage (Zone Control)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, Fury: 75, 'Max Health': 75, 'Ultimate Defense': 50 },
        notes: '2 Battle Hammers + Boomerang CC. Alternativa: Fury 50/75 e Ultimate Defense 75/75.',
      },
      {
        name: 'Ultimate Rampage (Tank Defense Cap)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, Fury: 50, 'Max Health': 75, 'Ultimate Defense': 75 },
        notes: '49.5% redução base + Barrier (25%) = 74.5% (quase no teto de 75% sem depender de poções).',
      },
      {
        name: 'Campanha / Speed Farm',
        mode: 'Campaign',
        allocation: { 'Melee Power': 50, Fury: 75, 'Max Health': 75, 'Ultimate Defense': 0 },
      },
      {
        name: 'Skirmisher (Machado + Boomerang + Rocha)',
        mode: 'Campaign',
        allocation: { 'Melee Power': 75, Fury: 75, 'Max Health': 50, 'Ultimate Defense': 0 },
        notes: 'Melee 75/75 (+225) + Fury 75/75 (+24.98% vel. ataque) com os 3 tipos de arma do Berserker (wiki: Hand Axe é o baseline de DPS em M75F75); Tabarzin com Midas Touch farma ouro durante o grind.',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Fury (até 75/75) — garante +24.98% velocidade de ataque e +44 HP regen no máximo.',
        '2º Max Health (até 75/75) — sobrevivência na linha de frente.',
        '3º Ultimate Defense (50/75 no Ultimate Rampage, ou 75/75 para 49.5% + Barrier 25% = 74.5%).',
        '4º Melee Power (0/75 no Rampage com Battle Hammers, ou 50/75 para Speed Farm).',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: 'Wrath (Battle Hammer) + Stardestroyer (War Mallet) + Champions Boomerang Legendary',
          targetMods: "Wrath: Devastating (Stun 4s) + Ergonomic (-60% CD) + Buster Gen • Stardestroyer: Devastating + Mammoth's (+35% AoE) + Barrier • Boomerang: Freezing (6s) + Trapper (Pull 300\") + Stamina",
          chestTip: 'Em Zone Control (Melee 0), Wrath cai de 3.5s para 1.4s CD e alterna com Stardestroyer (+35% área) para stun-lock permanente!',
        },
        {
          weapon: "Tabarzin (Hand Axe) / Olaf's Justice (Battle Axe) / War Scythe (Monster Axe)",
          targetMods: 'Unyielding (+50% Dano) + Speedy (+50% Vel) / Dire (25% Crit) + Midas Touch / Stamina',
          chestTip: 'Machados não roletam Mammoth (AoE); foque em Dano, Velocidade e Crítico para farmar rápido.',
        },
      ],
      proTips: [
        'Melee Power NÃO aumenta o impacto no chão de Battle Hammers/Monster Axes — invista em Fury e HP primeiro.',
        'Durante o Berserk (12s), sua vida não cai abaixo de 10%: use para segurar chefes.',
      ],
    },
    skins: [
      'Highland Berserker',
      'Bravescar Berserker',
      'Iron Lion',
      'Amazon Berserker',
      'Chieftain Berserker',
      'The Great Khan',
    ],
    skinGallery: [
      { name: 'Highland Berserker', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/8a/DR-HighlandBerserker.webp' },
      { name: 'Bravescar Berserker', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9f/DR-BravescarBerserker.webp' },
      { name: 'Amazon Berserker', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9d/DR-AmazonBerserker.webp' },
      { name: 'Chieftain Berserker', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/04/Cheiftain.webp' },
      { name: 'Iron Lion', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/6d/DR-Iron_Lion.png' },
      { name: 'The Great Khan', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/25/DR-The_Great_Khan.png' },
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    role: 'Ranged DPS & Scroll Support',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/26/DR-RangerCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/54/TrainingRanger.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/1/1a/RangerUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=AeEedzLaYdE',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Shooting', 'Melee'],
    weaponCategories: ['Bow Weapons (Long, Regular, Short)', 'Sword Weapons', 'Scroll Weapons'],
    dungeonBuster: {
      name: 'Arrowstorm',
      description:
        'Dispara 3 ondas de flechas perfurantes em cone amplo; cada onda pode ser mirada separadamente.',
    },
    trainableStats: [
      { statName: 'Shooting Power', maxPoints: 75, perPointEffect: '+3 dano de disparo/pt', maxEffectAt75: '+225 Shooting Power no 75/75' },
      { statName: 'Shooting Speed', maxPoints: 75, perPointEffect: '+0.44% vel. disparo/pt', maxEffectAt75: '+33% Vel. Disparo no 75/75' },
      { statName: 'Movement Speed', maxPoints: 75, perPointEffect: '+0.67% vel. movimento/pt', maxEffectAt75: '+50.03% Vel. Movimento no 75/75' },
      {
        statName: 'Max Mana',
        maxPoints: 75,
        perPointEffect: '+1 mana/pt (essencial para Healing e Speed Scrolls)',
        maxEffectAt75: '+75 Max Mana no 75/75',
      },
    ],
    baseStats: { hp: 120, hpPerLevel: 3, mp: 70, hpRegen: 3, mpRegen: 3 },
    pros: ['Alto DPS à distância sem cooldown', 'Alta mobilidade e builds flexíveis', 'Cura e buff de velocidade via Scrolls'],
    cons: ['HP baixo (120 + 3/nível na Steam 1.0)', 'Baixa regeneração de mana', 'AoE cai nos andares finais'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage Support/DPS',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 75, 'Shooting Speed': 75, 'Movement Speed': 0, 'Max Mana': 50 },
        notes: 'Build padrão mais recomendada para Ultimate Rampage.',
      },
      {
        name: 'Support (2 Scrolls)',
        mode: 'Support',
        allocation: { 'Shooting Power': 75, 'Shooting Speed': 50, 'Movement Speed': 25, 'Max Mana': 50 },
        notes: 'Equilibra cadência, mobilidade e mana para manter Healing & Speed Scrolls ativos.',
      },
      {
        name: 'Short Bow Speed',
        mode: 'Campaign',
        allocation: { 'Shooting Power': 75, 'Shooting Speed': 0, 'Movement Speed': 75, 'Max Mana': 50 },
        notes: 'Máxima velocidade de movimento (+50%) para kiting com Short Bow (Onyx Bow).',
      },
      {
        name: 'Rush Build (Speedrun)',
        mode: 'Campaign',
        allocation: { 'Shooting Power': 0, 'Shooting Speed': 75, 'Movement Speed': 75, 'Max Mana': 50 },
        notes: 'Ideal para correr direto até a saída limpando inimigos fracos rapidamente.',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Shooting Power (até 75/75) — escala o dano base de todos os arcos.',
        '2º Shooting Speed (até 75/75) — +33% cadência de disparo.',
        '3º Max Mana (50/75) — essencial para spammar Healing Scrolls e Speed Scrolls.',
        '4º Movement Speed (0/75 ou 25/75) — complete com o mod Acceleration (+10%).',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: "Artemis' Bow (Long Bow) / True Shot (Regular Bow) / Onyx Bow (Short Bow)",
          targetMods: "Artemis' Bow: Uber-Piercing + Unyielding/Dire • True Shot: Unyielding + Speedy/Dire • Onyx Bow: Plethora (+5 projéteis) + Unyielding",
          chestTip: "Atenção: apenas Long Bow (Artemis' Bow) roleta Piercing, e apenas Short Bow (Onyx Bow) roleta Plethora!",
        },
        {
          weapon: 'Forbidden Healing Scroll Legendary & Forbidden Speed Boost Scroll Legendary',
          targetMods: 'Ergonomic (-60% Cooldown) + Brilliant (-60% Custo de Mana) + Aptitude / Buster Gen',
          chestTip: 'Claidheamh Mor (Long Sword) também é ótima no slot secundário pelo salto para trás de fuga.',
        },
      ],
      proTips: [
        'Mire cada uma das 3 ondas do Arrowstorm separadamente para cobrir toda a sala.',
        'Na Steam 1.0, o Ranger possui HP base reduzido (120 HP + 3/nível, igual ao Sorcerer): use War Rhino para segurar o aggro.',
        'Mantenha distância de inimigos com Dangerous Deaths.',
      ],
    },
    skins: ['Flying Arrow', "Lil' Red", 'Sleigh-er'],
    skinGallery: [
      { name: 'Flying Arrow', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f8/Flying_Arrow.webp' },
      { name: "Lil' Red", imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b4/Lil-Red.webp' },
      { name: 'Sleigh-er', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c6/Sleigh-Er.webp' },
    ],
  },
  {
    id: 'sorcerer',
    name: 'Sorcerer',
    role: 'Arcane AoE & Utility Support',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/72/DR-SorcererCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e2/TrainingSorceror.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c5/SorcerorUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=Aitg6wt4uMM&t=334s',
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
        perPointEffect: '+3 dano mágico/pt (também aumenta cura de Scrolls)',
        maxEffectAt75: '+225 Magic Power no 75/75',
      },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: '+0.2 MP Regen/pt', maxEffectAt75: '+15 MP Regen no 75/75' },
      {
        statName: 'Clockwork',
        maxPoints: 75,
        perPointEffect: '+0.44% Vel. Ataque & -0.33% Cooldown/pt',
        maxEffectAt75: '+33% Vel. Ataque & -24.75% Cooldown no 75/75',
      },
      { statName: 'Max Mana', maxPoints: 75, perPointEffect: '+1 mana/pt', maxEffectAt75: '+75 Max Mana no 75/75' },
    ],
    baseStats: { hp: 120, hpPerLevel: 3, mp: 100, hpRegen: 3, mpRegen: 6 },
    pros: ['Dano 100% mágico (raro no jogo)', 'Maior cura explosiva com Heal Scroll', 'Excelente CC elétrico + Volt Shield'],
    cons: ['HP e defesa muito baixos (120 + 3/nível)', 'Baixa mobilidade', 'Depende de equipe em andares altos'],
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
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Clockwork (até 75/75) — reduz recarga dos cajados e Scrolls.',
        '2º Magic Power (50/75 a 75/75) — aumenta dano elétrico e cura de Scrolls.',
        '3º Mana Regen (50/75 a 75/75) — mantém habilidades ativas sem parar.',
        '4º Max Mana (0/75) — use Aptitude na arma se precisar de mais mana.',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: 'Electromancer Staff (Blast) / Warlock Staff (Arc) / Polaris Staff (Nova)',
          targetMods: 'Uber-Piercing (5 alvos) + Speedy (+50% Vel) / Unyielding (+50% Dano) + Buster Gen',
          chestTip: 'Cajados custam 0 mana no ataque básico e roletam Piercing (não roletam Chain/Shock/Cooldown!).',
        },
        {
          weapon: 'The Bolt-onomicon (Lightning Book) + Forbidden Healing Scroll Legendary',
          targetMods: 'Livro: Uber-Chaining (5 saltos) + Ergonomic (-60% CD: 3.0s → 1.2s) + Comprehend • Scroll: Ergonomic + Unyielding (+50% Cura) / Brilliant + Aptitude',
          chestTip: 'The Bolt-onomicon já possui Shock nativo e Unyielding aumenta a cura do Heal Scroll em +50%!',
        },
      ],
      proTips: [
        'Com Volt Shield ativo, encoste nos aliados melee para atordoar inimigos ao redor deles.',
        'Magic Power também aumenta a cura dos seus Scroll Weapons.',
      ],
    },
    skins: ['Dark Mage (DLC Steam App ID 4444110)'],
    skinGallery: [
      { name: 'Dark Mage (DLC 4444110)', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5b/Dark_mage_card.webp' },
    ],
  },
  {
    id: 'battle_chef',
    name: 'Battle Chef',
    role: 'Melee Sustain & Party Buffer',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fd/DR-BattleChefCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/22/TrainingChef.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/29/ChefUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=8EqJXW3Ns-g',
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
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+3 dano melee/pt', maxEffectAt75: '+225 Melee Power no 75/75' },
      { statName: 'Cooking', maxPoints: 75, perPointEffect: '+0.2% chance comida/pt; desbloqueia Peru (100% HP) em 59–75', maxEffectAt75: '+15% chance comida & Buffs até 26.75s' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP/pt', maxEffectAt75: '+375 HP no 75/75' },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: 'Regeneração acelerada de mana para panelas', maxEffectAt75: 'Sustenta 2 Cooking Pots simultâneas' },
    ],
    baseStats: { hp: 180, hpPerLevel: 4.5, mp: 70, hpRegen: 4, mpRegen: 4 },
    pros: ['Cura a si mesmo e toda a equipe (Meateors + Food Pots)', 'Buffs de Defesa, Berserk e Velocidade via Stews', 'Causa dano Melee e Ranged'],
    cons: ['DPS individual menor que classes puras de dano', 'Depende de posicionamento para o time pegar as comidas'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage Sustain & Stew',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, Cooking: 75, 'Max Health': 75, 'Mana Regen': 50 },
        notes: 'Variante Support: Cooking 50 / Mana Regen 75. Cooking 59–75 desbloqueia Peru (100% HP).',
      },
      {
        name: 'Full Support (2 Pots)',
        mode: 'Support',
        allocation: { 'Melee Power': 0, Cooking: 50, 'Max Health': 75, 'Mana Regen': 75 },
        notes: 'Máxima regeneração de mana para manter Brown Stew e Red/Green Stew ativos continuamente.',
      },
      {
        name: 'Melee Cleaver',
        mode: 'Campaign',
        allocation: { 'Melee Power': 75, Cooking: 0, 'Max Health': 75, 'Mana Regen': 50 },
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Cooking (até 75/75) — melhora qualidade e frequência de comidas/ensopados.',
        '2º Max Health (até 75/75) — +375 HP para aguentar o front.',
        '3º Melee Power (50/75) — dano consistente com Meat Cleavers.',
        '4º Mana Regen (0/75) — ajuste se usar muitas Cooking Pots.',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: "Dragon Dicer (Butcher's Knife, Speed 1.5) / The Eviscerator (Meat Cleaver, +16 Base) / Porky's Revenge",
          targetMods: "Suporte (Dragon Dicer): Sous (7% Comida On-Hit) + Speedy + Midas Touch • Melee DPS (The Eviscerator): Unyielding + Speedy + Barrier",
          chestTip: 'Dragon Dicer ataca 50% mais rápido (Speed 1.5 vs 1.0) gerando 50% mais Perus com Sous; The Eviscerator (+16 dano base) brilha em Melee 75/75!',
        },
        {
          weapon: 'Hot Rod Fryer Legendary (Heavy Pan) + Power-Up Master Chef Pot Legendary',
          targetMods: 'Heavy Pan: Devastating (Stun 4s) + Ergonomic (-60% CD) + Barrier • Panelas: Ergonomic + Brilliant + Buster Gen',
          chestTip: "Apenas Heavy Frying Pan (Hot Rod Fryer) roleta Stun; Gordo's Pan é focada em Slow/Knockback.",
        },
      ],
      proTips: [
        'Cooking entre 59 e 75 desbloqueia o Peru (cura 100% do HP) e estende a duração dos ensopados até 26.75s.',
        'Use Meateors para curar todo o grupo em andares com Kill Switch No Regen.',
        'Red Stew concede Berserk, Green Stew concede Speed Up e Brown Stew concede +25% Defesa (Steam 1.0).',
      ],
    },
    skins: ['Tetsujin Chef', 'Biker Chef', 'Sushi Chef (DLC 1.0)'],
    skinGallery: [
      { name: 'Tetsujin Chef', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/0/0f/Tetsujin-chef.webp' },
      { name: 'Biker Chef', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b9/BikerChefSplash.png' },
      { name: 'Sushi Chef (DLC 1.0)' },
    ],
  },
  {
    id: 'vampire_hunter',
    name: 'Vampire Hunter',
    role: 'Tactical Ranged & Trap Control',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/7f/DR-VampireHunterCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/92/TrainingHunter.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5c/VampireHunterUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=-rV8CvMdhkQ&t=449s',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Shooting'],
    weaponCategories: [
      'Crossbows (Dual, Repeating, Heavy, Seeker)',
      'Hunter Traps (Minas e Bombas de Alho)',
      'Light Throwing Weapons',
    ],
    dungeonBuster: {
      name: 'Garlic Nukes',
      description:
        'Espalha 6 minas explosivas de alho ao redor da heroína formando um anel defensivo que explode e atordoa chefes e hordas.',
    },
    trainableStats: [
      { statName: 'Shooting Power', maxPoints: 75, perPointEffect: '+3 dano de disparo/pt', maxEffectAt75: '+225 Shooting Power no 75/75' },
      { statName: 'Mana Regen', maxPoints: 75, perPointEffect: 'Regeneração acelerada de mana para armadilhas', maxEffectAt75: 'Spam contínuo de Garlic Bombs & Minas' },
      { statName: 'Trap Power', maxPoints: 75, perPointEffect: '+0.33% dano de armadilhas/pt (Rework Steam 1.0)', maxEffectAt75: '+25% Dano de Armadilhas no 75/75' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP/pt (essencial pela baixa regeneração)', maxEffectAt75: '+375 HP no 75/75' },
    ],
    baseStats: { hp: 150, hpPerLevel: 4, mp: 80, hpRegen: 1, mpRegen: 4 },
    pros: ['Considerada a melhor heroína solo em Ultimate Rampage', 'Altíssimo DPS contínuo com Crossbows + Stun de Garlic Bombs'],
    cons: ['Quase nenhuma regeneração natural de HP', 'Depende de comida ou curandeiros para se manter viva'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage (Traps & Crossbow — Padrão Steam 1.0)',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 50, 'Mana Regen': 75, 'Trap Power': 75, 'Max Health': 0 },
        notes: 'Build oficial do rework Steam 1.0 (Wiki Miraheze): Trap Power 75/75 + Mana Regen 75/75 para spammar Garlic Bombs e Minas; use Cover ou Stamina nas armas.',
      },
      {
        name: 'Crossbow Main + Trap Side',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 75, 'Mana Regen': 50, 'Trap Power': 75, 'Max Health': 0 },
        notes: 'Foco principal em dano de Crossbows (Twin Executioners / Blitz) mantendo Trap Power no máximo (75/75) para chefes e controle.',
      },
      {
        name: 'Sobrevivência Solo (HP Máximo)',
        mode: 'Campaign',
        allocation: { 'Shooting Power': 50, 'Mana Regen': 75, 'Trap Power': 0, 'Max Health': 75 },
        notes: 'Variante defensiva solo para quem prefere +375 HP extras sem depender de healer; após Ascensão (300 pts), maximize os 4 atributos em 75/75.',
      },
      {
        name: 'Ascensão Full-Stack (300 pts)',
        mode: 'Ultimate Rampage',
        allocation: { 'Shooting Power': 75, 'Mana Regen': 75, 'Trap Power': 75, 'Max Health': 75 },
        notes: 'Pós-10 Ascensões (200 base +10/Ascensão = 300 = 4×75): +225 Shooting Power, +375 HP, Mina Lendária a 750.975 de dano e Garlic Nuke de 6×662 dmg com spam total (wiki Training + Vampire Hunter).',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Mana Regen (até 75/75) — essencial para manter Garlic Bombs (stun) e Minas/Firebombs sempre ativos.',
        '2º Trap Power (até 75/75) — atributo central do rework Steam 1.0 (+25% dano total de armadilhas no 75/75).',
        '3º Shooting Power (50/75 na build Traps, ou 75/75 na build Crossbow Main) — escala Twin Executioners e Blitz Crossbows.',
        '4º Max Health (0/75 nas builds ofensivas de UR, ou 75/75 na variante Solo HP; 75/75 em todos após 10 Ascensões).',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: 'Twin Executioners (Heavy) / Blitz Crossbows (Dual) / The Needler (Light)',
          targetMods: 'Unyielding (+50% Dano) + Uber-Piercing (5 alvos) / Speedy (+50% Vel) + Cover',
          chestTip: 'Evite Seeker Crossbows (Apex) como arma principal — elas não roletam Piercing e têm menor DPS.',
        },
        {
          weapon: 'Nasal Buster Garlic Legendary + Napalm Mines Legendary',
          targetMods: "Garlic: Ergonomic (-60% CD) + Mammoth's (+35% AoE) + Buster Gen • Mines: Unyielding (+50% Dano) + Ergonomic (-60% CD) + Stamina",
          chestTip: 'Regra de ouro da Wiki: carregue sempre 1 Crossbow + 1 Garlic Bomb (stun nativo) + 1 Mina.',
        },
      ],
      proTips: [
        'A Caçadora quase não regenera vida: nunca pegue comida no chão com HP cheio — guarde para quando precisar.',
        'Carregue sempre 1 Garlic Bomb (para atordoar chefes) e 1 Mina de alto dano; nunca use espadas ou arremesso leve.',
        'Guarde o Dungeon Buster (Garlic Nukes) para quando for cercada e estiver prestes a morrer.',
      ],
    },
    skins: ['Leaping Tiger'],
    skinGallery: [
      { name: 'Leaping Tiger', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/98/Leaping-tiger.webp' },
    ],
  },
  {
    id: 'ghost_samurai',
    name: 'Ghost Samurai',
    role: 'High-Mobility Melee Assassin',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/45/DR-GhostSamuraiCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/TrainingSamurai.png',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/41/SamuraiUlt.gif',
    guideVideoUrl: 'https://www.youtube.com/watch?v=VEgb7flFvXc&t=219s',
    recruitCost: 'Taverna (Moedas / Gems)',
    damageTypes: ['Melee', 'Shooting'],
    weaponCategories: ['Katana Blades (Teleport, AoE, Ground Strike)', 'Sword Weapons', 'Light Throwing Weapons'],
    dungeonBuster: {
      name: 'Iron Legion',
      durationSeconds: 30,
      description:
        'Invoca 3 Clones de Armadura que lutam ao seu lado por 30 segundos (488–635 dano/hit cada).',
    },
    trainableStats: [
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+3 dano corpo a corpo/pt', maxEffectAt75: '+225 Melee Power no 75/75' },
      { statName: 'Spirit Energy', maxPoints: 75, perPointEffect: '+0.33% Vel. Ataque & +0.1 MP Regen/pt', maxEffectAt75: '+25% Vel. Ataque & +7 MP Regen no 75/75' },
      { statName: 'Movement Speed', maxPoints: 75, perPointEffect: '+0.67% vel. movimento/pt', maxEffectAt75: '+50% Vel. Movimento no 75/75' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+5 HP/pt', maxEffectAt75: '+375 HP no 75/75' },
    ],
    baseStats: { hp: 160, hpPerLevel: 4, mp: 70, hpRegen: 3, mpRegen: 3 },
    pros: ['Maior poder físico bruto do jogo + Shadow Strike após 5 cortes', 'Iron Legion invoca 3 clones (488–635 dano/hit por 30s)'],
    cons: ['Defesa frágil — morre rápido se entrar sem Barrier/Stamina ou tanque'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 50, 'Spirit Energy': 75, 'Max Health': 75, 'Movement Speed': 0 },
      },
      {
        name: 'Quick Speed Build',
        mode: 'Campaign',
        allocation: { 'Melee Power': 0, 'Spirit Energy': 75, 'Movement Speed': 50, 'Max Health': 75 },
        notes: 'Alta velocidade de movimento (+33%) para Speed Farm com Kusanagi e Muramasa.',
      },
      {
        name: 'Ascensão Full-Stack (300 pts)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 75, 'Spirit Energy': 75, 'Movement Speed': 75, 'Max Health': 75 },
        notes: 'Pós-10 Ascensões (300 = 4×75): +225 Melee Power, +25% Vel. Ataque & +7 MP Regen, +50% Move Speed e +375 HP — compensa a defesa frágil do Samurai no push de UR (wiki Training).',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Spirit Energy (até 75/75) — aumenta velocidade de ataque e regen de mana.',
        '2º Max Health (até 75/75) — evita bursts ao usar Teleport Katana.',
        '3º Melee Power (50/75) — potencializa cortes em área.',
        '4º Movement Speed (0/75) — use Acceleration na arma.',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: 'Muramasa (Regular/AoE) + Kusanagi (Light/Teleport) + Shichiseiken (Heavy/Ground Strike)',
          targetMods: "Muramasa: Unyielding + Mammoth's (+35% AoE) + Barrier • Kusanagi: Speedy + Dire + Buster Gen • Shichiseiken: Unyielding + Monstrous (400% Crit) + Stamina",
          chestTip: "Katanas NÃO roletam Stun, e apenas Muramasa (Regular Katana) roleta Mammoth's (+35% AoE)!",
        },
      ],
      proTips: [
        'Após 5 cortes de Katana, o Samurai executa o Shadow Strike (dash frontal de alto dano) — use para atravessar e escapar de cercos.',
        'Segredo anti-Iron Armor: os Hold Attacks das 3 Katanas causam os 3 tipos de dano do jogo (Muramasa = Magic, Kusanagi = Melee, Shichiseiken = Ranged)!',
        'Cada clone da Iron Legion causa 488–635 de dano por golpe durante 30 segundos.',
        'Defesa frágil: nunca entre de cabeça sem Barrier/Stamina ou um Berserker no time.',
      ],
    },
    skins: ['Inferno Samurai', 'Zombie Samurai', 'Ronin Samurai'],
    skinGallery: [
      { name: 'Inferno Samurai', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b9/DR-InfernoSamurai.webp' },
      { name: 'Zombie Samurai', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/90/DR-ZombieSamurai.webp' },
      { name: 'Ronin Samurai', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9f/DR-RoninSamurai.webp' },
    ],
  },
  {
    id: 'pyromancer',
    name: 'Pyromancer',
    role: 'Fire DoT & Burst Caster',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/8/8f/DR-PyromancerCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9b/DR-Training.webp',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/ef/Pyromancer.webp',
    guideVideoUrl: 'https://www.youtube.com/watch?v=xtOUjqVfEuY',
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
      { statName: 'Burning Damage', maxPoints: 75, perPointEffect: '+3 dano contínuo/pt', maxEffectAt75: '+225 Burning Damage no 75/75' },
      { statName: 'Fire Burst Damage', maxPoints: 75, perPointEffect: '+1 dano de ataque base/pt', maxEffectAt75: '+75 Fire Burst Damage no 75/75' },
      { statName: 'Mana Upgrade', maxPoints: 75, perPointEffect: '+1 Max Mana & +0.25 Mana Regen/pt', maxEffectAt75: '+75 Max Mana & +18.75 Mana Regen no 75/75' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+2 HP/pt', maxEffectAt75: '+150 HP no 75/75' },
    ],
    baseStats: { hp: 120, hpPerLevel: 3, mp: 100, hpRegen: 2, mpRegen: 6 },
    pros: ['Altíssimo DPS mágico de curto e longo alcance', 'Alta mana e regeneração + Imune a armadilhas de fogo'],
    cons: ['HP muito baixo (120 + 3/nível) e apenas +2 HP por ponto', 'Baixa mobilidade'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage (Steam 1.0)',
        mode: 'Ultimate Rampage',
        allocation: { 'Burning Damage': 0, 'Fire Burst Damage': 50, 'Mana Upgrade': 75, 'Max Health': 75 },
        notes: 'Sobrevivência e mana alta para spammar Drake Glove e Meteor Orb.',
      },
      {
        name: 'Full DPS Burn + Burst',
        mode: 'Campaign',
        allocation: { 'Burning Damage': 50, 'Fire Burst Damage': 75, 'Mana Upgrade': 75, 'Max Health': 0 },
        notes: 'Máximo dano explosivo e contínuo; requer proteção de War Rhino ou tanque no grupo.',
      },
      {
        name: 'Burning DoT Clássico (Fogo Contínuo)',
        mode: 'Ultimate Rampage',
        allocation: { 'Burning Damage': 75, 'Fire Burst Damage': 0, 'Mana Upgrade': 50, 'Max Health': 75 },
        notes: 'Foco em dano de queimadura prolongada (Burning 75/75 = +225 DoT) mantendo +150 HP de segurança.',
      },
      {
        name: 'Max Burn & Burst (Boss DPS)',
        mode: 'Ultimate Rampage',
        allocation: { 'Burning Damage': 75, 'Fire Burst Damage': 75, 'Mana Upgrade': 50, 'Max Health': 0 },
        notes: 'Burning 75/75 (+225 DoT) + Fire Burst 75/75 (+75 base) no teto — Inferno Staff e Blazing escalam com as duas stats de dano; exige peel (War Rhino/tanque) pois deixa 120 HP base.',
      },
      {
        name: 'Flame Vortex Farm (Runas de Corredor)',
        mode: 'Campaign',
        allocation: { 'Burning Damage': 75, 'Fire Burst Damage': 0, 'Mana Upgrade': 75, 'Max Health': 50 },
        notes: 'Mana 75/75 (+75 Mana, +18.75 Regen) sustenta spam de runas com Brilliant (-60% custo); paredes de fogo + pulso limpam corredores inteiros no grind.',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Max Health (até 75/75) — compensa o ganho menor de +2 HP/ponto.',
        '2º Mana Upgrade (até 75/75) — +75 Max Mana & +18.75 MP Regen para Drake Glove e Meteor Orb.',
        '3º Fire Burst Damage (50/75 no Rampage, ou 75/75 Full DPS) — +1 dano de ataque base/pt.',
        '4º Burning Damage (0/75 no Rampage padrão, ou 50/75 na variante Full DPS).',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: 'Drake Glove (Fireball) / Dragon Glove (Spread) / Inferno Staff',
          targetMods: 'Drake Glove: Uber-Piercing + Unyielding/Blazing + Comprehend • Dragon Glove: Plethora (+5 projéteis) + Blazing (50%/5s) + Buster Gen',
          chestTip: "Luvas de Fogo NÃO roletam Mammoth's (AoE) — use Uber-Piercing na Drake Glove e Plethora na Dragon Glove!",
        },
        {
          weapon: 'Apophis (Fire Orb) + Ignis Impulsio Rune (Pulse) / Ignis Ictus Rune (Dive)',
          targetMods: "Apophis: Devastating (Stun 4s) + Ergonomic (-60% CD) + Aptitude • Ignis Impulsio: Ergonomic + Mammoth's (+35% AoE) + Buster Gen",
          chestTip: 'Apophis e Ignis Impulsio garantem Stun e AoE real ao redor do Pyromancer após o Flame Vortex.',
        },
      ],
      proTips: [
        'Passiva exclusiva: Pyromancer é imune a armadilhas de fogo no chão.',
        'Flame Vortex puxa inimigos para o centro — combine com Battle Hammers ou Arrowstorm do time.',
      ],
    },
    skins: ['Hellspawn Pyro'],
    skinGallery: [
      { name: 'Hellspawn Pyro', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/3d/Hellspawn.webp' },
    ],
  },
  {
    id: 'dragon_knight',
    name: 'Dragon Knight',
    role: 'Spear Bruiser & Team Aura',
    imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/ff/DR-DragonknightCard.webp',
    trainingTreeImageUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/9b/DR-Training.webp',
    busterGifUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b5/Fallen_Valkyrie_In-Game.webp',
    guideVideoUrl: 'https://www.youtube.com/watch?v=ACDH72HqzsY',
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
      { statName: 'Melee Power', maxPoints: 75, perPointEffect: '+3 dano melee/pt (Steam 1.0)', maxEffectAt75: '+225 Melee Power no 75/75' },
      { statName: 'Super Speed', maxPoints: 75, perPointEffect: '+0.44% Vel. Ataque & +0.67% Move Speed/pt', maxEffectAt75: '+33% Vel. Ataque & +50.25% Move Speed no 75/75' },
      { statName: 'Max Health', maxPoints: 75, perPointEffect: '+3 HP/pt', maxEffectAt75: '+225 HP no 75/75' },
      { statName: 'Max Mana', maxPoints: 75, perPointEffect: '+1 mana/pt', maxEffectAt75: '+75 Max Mana no 75/75' },
    ],
    baseStats: { hp: 180, hpPerLevel: 4.5, mp: 70, hpRegen: 3, mpRegen: 4 },
    pros: ['Alto poder de arma (9 Melee base), mobilidade e CC', 'Dragon Charms buffam todo o grupo (inclui Horn Charm 1.0)'],
    cons: ['Baixa mana máxima e quase todas as armas usam mana', 'Glass Cannon: sem redução de dano própria e AoE pequeno'],
    metaBuilds: [
      {
        name: 'Ultimate Rampage (Steam 1.0)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, 'Super Speed': 75, 'Max Health': 75, 'Max Mana': 50 },
        notes: 'Foco em velocidade, vida e buffs de Dragon Charms para o time.',
      },
      {
        name: 'Range Casting / Charms',
        mode: 'Support',
        allocation: { 'Melee Power': 0, 'Super Speed': 75, 'Max Health': 50, 'Max Mana': 75 },
        notes: 'Maximiza Mana para spammar Throwing Spears e Dragon Charms (inclui Horn Charm 1.0).',
      },
      {
        name: 'Campanha Melee Burst',
        mode: 'Campaign',
        allocation: { 'Melee Power': 75, 'Super Speed': 75, 'Max Health': 50, 'Max Mana': 0 },
      },
      {
        name: 'Hit-and-Run Rush (Storm Spear Farm)',
        mode: 'Campaign',
        allocation: { 'Melee Power': 50, 'Super Speed': 75, 'Max Health': 75, 'Max Mana': 0 },
        notes: 'Maior mobilidade do jogo (+50.25% Move Speed) para hit-and-run na borda da horda (wiki Combat); Max Health 75/75 (+225) aguenta entrar e sair sem parar.',
      },
      {
        name: 'Full-time Ranged Caster (Strike + Snare)',
        mode: 'Ultimate Rampage',
        allocation: { 'Melee Power': 0, 'Super Speed': 50, 'Max Health': 75, 'Max Mana': 75 },
        notes: 'Lança em série à distância com mana máxima; Super Speed 50/75 porque a wiki aponta rendimentos decrescentes após ~66 pts ("DPS is about the same by then").',
      },
    ],
    progressionGuide: {
      skillUpgradeOrder: [
        '1º Super Speed (até 75/75) — +33% Vel. Ataque & +50.25% Move Speed.',
        '2º Max Health (até 75/75) — firmeza para segurar a linha de frente (+225 HP).',
        '3º Max Mana (50/75, ou 75/75 em Range Casting) — sustenta Dragon Charms e Throwing Spears.',
        '4º Melee Power (0/75 no Rampage, ou 75/75 em Campanha Burst; +3 dano/pt na Steam 1.0).',
      ],
      weaponsToBuyAndRoll: [
        {
          weapon: "Spear of the Heavens (Dash Spear) + Legendary Snare Spear + Gunnar's Atgeir (Halberd)",
          targetMods: 'Dash/Halberd: Speedy (+50% Vel) + Unyielding (+50% Dano) / Dire + Barrier • Snare Spear: Uber-Piercing (5 alvos) + Plethora (+5 projéteis) + Buster Gen',
          chestTip: 'Snare Spear custa só 4 de mana: Plethora lança um leque que puxa e aplica Stun nativo (1–2s) em múltiplos inimigos!',
        },
        {
          weapon: "Tch'lok'vuu Lorx'nar's Scale (Defense Charm) & S'nar'ga'bleth Fler'darg's Claw (Attack Charm)",
          targetMods: "Ergonomic (-60% Cooldown: 10s → 4s) + Mammoth's (+35% AoE) + Stamina / Aptitude / Barrier",
          chestTip: 'Quanto mais inimigos a explosão do Dragon Charm atingir, mais forte é o buff concedido ao time — priorize Mammoth’s (+35% AoE)!',
        },
      ],
      proTips: [
        'Invoque Dragon Hatchlings (4 dragões por 30s) e use Animal Fury na arma para multiplicar o dano deles.',
      ],
    },
    skins: ['Fallen Valkyrie'],
    skinGallery: [
      { name: 'Fallen Valkyrie', imageUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b5/Fallen_Valkyrie_In-Game.webp' },
    ],
  },
];

export function calculateAvailableTrainingPoints(level: number, ascensions: number | boolean): number {
  const ascCount = typeof ascensions === 'boolean' ? (ascensions ? 10 : 0) : Math.max(0, Math.min(10, Math.floor(ascensions)));
  const baseLvl = Math.max(1, Math.min(PROGRESSION_RULES.maxBaseLevel, Math.floor(level)));
  return Math.min(300, baseLvl * PROGRESSION_RULES.pointsPerLevel + ascCount * PROGRESSION_RULES.ascensionBonusPoints);
}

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
  const fromStew = params.hasChefBrownStew ? (params.mode === 'steam' ? 25 : 50) : 0;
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
