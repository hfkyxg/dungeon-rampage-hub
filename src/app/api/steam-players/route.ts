import { NextResponse } from 'next/server';
import { getSteamPlayerCount } from '@/services/steamTelemetry';

export async function GET() {
  const telemetry = await getSteamPlayerCount();
  const failed = telemetry.status === 'unavailable';
  return NextResponse.json(telemetry, {
    headers: {
      'Cache-Control': failed ? 'no-store' : 'public, max-age=30, s-maxage=60',
    },
  });
}
