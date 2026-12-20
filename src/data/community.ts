export interface CommunityChannel {
  id: string;
  name: string;
  category: 'Oficial' | 'Comunidade' | 'Vídeo & Streams';
  url: string;
  description: string;
  featured?: boolean;
}

export type VideoCategory =
  | 'Ultimate Rampage'
  | 'Build Guide'
  | 'Boss Fight'
  | 'Gameplay & Clips'
  | 'Nostalgia';

export interface CommunityVideo {
  id: string;
  title: string;
  category: VideoCategory;
  heroTag: string;
  sourceType: 'youtube' | 'local';
  embedUrl?: string;
  localUrl?: string;
  addedAt: string;
}

export interface LfgPost {
  id: string;
  playerName: string;
  heroName: string;
  leagueOrFloor: string;
  objective: string;
  contact: string;
  createdAt: string;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'Ultimate Rampage',
  'Build Guide',
  'Boss Fight',
  'Gameplay & Clips',
  'Nostalgia',
];

export const CURATED_TX_LUCDR_VIDEOS: CommunityVideo[] = [
  {
    id: 'tx-chef',
    title: 'GUÍA DEFINITIVA DEL CHEF | Dungeon Rampage Remastered 1.0 (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Battle Chef',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/8EqJXW3Ns-g',
    addedAt: '2026-12-06',
  },
  {
    id: 'tx-berserker',
    title: 'GUÍA DEFINITIVA DEL BERSERKER | Dungeon Rampage Remastered (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Berserker',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/G_lul2_UL7A',
    addedAt: '2026-11-22',
  },
  {
    id: 'tx-ranger',
    title: 'GUÍA DEFINITIVA DE LA ARQUERA | Dungeon Rampage 1.0 (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Ranger',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/AeEedzLaYdE',
    addedAt: '2026-11-19',
  },
  {
    id: 'tx-pyro',
    title: 'GUÍA DEFINITIVA DEL PYROMANCER | Dungeon Rampage (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Pyromancer',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xtOUjqVfEuY',
    addedAt: '2026-11-10',
  },
  {
    id: 'tx-dk',
    title: 'GUÍA DEFINITIVA DEL DRAGON KNIGHT | Dungeon Rampage (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Dragon Knight',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ACDH72HqzsY',
    addedAt: '2026-11-08',
  },
  {
    id: 'tx-samurai-2',
    title: 'EN BUSCA DEL SAMURAI PERFECTO — Cap. 02 (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Ghost Samurai',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/XB2Eco28pS0',
    addedAt: '2026-12-10',
  },
  {
    id: 'tx-farm',
    title: '¡CÓMO GANAR MILLONES DE MONEDAS Y SUBIR EXP RÁPIDO! (@TX-LUCDR)',
    category: 'Ultimate Rampage',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/hD-tI2vnsN8',
    addedAt: '2026-11-15',
  },
  {
    id: 'tx-tierlist',
    title: 'TIER LIST DE PERSONAJES | Dungeon Rampage (@TX-LUCDR)',
    category: 'Build Guide',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/L9k5cze1B-s',
    addedAt: '2026-11-12',
  },
  {
    id: 'tx-floor55',
    title: '¿PODEMOS COMPLETAR EL PISO 55 CON ARMAS COMUNES? (@TX-LUCDR)',
    category: 'Ultimate Rampage',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/z02hiwTvJ5I',
    addedAt: '2026-12-12',
  },
];

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: 'steam-store',
    name: 'Steam Store (AppID 3053950)',
    category: 'Oficial',
    url: 'https://store.steampowered.com/app/3053950/Dungeon_Rampage/',
    description: 'Página oficial do jogo na Steam, download e DLCs.',
  },
  {
    id: 'steam-hub',
    name: 'Steam Community Hub',
    category: 'Oficial',
    url: 'https://steamcommunity.com/app/3053950',
    description: 'Capturas de tela, guias, artes e discussões da comunidade.',
  },
  {
    id: 'steam-discussions',
    name: 'Steam Discussions & Patch Notes',
    category: 'Oficial',
    url: 'https://steamcommunity.com/app/3053950/discussions/',
    description: 'Fórum oficial de feedback, bugs e notas de atualização.',
  },
  {
    id: 'discord-official',
    name: 'Discord Oficial',
    category: 'Comunidade',
    url: 'https://discord.gg/dungeonrampage',
    description: 'Servidor oficial para LFG, troca de builds e anúncios.',
  },
  {
    id: 'wiki-miraheze',
    name: 'Wiki Oficial (Miraheze)',
    category: 'Comunidade',
    url: 'https://dungeonrampage.miraheze.org/',
    description: 'Base de conhecimento mantida pela comunidade.',
  },
  {
    id: 'tx-lucdr',
    name: 'TX-LUCDR (YouTube)',
    category: 'Vídeo & Streams',
    url: 'https://www.youtube.com/@TX-LUCDR/videos',
    description: 'Canal da comunidade com ótimas dicas, guias, builds e gameplays de Dungeon Rampage.',
    featured: true,
  },
  {
    id: 'youtube-search',
    name: 'YouTube: Dungeon Rampage',
    category: 'Vídeo & Streams',
    url: 'https://www.youtube.com/results?search_query=Dungeon+Rampage+Steam',
    description: 'Guias de Ultimate Rampage, builds e gameplays recentes.',
  },
  {
    id: 'twitch-directory',
    name: 'Twitch: Dungeon Rampage',
    category: 'Vídeo & Streams',
    url: 'https://www.twitch.tv/directory/category/dungeon-rampage',
    description: 'Transmissões ao vivo e VODs da comunidade.',
  },
];

export const INITIAL_LFG_POSTS: LfgPost[] = [
  {
    id: 'lfg-1',
    playerName: 'KusanagiBR',
    heroName: 'Berserker',
    leagueOrFloor: 'Ultimate Rampage — Andar 25+',
    objective: 'Farm de moedas + Troféu Andar 26 (precisamos de Battle Chef)',
    contact: 'Discord: @kusanagi_br',
    createdAt: 'Agora',
  },
  {
    id: 'lfg-2',
    playerName: 'VoltMaster',
    heroName: 'Sorcerer',
    leagueOrFloor: 'The Grindhouse / Champion',
    objective: 'Speedrun com 2 Scrolls + Royal Item Box',
    contact: 'Steam: VoltMaster',
    createdAt: 'Há 12m',
  },
];

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export function parseVideoEmbedUrl(rawUrl: string): { valid: true; embedUrl: string; videoId: string } | { valid: false } {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false };
    }

    const host = parsed.hostname.toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = parsed.pathname.replace(/^\//, '').split('/')[0] ?? '';
    } else if (host === 'www.youtube.com' || host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') ?? '';
      } else if (parsed.pathname.startsWith('/shorts/') || parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      }
    }

    if (!YOUTUBE_ID_REGEX.test(videoId)) {
      return { valid: false };
    }

    return {
      valid: true,
      videoId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    };
  } catch {
    return { valid: false };
  }
}
