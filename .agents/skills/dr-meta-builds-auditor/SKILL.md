---
name: dr-meta-builds-auditor
description: Audit Dungeon Rampage hero stats, Ascension (0-10 tiers -> 300 max pts), Defense Cap (75% Steam / 50% Classic), weapons, modifiers, and Ultimate Rampage rewards against the live Miraheze Wiki.
---

# Dungeon Rampage Meta Builds & Progression Auditor

## Purpose
Keep every gameplay number, build, weapon roll, pet pairing, and economy formula synchronized with the live **Steam 1.0+** game documented at `https://dungeonrampage.miraheze.org`.

## Verified Rules Checklist
- **Ascension**: Base Level `1–100` (`2 pts/lvl` = `200`). Each Ascension resets level and adds `+10` starting points up to `10` Ascensions (`300` max = `4 × 75`).
- **Defense Cap**: Steam `75%` / Classic `50%`. `Barrier`/`Cover`/`Comprehend` = `25%` (Steam, non-stacking). `Brown Stew` = `25%` (Steam 1.0) / `50%` (Classic). `Defense-Up` = `25%` for `60s`.
- **Ultimate Rampage**: Floor 1 = `600` coins, `+300/floor`, capped at `7,500` at Floor 24. Floor 20 grants `25 Gems`. Bonus chests: F3 Small Item Box, F7 Royal Item Box, F11 Rare Chest, F15 Legendary Chest. Trophy: win F25 / reach F26.
- **Vampire Hunter**: `Trap Power` replaced `Shooting Defense`; prioritize `Max Health 75/75`, `Twin Executioners` / `Blitz Crossbows`, and `Hunter Traps` (avoid Seeker as primary).
- **Ghost Samurai**: Prioritize `Barrier`, `Buster Gen`, and `Stamina` across `Muramasa` / `Kusanagi` / `Shichiseiken`.

## Procedure
1. Query `action=parse&page=<HeroName>&prop=wikitext&format=json` from Miraheze.
2. Cross-check `src/data/heroes.ts`, `src/data/metaGuides.ts`, `src/data/weapons.ts`, `src/data/pets.ts`, `src/data/consumables.ts`, and `src/data/killSwitches.ts`.
3. Update `src/data/__tests__/data.test.ts` whenever a formula or dataset count changes.
