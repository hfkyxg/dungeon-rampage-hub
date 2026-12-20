'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarCheck,
  Check,
  ChevronRight,
  CircleCheck,
  CircleX,
  Globe,
  HelpCircle,
  Languages,
  Lightbulb,
  Map as MapIcon,
  PawPrint,
  RotateCcw,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import { HEROES, type HeroId } from '@/data/heroes';
import {
  GAME_CURRENCIES,
  GAME_GLOSSARY,
  GAME_MODES,
  PLAYER_GUIDES,
  STARTER_FAQ,
  WEEKLY_ROUTINE,
  type GuideTabTarget,
  type PlayerProfileId,
  type ProfileAccent,
} from '@/data/playerGuides';
import { GameAssetImage } from '@/components/GameAssetImage';

const ROUTINE_STORAGE_KEY = 'dr_hub_routine_v1';

type GuideSection = 'perfis' | 'rotina' | 'glossario' | 'modos' | 'faq';

const SECTIONS: { id: GuideSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'perfis', label: 'Perfis de Player', icon: Users },
  { id: 'rotina', label: 'Rotina Semanal', icon: CalendarCheck },
  { id: 'glossario', label: 'Glossário', icon: Languages },
  { id: 'modos', label: 'Modos & Moedas', icon: MapIcon },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
];

const TAB_ICONS: Record<GuideTabTarget, React.ComponentType<{ className?: string }>> = {
  heroes: Shield,
  weapons: Swords,
  squad: Users,
  pets: PawPrint,
  shop: ShoppingBag,
  community: Globe,
};

const ACCENT_STYLES: Record<
  ProfileAccent,
  { chip: string; cardActive: string; ring: string; text: string; num: string }
