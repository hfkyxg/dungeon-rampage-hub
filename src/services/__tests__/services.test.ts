import { describe, expect, it } from 'vitest';
import { getDailyShopRotation } from '../shopRotation';
import { isValidDiscordWebhookUrl, buildDiscordEmbed, sendDiscordWebhook } from '../discordWebhook';
import { clearSteamTelemetryCache, getSteamPlayerCount } from '../steamTelemetry';

describe('Backend Services', () => {
  it('computes deterministic daily shop rotation anchored at 09:00 UTC', () => {
    const beforeReset = new Date('2026-12-19T08:59:00Z');
    const afterReset = new Date('2026-12-19T09:01:00Z');

    const rotBefore = getDailyShopRotation(beforeReset);
    const rotAfter = getDailyShopRotation(afterReset);

    expect(rotBefore.daySeed).toBe('2026-12-18');
    expect(rotAfter.daySeed).toBe('2026-12-19');
    expect(rotAfter.featuredWeapons.length).toBeGreaterThanOrEqual(3);
    expect(Object.keys(rotAfter.weaponsByHero)).toHaveLength(8);
    expect(rotAfter.totalDailyWeapons).toBeGreaterThanOrEqual(24);
    for (const items of Object.values(rotAfter.weaponsByHero)) {
      expect(items.length).toBeGreaterThanOrEqual(3);
      for (const item of items) {
        expect(item.shopModifiers).toHaveLength(3);
        expect(item.shopModifiers.filter((m) => m.isLegendary)).toHaveLength(1);
        expect(item.buyReason.length).toBeGreaterThan(15);
      }
    }
    expect(rotAfter.featuredConsumables.length).toBeGreaterThanOrEqual(4);
    expect(rotAfter.featuredPet).toBeDefined();
    expect(rotAfter.secondsRemaining).toBeGreaterThan(0);
  });

  it('validates Discord webhook URLs strictly and rejects SSRF', async () => {
    expect(isValidDiscordWebhookUrl('https://discord.com/api/webhooks/123456/abcdef_123')).toBe(true);
    expect(isValidDiscordWebhookUrl('https://evil.com/api/webhooks/123/abc')).toBe(false);
    expect(isValidDiscordWebhookUrl('http://127.0.0.1:8080/webhook')).toBe(false);

    const result = await sendDiscordWebhook(
      { kind: 'build', title: 'Berserker Build', description: '75 Fury / 75 HP' },
      'http://127.0.0.1:8080/ssrf'
    );
    expect(result.delivered).toBe(false);
    expect(result.mode).toBe('clipboard_only');

    const embed = buildDiscordEmbed({ kind: 'lfg', title: 'LFG Floor 25', description: 'Need Chef' });
    expect(embed.embeds[0].title).toBe('LFG Floor 25');
  });

  it('fetches and caches Steam player count with safe fallback', async () => {
    clearSteamTelemetryCache();
    const mockFetch = async () =>
      new Response(JSON.stringify({ response: { player_count: 142, result: 1 } }), { status: 200 });

    const live = await getSteamPlayerCount(mockFetch as typeof fetch);
    expect(live.status).toBe('live');
    expect(live.playerCount).toBe(142);

    const cached = await getSteamPlayerCount(mockFetch as typeof fetch);
    expect(cached.status).toBe('cached');
    expect(cached.playerCount).toBe(142);

    clearSteamTelemetryCache();
    const failingFetch = async () => {
      throw new Error('Network error');
    };
    const unavailable = await getSteamPlayerCount(failingFetch as typeof fetch);
    expect(unavailable.status).toBe('unavailable');
    expect(unavailable.playerCount).toBeNull();
  });
});
