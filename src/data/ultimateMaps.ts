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
  score: number;
  whyBreaksDebuffs: string;
  counteredDebuffs: string[];
}

export interface MapCounterAnalysis {
  activeSwitches: KillSwitch[];
  avoidNotes: string[];
  topBuilds: CounterBuildRecommendation[];
}

export const ULTIMATE_RAMPAGE_MAPS: UltimateRampageMap[] = [
  {
    id: 'ultimate-dino-park',
    name: 'Ultimate Dino Park',
    biome: 'Cretaceous Park',
    defaultKillSwitches: ['thick-skin', 'quick-reflexes', 'iron-armor', 'dangerous-deaths'],
    verifiedLive: true,
    mapNote: 'Rotação verificada em jogo: bloqueia Melee (F12), Shooting (F8) e Piercing (F4) — Magic AoE, Chains e Armadilhas à distância dominam!',
  },
  {
    id: 'ultimate-battleheim',
    name: 'Ultimate Battleheim',
    biome: 'Battleheim',
    defaultKillSwitches: ['beefy-bros', 'no-regen', 'stun-immunity', 'miniboss-mayhem'],
    mapNote: 'Pressão extrema de dano e mini-chefes sem regeneração natural: Defense Cap (75%), Battle Chef e Knockback/Freeze são essenciais.',
  },
  {
    id: 'ultimate-prison',
    name: 'Ultimate Prison',
    biome: "Prisoner's Keep",
    defaultKillSwitches: ['iron-armor', 'mana-migraine', 'dangerous-props', 'swift-attacks'],
    mapNote: 'Corredores fechados com resistência Melee e sem drops de mana: priorize Ranged/Magic de baixo custo e Cover/Barrier.',
  },
  {
    id: 'ultimate-frostgaard',
    name: 'Ultimate Frostgaard',
    biome: 'Frostgaard',
    defaultKillSwitches: ['chill-immunity', 'freeze-bombs', 'arcane-resistance', 'beefy-bros'],
    mapNote: 'Imunidade a gelo e resistência Mágica: brilham dano Físico/Shooting (Vampire Hunter, Ranger, Berserker) + Speed Scroll.',
  },
  {
    id: 'ultimate-ruins',
    name: 'Ultimate Ruins',
    biome: 'Ruins',
    defaultKillSwitches: ['arcane-resistance', 'busted-buster', 'big-boned', 'nemesis'],
    mapNote: 'Sem drops de estrelas de Buster e resistência Mágica: armas com Buster Gen + Stun/Root (Wrath, Garlic Traps) garantem o F25.',
  },
  {
    id: 'ultimate-arena',
    name: 'Ultimate Arena',
    biome: 'Arena',
    defaultKillSwitches: ['scary-speed', 'swift-attacks', 'no-crits', 'miniboss-mayhem'],
    mapNote: 'Inimigos 2x mais rápidos e sem críticos: troque builds de Crit por Unyielding (+50% Dano), Freezing/Slow e Defense Cap 75%.',
  },
  {
    id: 'ultimate-caverns',
    name: 'Ultimate Caverns',
    biome: 'Icewater Caverns',
    defaultKillSwitches: ['flame-armor', 'health-scare', 'lightning-bombs', 'slippery'],
    mapNote: 'Sem drops de comida e resistência a fogo: evite Pyromancer Burning; leve Battle Chef (Meateors/Food Pot), Healing Scrolls e Comprehend.',
  },
  {
    id: 'ultimate-barrows',
    name: 'Ultimate Barrows',
    biome: 'Dark Barrows',
    defaultKillSwitches: ['spectral-harassment', 'poison-gas', 'quick-reflexes', 'no-regen'],
    mapNote: 'Fantasmas e gás contínuo + resistência Shooting: movimentação constante, AoE 360° (Volt Shield, Muramasa) e sustentação de Chef/Scrolls.',
  },
  {
    id: 'ultimate-jungle',
    name: 'Ultimate Jungle',
    biome: 'Twisted Jungle',
    defaultKillSwitches: ['poison-immunity', 'sticky-feet', 'thick-skin', 'dangerous-deaths'],
    mapNote: 'Imunidade a veneno, puxão e perfuração + bombas ao morrer: use AoE explosivo (Apophis, Napalm Mines, Chain Lightning) mantendo distância.',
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
      let score = 50;
      const countered: string[] = [];
      const reasons: string[] = [];

      const text = `${variant.name} ${variant.summary} ${variant.whenToUse} ${variant.weaponLoadout
        .map((w) => `${w.name} ${w.subType ?? ''} ${w.whyUse} ${w.modBadges.map((m) => m.label).join(' ')}`)
        .join(' ')}`.toLowerCase();

      const hasMagic = hero.damageTypes.includes('Magic') || text.includes('magic');
      const hasShooting = hero.damageTypes.includes('Shooting');
      const hasMelee = hero.damageTypes.includes('Melee');
      const hasAoEOrChain =
        text.includes('chaining') ||
        text.includes('mammoth') ||
        text.includes('aoe') ||
        text.includes('trap') ||
        text.includes('mine') ||
        text.includes('meteor') ||
        text.includes('rune') ||
        text.includes('hammer');
      const hasPiercingFocus = text.includes('uber-piercing') || text.includes('piercing');
      const hasCritFocus = text.includes('monstrous') || text.includes('dire');
      const hasStun = text.includes('devastating') || text.includes('garlic') || text.includes('stun');
      const hasFreezeOrSlow = text.includes('freezing') || text.includes('impeding');
      const hasHealOrSustain =
        hero.id === 'battle_chef' || text.includes('heal') || text.includes('pot');
      const hasBusterGen = text.includes('buster gen');
      const hasDefenseCap =
        text.includes('ultimate defense') ||
        text.includes('barrier') ||
        text.includes('cover') ||
        text.includes('comprehend') ||
        text.includes('brown stew');
      const hasManaReduction = text.includes('brilliant') || text.includes('mana regen');
      const isRangedSafe =
        hero.id === 'sorcerer' ||
        hero.id === 'pyromancer' ||
        hero.id === 'ranger' ||
        hero.id === 'vampire_hunter' ||
        text.includes('shuriken') ||
        text.includes('boomerang') ||
        text.includes('throwing');

      // Resistências
      if (ksSet.has('iron-armor')) {
        if (hero.id === 'sorcerer' || hero.id === 'pyromancer' || hero.id === 'vampire_hunter' || hero.id === 'ranger') {
          score += 24;
          countered.push('Iron Armor');
          reasons.push('fura Iron Armor com dano Magic/Ranged');
        } else if (hero.id === 'ghost_samurai' && text.includes('muramasa')) {
          score += 12;
          countered.push('Iron Armor');
          reasons.push('contorna Iron Armor usando Hold Magic (Muramasa) e Ranged (Shichiseiken)');
        } else if (hasMelee && !hasMagic) {
          score -= 22;
        }
      }

      if (ksSet.has('quick-reflexes')) {
        if (hero.id === 'sorcerer' || hero.id === 'pyromancer') {
          score += 24;
          countered.push('Quick Reflexes');
          reasons.push('ignora Quick Reflexes com dano 100% Mágico');
        } else if (hero.id === 'berserker' || hero.id === 'dragon_knight' || hero.id === 'ghost_samurai' || hero.id === 'battle_chef') {
          score += 14;
          countered.push('Quick Reflexes');
          reasons.push('quebra Quick Reflexes sem depender de arco/besta');
        } else if (hero.id === 'vampire_hunter' && text.includes('mine')) {
          score += 10;
          countered.push('Quick Reflexes');
          reasons.push('usa dano explosivo de Armadilhas (Minas/Alho) além das bestas');
        } else if (hasShooting && !hasMagic) {
          score -= 24;
        }
      }

      if (ksSet.has('arcane-resistance')) {
        if (hasMagic && !hasMelee && !hasShooting) {
          score -= 28;
        } else {
          score += 20;
          countered.push('Arcane Resistance');
          reasons.push('ignora Arcane Resistance com dano Físico/Shooting');
        }
      }

      if (ksSet.has('flame-armor')) {
        if (hero.id === 'pyromancer') {
          score -= 30;
        } else {
          score += 12;
          countered.push('Flame Armor');
        }
      }

      if (ksSet.has('thick-skin')) {
        if (hasAoEOrChain) {
          score += 20;
          countered.push('Thick Skin');
          reasons.push('quebra Thick Skin com AoE/Chains/Explosões (não depende de Piercing)');
        }
        if (hasPiercingFocus && !hasAoEOrChain) {
          score -= 18;
        }
      }

      if (ksSet.has('no-crits')) {
        if (hasCritFocus) score -= 18;
        if (text.includes('unyielding') || hasStun || hasHealOrSustain) {
          score += 14;
          countered.push('No Crits');
          reasons.push('mantém impacto com Dano Base/CC sem depender de críticos');
        }
      }

      // Perigos & Sustain
      if (ksSet.has('dangerous-deaths')) {
        if (isRangedSafe) {
          score += 18;
          countered.push('Dangerous Deaths');
          reasons.push('finaliza inimigos a distância segura das bombas de Dangerous Deaths');
        } else if (hero.id === 'berserker' && variant.id === 'berserker-tank') {
          score += 8;
          countered.push('Dangerous Deaths');
          reasons.push('aguenta explosões com Defense Cap (74.5%) + Berserk 12s');
        } else {
          score -= 12;
        }
      }

      if (ksSet.has('no-regen') || ksSet.has('health-scare')) {
        if (hasHealOrSustain) {
          score += 24;
          countered.push(ksSet.has('no-regen') ? 'No Regen' : 'Health Scare');
          reasons.push('garante cura contínua para o time mesmo sem regeneração/drops');
        }
      }

      if (ksSet.has('busted-buster') && hasBusterGen) {
        score += 18;
        countered.push('Busted Buster');
        reasons.push('gera estrelas de Buster mesmo com Busted Buster ativo');
      }

      if (ksSet.has('mana-migraine') && hasManaReduction) {
        score += 16;
        countered.push('Mana Migraine');
        reasons.push('sustenta habilidades com Brilliant (-60% Mana) / Mana Regen');
      }

      // Imunidades de CC & Elites
      if (ksSet.has('stun-immunity') && hasStun) score -= 14;
      if (ksSet.has('chill-immunity') && hasFreezeOrSlow) score -= 12;
      if (ksSet.has('poison-immunity') && text.includes('toxic')) score -= 14;
      if (ksSet.has('scary-speed') && (hasFreezeOrSlow || text.includes('root') || text.includes('suspending'))) {
        score += 18;
        countered.push('Scary Speed');
        reasons.push('freia inimigos 2x mais rápidos com Freeze/Root');
      }
      if ((ksSet.has('beefy-bros') || ksSet.has('swift-attacks')) && hasDefenseCap) {
        score += 18;
        countered.push(ksSet.has('beefy-bros') ? 'Beefy Bros' : 'Swift Attacks');
        reasons.push('absorve o dano ampliado fechando o Defense Cap (75%)');
      }
      if (ksSet.has('miniboss-mayhem') && (hasStun || text.includes('volt shield') || text.includes('mine'))) {
        score += 16;
        countered.push('Miniboss Mayhem');
        reasons.push('controla e derrete ondas de mini-chefes em área');
      }
      if (ksSet.has('spectral-harassment') && (hero.id === 'sorcerer' || text.includes('mammoth') || text.includes('speed'))) {
        score += 14;
        countered.push('Spectral Harassment');
        reasons.push('afasta fantasmas com AoE 360° e movimentação');
      }

      const whyBreaksDebuffs =
        reasons.length > 0
          ? `${reasons[0].charAt(0).toUpperCase()}${reasons[0].slice(1)}${reasons.length > 1 ? ` e ${reasons[1]}` : ''}.`
          : `Build estável para este mapa: ${variant.whenToUse}`;

      allCandidates.push({
        heroId: hero.id,
        heroName: hero.name,
        heroImageUrl: hero.imageUrl,
        variant,
        score,
        whyBreaksDebuffs,
        counteredDebuffs: [...new Set(countered)],
      });
    }
  }

  // Sort by score descending, and guarantee variety: pick the best variant per distinct hero first (top 6 heroes!)
  allCandidates.sort((a, b) => b.score - a.score);
  const pickedHeroes = new Set<HeroId>();
  const topBuilds: CounterBuildRecommendation[] = [];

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