> = {
  emerald: {
    chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    cardActive: 'border-emerald-400 bg-emerald-500/15 shadow-md shadow-emerald-500/10',
    ring: 'bg-emerald-500/15 text-emerald-300',
    text: 'text-emerald-300',
    num: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
  sky: {
    chip: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    cardActive: 'border-sky-400 bg-sky-500/15 shadow-md shadow-sky-500/10',
    ring: 'bg-sky-500/15 text-sky-300',
    text: 'text-sky-300',
    num: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  },
  amber: {
    chip: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    cardActive: 'border-amber-400 bg-amber-500/15 shadow-md shadow-amber-500/10',
    ring: 'bg-amber-500/15 text-amber-300',
    text: 'text-amber-300',
    num: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  },
  purple: {
    chip: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    cardActive: 'border-purple-400 bg-purple-500/15 shadow-md shadow-purple-500/10',
    ring: 'bg-purple-500/15 text-purple-300',
    text: 'text-purple-300',
    num: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  },
  orange: {
    chip: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
    cardActive: 'border-orange-400 bg-orange-500/15 shadow-md shadow-orange-500/10',
    ring: 'bg-orange-500/15 text-orange-300',
    text: 'text-orange-300',
    num: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
  },
  teal: {
    chip: 'bg-teal-500/15 text-teal-300 border-teal-500/40',
    cardActive: 'border-teal-400 bg-teal-500/15 shadow-md shadow-teal-500/10',
    ring: 'bg-teal-500/15 text-teal-300',
    text: 'text-teal-300',
    num: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
  },
};

const CADENCE_STYLES: Record<string, string> = {
  'Diária': 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  'Semanal': 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  'Por run': 'border-purple-500/40 bg-purple-500/10 text-purple-300',
  'Contínuo': 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
};

interface GuideCodexProps {
  onNavigate: (tab: string) => void;
  onSelectHero: (id: HeroId) => void;
}

export function GuideCodex({ onNavigate, onSelectHero }: GuideCodexProps) {
  const [section, setSection] = useState<GuideSection>('perfis');
  const [activeProfileId, setActiveProfileId] = useState<PlayerProfileId>('iniciante');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [routineChecked, setRoutineChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(ROUTINE_STORAGE_KEY);
      if (saved) setRoutineChecked(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // Ignore corrupted storage
    }
  }, []);

  const profile = PLAYER_GUIDES.find((p) => p.id === activeProfileId) ?? PLAYER_GUIDES[0];
  const accent = ACCENT_STYLES[profile.accent];

  const routineDone = WEEKLY_ROUTINE.filter((t) => routineChecked[t.id]).length;
  const routinePct = Math.round((routineDone / WEEKLY_ROUTINE.length) * 100);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GAME_GLOSSARY;
    return GAME_GLOSSARY.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const glossaryGroups = useMemo(() => {
    const groups = new Map<string, typeof GAME_GLOSSARY>();
    for (const entry of filteredGlossary) {
      const list = groups.get(entry.category) ?? [];
      list.push(entry);
      groups.set(entry.category, list);
    }
    return [...groups.entries()];
  }, [filteredGlossary]);

  function toggleRoutine(id: string) {
    setRoutineChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(ROUTINE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  }

  function resetRoutine() {
    setRoutineChecked({});
    try {
      localStorage.removeItem(ROUTINE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/15">
            <BookOpen className="h-5 w-5 text-purple-300" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-white sm:text-xl">
              Guias para todos os players
            </h2>
            <p className="text-xs text-zinc-400">
              Do primeiro login ao push de F25 — escolha seu perfil e siga no seu ritmo
            </p>
          </div>
        </div>
        <span className="rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1 text-[11px] font-bold text-purple-200">
          {PLAYER_GUIDES.length} perfis • {GAME_GLOSSARY.length} termos • {STARTER_FAQ.length} FAQs
        </span>
      </div>

      {/* Section sub-navigation */}
      <nav
        aria-label="Seções dos guias"
        className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
      >
        {SECTIONS.map((s) => {
          const Icon = s.icon;
          const active = section === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                active
                  ? 'border-purple-500 bg-purple-600 text-white shadow-md shadow-purple-500/20'
                  : 'border-zinc-800/90 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {s.label}
            </button>
          );
        })}
      </nav>

      {/* ============ PERFIS ============ */}
      {section === 'perfis' && (
        <div className="space-y-5">
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {PLAYER_GUIDES.map((g) => {
              const st = ACCENT_STYLES[g.accent];
              const active = g.id === activeProfileId;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveProfileId(g.id)}
                  aria-pressed={active}
                  className={`rounded-xl border p-3.5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                    active ? st.cardActive : 'border-zinc-800 bg-zinc-950/80 hover:border-zinc-700 hover:bg-zinc-900/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${st.chip}`}>
                      {g.label}
                    </span>
                    {active && (
                      <span className={`text-[11px] font-bold ${st.text}`}>✓ Ativo</span>
                    )}
                  </div>
                  <div className="mt-2 text-sm font-bold text-white">{g.tagline}</div>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                    {g.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active profile detail */}
          <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-5">
            <div className="space-y-1.5">
              <span className={`inline-block rounded-md border px-2.5 py-0.5 text-[11px] font-bold uppercase ${accent.chip}`}>
                Perfil {profile.label}
              </span>
              <h3 className="text-base font-extrabold text-white sm:text-lg">{profile.tagline}</h3>
              <p className="max-w-3xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {profile.description}
              </p>
            </div>

            {/* Key modes */}
            <div className="flex flex-wrap gap-1.5">
              {profile.keyModes.map((m) => (
                <span
                  key={m}
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-zinc-300"
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Recommended heroes */}
            <div className="space-y-2">
              <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${accent.text}`}>
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Heróis recomendados
              </div>
              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {profile.recommendedHeroes.map((pick) => {
                  const hero = HEROES.find((h) => h.id === pick.heroId);
                  if (!hero) return null;
                  return (
                    <button
                      key={pick.heroId}
                      type="button"
                      onClick={() => onSelectHero(pick.heroId)}
                      className="group flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-950/85 p-3 text-left transition hover:border-purple-500/60 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                    >
                      <GameAssetImage
                        src={hero.imageUrl}
                        alt={hero.name}
                        fallbackLabel={hero.name}
                        className="h-12 w-12 shrink-0 rounded-lg border border-zinc-700 bg-zinc-900 object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold text-white">{hero.name}</span>
                          <ChevronRight
                            className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition group-hover:text-purple-300"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">{pick.why}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Roadmap */}
            <div className="space-y-2">
              <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${accent.text}`}>
                <MapIcon className="h-4 w-4" aria-hidden="true" /> Roteiro passo a passo
              </div>
              <ol className="grid gap-2.5 grid-cols-1 lg:grid-cols-2">
                {profile.roadmap.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-3 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3"
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[11px] font-extrabold ${accent.num}`}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white">{step.title}</div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Do / Don't / Pro tips */}
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <CircleCheck className="h-4 w-4" aria-hidden="true" /> Faça
                </div>
                <ul className="space-y-2">
                  {profile.dos.map((d) => (
                    <li
                      key={d}
                      className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-2.5 text-[11px] leading-relaxed text-emerald-100"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-300">
                  <CircleX className="h-4 w-4" aria-hidden="true" /> Evite
                </div>
                <ul className="space-y-2">
                  {profile.donts.map((d) => (
                    <li
                      key={d}
                      className="rounded-xl border border-red-500/25 bg-red-500/10 p-2.5 text-[11px] leading-relaxed text-red-100"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" /> Dicas Pro
                </div>
                <ul className="space-y-2">
                  {profile.proTips.map((t) => (
                    <li
                      key={t}
                      className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-100"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Deep links */}
            <div className="border-t border-zinc-800/90 pt-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Próximos passos no Hub
              </div>
              <div className="grid gap-2.5 grid-cols-1 sm:grid-cols-2">
                {profile.nextTabs.map((link) => {
                  const Icon = TAB_ICONS[link.tab];
                  return (
                    <button
                      key={link.tab}
                      type="button"
                      onClick={() => onNavigate(link.tab)}
                      className="group flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 text-left transition hover:border-purple-500/60 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10">
                        <Icon className="h-4 w-4 text-purple-300" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white">{link.label}</div>
                        <div className="truncate text-[11px] text-zinc-500">{link.why}</div>
                      </div>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-purple-300"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ ROTINA ============ */}
      {section === 'rotina' && (
        <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-white">Rotina Diária & Semanal</h3>
              <p className="text-[11px] text-zinc-400">
                Marque o que já fez — o progresso fica salvo neste dispositivo
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-purple-500/40 bg-purple-500/15 px-3 py-1.5 text-xs font-bold text-purple-200">
                {routineDone}/{WEEKLY_ROUTINE.length} • {routinePct}%
              </span>
              <button
                type="button"
                onClick={resetRoutine}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Limpar
              </button>
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 to-amber-400 transition-all duration-300"
              style={{ width: `${routinePct}%` }}
              role="progressbar"
              aria-valuenow={routineDone}
              aria-valuemin={0}
              aria-valuemax={WEEKLY_ROUTINE.length}
              aria-label="Progresso da rotina"
            />
          </div>

          <fieldset>
            <legend className="sr-only">Itens da rotina</legend>
            <div className="grid gap-2.5 grid-cols-1 md:grid-cols-2">
              {WEEKLY_ROUTINE.map((task) => {
                const checked = Boolean(routineChecked[task.id]);
                return (
                  <label
                    key={task.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                      checked
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-zinc-800 bg-zinc-950/80 hover:border-zinc-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRoutine(task.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-500"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold ${checked ? 'text-emerald-200 line-through' : 'text-white'}`}
                        >
                          {task.label}
                        </span>
                        <span
                          className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${CADENCE_STYLES[task.cadence]}`}
                        >
                          {task.cadence}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">{task.detail}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      )}

      {/* ============ GLOSSÁRIO ============ */}
      {section === 'glossario' && (
        <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-white">Glossário do Jogo</h3>
              <p className="text-[11px] text-zinc-400">
                {GAME_GLOSSARY.length} termos — busque qualquer palavra-chave
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Buscar termo (ex.: Kill Switch)"
                aria-label="Buscar termo no glossário"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-600 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {filteredGlossary.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-center text-xs text-zinc-500">
              Nenhum termo encontrado para &quot;{glossaryQuery}&quot;.
            </p>
          ) : (
            <div className="space-y-5">
              {glossaryGroups.map(([category, entries]) => (
                <div key={category} className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    {category} ({entries.length})
                  </div>
                  <dl className="grid gap-2.5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                    {entries.map((entry) => (
                      <div
                        key={entry.term}
                        className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-3"
                      >
                        <dt className="text-xs font-bold text-amber-300">{entry.term}</dt>
                        <dd className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                          {entry.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============ MODOS & MOEDAS ============ */}
      {section === 'modos' && (
        <div className="space-y-5">
          <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white">Modos de Jogo</h3>
              <p className="text-[11px] text-zinc-400">
                Campanha, Grindhouse, Ultimate Rampage, Ligas e co-op — onde jogar e o que rende
              </p>
            </div>
            <div className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {GAME_MODES.map((mode) => (
                <div
                  key={mode.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950/85 p-4"
                >
                  <div>
                    <div className="text-sm font-bold text-white">{mode.name}</div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                      {mode.description}
                    </p>
                  </div>
                  <div className="mt-3 space-y-1.5 border-t border-zinc-800/80 pt-2.5 text-[11px]">
                    <p className="text-sky-300">
                      <strong className="font-bold">Para quem:</strong>{' '}
                      <span className="text-zinc-400">{mode.whoFor}</span>
                    </p>
                    <p className="text-emerald-300">
                      <strong className="font-bold">Recompensas:</strong>{' '}
                      <span className="text-zinc-400">{mode.rewards}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white">Moedas & Recursos</h3>
              <p className="text-[11px] text-zinc-400">
                Onde ganhar e onde gastar cada recurso do jogo
              </p>
            </div>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_CURRENCIES.map((currency) => (
                <div
                  key={currency.name}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/85 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10">
                      <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">{currency.name}</div>
                      <div className="text-[10px] text-zinc-500">{currency.iconHint}</div>
                    </div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    <strong className="text-emerald-300">Ganhar:</strong> {currency.howToEarn}
                  </p>
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    <strong className="text-amber-300">Gastar:</strong> {currency.howToSpend}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============ FAQ ============ */}
      {section === 'faq' && (
        <div className="rpg-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="border-b border-zinc-800 pb-3">
            <h3 className="text-base font-bold text-white">Perguntas Frequentes & Erros Comuns</h3>
            <p className="text-[11px] text-zinc-400">
              As dúvidas que mais aparecem — com resposta direta
            </p>
          </div>
          <div className="grid gap-2.5 grid-cols-1 lg:grid-cols-2">
            {STARTER_FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-zinc-800 bg-zinc-950/85 p-3.5 open:border-purple-500/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
                  {item.q}
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-90"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-purple-500/25 bg-purple-500/10 p-3 text-[11px] text-purple-100">
            <Check className="h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
            Todos os dados deste hub são verificados na Wiki oficial do Dungeon Rampage (Miraheze) e
            na Steam (AppID 3053950). Projeto da comunidade, sem fins lucrativos.
          </div>
        </div>
      )}
    </section>
  );
}
