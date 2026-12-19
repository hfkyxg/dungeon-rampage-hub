import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dungeon Rampage Hub',
  description: 'Interactive Companion, Build Calculator & Telemetry Hub for Dungeon Rampage',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-zinc-950 text-zinc-100">{children}</body>
    </html>
  );
}
