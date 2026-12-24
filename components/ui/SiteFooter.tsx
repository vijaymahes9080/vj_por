'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { safeExternalUrl } from '@/lib/utils';

export function SiteFooter() {
  const year = new Date().getFullYear();
  const platforms = PORTFOLIO.contact.platformLinks.filter(
    (p) => p.enabled && safeExternalUrl(p.url) !== null,
  );

  return (
    <footer className="border-t border-line bg-bg pt-16 pb-10">
      <div className="lab-shell">
        <div className="flex flex-col gap-10 border-b border-line pb-12 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full bg-ink font-serif text-lg italic text-on-ink"
              >
                {PORTFOLIO.studio.monogram}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {PORTFOLIO.brand.title}
              </span>
            </div>
            <p className="mt-5 font-display text-[clamp(2.4rem,8vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.05em] text-ink">
              Vijay Pradhap <em className="font-serif font-normal italic text-accent-green">S.</em>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {platforms.map((platform) => {
              const href = safeExternalUrl(platform.url);
              if (!href) return null;
              return (
                <a
                  key={platform.id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-ink"
                >
                  {platform.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-on-ink transition-colors hover:bg-ink-soft"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {PORTFOLIO.brand.ownerName} · {PORTFOLIO.brand.labName}
          </p>
          <p>Built with Next.js, Three.js &amp; privacy-first static architecture.</p>
        </div>
      </div>
    </footer>
  );
}
