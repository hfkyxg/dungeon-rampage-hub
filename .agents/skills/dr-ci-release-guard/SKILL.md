---
name: dr-ci-release-guard
description: Enforce automated cross-reference data integrity tests, GitHub Actions CI gating, and skill/dependency security hygiene (inspired by Google Harness², SkillHawk, and TerminalSkills) before every release.
---

# Dungeon Rampage CI & Release Guard (`dr-ci-release-guard`)

## Purpose
Prevent broken cross-references, stale image hosts, secret leaks, or unsafe skill scripts from ever reaching `main`.

## Inspired By Open-Source GitHub Ecosystems
- **Google Research Harness²** (`google-research/harness2`): Propose → Probe → Compose verification loop.
- **SkillHawk** (`Berserk-hub150/skillhawk`): Security auditing of agent skills (`SKILL.md` hygiene, no exfiltration or credential leaks).
- **TerminalSkills** (`TerminalSkills/skills`): Modular, focused, composable skill specs per workflow.

## Mandatory Release Checklist
1. **Data Cross-Reference Gate (`npx vitest run`)**:
   - Every `HERO_META_COMBOS[heroId].variants[i].allocationIndex` maps to a valid `HEROES[heroId].metaBuilds` index.
   - Every `bestPetId` exists in `PETS` and every `bestQuickSlots` ID exists in `CONSUMABLES`.
   - Every `metaBuild.allocation` uses only that hero's `trainableStats`, `0..75` per stat, total `<= 200`.
   - Zero occurrences of `static.wikia.nocookie.net` across all `src/data/*` files.
   - All `CURATED_TX_LUCDR_VIDEOS` use `https://www.youtube-nocookie.com/embed/`.
2. **GitHub Actions CI (`.github/workflows/ci.yml`)**:
   - Runs `npm run typecheck`, `npx vitest run`, `npm run lint`, and `npm run build` on every push/PR to `main` with least-privilege `contents: read` permissions.
3. **Security Hygiene**:
   - Never commit `.env*` files or Discord webhook URLs.
   - Audit any third-party skill before importing (zero shell injection, zero unauthorized network calls).
