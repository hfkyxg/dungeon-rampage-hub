# Harness² Architecture — Dungeon Rampage Hub

This project adopts the modular harness principles of **Google Research Harness²** ([google-research/harness2](https://github.com/google-research/harness2), Apache 2.0 — *arXiv:2610.14224*), separating the frozen AI model from an evolvable project harness built around **Skills**, **Guardrails**, **Subagents**, and the **Propose → Probe → Compose** loop.

## Project Skills (`.agents/skills/`)

| Skill | Responsibility |
| :--- | :--- |
| [`dr-asset-harvester`](.agents/skills/dr-asset-harvester/SKILL.md) | Fetch & HTTP-200 verify official `static.wikitide.net` sprites, skins, weapons, chests, and Kill Switch icons from Miraheze. |
| [`dr-meta-builds-auditor`](.agents/skills/dr-meta-builds-auditor/SKILL.md) | Audit Steam 1.0+ hero builds, Ascension (`0–10 → 300 pts`), Defense Cap (`75%`/`50%`), modifiers, and Ultimate Rampage rewards. |
| [`dr-ui-layout-validator`](.agents/skills/dr-ui-layout-validator/SKILL.md) | Prevent `.next/` dev/build corruption, enforce responsive Tailwind v4 breakpoints (`min-w-0`, `xl:`), and sync Loadout state. |
| [`dr-security-qa-harness`](.agents/skills/dr-security-qa-harness/SKILL.md) | Run the Propose → Probe → Compose QA loop (`typecheck`, `vitest`, `lint`, `build`, CSP/SSRF checks). |

## Specialist Subagents
- `miraheze-asset-harvester` — MediaWiki API asset collector & HTTP health checker.
- `meta-builds-analyst` — Steam 1.0+ balance & progression verifier.
- `ux-ui-architect` — Layout, accessibility, and RPG interaction reviewer.

## Safe Dev/Build Workflow (PowerShell 5.1)
1. Stop any running `next dev` process before building.
2. Clean `.next/` if switching between `build` and `dev`: `Remove-Item -Recurse -Force .next`
3. Probe: `npm run typecheck; npx vitest run; npm run lint; npm run build`
4. Restart dev server: `npm run dev`
