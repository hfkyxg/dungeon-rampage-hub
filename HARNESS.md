# Harness² Architecture — Dungeon Rampage Hub

This project adopts the modular harness principles of **Google Research Harness²** ([google-research/harness2](https://github.com/google-research/harness2), Apache 2.0 — *arXiv:2610.14224*) alongside open-source skill design & security patterns from [TerminalSkills/skills](https://github.com/TerminalSkills/skills) and [Berserk-hub150/skillhawk](https://github.com/Berserk-hub150/skillhawk), separating the frozen AI model from an evolvable project harness built around **Skills**, **Guardrails**, **CI Gates**, **Subagents**, and the **Propose → Probe → Compose** loop.

## Project Skills (`.agents/skills/`)

| Skill | Responsibility |
| :--- | :--- |
| [`dr-asset-harvester`](.agents/skills/dr-asset-harvester/SKILL.md) | Fetch & HTTP-200 verify official `static.wikitide.net` sprites, skins, weapons, chests, and Kill Switch icons from Miraheze. |
| [`dr-meta-builds-auditor`](.agents/skills/dr-meta-builds-auditor/SKILL.md) | Audit Steam 1.0+ hero builds, Ascension (`0–10 → 300 pts`), Defense Cap (`75%`/`50%`), modifiers, and Ultimate Rampage rewards. |
| [`dr-ui-layout-validator`](.agents/skills/dr-ui-layout-validator/SKILL.md) | Prevent `.next/` dev/build corruption, enforce responsive Tailwind v4 breakpoints (`min-w-0`, `xl:`), and sync Loadout state. |
| [`dr-security-qa-harness`](.agents/skills/dr-security-qa-harness/SKILL.md) | Run the Propose → Probe → Compose QA loop (`typecheck`, `vitest`, `lint`, `build`, CSP/SSRF checks). |
| [`dr-community-curator`](.agents/skills/dr-community-curator/SKILL.md) | Curate & verify real YouTube guides (`@TX-LUCDR`, `Samu_03DxD`, `Ian`), enforce `youtube-nocookie.com` embeds, and sync Steam News (`3053950`). |
| [`dr-ci-release-guard`](.agents/skills/dr-ci-release-guard/SKILL.md) | Enforce cross-reference Vitest integrity tests, GitHub Actions CI (`.github/workflows/ci.yml`), and skill/secret security hygiene. |

## Specialist Subagents
- `miraheze-asset-harvester` — MediaWiki API asset collector & HTTP health checker (`161/161` verified HTTP 200).
- `meta-builds-analyst` — Steam 1.0+ balance, builds & progression verifier.
- `ux-ui-architect` — Layout, accessibility, and RPG interaction reviewer.

## Automated CI Gate (`.github/workflows/ci.yml`)
Every push and pull request to `main` automatically executes:
1. `npm run typecheck`
2. `npx vitest run` (cross-reference integrity + Steam 1.0 math + zero-wikia check)
3. `npm run lint` (ESLint 9)
4. `npm run build` (Next.js 15 production bundle)

## Safe Dev/Build Workflow (PowerShell 5.1)
1. Stop any running `next dev` process before building.
2. Clean `.next/` if switching between `build` and `dev`: `Remove-Item -Recurse -Force .next`
3. Probe: `npm run typecheck; npx vitest run; npm run lint; npm run build`
4. Restart dev server: `npm run dev`
