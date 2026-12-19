import { NextResponse } from 'next/server';
import { getSteamNews } from '@/services/steamNews';

export async function GET() {
  const news = await getSteamNews();
  return NextResponse.json(news, {
    headers: {
      'Cache-Control': 'public, max-age=120, s-maxage=300',
    },
  });
}
