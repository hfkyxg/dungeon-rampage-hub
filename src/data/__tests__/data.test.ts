import { describe, expect, it } from 'vitest';
import {
  HEROES,
  PROGRESSION_RULES,
  calculateAvailableTrainingPoints,
  calculateDefenseCap,
  calculateTrainingTotal,
  type HeroId,
} from '../heroes';
import {
  CHEST_TIERS,
  CONFIRMED_WEAPONS,
  LEGENDARY_MODIFIERS,
  STANDARD_MODIFIERS,
} from '../weapons';
import { PETS } from '../pets';
import { CONSUMABLES, POWER_UP_LOADOUTS } from '../consumables';
import { LEGAL_MODS_BY_WEAPON } from '../weaponModifierPools';
import { KILL_SWITCHES, calculateUltimateRampageFloorReward } from '../killSwitches';
import { ULTIMATE_RAMPAGE_MAPS, recommendCounterBuildsForMap } from '../ultimateMaps';
import { HERO_META_COMBOS, PARTY_SIZE_GUIDES, TEAM_COMPOSITIONS } from '../metaGuides';
import { BEST_FARMING_MAPS, GLOBAL_FARMING_TIPS, HERO_FARMING_GUIDES } from '../farmingGuides';
import { CURATED_TX_LUCDR_VIDEOS, COMMUNITY_CHANNELS } from '../community';
import {
  PLAYER_GUIDES,
  GAME_GLOSSARY,
  GAME_MODES,
  GAME_CURRENCIES,
  WEEKLY_ROUTINE,
  STARTER_FAQ,
  type GuideTabTarget,
} from '../playerGuides';

const HERO_IDS = new Set<HeroId>(HEROES.map((h) => h.id));
const PET_IDS = new Set(PETS.map((p) => p.id));
const CONSUMABLE_IDS = new Set(CONSUMABLES.map((c) => c.id));

