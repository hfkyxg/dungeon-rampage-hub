export interface KillSwitch {
  id: string;
  name: string;
  effect: string;
  counterPlay: string;
  iconUrl: string;
}

export const DUNGEON_PROGRESSION = {
  totalDungeons: 105,
  bossFights: 12,
  optionalDungeons: 42,
  leagues: ['Rookie League', 'Gladiator League', 'Champion League', 'The Grindhouse', 'Ultimate Rampage'],
  ultimateRampageBiomes: 10,
  trophyFloorWin: 25,
  trophyFloorReached: 26,
  baseFloorCoins: 600,
  coinPerFloorIncrement: 300,
  maxCoinsPerFloor: 7500,
  maxCoinsFloor: 24,
  gemsAtFloor20: 25,
  killSwitchIntervalFloors: 4,
  bonusChests: {
    3: 'Small Item Box',
    7: 'Royal Item Box',
    11: 'Rare Chest',
    15: 'Legendary Chest',
  } as Record<number, string>,
} as const;

export const KILL_SWITCHES: KillSwitch[] = [
  { id: 'no-regen', name: 'No Regen', effect: 'Sem regeneração de HP/Mana.', counterPlay: 'Use Battle Chef (Meateors/hambúrgueres) ou Healing Scrolls.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/75/No_Regen.webp' },
  { id: 'busted-buster', name: 'Busted Buster', effect: 'Não dropa estrelas de Buster.', counterPlay: 'Use armas com Buster Gen ou leve Buster Kegs.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/98/Busted_Buster.webp' },
  { id: 'health-scare', name: 'Health Scare', effect: 'Não dropa comida.', counterPlay: 'Dependa de Health Bombs e cura de Scrolls.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Health_Scare.webp' },
  { id: 'mana-migraine', name: 'Mana Migraine', effect: 'Não dropa poções de mana.', counterPlay: 'Priorize Mana Regen e modificadores Clever/Brilliant.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/ca/Mana_Migraine.webp' },
  { id: 'iron-armor', name: 'Iron Armor', effect: 'Resistência Melee nos inimigos.', counterPlay: 'Alterne para Ranger, Sorcerer ou Pyromancer.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e8/Iron_Armor.webp' },
  { id: 'quick-reflexes', name: 'Quick Reflexes', effect: 'Resistência Shooting nos inimigos.', counterPlay: 'Use Berserker, Dragon Knight ou dano mágico.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/ac/Quick_Reflexes.webp' },
  { id: 'arcane-resistance', name: 'Arcane Resistance', effect: 'Resistência Magic nos inimigos.', counterPlay: 'Priorize dano físico (Melee/Shooting).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/41/Arcane_Resistance.webp' },
  { id: 'flame-armor', name: 'Flame Armor', effect: 'Resistência a fogo.', counterPlay: 'Evite depender apenas de Burning do Pyromancer.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/70/Flame_Armor.webp' },
  { id: 'no-crits', name: 'No Crits', effect: 'Desativa acertos críticos.', counterPlay: 'Troque armas de crítico por Dano Extra (Sturdy→Unyielding) ou Stun.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e1/No_crits.webp' },
  { id: 'big-boned', name: 'Big Boned', effect: 'Inimigos imunes a knockback.', counterPlay: 'Use Stun, Root ou Slow em vez de Hitback/Blastback.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2b/Big_Boned.webp' },
  { id: 'thick-skin', name: 'Thick Skin', effect: 'Projéteis não perfuram.', counterPlay: 'Use armas AoE (Nova Staff, Battle Hammers, AoE Katana).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f4/Thick_Skin.webp' },
  { id: 'miniboss-mayhem', name: 'Miniboss Mayhem', effect: 'Todos os inimigos viram mini-chefes.', counterPlay: 'Foque em CC em área (Volt Shield, Garlic Nukes, Hammer stun).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e2/Miniboss_Mayhem.webp' },
  { id: 'dangerous-deaths', name: 'Dangerous Deaths', effect: 'Inimigos dropam bombas ao morrer.', counterPlay: 'Mantenha distância ao finalizar ou use Admiral’s Luck.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4e/Dangerous_Deaths.webp' },
  { id: 'dangerous-props', name: 'Dangerous Props', effect: 'Objetos quebráveis dropam bombas.', counterPlay: 'Evite quebrar caixas corpo a corpo.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Dangerous_Props.webp' },
  { id: 'poison-gas', name: 'Poison Gas', effect: 'Nuvens de gás venenoso na arena.', counterPlay: 'Movimentação constante e Acceleration (+10% speed).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c7/Poison_Gas.webp' },
  { id: 'scary-speed', name: 'Scary Speed', effect: 'Inimigos 2x mais rápidos.', counterPlay: 'Use Gelo (Freezing), Slowing ou Root para conter avanço.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c2/Scary_Speed.webp' },
  { id: 'swift-attacks', name: 'Swift Attacks', effect: '+50% velocidade de ataque inimiga.', counterPlay: 'Atinja o Defense Cap (75% Steam / 50% Clássico).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Swift_Attacks.webp' },
  { id: 'nemesis', name: 'Nemesis', effect: 'Ameaça implacável de elite.', counterPlay: 'Coordene Party Power-Ups da Royal Item Box.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fa/Nemesis.webp' },
];

export function calculateUltimateRampageFloorReward(floor: number): {
  floor: number;
  coins: number;
  bonusChest: string | null;
  unlocksTrophy: boolean;
  gemsReward: number;
} {
  const safeFloor = Math.max(1, Math.floor(floor));
  const coins = Math.min(
    DUNGEON_PROGRESSION.maxCoinsPerFloor,
    DUNGEON_PROGRESSION.baseFloorCoins + (safeFloor - 1) * DUNGEON_PROGRESSION.coinPerFloorIncrement
  );
  return {
    floor: safeFloor,
    coins,
    bonusChest: DUNGEON_PROGRESSION.bonusChests[safeFloor] ?? null,
    unlocksTrophy: safeFloor >= DUNGEON_PROGRESSION.trophyFloorWin,
    gemsReward: safeFloor >= 20 ? DUNGEON_PROGRESSION.gemsAtFloor20 : 0,
  };
}
