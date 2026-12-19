const DISCORD_WEBHOOK_REGEX = /^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\/\d+\/[A-Za-z0-9._-]+$/;

export interface DiscordSharePayload {
  kind: 'build' | 'lfg' | 'shop_alert';
  title: string;
  description: string;
  fields?: { name: string; value: string; inline?: boolean }[];
}

export function isValidDiscordWebhookUrl(url: string | undefined): url is string {
  if (!url) return false;
  return DISCORD_WEBHOOK_REGEX.test(url.trim());
}

export function sanitizeText(input: string, maxLength = 500): string {
  return input.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function buildDiscordEmbed(payload: DiscordSharePayload) {
  const colorMap: Record<DiscordSharePayload['kind'], number> = {
    build: 0x9333ea, // Legendary purple
    lfg: 0xf59e0b,   // Rare gold
    shop_alert: 0x3b82f6, // Uncommon cobalt
  };

  return {
    username: 'Dungeon Rampage Hub',
    embeds: [
      {
        title: sanitizeText(payload.title, 200),
        description: sanitizeText(payload.description, 1500),
        color: colorMap[payload.kind],
        fields: (payload.fields ?? []).slice(0, 8).map((f) => ({
          name: sanitizeText(f.name, 100),
          value: sanitizeText(f.value, 500),
          inline: Boolean(f.inline),
        })),
        footer: { text: 'Dungeon Rampage (Steam AppID 3053950)' },
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

export async function sendDiscordWebhook(
  payload: DiscordSharePayload,
  webhookUrl: string | undefined = process.env.DISCORD_WEBHOOK_URL,
  fetcher: typeof fetch = fetch
): Promise<{ delivered: boolean; mode: 'webhook' | 'clipboard_only'; embed: ReturnType<typeof buildDiscordEmbed> }> {
  const embed = buildDiscordEmbed(payload);

  if (!isValidDiscordWebhookUrl(webhookUrl)) {
    return { delivered: false, mode: 'clipboard_only', embed };
  }

  const res = await fetcher(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(embed),
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    throw new Error(`Discord webhook failed with status ${res.status}`);
  }

  return { delivered: true, mode: 'webhook', embed };
}
