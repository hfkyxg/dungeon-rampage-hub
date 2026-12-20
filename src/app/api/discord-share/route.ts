import { NextRequest, NextResponse } from 'next/server';
import { sendDiscordWebhook, type DiscordSharePayload } from '@/services/discordWebhook';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_ENTRIES = 500;
// Fallback global: X-Forwarded-For is client-controlled without a trusted
// proxy, so per-IP limits alone can be spoofed. Cap total throughput too.
const GLOBAL_RATE_LIMIT_MAX = 100;
let globalWindowStart = 0;
let globalWindowCount = 0;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (now - globalWindowStart >= RATE_LIMIT_WINDOW_MS) {
    globalWindowStart = now;
    globalWindowCount = 0;
  }
  globalWindowCount += 1;
  if (globalWindowCount > GLOBAL_RATE_LIMIT_MAX) return true;

  if (rateLimitMap.size >= RATE_LIMIT_MAX_ENTRIES) {
    for (const [key, entry] of rateLimitMap) {
      if (now > entry.resetAt) rateLimitMap.delete(key);
    }
  }
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function isValidFields(fields: unknown): boolean {
  if (!Array.isArray(fields)) return false;
  return fields.every(
    (f) =>
      typeof f === 'object' &&
      f !== null &&
      typeof (f as { name?: unknown }).name === 'string' &&
      typeof (f as { value?: unknown }).value === 'string'
  );
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Partial<DiscordSharePayload>;
    if (
      !body ||
      (body.kind !== 'build' && body.kind !== 'lfg' && body.kind !== 'shop_alert') ||
      typeof body.title !== 'string' ||
      typeof body.description !== 'string' ||
      body.title.trim().length === 0 ||
      body.description.trim().length === 0 ||
      (body.fields !== undefined && !isValidFields(body.fields))
    ) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const result = await sendDiscordWebhook({
      kind: body.kind,
      title: body.title,
      description: body.description,
      fields: isValidFields(body.fields) ? body.fields : undefined,
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Failed to process share request' }, { status: 500 });
  }
}
