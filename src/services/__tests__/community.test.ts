import { describe, expect, it } from 'vitest';
import { parseVideoEmbedUrl } from '@/data/community';
import { clearSteamNewsCache, getSteamNews, sanitizeSteamText } from '../steamNews';

describe('Community & Steam News', () => {
  it('parses valid YouTube URLs into youtube-nocookie embeds and rejects unsafe URLs', () => {
    const watch = parseVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(watch.valid).toBe(true);
    if (watch.valid) {
      expect(watch.embedUrl).toBe('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
    }

    const short = parseVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ');
    expect(short.valid).toBe(true);

    const shorts = parseVideoEmbedUrl('https://youtube.com/shorts/dQw4w9WgXcQ');
    expect(shorts.valid).toBe(true);

    expect(parseVideoEmbedUrl('javascript:alert(1)').valid).toBe(false);
    expect(parseVideoEmbedUrl('https://evil.com/embed/dQw4w9WgXcQ').valid).toBe(false);
    expect(parseVideoEmbedUrl('https://www.youtube.com/watch?v=bad').valid).toBe(false);
  });

  it('sanitizes Steam BBCode/HTML and caches Steam News', async () => {
    expect(sanitizeSteamText('[url=https://a.com]Patch 1.2[/url] <b>Live</b>!')).toBe('Patch 1.2 Live !');

    clearSteamNewsCache();
    const mockFetch = async () =>
      new Response(
        JSON.stringify({
          appnews: {
            newsitems: [
              {
                gid: '1',
                title: 'Update [b]1.0[/b]',
                url: 'https://store.steampowered.com/news/app/3053950/view/1',
                author: 'Dev',
                contents: '<p>New dungeon!</p>',
                date: 1700000000,
                feedlabel: 'Patch Notes',
              },
            ],
          },
        }),
        { status: 200 }
      );

    const live = await getSteamNews(mockFetch as typeof fetch);
    expect(live.status).toBe('live');
    expect(live.items).toHaveLength(1);
    expect(live.items[0].title).toBe('Update 1.0');
    expect(live.items[0].contents).toBe('New dungeon!');

    const cached = await getSteamNews(mockFetch as typeof fetch);
    expect(cached.status).toBe('cached');
  });
});
