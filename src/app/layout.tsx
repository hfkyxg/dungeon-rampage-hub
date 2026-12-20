import type { Metadata } from 'next';
import { Cinzel, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: 'Dungeon Rampage Hub — Central Oficial da Comunidade',
  description:
    'Guias para todos os players (Iniciante ao Tryhard), Calculadora de Builds & Ascensão (Nível 150), Forja de Armas, Pets, Loja Diária (09:00 UTC), Steam News e Taverna LFG.',
  keywords: [
    'Dungeon Rampage',
    'guias Dungeon Rampage',
    'builds Dungeon Rampage',
    'Ultimate Rampage',
    'Ascensão Nível 150',
    'mods lendários',
    'Steam 3053950',
    'guia iniciante',
    'speed farm',
  ],
  authors: [{ name: 'Dungeon Rampage Community Hub' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Dungeon Rampage Hub',
    title: 'Dungeon Rampage Hub — Central Oficial da Comunidade',
    description:
      'Guias para todos os players, builds verificadas, arsenal, pets, rotina semanal e Taverna LFG. Projeto da comunidade, sem fins lucrativos.',
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: 'summary',
    title: 'Dungeon Rampage Hub — Central Oficial da Comunidade',
    description:
      'Guias para todos os players (Iniciante ao Tryhard), builds verificadas e Taverna LFG.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${plusJakarta.variable}`}>
      <body className="antialiased bg-zinc-950 text-zinc-100 font-sans">{children}</body>
    </html>
  );
}
