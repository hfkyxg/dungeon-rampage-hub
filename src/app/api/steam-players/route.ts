import { NextResponse } from 'next/server';
import { getSteamPlayerCount } from '@/services/steamTelemetry';

export async function GET() {
  const telemetry = await getSteamPlayerCount();
  return NextResponse.json(telemetry, {
    headers: {
      'Cache-Control': 'public, max-age=30, s-maxage=60',
    },
  });
}
