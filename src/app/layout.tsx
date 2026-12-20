import type { Metadata } from 'next';
import { Cinzel, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Dungeon Rampage Hub — Central Oficial da Comunidade',
  description:
    'Calculadora de Builds & Ascensão (Nível 150), Forja de Armas, Pets, Loja Diária (09:00 UTC), Steam News e Taverna LFG.',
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
