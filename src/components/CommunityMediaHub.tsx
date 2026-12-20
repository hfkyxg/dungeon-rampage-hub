'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Film,
  Lightbulb,
  Newspaper,
  Plus,
  Send,
  Trash2,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import { HEROES } from '@/data/heroes';
import {
  COMMUNITY_CHANNELS,
  CURATED_TX_LUCDR_VIDEOS,
  INITIAL_LFG_POSTS,
  VIDEO_CATEGORIES,
  parseVideoEmbedUrl,
  type CommunityVideo,
  type LfgPost,
  type VideoCategory,
} from '@/data/community';
import type { SteamNewsItem } from '@/services/steamNews';

const STORAGE_KEY_VIDEOS = 'dr_hub_videos_v1';

export function CommunityMediaHub() {
  const [videos, setVideos] = useState<CommunityVideo[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Add YouTube form
  const [ytUrl, setYtUrl] = useState('');
  const [ytTitle, setYtTitle] = useState('');
  const [ytCategory, setYtCategory] = useState<VideoCategory>('Gameplay & Clips');
  const [ytHero, setYtHero] = useState('Berserker');
  const [videoError, setVideoError] = useState<string | null>(null);

  // Local video upload ref for cleanup
  const localUrlsRef = useRef<string[]>([]);

  // Steam News
  const [news, setNews] = useState<SteamNewsItem[]>([]);
  const [newsStatus, setNewsStatus] = useState<'loading' | 'ready'>('loading');

  // LFG Tavern
  const [lfgPosts, setLfgPosts] = useState<LfgPost[]>(INITIAL_LFG_POSTS);
  const [lfgPlayer, setLfgPlayer] = useState('');
  const [lfgHero, setLfgHero] = useState('Berserker');
  const [lfgFloor, setLfgFloor] = useState('Ultimate Rampage — Andar 25+');
  const [lfgObjective, setLfgObjective] = useState('');
  const [lfgContact, setLfgContact] = useState('');
  const [lfgFeedback, setLfgFeedback] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VIDEOS);
      if (saved) {
        const parsed = JSON.parse(saved) as CommunityVideo[];
        const youtubeOnly = parsed.filter((v) => v.sourceType === 'youtube');
        if (youtubeOnly.length > 0) {
          setVideos(youtubeOnly);
          setActiveVideoId(youtubeOnly[0].id);
        } else {
          setVideos(CURATED_TX_LUCDR_VIDEOS);
          setActiveVideoId(CURATED_TX_LUCDR_VIDEOS[0].id);
        }
      } else {
        setVideos(CURATED_TX_LUCDR_VIDEOS);
        setActiveVideoId(CURATED_TX_LUCDR_VIDEOS[0].id);
      }
    } catch {
      setVideos(CURATED_TX_LUCDR_VIDEOS);
      setActiveVideoId(CURATED_TX_LUCDR_VIDEOS[0].id);
    }

    fetch('/api/steam-news')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { items?: SteamNewsItem[] } | null) => {
        if (data?.items) setNews(data.items);
      })
      .catch(() => {})
      .finally(() => setNewsStatus('ready'));

    const urls = localUrlsRef.current;
    return () => {
      for (const u of urls) {
        URL.revokeObjectURL(u);
      }
    };
  }, []);

  function persistYoutubeVideos(next: CommunityVideo[]) {
    try {
      const yt = next.filter((v) => v.sourceType === 'youtube');
      localStorage.setItem(STORAGE_KEY_VIDEOS, JSON.stringify(yt));
    } catch {
      // Ignore storage quota errors
    }
  }

  function handleAddYoutubeVideo(e: React.FormEvent) {
    e.preventDefault();
    setVideoError(null);
    const parsed = parseVideoEmbedUrl(ytUrl);
    if (!parsed.valid) {
      setVideoError('URL inválida. Use um link do YouTube (youtube.com/watch?v=..., youtu.be/... ou shorts).');
      return;
    }

    const newVideo: CommunityVideo = {
      id: `yt-${Date.now()}`,
      title: ytTitle.trim() || `Dungeon Rampage — ${ytCategory}`,
      category: ytCategory,
      heroTag: ytHero,
      sourceType: 'youtube',
      embedUrl: parsed.embedUrl,
      addedAt: new Date().toLocaleDateString('pt-BR'),
    };

    const next = [newVideo, ...videos];
    setVideos(next);
    setActiveVideoId(newVideo.id);
    persistYoutubeVideos(next);
    setYtUrl('');
    setYtTitle('');
  }

  function handleLocalVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoError(null);

    const objectUrl = URL.createObjectURL(file);
    localUrlsRef.current.push(objectUrl);

    const newVideo: CommunityVideo = {
      id: `local-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      category: ytCategory,
      heroTag: ytHero,
      sourceType: 'local',
      localUrl: objectUrl,
      addedAt: 'Local',
    };

    setVideos((prev) => [newVideo, ...prev]);
    setActiveVideoId(newVideo.id);
    e.target.value = '';
  }

  function handleRemoveVideo(id: string) {
    const next = videos.filter((v) => v.id !== id);
    setVideos(next);
    persistYoutubeVideos(next);
    if (activeVideoId === id) {
      setActiveVideoId(next[0]?.id ?? null);
    }
  }

  const filteredVideos = useMemo(() => {
    if (categoryFilter === 'ALL') return videos;
    return videos.filter((v) => v.category === categoryFilter);
  }, [videos, categoryFilter]);

  const activeVideo = useMemo(() => {
    const inFilter = filteredVideos.find((v) => v.id === activeVideoId);
    return inFilter ?? filteredVideos[0] ?? null;
  }, [filteredVideos, activeVideoId]);

  async function handlePostLfg(e: React.FormEvent) {
    e.preventDefault();
    if (!lfgPlayer.trim() || !lfgObjective.trim()) return;

    const post: LfgPost = {
      id: `lfg-${Date.now()}`,
      playerName: lfgPlayer.trim(),
      heroName: lfgHero,
      leagueOrFloor: lfgFloor.trim(),
      objective: lfgObjective.trim(),
      contact: lfgContact.trim() || 'Steam / Discord',
      createdAt: 'Agora',
    };

    setLfgPosts((prev) => [post, ...prev]);

    try {
      await fetch('/api/discord-share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'lfg',
          title: `LFG: ${post.playerName} (${post.heroName})`,
          description: `**${post.leagueOrFloor}**\n${post.objective}\nContato: ${post.contact}`,
        }),
      });
    } catch {
      // Local post still succeeds
    }

    setLfgPlayer('');
    setLfgObjective('');
    setLfgContact('');
    setLfgFeedback('Chamado publicado na Taverna!');
    setTimeout(() => setLfgFeedback(null), 3000);
  }

  return (
    <section className="space-y-8">
      {/* 1. Central de Vídeos & Carregamento */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-purple-400" />
            <div>
              <h2 className="text-lg font-bold text-white">Central de Vídeos & Clipes</h2>
              <p className="text-xs text-zinc-400">
                Carregue seus próprios arquivos de vídeo (MP4/WebM) ou adicione links do YouTube com segurança
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.youtube.com/@TX-LUCDR/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Canal @TX-LUCDR
            </a>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-500/50 bg-purple-600/20 px-3.5 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-600/30">
              <Upload className="h-3.5 w-3.5" />
              Carregar Vídeo Local
              <input
                type="file"
                accept="video/mp4,video/webm,video/ogg"
                onChange={handleLocalVideoUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <form onSubmit={handleAddYoutubeVideo} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <input
            value={ytUrl}
            onChange={(e) => setYtUrl(e.target.value)}
            placeholder="Link do YouTube (watch, youtu.be, shorts)"
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white lg:col-span-2"
          />
          <input
            value={ytTitle}
            onChange={(e) => setYtTitle(e.target.value)}
            placeholder="Título do vídeo (opcional)"
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
          />
          <select
            value={ytCategory}
            onChange={(e) => setYtCategory(e.target.value as VideoCategory)}
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-zinc-200"
          >
            {VIDEO_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <select
              value={ytHero}
              onChange={(e) => setYtHero(e.target.value)}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-200"
            >
              {HEROES.map((h) => (
                <option key={h.id} value={h.name}>
                  {h.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-purple-500"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        </form>

        {videoError && <p className="text-xs text-red-400">{videoError}</p>}

        {activeVideo ? (
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black lg:col-span-2">
              {activeVideo.sourceType === 'local' && activeVideo.localUrl ? (
                <video src={activeVideo.localUrl} controls className="aspect-video w-full" />
              ) : (
                <iframe
                  src={activeVideo.embedUrl}
                  title={activeVideo.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full border-0"
                />
              )}
              <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs">
                <div>
                  <strong className="text-white">{activeVideo.title}</strong>
                  <span className="ml-2 text-zinc-400">
                    {activeVideo.category} • {activeVideo.heroTag}
                  </span>
                </div>
                <span className="text-zinc-500">{activeVideo.addedAt}</span>
              </div>
              {activeVideo.summary && (
                <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-3">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    <Lightbulb className="h-3.5 w-3.5" /> O que você vai aprender neste vídeo
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">{activeVideo.summary}</p>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setCategoryFilter('ALL')}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    categoryFilter === 'ALL' ? 'bg-purple-600 text-white' : 'bg-zinc-950 text-zinc-400'
                  }`}
                >
                  Todos ({videos.length})
                </button>
                {VIDEO_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      categoryFilter === cat ? 'bg-purple-600 text-white' : 'bg-zinc-950 text-zinc-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {filteredVideos.map((v) => (
                  <div
                    key={v.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-xs transition ${
                      v.id === activeVideo.id
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                    }`}
                  >
                    <button onClick={() => setActiveVideoId(v.id)} className="flex-1 text-left">
                      <div className="font-semibold text-white line-clamp-1">{v.title}</div>
                      <div className="text-[11px] text-zinc-400">
                        {v.sourceType === 'local' ? 'Arquivo Local' : 'YouTube'} • {v.heroTag}
                      </div>
                      {v.summary && (
                        <div className="mt-0.5 flex items-center gap-1 text-[10px] text-amber-400/90">
                          <Lightbulb className="h-3 w-3 shrink-0" />
                          <span className="truncate">{v.summary}</span>
                        </div>
                      )}
                    </button>
                    <button
                      onClick={() => handleRemoveVideo(v.id)}
                      className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-red-400"
                      title="Remover vídeo"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 py-10 text-center">
            <Film className="h-8 w-8 text-zinc-600" />
            <p className="mt-2 text-sm font-medium text-zinc-300">Nenhum vídeo carregado ainda</p>
            <p className="text-xs text-zinc-500">
              Clique em &quot;Carregar Vídeo Local&quot; ou cole um link do YouTube acima para assistir aqui.
            </p>
          </div>
        )}
      </div>

      {/* 2. Notícias Oficiais da Steam & Canais Centralizados */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">Notícias & Patch Notes (Steam AppID 3053950)</h3>
          </div>

          {newsStatus === 'loading' ? (
            <p className="text-xs text-zinc-400">Carregando feed oficial da Steam...</p>
          ) : news.length === 0 ? (
            <p className="text-xs text-zinc-400">
              Feed temporariamente indisponível. Acesse diretamente o Steam Community Hub ao lado.
            </p>
          ) : (
            <div className="max-h-80 space-y-2.5 overflow-y-auto pr-1">
              {news.map((item) => (
                <a
                  key={item.gid}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 transition hover:border-amber-500/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                  </div>
                  <p className="mt-1 text-[11px] text-zinc-400 line-clamp-2">{item.contents}</p>
                  <div className="mt-1.5 text-[10px] text-amber-300/80">
                    {item.feedlabel} • {new Date(item.dateIso).toLocaleDateString('pt-BR')}
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
          <h3 className="text-base font-bold text-white">Canais Oficiais & Comunidade</h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {COMMUNITY_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-xl border bg-zinc-950/80 p-3 transition hover:border-purple-500/50 ${
                  ch.featured ? 'border-amber-500/50 shadow-md shadow-amber-500/10' : 'border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase text-purple-300">{ch.category}</span>
                  <div className="flex items-center gap-1.5">
                    {ch.featured && (
                      <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-300">
                        Destaque
                      </span>
                    )}
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </div>
                </div>
                <div className="mt-1 text-xs font-bold text-white">{ch.name}</div>
                <p className="mt-0.5 text-[11px] text-zinc-400">{ch.description}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Taverna LFG */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">Taverna LFG — Encontre seu Grupo</h3>
              <p className="text-xs text-zinc-400">Publique sua run e conecte-se com outros jogadores</p>
            </div>
          </div>
          {lfgFeedback && <span className="text-xs font-semibold text-emerald-300">{lfgFeedback}</span>}
        </div>

        <form onSubmit={handlePostLfg} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <input
            value={lfgPlayer}
            onChange={(e) => setLfgPlayer(e.target.value)}
            placeholder="Seu Nick (Steam/Discord)"
            required
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
          />
          <select
            value={lfgHero}
            onChange={(e) => setLfgHero(e.target.value)}
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-zinc-200"
          >
            {HEROES.map((h) => (
              <option key={h.id} value={h.name}>
                {h.name}
              </option>
            ))}
          </select>
          <input
            value={lfgFloor}
            onChange={(e) => setLfgFloor(e.target.value)}
            placeholder="Liga / Andar"
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
          />
          <input
            value={lfgObjective}
            onChange={(e) => setLfgObjective(e.target.value)}
            placeholder="Objetivo (ex: Andar 25, Farm)"
            required
            className="rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <Send className="h-3.5 w-3.5" /> Publicar LFG
          </button>
        </form>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lfgPosts.map((post) => (
            <div key={post.id} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{post.playerName}</span>
                <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-[11px] font-semibold text-purple-200">
                  {post.heroName}
                </span>
              </div>
              <div className="mt-1 font-medium text-amber-300">{post.leagueOrFloor}</div>
              <p className="mt-1 text-zinc-300">{post.objective}</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
                <span>{post.contact}</span>
                <span>{post.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
