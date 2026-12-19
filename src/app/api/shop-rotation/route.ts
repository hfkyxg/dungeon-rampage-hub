import { NextResponse } from 'next/server';
import { getDailyShopRotation } from '@/services/shopRotation';

export async function GET() {
  const rotation = getDailyShopRotation();
  return NextResponse.json(rotation, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