describe('Dungeon Rampage Real Data Integrity', () => {
  it('contains all 8 official heroes with 4 trainable stats and valid builds', () => {
    expect(HEROES).toHaveLength(PROGRESSION_RULES.totalHeroes);
    for (const hero of HEROES) {
      expect(hero.trainableStats).toHaveLength(4);
      expect(hero.metaBuilds.length).toBeGreaterThanOrEqual(2);
      const validStats = new Set(hero.trainableStats.map((s) => s.statName));

      for (const build of hero.metaBuilds) {
        let sum = 0;
        for (const [statName, value] of Object.entries(build.allocation)) {
          expect(validStats.has(statName), `${hero.id} build "${build.name}" uses invalid stat "${statName}"`).toBe(true);
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(PROGRESSION_RULES.maxPointsPerStat);
          sum += value;
        }
        // Base 200 pts (Nv.100) ou 300 pts (Nv.150 pós-10 Ascensões = 4×75).
        expect(sum, `${hero.id} build "${build.name}" exceeds 300 ascended training points`).toBeLessThanOrEqual(300);
      }
    }
  });

  it('contains all 12 legendary modifiers, 23 standard modifiers, 4 chests, and valid weapon references', () => {
    expect(LEGENDARY_MODIFIERS).toHaveLength(12);
    expect(STANDARD_MODIFIERS).toHaveLength(23);
    expect(CHEST_TIERS).toHaveLength(4);
    expect(CONFIRMED_WEAPONS.length).toBeGreaterThanOrEqual(40);

    for (const weapon of CONFIRMED_WEAPONS) {
      expect(HERO_IDS.has(weapon.heroId), `Weapon ${weapon.id} references unknown hero ${weapon.heroId}`).toBe(true);
    }
  });

  it('contains all 8 pets and 17 obtainable consumables', () => {
    expect(PETS).toHaveLength(8);
    expect(CONSUMABLES).toHaveLength(17);
    // Itens legado/indisponíveis da era Steam não podem existir mais no catálogo.
    const ids = CONSUMABLES.map((c) => c.id);
    expect(ids).not.toContain('double-exp');
    expect(ids).not.toContain('mana-booster');
  });

  it('validates every situational power-up kit (3 unique, obtainable slots)', () => {
    expect(POWER_UP_LOADOUTS.length).toBeGreaterThanOrEqual(5);
    for (const kit of POWER_UP_LOADOUTS) {
      expect(kit.slots, `kit ${kit.id} must have 3 slots`).toHaveLength(3);
      expect(new Set(kit.slots).size, `kit ${kit.id} has duplicate slots`).toBe(3);
      expect(kit.label.trim().length).toBeGreaterThan(3);
      expect(kit.hint.trim().length).toBeGreaterThan(10);
      for (const slotId of kit.slots) {
        expect(CONSUMABLE_IDS.has(slotId), `kit ${kit.id} references unknown slot "${slotId}"`).toBe(true);
      }
    }
  });

  it('cross-references HERO_META_COMBOS, variants, pets, quick slots, and allocation indices cleanly', () => {
    for (const hero of HEROES) {
      const combo = HERO_META_COMBOS[hero.id];
      expect(combo, `Missing HERO_META_COMBOS entry for ${hero.id}`).toBeDefined();
      expect(PET_IDS.has(combo.bestPetId), `${hero.id} bestPetId "${combo.bestPetId}" not in PETS`).toBe(true);
      for (const slotId of combo.bestQuickSlots) {
        expect(CONSUMABLE_IDS.has(slotId), `${hero.id} quickSlot "${slotId}" not in CONSUMABLES`).toBe(true);
      }
      expect(combo.variants.length).toBeGreaterThanOrEqual(2);
      const coveredIndices = new Set(combo.variants.map((v) => v.allocationIndex));
      for (let idx = 0; idx < hero.metaBuilds.length; idx++) {
        expect(
          coveredIndices.has(idx),
          `${hero.id} metaBuild[${idx}] ("${hero.metaBuilds[idx].name}") is not reachable from any variant card`
        ).toBe(true);
      }

      for (const variant of combo.variants) {
        expect(
          variant.allocationIndex >= 0 && variant.allocationIndex < hero.metaBuilds.length,
          `${hero.id} variant "${variant.id}" has out-of-bounds allocationIndex ${variant.allocationIndex}`
        ).toBe(true);
        expect(variant.whenToUse.trim().length).toBeGreaterThan(10);
        expect(variant.weaponLoadout.length).toBeGreaterThanOrEqual(3);
        expect(PET_IDS.has(variant.bestPetId), `${hero.id} variant "${variant.id}" pet "${variant.bestPetId}" invalid`).toBe(true);
        for (const slotId of variant.bestQuickSlots) {
          expect(CONSUMABLE_IDS.has(slotId), `${hero.id} variant "${variant.id}" slot "${slotId}" invalid`).toBe(true);
        }
      }
    }
  });

  it('cross-references TEAM_COMPOSITIONS, PARTY_SIZE_GUIDES, and HERO_FARMING_GUIDES cleanly', () => {
    expect(TEAM_COMPOSITIONS.length).toBeGreaterThanOrEqual(4);
    for (const comp of TEAM_COMPOSITIONS) {
      expect(comp.heroes).toHaveLength(4);
      for (const hid of comp.heroes) {
        expect(HERO_IDS.has(hid), `Team comp "${comp.id}" references unknown hero "${hid}"`).toBe(true);
      }
    }

    expect(PARTY_SIZE_GUIDES).toHaveLength(4);
    for (const guide of PARTY_SIZE_GUIDES) {
      expect(guide.bestCombos.length).toBeGreaterThanOrEqual(2);
      for (const combo of guide.bestCombos) {
        for (const hid of combo.heroes) {
          expect(HERO_IDS.has(hid), `Party guide "${guide.id}" references unknown hero "${hid}"`).toBe(true);
        }
      }
    }

    expect(GLOBAL_FARMING_TIPS.length).toBeGreaterThanOrEqual(4);
    expect(BEST_FARMING_MAPS.ultimateBiomes.length).toBeGreaterThanOrEqual(10);
    expect(BEST_FARMING_MAPS.bossGems.length).toBe(9);
    for (const hero of HEROES) {
      const farm = HERO_FARMING_GUIDES[hero.id];
      expect(farm, `Missing HERO_FARMING_GUIDES entry for ${hero.id}`).toBeDefined();
      expect(farm.goldTip.length).toBeGreaterThan(10);
      expect(farm.xpTip.length).toBeGreaterThan(10);
      expect(farm.gemChestTip.length).toBeGreaterThan(10);
    }
  });

  it('uses privacy-enhanced YouTube embeds and zero banned wikia CDN URLs across all datasets', () => {
    expect(CURATED_TX_LUCDR_VIDEOS.length).toBeGreaterThanOrEqual(14);
    for (const video of CURATED_TX_LUCDR_VIDEOS) {
      expect(video.embedUrl?.startsWith('https://www.youtube-nocookie.com/embed/')).toBe(true);
    }
    expect(COMMUNITY_CHANNELS.length).toBeGreaterThanOrEqual(3);

    const serializedAllData = JSON.stringify({
      HEROES,
      CONFIRMED_WEAPONS,
      STANDARD_MODIFIERS,
      LEGENDARY_MODIFIERS,
      CHEST_TIERS,
      PETS,
      CONSUMABLES,
      KILL_SWITCHES,
      HERO_META_COMBOS,
      PLAYER_GUIDES,
      GAME_GLOSSARY,
      GAME_MODES,
      GAME_CURRENCIES,
      WEEKLY_ROUTINE,
      STARTER_FAQ,
    });
    expect(serializedAllData).not.toContain('static.wikia.nocookie.net');
    const forbiddenPlaceholders = [
      'Legendary Battle Hammer',
      'Battle Hammer Secundário',
      'Heavy Throwing / Boomerang',
      'Legendary Frying Pan',
      'Legendary Flame Staff',
      'Heavy Dragon Spear',
      'Light Dragon Spear',
      'Legendary Dragon Charm',
    ];
    for (const placeholder of forbiddenPlaceholders) {
      expect(serializedAllData).not.toContain(placeholder);
    }
  });

  it('enforces official Miraheze weapon-subtype modifier roll compatibility on every recommended build slot', () => {
    for (const hero of HEROES) {
      const combo = HERO_META_COMBOS[hero.id];
      const allLoadouts = [combo.weaponLoadout, ...combo.variants.map((v) => v.weaponLoadout)];
      for (const loadout of allLoadouts) {
        expect(loadout).toHaveLength(3);
        for (const slot of loadout) {
          const allowed = LEGAL_MODS_BY_WEAPON[slot.name];
          expect(allowed, `Weapon "${slot.name}" (${hero.id}) missing from legal Miraheze matrix`).toBeDefined();
          const stdMods = slot.modBadges.filter((m) => !m.isLegendary);
          const lgndMods = slot.modBadges.filter((m) => m.isLegendary);
          expect(stdMods).toHaveLength(2);
          expect(lgndMods).toHaveLength(1);
          expect(stdMods[0].label).not.toBe(stdMods[1].label);
          for (const badge of slot.modBadges) {
            expect(badge.iconUrl.startsWith('https://static.wikitide.net/')).toBe(true);
          }
          for (const mod of stdMods) {
            const matched = allowed.some((prefix) => mod.label.includes(prefix));
            expect(matched, `Illegal modifier "${mod.label}" on weapon "${slot.name}" (${hero.id})`).toBe(true);
          }
        }
      }
    }
  });

  it('covers every confirmed weapon in the subtype matrix with resolvable modifier labels', () => {
    const tierLabels = new Set(STANDARD_MODIFIERS.flatMap((m) => m.tiers.map((t) => t.label)));
    const weaponNames = new Set(CONFIRMED_WEAPONS.map((w) => w.name));

    for (const weapon of CONFIRMED_WEAPONS) {
      const labels = LEGAL_MODS_BY_WEAPON[weapon.name];
      expect(labels, `Weapon "${weapon.name}" missing from LEGAL_MODS_BY_WEAPON matrix`).toBeDefined();
      expect(labels.length).toBeGreaterThanOrEqual(3);
      for (const label of labels) {
        expect(
          tierLabels.has(label),
          `Pool label "${label}" on "${weapon.name}" does not resolve to any STANDARD_MODIFIERS tier`
        ).toBe(true);
      }
    }

    for (const key of Object.keys(LEGAL_MODS_BY_WEAPON)) {
      expect(weaponNames.has(key), `LEGAL_MODS_BY_WEAPON has orphan key "${key}"`).toBe(true);
    }
  });

  it('contains all 30 kill switches and computes Ultimate Rampage floor rewards accurately', () => {
    expect(KILL_SWITCHES).toHaveLength(30);
    expect(KILL_SWITCHES.every((ks) => ks.iconUrl.startsWith('https://static.wikitide.net/'))).toBe(true);
    expect(calculateUltimateRampageFloorReward(1).coins).toBe(600);
    expect(calculateUltimateRampageFloorReward(3)).toEqual({
      floor: 3,
      coins: 1200,
      bonusChest: 'Small Item Box',
      unlocksTrophy: false,
      gemsReward: 0,
      activeKillSwitchSlots: 0,
    });
    expect(calculateUltimateRampageFloorReward(4).activeKillSwitchSlots).toBe(1);
    expect(calculateUltimateRampageFloorReward(7).bonusChest).toBe('Royal Item Box');
    expect(calculateUltimateRampageFloorReward(11).bonusChest).toBe('Rare Chest');
    expect(calculateUltimateRampageFloorReward(15).bonusChest).toBe('Legendary Chest');
    expect(calculateUltimateRampageFloorReward(16).activeKillSwitchSlots).toBe(4);
    expect(calculateUltimateRampageFloorReward(20).gemsReward).toBe(25);
    expect(calculateUltimateRampageFloorReward(24).coins).toBe(7500);
    expect(calculateUltimateRampageFloorReward(25)).toEqual({
      floor: 25,
      coins: 7500,
      bonusChest: null,
      unlocksTrophy: true,
      gemsReward: 25,
      activeKillSwitchSlots: 4,
    });

    const ksIds = new Set(KILL_SWITCHES.map((k) => k.id));
    expect(ULTIMATE_RAMPAGE_MAPS).toHaveLength(9);
    for (const map of ULTIMATE_RAMPAGE_MAPS) {
      expect(map.defaultKillSwitches).toHaveLength(4);
      for (const id of map.defaultKillSwitches) {
        expect(ksIds.has(id), `Map "${map.id}" references unknown Kill Switch "${id}"`).toBe(true);
      }
      const analysis = recommendCounterBuildsForMap(map.defaultKillSwitches);
      expect(analysis.topBuilds).toHaveLength(6);
      expect(new Set(analysis.topBuilds.map((b) => b.heroId)).size).toBe(6);
      expect(new Set(analysis.topBuilds.map((b) => b.whyBreaksDebuffs)).size).toBe(6);
      for (const hero of HEROES) {
        expect(analysis.variantsByHero[hero.id].length).toBeGreaterThanOrEqual(2);
      }
    }

    // Tactical accuracy checks: Flame Armor excludes Pyromancer; Arcane Resistance demotes Magic carries
    const caverns = recommendCounterBuildsForMap(['flame-armor', 'health-scare', 'lightning-bombs', 'slippery']);
    expect(caverns.topBuilds.some((b) => b.heroId === 'pyromancer')).toBe(false);
    const frostgaard = recommendCounterBuildsForMap(['chill-immunity', 'freeze-bombs', 'arcane-resistance', 'beefy-bros']);
    expect(['sorcerer', 'pyromancer'].includes(frostgaard.topBuilds[0].heroId)).toBe(false);
  });

  it('calculates training totals, Ascension (0-10 tiers -> 300 pts), and defense caps', () => {
    expect(calculateAvailableTrainingPoints(100, 0)).toBe(200);
    expect(calculateAvailableTrainingPoints(100, 5)).toBe(250);
    expect(calculateAvailableTrainingPoints(150, 10)).toBe(300);
    expect(calculateTrainingTotal({ a: 75, b: 75, c: 50, d: 0 })).toBe(200);

    const steamCap = calculateDefenseCap({
      mode: 'steam',
      trainingDefensePoints: 75,
      hasLegendaryDefenseMod: true,
      hasChefBrownStew: true,
      hasDefensePotion: false,
    });
    expect(steamCap.cap).toBe(75);
    expect(steamCap.effectiveDefense).toBe(75);
    expect(steamCap.isOvercapped).toBe(true);

    const classicCap = calculateDefenseCap({
      mode: 'classic',
      trainingDefensePoints: 0,
      hasLegendaryDefenseMod: true,
      hasChefBrownStew: false,
      hasDefensePotion: false,
    });
    expect(classicCap.cap).toBe(50);
    expect(classicCap.effectiveDefense).toBe(50);
    expect(classicCap.isOvercapped).toBe(false);
  });
});

