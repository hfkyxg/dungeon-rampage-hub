export interface KillSwitch {
  id: string;
  name: string;
  effect: string;
  counterPlay: string;
  iconUrl?: string;
}

export const DUNGEON_PROGRESSION = {
  totalDungeons: 105,
  bossFights: 12,
  optionalDungeons: 42,
  leagues: ['Rookie League', 'Gladiator League', 'Champion League', 'The Grindhouse', 'Ultimate Rampage'],
  ultimateRampageBiomes: 10,
  trophyFloorWin: 25,
  trophyFloorReached: 26,
  coinPerFloorIncrement: 300,
  maxCoinsPerFloor: 7500,
  maxCoinsFloor: 24,
  bonusChests: {
    3: 'Small Item Box',
    7: 'Royal Item Box',
    11: 'Rare Chest',
    15: 'Legendary Chest',
  } as Record<number, string>,
} as const;

export const KILL_SWITCHES: KillSwitch[] = [
  { id: 'no-regen', name: 'No Regen', effect: 'Sem regeneração de HP/Mana.', counterPlay: 'Use Battle Chef (Meateors/hambúrgueres) ou Healing Scrolls.' },
  { id: 'busted-buster', name: 'Busted Buster', effect: 'Não dropa estrelas de Buster.', counterPlay: 'Use armas com Buster Gen ou leve Buster Kegs.', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/f/f1/Busted_Buster.png/revision/latest' },
  { id: 'health-scare', name: 'Health Scare', effect: 'Não dropa comida.', counterPlay: 'Dependa de Health Bombs e cura de Scrolls.', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/a/a1/Health_Scare.png/revision/latest' },
  { id: 'mana-migraine', name: 'Mana Migraine', effect: 'Não dropa poções de mana.', counterPlay: 'Priorize Mana Regen e modificadores Clever/Brilliant.', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/d/dc/Mana_Migraine.png/revision/latest' },
  { id: 'iron-armor', name: 'Iron Armor', effect: 'Resistência Melee nos inimigos.', counterPlay: 'Alterne para Ranger, Sorcerer ou Pyromancer.' },
  { id: 'quick-reflexes', name: 'Quick Reflexes', effect: 'Resistência Shooting nos inimigos.', counterPlay: 'Use Berserker, Dragon Knight ou dano mágico.' },
  { id: 'arcane-resistance', name: 'Arcane Resistance', effect: 'Resistência Magic nos inimigos.', counterPlay: 'Priorize dano físico (Melee/Shooting).' },
  { id: 'flame-armor', name: 'Flame Armor', effect: 'Resistência a fogo.', counterPlay: 'Evite depender apenas de Burning do Pyromancer.' },
  { id: 'no-crits', name: 'No Crits', effect: 'Desativa acertos críticos.', counterPlay: 'Troque armas de crítico por Dano Extra (Sturdy→Unyielding) ou Stun.', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/3/31/No_crits.png/revision/latest' },
  { id: 'big-boned', name: 'Big Boned', effect: 'Inimigos imunes a knockback.', counterPlay: 'Use Stun, Root ou Slow em vez de Hitback/Blastback.' },
  { id: 'thick-skin', name: 'Thick Skin', effect: 'Projéteis não perfuram.', counterPlay: 'Use armas AoE (Nova Staff, Battle Hammers, AoE Katana).' },
  { id: 'miniboss-mayhem', name: 'Miniboss Mayhem', effect: 'Todos os inimigos viram mini-chefes.', counterPlay: 'Foque em CC em área (Volt Shield, Garlic Nukes, Hammer stun).' },
  { id: 'dangerous-deaths', name: 'Dangerous Deaths', effect: 'Inimigos dropam bombas ao morrer.', counterPlay: 'Mantenha distância ao finalizar ou use Admiral’s Luck.' },
  { id: 'dangerous-props', name: 'Dangerous Props', effect: 'Objetos quebráveis dropam bombas.', counterPlay: 'Evite quebrar caixas corpo a corpo.' },
  { id: 'poison-gas', name: 'Poison Gas', effect: 'Nuvens de gás venenoso na arena.', counterPlay: 'Movimentação constante e Acceleration (+10% speed).', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/7/7e/Poison_Gas.png/revision/latest' },
  { id: 'scary-speed', name: 'Scary Speed', effect: 'Inimigos 2x mais rápidos.', counterPlay: 'Use Gelo (Freezing), Slowing ou Root para conter avanço.', iconUrl: 'https://static.wikia.nocookie.net/dungeonrampage/images/b/b4/Scary_Speed.png/revision/latest' },
  { id: 'swift-attacks', name: 'Swift Attacks', effect: '+50% velocidade de ataque inimiga.', counterPlay: 'Atinja o Defense Cap (75% Steam / 50% Clássico).' },
  { id: 'nemesis', name: 'Nemesis', effect: 'Ameaça implacável de elite.', counterPlay: 'Coordene Party Power-Ups da Royal Item Box.' },
];

export function calculateUltimateRampageFloorReward(floor: number): {
  floor: number;
  coins: number;
  bonusChest: string | null;
  unlocksTrophy: boolean;
} {
  const safeFloor = Math.max(1, Math.floor(floor));
  const coins = Math.min(DUNGEON_PROGRESSION.maxCoinsPerFloor, safeFloor * DUNGEON_PROGRESSION.coinPerFloorIncrement);
  return {
    floor: safeFloor,
    coins,
    bonusChest: DUNGEON_PROGRESSION.bonusChests[safeFloor] ?? null,
    unlocksTrophy: safeFloor >= DUNGEON_PROGRESSION.trophyFloorWin,
  };
}
