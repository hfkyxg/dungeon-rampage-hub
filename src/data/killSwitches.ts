export interface KillSwitch {
  id: string;
  name: string;
  category: 'Sustain' | 'Resistência' | 'Controle' | 'Perigo' | 'Elite';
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
  killSwitchRotationFloors: [4, 8, 12, 16] as readonly number[],
  bonusChests: {
    3: 'Small Item Box',
    7: 'Royal Item Box',
    11: 'Rare Chest',
    15: 'Legendary Chest',
  } as Record<number, string>,
} as const;

export const KILL_SWITCHES: KillSwitch[] = [
  // Sustain & Recursos
  { id: 'no-regen', name: 'No Regen', category: 'Sustain', effect: 'Sem regeneração natural de HP/Mana.', counterPlay: 'Use Battle Chef (Meateors/hambúrgueres) ou Healing Scrolls.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/75/No_Regen.webp' },
  { id: 'busted-buster', name: 'Busted Buster', category: 'Sustain', effect: 'Não dropa estrelas de Buster.', counterPlay: 'Use armas com Buster Gen ou leve Buster Kegs.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/9/98/Busted_Buster.webp' },
  { id: 'health-scare', name: 'Health Scare', category: 'Sustain', effect: 'Não dropa comida.', counterPlay: 'Dependa de Health Bombs, Epicure\'s e cura de Scrolls.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4d/Health_Scare.webp' },
  { id: 'mana-migraine', name: 'Mana Migraine', category: 'Sustain', effect: 'Não dropa poções de mana.', counterPlay: 'Priorize Mana Regen e modificadores Clever/Brilliant.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/ca/Mana_Migraine.webp' },
  // Resistências
  { id: 'iron-armor', name: 'Iron Armor', category: 'Resistência', effect: 'Resistência a dano Melee nos inimigos.', counterPlay: 'Alterne para Ranger, Sorcerer ou Pyromancer.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e8/Iron_Armor.webp' },
  { id: 'quick-reflexes', name: 'Quick Reflexes', category: 'Resistência', effect: 'Resistência a dano Shooting nos inimigos.', counterPlay: 'Use Berserker, Dragon Knight ou dano mágico.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/a/ac/Quick_Reflexes.webp' },
  { id: 'arcane-resistance', name: 'Arcane Resistance', category: 'Resistência', effect: 'Resistência a dano Magic nos inimigos.', counterPlay: 'Priorize dano físico (Melee/Shooting).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/41/Arcane_Resistance.webp' },
  { id: 'flame-armor', name: 'Flame Armor', category: 'Resistência', effect: 'Resistência a fogo.', counterPlay: 'Evite depender apenas de Burning do Pyromancer.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/70/Flame_Armor.webp' },
  { id: 'no-crits', name: 'No Crits', category: 'Resistência', effect: 'Desativa acertos críticos.', counterPlay: 'Troque armas de crítico por Dano Extra (Unyielding) ou Stun.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e1/No_crits.webp' },
  { id: 'thick-skin', name: 'Thick Skin', category: 'Resistência', effect: 'Projéteis não perfuram inimigos.', counterPlay: 'Use armas AoE (Nova Staff, Battle Hammers, Muramasa).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/f4/Thick_Skin.webp' },
  // Imunidades de Controle
  { id: 'big-boned', name: 'Big Boned', category: 'Controle', effect: 'Inimigos imunes a knockback.', counterPlay: 'Use Stun, Root ou Slow em vez de Hitback/Blastback.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/2/2b/Big_Boned.webp' },
  { id: 'stun-immunity', name: 'Stun Immunity', category: 'Controle', effect: 'Inimigos imunes a atordoamento (Stun).', counterPlay: 'Use Knockback, Slow ou Gelo em vez de Battle Hammer stun.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c6/Stun_Immunity.webp' },
  { id: 'slow-immunity', name: 'Slow Immunity', category: 'Controle', effect: 'Inimigos imunes a lentidão de movimento.', counterPlay: 'Use Stun ou Root (Stopping/Suspending).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/40/Slow_Immunity.webp' },
  { id: 'chill-immunity', name: 'Chill Immunity', category: 'Controle', effect: 'Inimigos imunes ao efeito de Gelo (Chill/Freeze).', counterPlay: 'Troque armas de gelo por Choque, Stun ou Dano Extra.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e0/Chill_Immunity.webp' },
  { id: 'cripple-immunity', name: 'Cripple Immunity', category: 'Controle', effect: 'Inimigos imunes à lentidão de ataque (Cripple).', counterPlay: 'Priorize Defense Cap (75% Steam) e Barrier/Cover.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Cripple_Immunity.webp' },
  { id: 'shock-immunity', name: 'Shock Immunity', category: 'Controle', effect: 'Inimigos imunes ao efeito de Choque elétrico.', counterPlay: 'Use Uber-Chaining com Dano Extra em vez de Blasting.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/3/35/Shock_Immunity.webp' },
  { id: 'poison-immunity', name: 'Poison Immunity', category: 'Controle', effect: 'Inimigos imunes a veneno.', counterPlay: 'Use Burning ou dano físico direto.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/60/Poison_Immunity.webp' },
  { id: 'slippery', name: 'Slippery', category: 'Controle', effect: 'Inimigos imunes a enraizamento (Root).', counterPlay: 'Use Knockback ou Stun para segurar o avanço.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/6/63/Slippery.webp' },
  { id: 'sticky-feet', name: 'Sticky Feet', category: 'Controle', effect: 'Inimigos imunes a puxão (Pull).', counterPlay: 'Use mobilidade (Kusanagi/Dash Spear) para alcançar os alvos.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/5e/Sticky_Feet.webp' },
  // Perigos da Arena
  { id: 'dangerous-deaths', name: 'Dangerous Deaths', category: 'Perigo', effect: 'Inimigos dropam bombas ao morrer.', counterPlay: 'Mantenha distância ao finalizar ou use Admiral’s Luck (-25% trap).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4e/Dangerous_Deaths.webp' },
  { id: 'dangerous-props', name: 'Dangerous Props', category: 'Perigo', effect: 'Objetos quebráveis dropam bombas.', counterPlay: 'Evite quebrar caixas corpo a corpo.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/cc/Dangerous_Props.webp' },
  { id: 'poison-gas', name: 'Poison Gas', category: 'Perigo', effect: 'Nuvens de gás venenoso na arena.', counterPlay: 'Movimentação constante e Acceleration (+10% speed).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c7/Poison_Gas.webp' },
  { id: 'freeze-bombs', name: 'Freeze Bombs', category: 'Perigo', effect: 'Bombas de gelo que desaceleram os jogadores.', counterPlay: 'Mantenha-se em movimento e use Speed Scroll.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/4c/Freeze_Bombs.webp' },
  { id: 'lightning-bombs', name: 'Lightning Bombs', category: 'Perigo', effect: 'Bombas elétricas que atingem e atordoam na arena.', counterPlay: 'Use Comprehend (-25% Magic) e desvie dos avisos no chão.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/7/73/Lightning_Bombs.webp' },
  { id: 'spectral-harassment', name: 'Spectral Harassment', category: 'Perigo', effect: 'Fantasmas perseguem e incomodam os jogadores.', counterPlay: 'Não fique parado; use AoE ao redor do time (Volt Shield/Nova).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/5/58/Spectral_Harassment.webp' },
  // Elite & Ameaça
  { id: 'miniboss-mayhem', name: 'Miniboss Mayhem', category: 'Elite', effect: 'Todos os inimigos viram mini-chefes.', counterPlay: 'Foque em CC em área (Volt Shield, Garlic Nukes, Hammer stun).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/e/e2/Miniboss_Mayhem.webp' },
  { id: 'beefy-bros', name: 'Beefy Bros', category: 'Elite', effect: 'Inimigos causam +50% de dano.', counterPlay: 'Atinja o Defense Cap (75% Steam) com Barrier/Cover/Brown Stew.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/b/b9/Beefy_Bros.webp' },
  { id: 'scary-speed', name: 'Scary Speed', category: 'Elite', effect: 'Inimigos 2x mais rápidos.', counterPlay: 'Use Gelo (Freezing), Slowing ou Root para conter avanço.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/c/c2/Scary_Speed.webp' },
  { id: 'swift-attacks', name: 'Swift Attacks', category: 'Elite', effect: '+50% velocidade de ataque inimiga.', counterPlay: 'Atinja o Defense Cap (75% Steam / 50% Clássico).', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/4/47/Swift_Attacks.webp' },
  { id: 'nemesis', name: 'Nemesis', category: 'Elite', effect: 'Ameaça implacável de elite persegue o grupo.', counterPlay: 'Coordene Party Power-Ups da Royal Item Box e foco em DPS.', iconUrl: 'https://static.wikitide.net/dungeonrampagewiki/f/fa/Nemesis.webp' },
];

export function calculateUltimateRampageFloorReward(floor: number): {
  floor: number;
  coins: number;
  bonusChest: string | null;
  unlocksTrophy: boolean;
  gemsReward: number;
  activeKillSwitchSlots: number;
} {
  const safeFloor = Math.max(1, Math.floor(floor));
  const coins = Math.min(
    DUNGEON_PROGRESSION.maxCoinsPerFloor,
    DUNGEON_PROGRESSION.baseFloorCoins + (safeFloor - 1) * DUNGEON_PROGRESSION.coinPerFloorIncrement
  );
  const activeKillSwitchSlots = Math.min(4, Math.floor(safeFloor / DUNGEON_PROGRESSION.killSwitchIntervalFloors));
  return {
    floor: safeFloor,
    coins,
    bonusChest: DUNGEON_PROGRESSION.bonusChests[safeFloor] ?? null,
    unlocksTrophy: safeFloor >= DUNGEON_PROGRESSION.trophyFloorWin,
    gemsReward: safeFloor >= 20 ? DUNGEON_PROGRESSION.gemsAtFloor20 : 0,
    activeKillSwitchSlots,
  };
}
