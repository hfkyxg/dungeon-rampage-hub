import { HEROES, type HeroId } from './heroes';
import { HERO_META_COMBOS, type HeroWeaponBuildVariant, type ModBadge } from './metaGuides';
import { KILL_SWITCHES, type KillSwitch } from './killSwitches';
import { getLegalStandardModifiers } from './weaponModifierPools';

export interface UltimateRampageMap {
  id: string;
  name: string;
  biome: string;
  /** Exact 4 Kill Switch IDs for Floor 4, Floor 8, Floor 12, Floor 16 */
  defaultKillSwitches: [string, string, string, string];
  verifiedLive?: boolean;
  mapNote: string;
}

export interface CounterBuildRecommendation {
  heroId: HeroId;
  heroName: string;
  heroImageUrl: string;
  variant: HeroWeaponBuildVariant;
  tacticalRole: string;
  score: number;
  whyBreaksDebuffs: string;
  counteredDebuffs: string[];
}

export interface MapCounterAnalysis {
  activeSwitches: KillSwitch[];
  avoidNotes: string[];
  topBuilds: CounterBuildRecommendation[];
  variantsByHero: Record<HeroId, CounterBuildRecommendation[]>;
}

export const ULTIMATE_RAMPAGE_MAPS: UltimateRampageMap[] = [
  {
    id: 'ultimate-dino-park',
    name: 'Ultimate Dino Park',
    biome: 'Cretaceous Park',
    defaultKillSwitches: ['thick-skin', 'quick-reflexes', 'iron-armor', 'dangerous-deaths'],
    verifiedLive: true,
    mapNote: 'Bloqueia Piercing (F4), Shooting (F8) e Melee (F12) + bombas ao morrer (F16): Magic AoE (Sorcerer/Pyro) e Armadilhas (Vampire Hunter) dominam!',
  },
  {
    id: 'ultimate-prison',
    name: 'Ultimate Prison',
    biome: "Prisoner's Keep",
    defaultKillSwitches: ['stun-immunity', 'arcane-resistance', 'big-boned', 'shock-immunity'],
    verifiedLive: true,
    mapNote: 'Imune a Stun (F4), Knockback (F12) e Shock (F16) + resistência Mágica (F8): brilham dano Físico/Shooting com Root/Freeze/DPS bruto (Ranger, VH, Samurai, DK)!',
  },
  {
    id: 'ultimate-battleheim',
    name: 'Ultimate Battleheim',
    biome: 'Battleheim',
    defaultKillSwitches: ['thick-skin', 'freeze-bombs', 'quick-reflexes', 'scary-speed'],
    verifiedLive: true,
    mapNote: 'Sem Piercing (F4), bombas de gelo (F8), resistência Shooting (F12) e inimigos 2x mais rápidos (F16): Magic AoE, Speed Scroll e CC de área (Stun/Root) decidem!',
  },
  {
    id: 'ultimate-jungle',
    name: 'Ultimate Jungle',
    biome: 'Twisted Jungle',
    defaultKillSwitches: ['nemesis', 'arcane-resistance', 'freeze-bombs', 'big-boned'],
    verifiedLive: true,
    mapNote: 'Nemesis (F4), resistência Mágica (F8), bombas de gelo (F12) e imune a Knockback (F16): DPS Físico/Shooting focado em chefe (VH, Ranger, Samurai, DK) + Stun/Root!',
  },
  {
    id: 'ultimate-barrows',
    name: 'Ultimate Barrows',
    biome: 'Dark Barrows',
    defaultKillSwitches: ['dangerous-deaths', 'spectral-harassment', 'no-crits', 'cripple-immunity'],
    verifiedLive: true,
    mapNote: 'Bombas ao morrer (F4), fantasmas (F8) e sem críticos (F12): troque builds de Crit por Unyielding/DoT/AoE à distância (Pyro Burn, Sorcerer, VH Traps, Chef)!',
  },
  {
    id: 'ultimate-caverns',
    name: 'Ultimate Caverns',
    biome: 'Icewater Caverns',
    defaultKillSwitches: ['chill-immunity', 'slow-immunity', 'scary-speed', 'sticky-feet'],
    verifiedLive: true,
    mapNote: 'Inimigos 2x mais rápidos (F12) e imunes a Gelo/Slow/Pull (F4/F8/F16): Stun (Wrath, Stardestroyer, Garlic Traps, Apophis) e Root são os únicos CCs que funcionam!',
  },
  {
    id: 'ultimate-arena',
    name: 'Ultimate Arena',
    biome: 'Arena',
    defaultKillSwitches: ['slow-immunity', 'slippery', 'big-boned', 'chill-immunity'],
    verifiedLive: true,
    mapNote: 'Imune a Slow, Root, Knockback e Gelo (F4–F16): Stun (Battle Hammers, Apophis, Garlic) + dano bruto máximo e Defense Cap (75%) limpam a arena sem resistência!',
  },
  {
    id: 'ultimate-frostgaard',
    name: 'Ultimate Frostgaard',
    biome: 'Frostgaard',
    defaultKillSwitches: ['quick-reflexes', 'slippery', 'miniboss-mayhem', 'nemesis'],
    verifiedLive: true,
    mapNote: 'Resistência Shooting (F4), imune a Root (F8), Miniboss Mayhem (F12) e Nemesis (F16): Magic AoE (Sorcerer/Pyro), Berserker Tank Stun-lock e Chef Sustain lideram!',
  },
  {
    id: 'ultimate-ruins',
    name: 'Ultimate Ruins',
    biome: 'Ruins',
    defaultKillSwitches: ['slippery', 'flame-armor', 'freeze-bombs', 'chill-immunity'],
    verifiedLive: true,
    mapNote: 'Resistência a Fogo (F8), imune a Root/Gelo (F4/F16) e bombas de gelo (F12): evite Pyromancer; Sorcerer, Vampire Hunter, Ranger, Berserker e DK brilham com Speed Scroll!',
  },
];

