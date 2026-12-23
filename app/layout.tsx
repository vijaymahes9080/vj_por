import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import '@/styles/globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { Terminal } from '@/components/ui/Terminal';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { buildLabJsonLd, buildLabMetadata } from '@/lib/seo';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = buildLabMetadata();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = buildLabJsonLd();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-void text-alabaster antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-lime px-4 py-2 font-mono text-xs font-semibold uppercase text-void transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <SmoothScroll />
        <Navigation />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <footer className="border-t border-line bg-void py-10">
          <div className="lab-shell flex flex-col gap-3 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p className="text-alabaster">
              VIJAY PRADHAP S — AI &amp; SOFTWARE ENGINEER · THE INTELLIGENCE LAB
            </p>
            <p>
              206 public repos · 182 indexed credentials · Zero exposed email or phone
            </p>
          </div>
        </footer>
        <Terminal />
        <div className="film-grain" aria-hidden="true" />
      </body>
    </html>
  );
}
