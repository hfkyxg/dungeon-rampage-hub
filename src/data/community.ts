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
  /** Resumo honesto do conteúdo do vídeo (extraído da descrição oficial). */
  summary?: string;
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
    id: 'tx-hunter',
    title: 'GUÍA DEFINITIVA DE LA CAZADORA VAMPIRA | Dungeon Rampage (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Vampire Hunter',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/-rV8CvMdhkQ',
    addedAt: 'Guia Oficial',
    summary:
      'Guia da Cazadora Vampira: como aproveitar o potencial, otimizar o dano e tirar o máximo das habilidades. Inclui link do Discord da comunidade.',
  },
  {
    id: 'tx-sorcerer',
    title: 'GUÍA DEL MAGO (Sorcerer) | Dungeon Rampage (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Sorcerer',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/Aitg6wt4uMM',
    addedAt: 'Guia Oficial',
    summary:
      'Guia do Mago: dicas e estratégias para aproveitar as habilidades, melhorar o dano e dominar o personagem. Inclui link do Discord.',
  },
  {
    id: 'tx-samurai',
    title: 'GUÍA DEFINITIVA DEL SAMURAI | Dungeon Rampage (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Ghost Samurai',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/VEgb7flFvXc',
    addedAt: 'Guia Oficial',
    summary:
      'Guia do Samurai: estatísticas, melhores armas, quais Power-Ups levar e dicas/truques para tirar todo o potencial do personagem.',
  },
  {
    id: 'tx-chef',
    title: 'GUÍA DEFINITIVA DEL CHEF | Dungeon Rampage Remastered 1.0 (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Battle Chef',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/8EqJXW3Ns-g',
    addedAt: '2026-12-06',
    summary:
      'Guia do Chef no Remastered 1.0: habilidades, características, estratégias e dicas para dominar o personagem.',
  },
  {
    id: 'tx-berserker',
    title: 'GUÍA DEFINITIVA DEL BERSERKER | Dungeon Rampage Remastered (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Berserker',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/G_lul2_UL7A',
    addedAt: '2026-11-22',
    summary:
      'Guia completo do Berserker: como aproveitar as habilidades, as melhores combinações e pontos de atenção para turbinar o personagem. Inclui link do Discord da comunidade.',
  },
  {
    id: 'tx-ranger',
    title: 'GUÍA DEFINITIVA DE LA ARQUERA | Dungeon Rampage 1.0 (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Ranger',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/AeEedzLaYdE',
    addedAt: '2026-11-19',
    summary:
      'Guia definitiva da Arquera: habilidades, combinações e dicas para aproveitar ao máximo o potencial do personagem no Remastered 1.0.',
  },
  {
    id: 'tx-pyro',
    title: 'GUÍA DEFINITIVA DEL PYROMANCER | Dungeon Rampage (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Pyromancer',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xtOUjqVfEuY',
    addedAt: '2026-11-10',
    summary:
      'Guia definitivo do Pyromancer: habilidades, combinações e estratégias para transformá-lo em uma máquina de destruição.',
  },
  {
    id: 'tx-dk',
    title: 'GUÍA DEFINITIVA DEL DRAGON KNIGHT | Dungeon Rampage (TX-LUC)',
    category: 'Build Guide',
    heroTag: 'Dragon Knight',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ACDH72HqzsY',
    addedAt: '2026-11-08',
    summary:
      'Guia do Dragon Knight: como usar o personagem, habilidades, combinações e dicas para aproveitá-lo ao máximo.',
  },
  {
    id: 'tx-farm',
    title: '¡CÓMO GANAR MILLONES DE MONEDAS Y SUBIR EXP RÁPIDO! (TX-LUC)',
    category: 'Ultimate Rampage',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/hD-tI2vnsN8',
    addedAt: '2026-11-15',
    summary:
      'Como ganhar milhões de moedas e subir EXP rápido: método para acumular riqueza e experiência e acelerar o progresso.',
  },
  {
    id: 'ian-gold-gems',
    title: 'COMO CONSEGUIR MUCHO ORO Y GEMAS!! | Dungeon Rampage (Ian)',
    category: 'Ultimate Rampage',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/JLZvEGtxQRM',
    addedAt: 'Farm Ouro/Gems',
  },
  {
    id: 'samu-exp',
    title: 'MANERA MÁS RÁPIDA DE FARMEAR EXP | Dungeon Rampage (Samu_03DxD)',
    category: 'Ultimate Rampage',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/G4iA7tiMpog',
    addedAt: 'Farm XP',
    summary:
      'Uma das maneiras mais rápidas e eficazes de farmar EXP para subir de nível sem perder tempo.',
  },
  {
    id: 'ian-powerups',
    title: 'RECOMENDACIONES PARA USO DE POWER UPS!! (Ian)',
    category: 'Build Guide',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/4gVewQsqsdo',
    addedAt: 'Power-Ups',
  },
  {
    id: 'samu-shop-weapons',
    title: 'Analizando las ARMAS de la TIENDA (Samu_03DxD)',
    category: 'Build Guide',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/6iskZrlHl8A',
    addedAt: 'Loja',
    summary:
      'Revisão das armas lendárias da loja: valem a pena gastar as moedas? Poderiam mudar o META? Comparação para decidir entre as armas.',
  },
  {
    id: 'samu-3-weapons',
    title: '¿VALE LA PENA COMPRAR ESTAS 3 ARMAS? (Samu_03DxD)',
    category: 'Build Guide',
    heroTag: 'Todos',
    sourceType: 'youtube',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xKim3n7muUY',
    addedAt: 'Armas',
    summary:
      'Análise das 3 armas da loja — Picadora de Dragones, Bastón Inferno e Ira (150.000 moedas cada): revisão de poderes, modificadores e utilidade para decidir qual vale a pena comprar.',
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
    description: 'Guias definitivos dos 8 heróis, builds, farm de moedas e XP.',
    featured: true,
  },
  {
    id: 'samu-03dxd',
    name: 'Samu_03DxD (YouTube)',
    category: 'Vídeo & Streams',
    url: 'https://www.youtube.com/watch?v=G4iA7tiMpog',
    description: 'Análises de armas da loja e farm mais rápido de EXP.',
    featured: true,
  },
  {
    id: 'ian-dr',
    name: 'Ian (YouTube)',
    category: 'Vídeo & Streams',
    url: 'https://www.youtube.com/watch?v=JLZvEGtxQRM',
    description: 'Dicas de ouro, gemas e uso estratégico de Power-Ups.',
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
