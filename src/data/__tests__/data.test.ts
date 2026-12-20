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
import { CONSUMABLES } from '../consumables';
import { KILL_SWITCHES, calculateUltimateRampageFloorReward } from '../killSwitches';
import { HERO_META_COMBOS, PARTY_SIZE_GUIDES, TEAM_COMPOSITIONS } from '../metaGuides';
import { BEST_FARMING_MAPS, GLOBAL_FARMING_TIPS, HERO_FARMING_GUIDES } from '../farmingGuides';
import { CURATED_TX_LUCDR_VIDEOS, COMMUNITY_CHANNELS } from '../community';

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
        expect(sum, `${hero.id} build "${build.name}" exceeds 200 base training points`).toBeLessThanOrEqual(200);
      }
    }
  });

  it('contains all 12 legendary modifiers, 21 standard modifiers, 4 chests, and valid weapon references', () => {
    expect(LEGENDARY_MODIFIERS).toHaveLength(12);
    expect(STANDARD_MODIFIERS).toHaveLength(21);
    expect(CHEST_TIERS).toHaveLength(4);
    expect(CONFIRMED_WEAPONS.length).toBeGreaterThanOrEqual(40);

    for (const weapon of CONFIRMED_WEAPONS) {
      expect(HERO_IDS.has(weapon.heroId), `Weapon ${weapon.id} references unknown hero ${weapon.heroId}`).toBe(true);
    }
  });

  it('contains all 8 pets and 12 consumables', () => {
    expect(PETS).toHaveLength(8);
    expect(CONSUMABLES).toHaveLength(12);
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
    const LEGAL_MODS_BY_WEAPON: Record<string, string[]> = {
      Wrath: ['Devastating', 'Speedy', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
      Stardestroyer: ['Devastating', 'Speedy', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
      "Robert's Hammer": ['Devastating', 'Ergonomic', "Mammoth's", 'Blastback', 'Unyielding', 'Brilliant'],
      'Champions Boomerang Legendary': ['Freezing', 'Trapper', "Mammoth's", 'Speedy', 'Ergonomic', 'Unyielding', 'Dire', 'Toxic', 'Blazing'],
      'Rogue Planet': ['Devastating', 'Blastback', 'Ergonomic', "Mammoth's", 'Unyielding', 'Impeding'],
      Tabarzin: ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Brilliant'],
      "Olaf's Justice": ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Brilliant'],
      'War Scythe': ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
      "Artemis' Bow": ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Toxic', 'Brilliant'],
      'True Shot': ['Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Toxic', 'Brilliant'],
      'Onyx Bow': ['Plethora', 'Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Swift', 'Toxic', 'Brilliant'],
      'Claidheamh Mor': ['Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant', 'Muzzling', 'Toxic'],
      'Forbidden Healing Scroll Legendary': ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
      'Forbidden Speed Boost Scroll Legendary': ['Ergonomic', 'Brilliant', "Mammoth's"],
      'Electromancer Staff': ['Uber-Piercing', 'Plethora', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
      'Warlock Staff': ['Uber-Piercing', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
      'Polaris Staff': ['Uber-Piercing', 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
      'The Bolt-onomicon': ['Uber-Chaining', 'Blasting', 'Ergonomic', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
      'The Eviscerator': ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      'Dragon Dicer': ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      "Porky's Revenge": ['Sous', "Epicure's", 'Speedy', 'Unyielding', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      'Hot Rod Fryer Legendary': ['Devastating', 'Ergonomic', "Mammoth's", 'Blastback', 'Freezing', 'Blasting', 'Sous', "Epicure's", 'Brilliant'],
      'Frying Pan Legendary': ['Unyielding', 'Dire', 'Monstrous', 'Speedy', 'Blazing', 'Toxic', 'Brilliant'],
      "Gordo's Pan": ['Ergonomic', 'Blastback', "Mammoth's", 'Impeding', 'Suspending', 'Sous', "Epicure's", 'Brilliant'],
      'Power-Up Master Chef Pot Legendary': ['Ergonomic', 'Brilliant', 'Speedy'],
      'Master Chef Pot Legendary': ['Ergonomic', 'Brilliant', 'Speedy'],
      'Iron Rain': ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Toxic', 'Brilliant'],
      'Twin Executioners': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      'Blitz Crossbows': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      'The Needler': ['Unyielding', 'Uber-Piercing', 'Speedy', 'Dire', 'Monstrous', 'Blazing', 'Toxic', 'Brilliant'],
      'Nasal Buster Garlic Legendary': ['Ergonomic', "Mammoth's", 'Brilliant', 'Blasting', 'Freezing', 'Blastback', 'Suspending', 'Impeding'],
      'Napalm Mines Legendary': ['Unyielding', 'Ergonomic', "Mammoth's", 'Brilliant', 'Blazing', 'Blasting', 'Trapper', 'Blastback', 'Dire', 'Monstrous'],
      'Monster Hotel Legendary': ['Ergonomic', 'Suspending', 'Unyielding', "Mammoth's", 'Brilliant', 'Trapper', 'Impeding', 'Toxic'],
      Muramasa: ['Unyielding', "Mammoth's", 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Blazing', 'Toxic', 'Brilliant'],
      Kusanagi: ['Speedy', 'Dire', 'Monstrous', 'Unyielding', 'Toxic', 'Impeding', 'Brilliant'],
      Shichiseiken: ['Unyielding', 'Monstrous', 'Dire', 'Speedy', 'Suspending', 'Toxic', 'Brilliant'],
      "Death's Stars": ['Speedy', 'Toxic', 'Unyielding', 'Dire', 'Monstrous', 'Brilliant'],
      'Drake Glove': ['Uber-Piercing', 'Unyielding', 'Blazing', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
      'Dragon Glove': ['Plethora', 'Blazing', 'Uber-Piercing', 'Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
      'Inferno Staff': ['Unyielding', 'Speedy', 'Blazing', 'Dire', 'Monstrous', 'Brilliant'],
      Apophis: ['Devastating', 'Ergonomic', 'Blazing', 'Unyielding', 'Blastback', 'Brilliant', 'Impeding'],
      'Ignis Impulsio Rune': ['Ergonomic', "Mammoth's", 'Devastating', 'Unyielding', 'Blazing', 'Dire', 'Brilliant'],
      'Ignis Ictus Rune': ['Ergonomic', 'Blazing', 'Devastating', 'Unyielding', 'Dire', 'Brilliant'],
      'Ignis Moirus Rune': ['Blazing', 'Brilliant', 'Unyielding', 'Dire', 'Monstrous'],
      'Spear of the Heavens': ['Speedy', 'Unyielding', 'Dire', 'Monstrous'],
      'Legendary Snare Spear': ['Uber-Piercing', 'Brilliant', 'Unyielding', 'Plethora'],
      'Legendary Strike Spear': ['Uber-Piercing', 'Unyielding', 'Dire', 'Monstrous', 'Blastback', 'Brilliant'],
      "Gunnar's Atgeir": ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback'],
      'Moon Blade': ['Unyielding', 'Speedy', 'Dire', 'Monstrous', 'Blastback'],
      "Tch'lok'vuu Lorx'nar's Scale": ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
      "S'nar'ga'bleth Fler'darg's Claw": ['Ergonomic', 'Brilliant', "Mammoth's", 'Unyielding', 'Dire', 'Monstrous'],
    };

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
          for (const mod of stdMods) {
            const matched = allowed.some((prefix) => mod.label.includes(prefix));
            expect(matched, `Illegal modifier "${mod.label}" on weapon "${slot.name}" (${hero.id})`).toBe(true);
          }
        }
      }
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