export function getWeeklyRampageResetInfo(now: Date = new Date()): {
  weekSeed: string;
  nextResetIso: string;
  daysRemaining: number;
  hoursRemaining: number;
} {
  // Weekly Ultimate Rampage dungeons rotate every Tuesday at 09:00 UTC (06:00 BRT)
  const resetHourUtc = 9;
  const current = new Date(now.getTime());
  const dayOfWeek = current.getUTCDay(); // 0=Sun, 1=Mon, 2=Tue
  let daysSinceTue = (dayOfWeek - 2 + 7) % 7;
  const lastReset = new Date(
    Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), current.getUTCDate() - daysSinceTue, resetHourUtc, 0, 0, 0)
  );
  if (current.getTime() < lastReset.getTime()) {
    daysSinceTue = 7;
    lastReset.setUTCDate(lastReset.getUTCDate() - 7);
  }
  const nextReset = new Date(lastReset.getTime());
  nextReset.setUTCDate(nextReset.getUTCDate() + 7);

  const diffMs = Math.max(0, nextReset.getTime() - current.getTime());
  const totalHours = Math.floor(diffMs / 3_600_000);
  const daysRemaining = Math.floor(totalHours / 24);
  const hoursRemaining = totalHours % 24;

  return {
    weekSeed: lastReset.toISOString().slice(0, 10),
    nextResetIso: nextReset.toISOString(),
    daysRemaining,
    hoursRemaining,
  };
}

