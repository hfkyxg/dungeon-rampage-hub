import { describe, expect, it } from 'vitest';
import {
  HEROES,
  PROGRESSION_RULES,
  calculateAvailableTrainingPoints,
  calculateDefenseCap,
  calculateTrainingTotal,
} from '../heroes';
import { LEGENDARY_MODIFIERS, STANDARD_MODIFIERS, CONFIRMED_WEAPONS } from '../weapons';
import { PETS } from '../pets';
import { CONSUMABLES } from '../consumables';
import { KILL_SWITCHES, calculateUltimateRampageFloorReward } from '../killSwitches';

describe('Dungeon Rampage Real Data Integrity', () => {
  it('contains all 8 official heroes with 4 trainable stats each', () => {
    expect(HEROES).toHaveLength(PROGRESSION_RULES.totalHeroes);
    for (const hero of HEROES) {
      expect(hero.trainableStats).toHaveLength(4);
      expect(hero.metaBuilds.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('contains all 12 legendary modifiers and 21 standard modifiers', () => {
    expect(LEGENDARY_MODIFIERS).toHaveLength(12);
    expect(STANDARD_MODIFIERS).toHaveLength(21);
    expect(CONFIRMED_WEAPONS.length).toBeGreaterThanOrEqual(20);
  });

  it('contains all 8 pets and 12 consumables', () => {
    expect(PETS).toHaveLength(8);
    expect(CONSUMABLES).toHaveLength(12);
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
