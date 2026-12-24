import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import '@/styles/globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { Preloader } from '@/components/ui/Preloader';
import { SiteFooter } from '@/components/ui/SiteFooter';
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

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument-serif',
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
  themeColor: '#f4efe6',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = buildLabJsonLd();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase text-on-ink transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Preloader />
        <SmoothScroll />
        <Navigation />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <Terminal />
      </body>
    </html>
  );
}