export function recommendCounterBuildsForMap(killSwitchIds: string[]): MapCounterAnalysis {
  const ksSet = new Set(killSwitchIds);
  const activeSwitches = killSwitchIds
    .map((id) => KILL_SWITCHES.find((k) => k.id === id))
    .filter((k): k is KillSwitch => Boolean(k));

  const avoidNotes: string[] = [];
  if (ksSet.has('iron-armor')) avoidNotes.push('Evite builds de dano Melee puro (Iron Armor reduz dano corpo a corpo).');
  if (ksSet.has('quick-reflexes')) avoidNotes.push('Evite depender apenas de Shooting/Arcos (Quick Reflexes reduz dano à distância).');
  if (ksSet.has('arcane-resistance')) avoidNotes.push('Evite depender apenas de dano Magic (Arcane Resistance).');
  if (ksSet.has('flame-armor')) avoidNotes.push('Evite builds de Burning DoT do Pyromancer (Flame Armor).');
  if (ksSet.has('thick-skin')) avoidNotes.push('Projéteis não perfuram (Thick Skin): prefira AoE, Chains, Armadilhas ou explosões em área.');
  if (ksSet.has('no-crits')) avoidNotes.push('Críticos desativados (No Crits): troque builds de Dire/Monstrous por Unyielding (+50% Dano) e CC.');
  if (ksSet.has('dangerous-deaths')) avoidNotes.push('Bombas ao morrer (Dangerous Deaths): finalize inimigos à distância ou saia imediatamente do corpo.');
  if (ksSet.has('no-regen') || ksSet.has('health-scare')) {
    avoidNotes.push('Sustain bloqueado: leve Battle Chef (Meateors/Panelas), Healing Scroll ou Health Bombs.');
  }

  const allCandidates: CounterBuildRecommendation[] = [];

  for (const hero of HEROES) {
    const combo = HERO_META_COMBOS[hero.id];
    for (const variant of combo.variants) {
      let score = 40;
      const countered: string[] = [];
      const specificActions: string[] = [];

      const weaponNames = variant.weaponLoadout.map((w) => w.name);
      const primaryWeapon = weaponNames[0] ?? 'arma principal';
      const secondaryWeapon = weaponNames[1] ?? weaponNames[0] ?? 'arma secundária';
      const text = `${variant.id} ${variant.name} ${variant.summary} ${variant.whenToUse} ${variant.weaponLoadout
        .map((w) => `${w.name} ${w.subType ?? ''} ${w.whyUse} ${w.modBadges.map((m) => m.label).join(' ')}`)
        .join(' ')}`.toLowerCase();

      const isPureMagic = hero.id === 'sorcerer' || hero.id === 'pyromancer';
      const isPureShooting =
        (hero.id === 'ranger' && variant.id !== 'ranger-support' && variant.id !== 'ranger-snare') ||
        (hero.id === 'vampire_hunter' && variant.id !== 'vh-traps' && variant.id !== 'hunter-solo-hp');
      const isPureMelee =
        (hero.id === 'berserker' && variant.id === 'berserker-speed') ||
        (hero.id === 'battle_chef' && (variant.id === 'chef-melee' || variant.id === 'chef-bacon')) ||
        (hero.id === 'dragon_knight' && (variant.id === 'dk-melee' || variant.id === 'dk-rush'));
      const isShortRangeRanged = variant.id === 'ranger-shortbow' || variant.id === 'ranger-rush';
      const isTrapPrimary = variant.id === 'vh-traps' || variant.id === 'hunter-solo-hp';
      const isSupportHeal =
        variant.id === 'chef-2pots' ||
        variant.id === 'chef-ur' ||
        variant.id === 'sorcerer-grimoire' ||
        variant.id === 'ranger-support' ||
        variant.id === 'ranger-snare';
      const isDefenseTank =
        variant.id === 'berserker-tank' ||
        variant.id === 'dk-support' ||
        variant.id === 'chef-ur' ||
        variant.id === 'chef-2pots';
      const isManaBuild =
        variant.id === 'gs-mana-spam' ||
        variant.id === 'gs-mana' ||
        variant.id === 'gs-mana-ascension' ||
        variant.id === 'ranger-snare' ||
        variant.id === 'sorcerer-grimoire' ||
        variant.id === 'chef-2pots';
      const isRangedSkirmisher =
        variant.id === 'berserker-skirmisher' ||
        variant.id === 'dk-caster' ||
        variant.id === 'samurai-speed' ||
        variant.id === 'gs-antiresist';

      const hasAoEOrChain =
        text.includes('chaining') ||
        text.includes('thunderstorm') ||
        text.includes('mammoth') ||
        text.includes('mine') ||
        text.includes('meteor') ||
        text.includes('rune') ||
        text.includes('hammer') ||
        text.includes('pot') ||
        text.includes('charm');
      const hasPiercingDependence =
        (text.includes('uber-piercing') || text.includes('piercing')) &&
        !text.includes('thunderstorm') &&
        !text.includes('mine') &&
        !text.includes('apophis');
      const hasCritDependence = text.includes('monstrous') || text.includes('dire');
      const hasStunDependence =
        variant.id === 'berserker-ur' ||
        variant.id === 'berserker-odin' ||
        text.includes('devastating') ||
        text.includes('garlic');
      const hasKnockback = text.includes('blastback') || text.includes("robert's hammer") || text.includes("gordo's pan");
      const hasFreezeOrSlow = text.includes('freezing') || text.includes('impeding') || variant.id === 'chef-slow';
      const hasRoot = text.includes('suspending') || text.includes('snare scroll') || text.includes('monster hotel');
      const hasPoison = text.includes('toxic') || text.includes('venom');
      const hasBusterGen = text.includes('buster gen');
      const hasSpeedScrollOrMove =
        text.includes('speed scroll') || text.includes('movement speed 50') || text.includes('movement speed 75') || text.includes('super speed');
      const isRangedSafe =
        isPureMagic ||
        hero.id === 'vampire_hunter' ||
        (hero.id === 'ranger' && !isShortRangeRanged) ||
        isRangedSkirmisher ||
        variant.id === 'chef-2pots';

      // --- 1. RESISTÊNCIAS DE DANO (penalidade severa em quem é anulado!) ---
      if (ksSet.has('iron-armor')) {
        if (isPureMagic) {
          score += 26;
          countered.push('Iron Armor');
          specificActions.push(`usa ${primaryWeapon} + ${secondaryWeapon} (dano 100% Mágico, zero penalidade de Iron Armor)`);
        } else if (isTrapPrimary) {
          score += 22;
          countered.push('Iron Armor');
          specificActions.push(`explode hordas com ${primaryWeapon} e ${secondaryWeapon} à distância sem tocar no Melee`);
        } else if (hero.id === 'ranger' || hero.id === 'vampire_hunter' || variant.id === 'dk-caster') {
          score += 18;
          countered.push('Iron Armor');
          specificActions.push(`ataca de longe com ${primaryWeapon} contornando Iron Armor`);
        } else if (hero.id === 'ghost_samurai' && text.includes('muramasa')) {
          score += 10;
          countered.push('Iron Armor');
          specificActions.push(`alterna Hold Magic da Muramasa e Ranged da Shichiseiken para furar Iron Armor`);
        } else if (variant.id === 'chef-2pots') {
          score += 12;
          countered.push('Iron Armor');
          specificActions.push(`atua como suporte puro de 2 Panelas mantendo o time vivo sem depender de dano Melee`);
        } else if (isPureMelee) {
          score -= 40;
        } else {
          score -= 18;
        }
      }

      if (ksSet.has('quick-reflexes')) {
        if (isPureMagic) {
          score += 26;
          countered.push('Quick Reflexes');
          specificActions.push(`anula Quick Reflexes mantendo pressão mágica constante com ${primaryWeapon}`);
        } else if (isTrapPrimary) {
          score += 16;
          countered.push('Quick Reflexes');
          specificActions.push(`desloca o dano principal para explosões de ${primaryWeapon} em vez de depender só de virotes`);
        } else if (variant.id === 'chef-2pots' || variant.id === 'dk-support' || variant.id === 'berserker-tank') {
          score += 16;
          countered.push('Quick Reflexes');
          specificActions.push(`entrega controle/sustentação de linha de frente (${primaryWeapon}) imune à redução Shooting`);
        } else if (variant.id === 'dk-caster' || variant.id === 'samurai-speed') {
          score -= 16;
        } else if (hero.id === 'ghost_samurai' || hero.id === 'berserker' || hero.id === 'dragon_knight' || hero.id === 'battle_chef') {
          score += 12;
          countered.push('Quick Reflexes');
          specificActions.push(`pune inimigos com ${primaryWeapon} sem sofrer redução de Quick Reflexes`);
        } else if (isPureShooting || isShortRangeRanged) {
          score -= 45;
        } else {
          score -= 12;
        }
      }

      if (ksSet.has('arcane-resistance')) {
        if (isPureMagic) {
          score -= 48;
        } else if (isPureShooting || variant.id === 'hunter-boss' || variant.id === 'ranger-ur' || variant.id === 'ranger-arrowstorm') {
          score += 26;
          countered.push('Arcane Resistance');
          specificActions.push(`derrete alvos resistentes a magia usando ${primaryWeapon} (Shooting puro)`);
        } else if (hero.id === 'berserker' || hero.id === 'dragon_knight' || hero.id === 'ghost_samurai') {
          score += 22;
          countered.push('Arcane Resistance');
          specificActions.push(`causa dano físico bruto com ${primaryWeapon} + ${secondaryWeapon}, ignorando Arcane Resistance`);
        }
      }

      if (ksSet.has('flame-armor')) {
        if (hero.id === 'pyromancer') {
          score -= 70;
        } else if (hero.id === 'sorcerer' || hero.id === 'vampire_hunter' || hero.id === 'battle_chef') {
          score += 10;
          countered.push('Flame Armor');
        }
      }

      if (ksSet.has('thick-skin')) {
        if (variant.id === 'sorcerer-storm' || variant.id === 'pyro-ur' || variant.id === 'vh-traps' || variant.id === 'berserker-ur' || variant.id === 'berserker-tank') {
          score += 22;
          countered.push('Thick Skin');
          specificActions.push(`quebra Thick Skin com dano em área/explosões de ${primaryWeapon} (não depende de Piercing)`);
        } else if (hasAoEOrChain) {
          score += 14;
          countered.push('Thick Skin');
          specificActions.push(`contorna Thick Skin usando área/cadeia (${secondaryWeapon}) sem depender de projéteis perfurantes`);
        }
        if (hasPiercingDependence) {
          score -= 22;
        }
      }

      if (ksSet.has('no-crits')) {
        if (hasCritDependence) score -= 28;
        if (variant.id === 'pyro-burn' || variant.id === 'berserker-tank' || variant.id === 'chef-ur' || variant.id === 'dk-support' || variant.id === 'hunter-solo-hp') {
          score += 20;
          countered.push('No Crits');
          specificActions.push(`mantém 100% da eficiência sem críticos via ${primaryWeapon} + utilidade/DoT`);
        }
      }

      // --- 2. PERIGOS DA ARENA & SUSTAIN ---
      if (ksSet.has('dangerous-deaths')) {
        if (isShortRangeRanged) {
          score -= 28;
        } else if (isRangedSafe) {
          score += 20;
          countered.push('Dangerous Deaths');
          specificActions.push(`abate inimigos a distância segura das bombas de Dangerous Deaths`);
        } else if (variant.id === 'berserker-tank') {
          score += 12;
          countered.push('Dangerous Deaths');
          specificActions.push(`absorve explosões acidentais com 74.5% Defense Cap + 12s de Berserk`);
        } else {
          score -= 16;
        }
      }

      if (ksSet.has('no-regen') || ksSet.has('health-scare')) {
        const label = ksSet.has('no-regen') ? 'No Regen' : 'Health Scare';
        if (isSupportHeal) {
          score += 30;
          countered.push(label);
          specificActions.push(`garante cura contínua com ${primaryWeapon} e ${secondaryWeapon} mesmo com ${label}`);
        } else if (hero.id === 'vampire_hunter' && variant.id !== 'hunter-solo-hp') {
          score -= 14;
        }
      }

      if (ksSet.has('mana-migraine')) {
        if (isManaBuild) {
          score += 28;
          countered.push('Mana Migraine');
          specificActions.push(`neutraliza Mana Migraine com Brilliant (-60% Mana) / Snare Scroll e alta regeneração`);
        } else if (text.includes('brilliant')) {
          score += 14;
          countered.push('Mana Migraine');
          specificActions.push(`economiza mana com Brilliant (-60% custo) em ${primaryWeapon}`);
        }
      }

      if (ksSet.has('lightning-bombs')) {
        if (text.includes('comprehend')) {
          score += 18;
          countered.push('Lightning Bombs');
          specificActions.push(`reduz o dano das bombas elétricas em 25% com Comprehend`);
        } else if (hasSpeedScrollOrMove) {
          score += 12;
          countered.push('Lightning Bombs');
          specificActions.push(`escapa dos avisos no chão de Lightning Bombs com alta velocidade`);
        }
      }

      if (ksSet.has('dangerous-props') && isRangedSafe) {
        score += 14;
        countered.push('Dangerous Props');
        specificActions.push(`quebra caixas explosivas à distância sem sofrer dano de Dangerous Props`);
      }

      if (ksSet.has('beefy-bros') && ksSet.has('no-regen') && (variant.id === 'berserker-tank' || variant.id === 'chef-2pots' || variant.id === 'chef-ur')) {
        score += 20;
      }

      if (ksSet.has('busted-buster')) {
        if (hasBusterGen) {
          score += 20;
          countered.push('Busted Buster');
          specificActions.push(`carrega o Dungeon Buster continuamente via Buster Gen mesmo sem drops de estrelas`);
        }
      }

      if (ksSet.has('freeze-bombs') || ksSet.has('poison-gas') || ksSet.has('spectral-harassment')) {
        const hazard = ksSet.has('freeze-bombs')
          ? 'Freeze Bombs'
          : ksSet.has('poison-gas')
          ? 'Poison Gas'
          : 'Spectral Harassment';
        if (hasSpeedScrollOrMove || variant.id === 'sorcerer-grimoire' || variant.id === 'ranger-support') {
          score += 16;
          countered.push(hazard);
          specificActions.push(`mantém mobilidade constante com ${secondaryWeapon} para escapar de ${hazard}`);
        }
      }

      // --- 3. IMUNIDADES DE CONTROLE & ELITES ---
      if (ksSet.has('stun-immunity')) {
        if (hasStunDependence) score -= 26;
        if (hasKnockback || hasFreezeOrSlow || hasRoot) {
          score += 22;
          countered.push('Stun Immunity');
          specificActions.push(`substitui Stun por Knockback/Slow/Root com ${primaryWeapon}`);
        }
      }

      if (ksSet.has('chill-immunity') && hasFreezeOrSlow) score -= 22;
      if (ksSet.has('slow-immunity') && hasFreezeOrSlow) score -= 20;
      if (ksSet.has('shock-immunity') && (text.includes('blasting') || text.includes('bolt-onomicon'))) score -= 18;
      if (ksSet.has('big-boned') && hasKnockback) score -= 22;
      if (ksSet.has('slippery') && hasRoot) score -= 22;
      if (ksSet.has('poison-immunity') && hasPoison) score -= 24;
      if (ksSet.has('sticky-feet') && (text.includes('trapper') || text.includes('snare spear'))) score -= 22;

      // Quando Slow/Chill/Slippery/Big-Boned bloqueiam outros CCs, Stun (Battle Hammers, Garlic, Apophis) vira o rei do controle!
      if ((ksSet.has('slow-immunity') || ksSet.has('chill-immunity') || ksSet.has('slippery')) && !ksSet.has('stun-immunity') && hasStunDependence) {
        score += 20;
        countered.push(ksSet.has('slow-immunity') ? 'Slow Immunity' : ksSet.has('slippery') ? 'Slippery' : 'Chill Immunity');
        specificActions.push(`trava a sala com Stun de ${primaryWeapon} mesmo com inimigos imunes a Slow/Root/Gelo`);
      }

      if (ksSet.has('cripple-immunity') && isDefenseTank) {
        score += 16;
        countered.push('Cripple Immunity');
        specificActions.push(`absorve a cadência inimiga no Defense Cap (75%) sem depender de Cripple`);
      }

      if (ksSet.has('scary-speed')) {
        if ((hasFreezeOrSlow && !ksSet.has('chill-immunity') && !ksSet.has('slow-immunity')) || (hasRoot && !ksSet.has('slippery')) || (hasStunDependence && !ksSet.has('stun-immunity'))) {
          score += 24;
          countered.push('Scary Speed');
          specificActions.push(`freia inimigos 2x mais rápidos usando CC efetivo de ${primaryWeapon}`);
        }
      }

      if (ksSet.has('beefy-bros') || ksSet.has('swift-attacks')) {
        const threat = ksSet.has('beefy-bros') ? 'Beefy Bros' : 'Swift Attacks';
        if (isDefenseTank) {
          score += 24;
          countered.push(threat);
          specificActions.push(`fecha o Defense Cap (75% Steam) com ${primaryWeapon} / Brown Stew / Defense Charm contra ${threat}`);
        }
      }

      if (ksSet.has('miniboss-mayhem') || ksSet.has('nemesis')) {
        const elite = ksSet.has('miniboss-mayhem') ? 'Miniboss Mayhem' : 'Nemesis';
        if (variant.mode === 'Boss DPS' || variant.id === 'vh-traps' || variant.id === 'sorcerer-storm' || variant.id === 'berserker-tank') {
          score += 18;
          countered.push(elite);
          specificActions.push(`concentra burst e controle de área em ${primaryWeapon} para derrubar ${elite}`);
        }
      }

      // Determina um papel tático claro e distinto para cada card
      let tacticalRole = 'DPS Versátil';
      if (isSupportHeal) tacticalRole = 'Suporte & Cura';
      else if (isDefenseTank) tacticalRole = 'Tank / Defense Cap';
      else if (isTrapPrimary) tacticalRole = 'Armadilhas Explosivas';
      else if (isManaBuild) tacticalRole = 'Sustentação de Mana';
      else if (isPureMagic && hasAoEOrChain) tacticalRole = 'Carry Mágico AoE';
      else if (hasFreezeOrSlow || hasRoot) tacticalRole = 'Controle (Slow/Root)';
      else if (variant.mode === 'Boss DPS') tacticalRole = 'Burst de Chefes';
      else if (variant.mode === 'Speed Farm') tacticalRole = 'Mobilidade & Kiting';

      const uniqueCountered = [...new Set(countered)];
      const whyBreaksDebuffs =
        specificActions.length > 0
          ? `${hero.name} (${variant.name.split(' (')[0]}): ${specificActions.slice(0, 2).join(' e ')}.`
          : `${hero.name} (${variant.name.split(' (')[0]}): ${variant.whenToUse}`;

      allCandidates.push({
        heroId: hero.id,
        heroName: hero.name,
        heroImageUrl: hero.imageUrl,
        variant,
        tacticalRole,
        score,
        whyBreaksDebuffs,
        counteredDebuffs: uniqueCountered,
      });
    }
  }

  // Sort by score descending, pick best variant per distinct hero (top 6 heroes)
  // and keep top 3 ranked variants per hero so players can switch between multiple viable builds for the same hero!
  allCandidates.sort((a, b) => b.score - a.score);
  const pickedHeroes = new Set<HeroId>();
  const topBuilds: CounterBuildRecommendation[] = [];
  const variantsByHero = {} as Record<HeroId, CounterBuildRecommendation[]>;

  for (const hero of HEROES) {
    variantsByHero[hero.id] = allCandidates.filter((c) => c.heroId === hero.id).slice(0, 3);
  }

  for (const cand of allCandidates) {
    if (!pickedHeroes.has(cand.heroId)) {
      pickedHeroes.add(cand.heroId);
      topBuilds.push(cand);
      if (topBuilds.length >= 6) break;
    }
  }

  return {
    activeSwitches,
    avoidNotes,
    topBuilds,
    variantsByHero,
  };
}

