import { NextResponse } from 'next/server';
import { getSteamNews } from '@/services/steamNews';

export async function GET() {
  const news = await getSteamNews();
  const failed = news.status === 'unavailable';
  return NextResponse.json(news, {
    headers: {
      'Cache-Control': failed ? 'no-store' : 'public, max-age=120, s-maxage=300',
    },
  });
}
