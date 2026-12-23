'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Globe, Terminal } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { safeExternalUrl } from '@/lib/utils';

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => new Date().getUTCFullYear();

function PlatformIcon({ id }: { id: string }) {
  if (id === 'github') return <Terminal className="h-4 w-4" aria-hidden="true" />;
  if (id === 'linkedin') return <BookOpen className="h-4 w-4" aria-hidden="true" />;
  return <Globe className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  const year = useSyncExternalStore(subscribeNoop, getClientYear, getServerYear);

  const enabledLinks = PORTFOLIO.platformLinks.filter((link) => {
    if (!link.enabled) return false;
    return safeExternalUrl(link.url) !== null;
  });

  return (
    <footer className="border-t border-line bg-surface">
      <div className="portfolio-shell py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-3">
            <p className="text-sm font-semibold text-ink">
              {PORTFOLIO.identity.footerStatement}
            </p>
            <p className="text-xs leading-relaxed text-ink-muted">
              No personal name, photograph, phone number, address, educational institution, or raw email address is exposed in this site.
            </p>
            {enabledLinks.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {enabledLinks.map((link) => {
                  const safeUrl = safeExternalUrl(link.url);
                  if (!safeUrl) return null;
                  return (
                    <a
                      key={link.id}
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                    >
                      <PlatformIcon id={link.id} />
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {PORTFOLIO.navigation.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      className="text-ink-secondary transition-colors hover:text-accent-blue-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Standards
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/resume/"
                    prefetch={false}
                    className="text-ink-secondary transition-colors hover:text-accent-blue-text"
                  >
                    Technical Profile
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy/"
                    prefetch={false}
                    className="text-ink-secondary transition-colors hover:text-accent-blue-text"
                  >
                    Privacy Notice
                  </Link>
                </li>
                <li>
                  <Link
                    href="/accessibility/"
                    prefetch={false}
                    className="text-ink-secondary transition-colors hover:text-accent-blue-text"
                  >
                    Accessibility Statement
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums" suppressHydrationWarning>
            © {year} {PORTFOLIO.identity.roleTitle}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Privacy-safe static build · WCAG 2.1/2.2 AA oriented
          </p>
        </div>
      </div>
    </footer>
  );
}