export interface MapModifierSwapTip {
  blockedLabel: string;
  blockedBy: string;
  suggestedReplacement: string;
}

/**
 * Checks if any standard modifier on a weapon is neutralized by the selected map's Kill Switches
 * and suggests a legal replacement modifier from that weapon's official Miraheze pool.
 */
export function getMapWeaponModifierAdvice(
  weaponName: string,
  modBadges: ModBadge[],
  killSwitchIds: string[]
): MapModifierSwapTip[] {
  const ksSet = new Set(killSwitchIds);
  const legalMods = getLegalStandardModifiers(weaponName);
  const existingLabels = new Set(modBadges.map((m) => m.label.toLowerCase()));

  const pickReplacement = (blockedKeywords: string[]): string => {
    const priorityOrder = ['Unyielding', 'Ergonomic', 'Speedy', "Mammoth's", 'Plethora', 'Brilliant', 'Blazing', 'Dire'];
    for (const pref of priorityOrder) {
      if (blockedKeywords.some((kw) => pref.toLowerCase().includes(kw))) continue;
      if ([...existingLabels].some((lbl) => lbl.includes(pref.toLowerCase()))) continue;
      const found = legalMods.find((m) => m.tiers.some((t) => t.label === pref));
      if (found) {
        const t5 = found.tiers.find((t) => t.stars === 5);
        if (t5) return `5★ ${t5.label} (${t5.value})`;
      }
    }
    return '5★ Unyielding / 5★ Speedy';
  };

  const rules: { ksId: string; ksName: string; match: RegExp; blockKeys: string[] }[] = [
    { ksId: 'thick-skin', ksName: 'Thick Skin', match: /piercing/i, blockKeys: ['piercing'] },
    { ksId: 'no-crits', ksName: 'No Crits', match: /dire|monstrous|crit/i, blockKeys: ['dire', 'monstrous'] },
    { ksId: 'stun-immunity', ksName: 'Stun Immunity', match: /devastating|stun/i, blockKeys: ['devastating'] },
    { ksId: 'chill-immunity', ksName: 'Chill Immunity', match: /freezing|chilling|gelo/i, blockKeys: ['freezing'] },
    { ksId: 'poison-immunity', ksName: 'Poison Immunity', match: /toxic|veneno/i, blockKeys: ['toxic'] },
    { ksId: 'flame-armor', ksName: 'Flame Armor', match: /blazing|burn/i, blockKeys: ['blazing'] },
    { ksId: 'shock-immunity', ksName: 'Shock Immunity', match: /blasting|choque/i, blockKeys: ['blasting'] },
    { ksId: 'big-boned', ksName: 'Big Boned', match: /blastback|knockback/i, blockKeys: ['blastback'] },
    { ksId: 'slippery', ksName: 'Slippery', match: /suspending|root/i, blockKeys: ['suspending'] },
    { ksId: 'sticky-feet', ksName: 'Sticky Feet', match: /trapper|pull/i, blockKeys: ['trapper'] },
  ];

  const tips: MapModifierSwapTip[] = [];
  for (const mod of modBadges) {
    if (mod.isLegendary) continue;
    for (const rule of rules) {
      if (ksSet.has(rule.ksId) && rule.match.test(mod.label)) {
        tips.push({
          blockedLabel: mod.label,
          blockedBy: rule.ksName,
          suggestedReplacement: pickReplacement(rule.blockKeys),
        });
      }
    }
  }
  return tips;
}
