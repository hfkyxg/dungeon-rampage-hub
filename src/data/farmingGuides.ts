import type { HeroId } from './heroes';

export interface HeroFarmingGuide {
  goldTip: string;
  xpTip: string;
  gemChestTip: string;
  bestMode: string;
}

export const GLOBAL_FARMING_TIPS = [
  {
    title: 'Ouro (Coins) — Steam 1.0',
    tip: 'Use 1 arma com Midas Touch (+25% todo o ouro obtido, não acumula). No Ultimate Rampage, cada andar começa em 600 Coins e sobe +300/andar até o teto de 7.500 Coins/andar a partir do Andar 24.',
  },
  {
    title: 'XP & Ascensão (Nível 100 → 150)',
    tip: 'Melhor rota de XP: spamme Icewater Caverns 2-2 (Champion League — 1 Floor) equipado com 1 arma com Brain Trust (+25% toda a XP obtida, não acumula). O Double Exp Booster foi desativado pós-Hotfix #3. Cada Ascensão reseta o nível e concede +10 Training Points iniciais (máx 10x = 300 pts) e +1 slot no Storage.',
  },
  {
    title: 'Gems Semanais Gratuitas',
    tip: 'Complete o Andar 20 (alcançando o Andar 21) do Ultimate Rampage para ganhar 25 Gems por herói, por mapa, toda semana.',
  },
  {
    title: 'Baús Bônus (Ultimate Rampage)',
    tip: 'Andar 3: Small Item Box • Andar 7: Royal Item Box • Andar 11: Rare Chest • Andar 15: Legendary Chest.',
  },
] as const;

export const BEST_FARMING_MAPS = {
  ultimateBiomes: [
    'Infinite Battleheim',
    'Infinite Prison',
    'Infinite Dino Park',
    'Infinite Frostgaard',
    'Infinite Ruins',
    'Infinite Arena',
    'Infinite Caverns',
    'Infinite Barrows',
    'Infinite Jungle',
    'Ultimate Palace (Especial)',
  ],
  grindhouseNote:
    '16 masmorras obrigatórias de 2 andares (primeiras 8 com 20 tiles — 2x maiores, ótimas para XP/Ouro; últimas 8 com 12 tiles, mais rápidas).',
  bestXpMap:
    'Icewater Caverns 2-2 (Champion League — 1 Floor): fase curta de 1 andar ideal para spammar XP contínuo com 1 arma equipada com Brain Trust (+25% XP).',
  bossGems: [
    { league: 'Rookie League', map: 'Proving Grounds (Minotaur)', gems: 10 },
    { league: 'Rookie League', map: 'Knight Fortress (Gauntlet)', gems: 15 },
    { league: 'Rookie League', map: 'Icewater Caverns (Papa Yeti)', gems: 20 },
    { league: 'Rookie League', map: 'Dark Barrows (Ghost Samurai)', gems: 25 },
    { league: 'Rookie League', map: 'Twisted Jungle (Lava Golem)', gems: 30 },
    { league: 'Gladiator League', map: "Prisoner's Keep (Juggernauts)", gems: 35 },
    { league: 'Gladiator League', map: 'Battleheim (Defend Princess)', gems: 40 },
    { league: 'Gladiator League', map: 'Cretaceous Park (Help Chef)', gems: 45 },
    { league: 'Gladiator League', map: 'Frostgaard (Frost Troll)', gems: 50 },
  ],
  levelingGems: '+5 Gems por nível ganho (500 Gems totais por herói até o nível 100).',
} as const;

