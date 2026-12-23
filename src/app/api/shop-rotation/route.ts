import { NextResponse } from 'next/server';
import { getLiveDailyShopRotation } from '@/services/shopRotation';

export async function GET() {
  const rotation = await getLiveDailyShopRotation();
  return NextResponse.json(rotation, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
