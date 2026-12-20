---
name: dr-community-curator
description: Curate real Dungeon Rampage community guides (YouTube @TX-LUCDR, Samu_03DxD, Ian, Steam News 3053950, Discord), validate privacy-enhanced youtube-nocookie embeds, and map creator builds to HeroBuildCalculator.
---

# Dungeon Rampage Community Curator (`dr-community-curator`)

## Purpose
Keep `src/data/community.ts` and `src/data/heroes.ts` (`videoGuideUrl`) synchronized with real, verified Dungeon Rampage community guides without inventing video IDs or channels.

## Rules & Guardrails
1. **Verified Video IDs Only**: Every curated video MUST be verified via `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json` (using Node.js `fetch()`).
2. **Privacy-Enhanced Embeds**: All embedded URLs in `CURATED_TX_LUCDR_VIDEOS` MUST use `https://www.youtube-nocookie.com/embed/<ID>` (matching `next.config.ts` CSP `frame-src`).
3. **Hero-to-Guide Sync**: Whenever a hero has a verified class guide (e.g., `@TX-LUCDR` Vampire Hunter, Sorcerer, Ghost Samurai, Battle Chef, Pyromancer, Berserker, Ranger, or `Samu_03DxD` Dragon Knight), attach its watch URL to `HEROES[i].videoGuideUrl` so players can open it directly from `HeroBuildCalculator`.
4. **Local Video Support**: Keep `CommunityMediaHub` supporting local `.mp4`/`.webm` via `URL.createObjectURL` (`media-src 'self' blob:`) with proper `URL.revokeObjectURL` cleanup.
5. **Steam News**: Keep `/api/steam-news` fetching official `AppID 3053950` news with safe revalidation and zero exposed secrets.
