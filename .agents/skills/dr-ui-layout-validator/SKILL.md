---
name: dr-ui-layout-validator
description: Prevent Next.js .next/ cache corruption between dev/build, enforce responsive Tailwind v4 grids, and verify interactive React state synchronization in Dungeon Rampage Hub.
---

# Dungeon Rampage UI & Layout Validator

## Root Cause Guardrail: Never Run `npm run build` While `npm run dev` Is Active
Running `next build` overwrites `.next/prerender-manifest.json` and hashed CSS/JS chunks under a live `next dev` process, causing **HTTP 500** and **broken unstyled layouts**.
- Always **stop `next dev`**, run `Remove-Item -Recurse -Force .next`, run `npm run build` to verify production compilation, and then **restart `next dev` cleanly** (`npm run dev`).

## Responsive Layout Rules
- Use `min-w-0` on every flex/grid child containing long text, badges, or images.
- With the `270px` sticky sidebar active at `lg:`, prefer `xl:grid-cols-3` / `xl:grid-cols-6` for multi-column inner panels so cards are never squeezed below readable width on laptops (`1024px–1279px`).
- Keep `Active Loadout` state synced via `useEffect` in child views (`WeaponSynergyLab`, `PetCompendium`, `SquadSynergyBuilder`).
