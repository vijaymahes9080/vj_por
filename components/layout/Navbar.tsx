'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { useTheme } from '@/components/layout/ThemeProvider';
import { trackEvent } from '@/lib/analytics';

function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <path
        d="M18 42L28 22L36 36L46 20"
        stroke="url(#nav-sig)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="42" r="4.2" fill="#2563EB" />
      <circle cx="28" cy="22" r="4.2" fill="#60A5FA" />
      <circle cx="36" cy="36" r="4.2" fill="#8B5CF6" />
      <circle cx="46" cy="20" r="4.2" fill="#10B981" />
      <defs>
        <linearGradient id="nav-sig" x1="18" y1="42" x2="46" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="0.55" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';
  const { theme, toggleTheme } = useTheme();

  const [activeId, setActiveId] = useState<string>('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement | null>(null);

  const resumeHref = PORTFOLIO.resumeSection.downloadUrl || '/resume/';
  const resumeExternal = Boolean(PORTFOLIO.resumeSection.downloadUrl);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sectionIds = PORTFOLIO.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    firstMenuLinkRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function sectionHref(id: string): string {
    return isHome ? `#${id}` : `/#${id}`;
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-colors duration-200',
        scrolled
          ? 'border-line bg-canvas/95 backdrop-blur-md'
          : 'border-line/70 bg-canvas/90 backdrop-blur-sm',
      )}
    >
      <div className="portfolio-shell flex h-[68px] items-center justify-between gap-3">
        <Link
          href={isHome ? '#overview' : '/'}
          className="inline-flex min-w-0 items-center gap-2.5 rounded-md py-1 text-ink focus-visible:outline-2"
          aria-label="Engineering Portfolio — Home"
        >
          <BrandMark />
          <span className="hidden truncate font-mono text-xs font-medium tracking-tight text-ink sm:inline">
            {PORTFOLIO.identity.roleTitle}
          </span>
          <span className="truncate font-mono text-xs font-medium tracking-tight text-ink sm:hidden">
            Portfolio
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO.navigation.map((item) => {
            const active = isHome && activeId === item.id;
            return (
              <Link
                key={item.id}
                href={sectionHref(item.id)}
                aria-current={active ? 'true' : undefined}
                onClick={() => trackEvent('nav_click', { section: item.id })}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active ? 'text-ink' : 'text-ink-muted hover:text-ink',
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-accent-blue"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {resumeExternal ? (
            <a
              href={resumeHref}
              download
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted xl:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Resume
            </a>
          ) : (
            <Link
              href={resumeHref}
              prefetch={false}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted xl:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Resume
            </Link>
          )}

          <Link
            href={sectionHref('projects')}
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-500 sm:inline-flex"
          >
            View Projects
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-surface-muted lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation-panel"
          className="border-t border-line bg-canvas px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PORTFOLIO.navigation.map((item, idx) => {
              const active = isHome && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={sectionHref(item.id)}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => {
                    trackEvent('nav_click', { section: item.id });
                    setMenuOpen(false);
                  }}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors',
                    active
                      ? 'bg-accent-blue-soft text-accent-blue-text'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink',
                  )}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" aria-hidden="true" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-line pt-4 sm:grid-cols-2">
            <Link
              href={sectionHref('projects')}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              View Projects
            </Link>
            {resumeExternal ? (
              <a
                href={resumeHref}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <Link
                href={resumeHref}
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
