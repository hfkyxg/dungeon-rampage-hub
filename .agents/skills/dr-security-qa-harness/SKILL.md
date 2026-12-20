---
name: dr-security-qa-harness
description: Execute the Harness2-inspired Propose-Probe-Compose validation loop (typecheck, Vitest, ESLint 9, production build, CSP/SSRF hygiene, and secret scan) before every push.
---

# Dungeon Rampage Security & QA Harness (Harness² Loop)

Inspired by **Google Research Harness²** (`https://github.com/google-research/harness2`, Apache 2.0):
**Agent = Model + Harness** — refine skills, guardrails, scripts, and subagents via the **Propose → Probe → Compose** loop.

## Probe Checklist (Run in PowerShell 5.1 — use `;`, never `&&`)
```powershell
npm run typecheck; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx vitest run; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run lint; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

## Security Guardrails
- `next.config.ts`: preserve `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- `src/services/discordWebhook.ts`: strict `https://(discord\.com|discordapp\.com)/api/webhooks/` regex; never expose `DISCORD_WEBHOOK_URL` via `NEXT_PUBLIC_`.
- `src/data/community.ts`: allow only validated `youtube-nocookie.com/embed/<11-char-id>` embeds.
- Never commit `.env*` secrets.