describe('Player Guides Codex (all player profiles)', () => {
  const VALID_TABS: GuideTabTarget[] = ['heroes', 'weapons', 'squad', 'pets', 'shop', 'community'];

  it('contains all 6 player profiles with complete step-by-step content', () => {
    expect(PLAYER_GUIDES.map((p) => p.id)).toEqual([
      'iniciante',
      'casual',
      'competitivo',
      'tryhard',
      'rush',
      'slow',
    ]);

    for (const guide of PLAYER_GUIDES) {
      expect(guide.label.trim().length).toBeGreaterThan(2);
      expect(guide.tagline.trim().length).toBeGreaterThan(5);
      expect(guide.description.trim().length).toBeGreaterThan(40);
      expect(guide.roadmap.length).toBeGreaterThanOrEqual(6);
      expect(guide.dos.length).toBeGreaterThanOrEqual(4);
      expect(guide.donts.length).toBeGreaterThanOrEqual(4);
      expect(guide.proTips.length).toBeGreaterThanOrEqual(4);
      expect(guide.keyModes.length).toBeGreaterThanOrEqual(3);
      expect(guide.recommendedHeroes.length).toBeGreaterThanOrEqual(3);
      expect(guide.nextTabs.length).toBeGreaterThanOrEqual(3);

      for (const step of guide.roadmap) {
        expect(step.title.trim().length).toBeGreaterThan(3);
        expect(step.detail.trim().length).toBeGreaterThan(20);
      }
      for (const pick of guide.recommendedHeroes) {
        expect(
          HERO_IDS.has(pick.heroId),
          `Profile "${guide.id}" references unknown hero "${pick.heroId}"`
        ).toBe(true);
        expect(pick.why.trim().length).toBeGreaterThan(20);
      }
      for (const link of guide.nextTabs) {
        expect(
          VALID_TABS.includes(link.tab),
          `Profile "${guide.id}" links to unknown tab "${link.tab}"`
        ).toBe(true);
      }
    }
  });

  it('glossary, modes, currencies, weekly routine and FAQ are complete and unique', () => {
    expect(GAME_GLOSSARY.length).toBeGreaterThanOrEqual(25);
    const terms = GAME_GLOSSARY.map((t) => t.term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
    for (const entry of GAME_GLOSSARY) {
      expect(entry.definition.trim().length).toBeGreaterThan(20);
      expect(['Progressão', 'Combate', 'Economia', 'Modos', 'Mods & Rolagens']).toContain(
        entry.category
      );
    }

    expect(GAME_MODES.length).toBeGreaterThanOrEqual(5);
    for (const mode of GAME_MODES) {
      expect(mode.description.length).toBeGreaterThan(40);
      expect(mode.whoFor.length).toBeGreaterThan(10);
      expect(mode.rewards.length).toBeGreaterThan(10);
    }

    expect(GAME_CURRENCIES.length).toBeGreaterThanOrEqual(3);
    for (const currency of GAME_CURRENCIES) {
      expect(currency.howToEarn.length).toBeGreaterThan(30);
      expect(currency.howToSpend.length).toBeGreaterThan(20);
    }

    expect(WEEKLY_ROUTINE.length).toBeGreaterThanOrEqual(8);
    const routineIds = WEEKLY_ROUTINE.map((t) => t.id);
    expect(new Set(routineIds).size).toBe(routineIds.length);
    for (const task of WEEKLY_ROUTINE) {
      expect(['Diária', 'Semanal', 'Por run', 'Contínuo']).toContain(task.cadence);
      expect(task.detail.length).toBeGreaterThan(20);
    }

    expect(STARTER_FAQ.length).toBeGreaterThanOrEqual(8);
    for (const item of STARTER_FAQ) {
      expect(item.q.length).toBeGreaterThan(10);
      expect(item.a.length).toBeGreaterThan(30);
    }
  });
});