export const HERO_FARMING_GUIDES: Record<HeroId, HeroFarmingGuide> = {
  berserker: {
    goldTip: "Speed Farm com Tabarzin (Midas Touch) + Olaf's Justice / War Scythe na Campanha e Grindhouse.",
    xpTip: 'Build Campanha (Melee 50 / Fury 75 / HP 75) para limpar salas rapidamente antes da Ascensão.',
    gemChestTip: 'Zone Control com 2 Battle Hammers garante o Andar 20 (25 Gems) e o Andar 15 (Baú Lendário) com segurança.',
    bestMode: 'Grindhouse / Ultimate Rampage F20–F25',
  },
  ranger: {
    goldTip: 'Use Short Bow (Onyx Bow) com Midas Touch e Rush Build para cruzar mapas sem parar.',
    xpTip: 'Long Bow (Artemis\' Bow) com Uber-Piercing limpa corredores inteiros para farm de XP solo.',
    gemChestTip: 'Com War Rhino segurando o aggro, Ranger chega ao Andar 20 para as 25 Gems semanais facilmente.',
    bestMode: 'Campanha Speedrun / UR F20',
  },
  sorcerer: {
    goldTip: 'Equipe Midas Touch no slot secundário (The Bolt-onomicon) em runs em grupo.',
    xpTip: 'Volt Shield + Electromancer Staff (Uber-Piercing) + The Bolt-onomicon (Uber-Chaining) garantem XP alto em salas lotadas.',
    gemChestTip: 'Full Support (2 Scrolls) garante convites rápidos para times fechados de UR F15–F25.',
    bestMode: 'Co-op Ultimate Rampage (Suporte/CC)',
  },
  battle_chef: {
    goldTip: 'Dragon Dicer (Speed 1.5) com Midas Touch + Sous (7% Comida On-Hit) farma ouro enquanto gera 50% mais Perus para o time.',
    xpTip: 'Em grupo, foque em Cooking 75/75 para acelerar o tempo de limpeza do time com Red Stew (Berserk).',
    gemChestTip: 'O herói mais requisitado na Taverna LFG para bater Andar 20 (25 Gems) e Andar 25 (Troféu).',
    bestMode: 'Co-op UR F20–F25 (Sustentação)',
  },
  vampire_hunter: {
    goldTip: 'Blitz Crossbows com Buster Gen + Twin Executioners com Midas Touch derretem salas rapidamente.',
    xpTip: 'Considere Brain Trust na arma secundária; Hunter tem altíssimo DPS contínuo para subir solo.',
    gemChestTip: 'Considerada uma das melhores heroínas solo para alcançar o Andar 20 (25 Gems) e 25 (Troféu).',
    bestMode: 'Solo Ultimate Rampage F15–F25',
  },
  ghost_samurai: {
    goldTip: 'Kusanagi (Teleport Katana) com Midas Touch + Quick Build (Move Speed 50/75) é o melhor farmador de velocidade.',
    xpTip: 'Muramasa (AoE) + Iron Legion (3 clones) limpam chefes da Grindhouse em segundos.',
    gemChestTip: 'Leve Barrier + Stamina para garantir sobrevivência até o Andar 20 sem gastar Health Bombs.',
    bestMode: 'Grindhouse Speed Farm / UR F15',
  },
  pyromancer: {
    goldTip: 'Drake Glove + Flame Vortex agrupam hordas para farm massivo com Midas Touch no cajado secundário.',
    xpTip: 'Full DPS (Burning 50 / Burst 75 / Mana 75) com Brain Trust sobe muito rápido em mapas sem Flame Armor.',
    gemChestTip: 'Use War Rhino e Max Health 75/75 para buscar o Baú Lendário do Andar 15 com segurança.',
    bestMode: 'Mapas sem Flame Armor / Grindhouse',
  },
  dragon_knight: {
    goldTip: 'Spear of the Heavens (Dash Spear) + Dragon Charms aceleram a equipe inteira para runs de ouro por minuto.',
    xpTip: 'Melee Burst (Melee 75 / Super Speed 75) com Brain Trust na lança limpa ondas rapidamente.',
    gemChestTip: 'Vorpal Bunny + Animal Fury derretem chefes do Andar 15 (Baú Lendário) e 20 (25 Gems).',
    bestMode: 'Speed Farm Co-op / Boss Melt',
  },
};
