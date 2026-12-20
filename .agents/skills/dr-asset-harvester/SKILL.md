---
name: dr-asset-harvester
description: Harvest, replace, and HTTP-verify official Dungeon Rampage sprites, skins, weapons, modifiers, chests, and Kill Switch icons from dungeonrampage.miraheze.org (static.wikitide.net).
---

# Dungeon Rampage Asset Harvester

## Purpose
Ensure every image rendered in **Dungeon Rampage Hub** is a **real, original game asset** served from `static.wikitide.net/dungeonrampagewiki/...` (never AI-generated and never `static.wikia.nocookie.net`, which returns HTTP 403).

## Procedure
1. Query the official MediaWiki API via Node.js (`fetch`, never PowerShell TLS 1.1 default):
   ```powershell
   node -e "fetch('https://dungeonrampage.miraheze.org/w/api.php?action=query&titles=File:<NAME>&prop=imageinfo&iiprop=url&format=json',{headers:{'User-Agent':'DungeonRampageHub/1.0'}}).then(r=>r.json()).then(d=>console.log(JSON.stringify(d,null,2)))"
   ```
2. Check every referenced URL in `src/data/*.ts` returns `HTTP 200` and `content-type: image/*`.
3. Render all images through `src/components/GameAssetImage.tsx` (`referrerPolicy="no-referrer"`, `loading="lazy"`, automatic reset on `src` change via `useEffect` + `key={src}`).

## Guardrails
- Never invent or generate placeholder game artwork.
- Never link directly to `static.wikia.nocookie.net`.
