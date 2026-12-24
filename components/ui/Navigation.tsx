'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, SlidersHorizontal, Terminal, X } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useLabStore, type LabZoneId } from '@/lib/store';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { cn } from '@/lib/utils';

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';
  const activeZone = useLabStore((s) => s.activeZone);
  const setActiveZone = useLabStore((s) => s.setActiveZone);
  const setScrollProgress = useLabStore((s) => s.setScrollProgress);
  const setTerminalOpen = useLabStore((s) => s.setTerminalOpen);
  const reducedMotion = useLabStore((s) => s.reducedMotion);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);
  const prefsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, y / max)));

      if (y > 140 && y > lastYRef.current + 8 && !mobileOpen && !prefsOpen) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y <= 140) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const ids: LabZoneId[] = [
      'identity',
      'identity-card',
      'capabilities',
      'projects',
      'journey',
      'contact',
    ];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id as LabZoneId | undefined;
        if (topId && ids.includes(topId)) {
          setActiveZone(topId);
        }
      },
      { rootMargin: '-28% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [isHome, mobileOpen, prefsOpen, setActiveZone, setScrollProgress]);

  useEffect(() => {
    if (!prefsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrefsOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (prefsRef.current && !prefsRef.current.contains(e.target as Node)) {
        setPrefsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [prefsOpen]);

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-300',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 pt-4 sm:px-6 lg:px-10">
        {/* Left monogram + brand */}
        <Link
          href={isHome ? '#identity' : '/'}
          prefetch={false}
          className="inline-flex min-w-0 items-center gap-2.5 rounded-full border border-line bg-bg/90 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-colors hover:border-ink"
          aria-label="Vijay Pradhap S — Home"
        >
          <span
            className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-serif text-sm italic text-on-ink"
            aria-hidden="true"
          >
            {PORTFOLIO.studio.monogram}
          </span>
          <span className="hidden truncate text-xs font-semibold tracking-tight text-ink sm:inline">
            {PORTFOLIO.brand.ownerName}
          </span>
        </Link>

        {/* Center/Right pill navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center rounded-full border border-line bg-surface/90 p-1 backdrop-blur-md lg:flex"
        >
          {PORTFOLIO.navigation.map((item) => {
            const active = isHome && activeZone === item.id;
            return (
              <Link
                key={item.id}
                href={sectionHref(item.id)}
                prefetch={false}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors',
                  active ? 'text-on-ink' : 'text-ink-soft hover:text-ink',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 36 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Compact actions */}
        <div className="flex shrink-0 items-center gap-2">
          <div ref={prefsRef} className="relative hidden md:block">
            <button
              type="button"
              aria-expanded={prefsOpen}
              aria-controls="lab-preferences-menu"
              aria-label="Open display preferences and terminal"
              onClick={() => setPrefsOpen((p) => !p)}
              className={cn(
                'inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium backdrop-blur-md transition-colors',
                prefsOpen
                  ? 'border-ink bg-ink text-on-ink'
                  : 'border-line bg-surface/90 text-ink hover:border-ink',
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preferences</span>
            </button>

            <AnimatePresence>
              {prefsOpen ? (
                <motion.div
                  id="lab-preferences-menu"
                  initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-12 w-64 rounded-2xl border border-line-strong bg-surface p-3 shadow-lg"
                >
                  <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Display &amp; Accessibility
                  </p>
                  <MotionToggle compact />
                  <div className="mt-3 border-t border-line pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPrefsOpen(false);
                        setTerminalOpen(true);
                      }}
                      aria-label="Open interactive engineering terminal"
                      className="flex w-full items-center justify-between rounded-xl border border-line bg-bg px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-ink"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                        CLI Terminal
                      </span>
                      <span className="font-mono text-[10px] opacity-70">&gt;_</span>
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="lab-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex size-10 items-center justify-center rounded-full bg-ink text-on-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="lab-mobile-menu"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            className="mx-4 mt-2 rounded-3xl border border-line-strong bg-surface p-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {PORTFOLIO.navigation.map((item) => {
                const active = isHome && activeZone === item.id;
                return (
                  <Link
                    key={item.id}
                    href={sectionHref(item.id)}
                    prefetch={false}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors',
                      active ? 'bg-ink text-on-ink' : 'text-ink hover:bg-surface-2',
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] opacity-60">{item.zone}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-line pt-4">
              <MotionToggle compact />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setTerminalOpen(true);
                }}
                aria-label="Open interactive engineering terminal"
                className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-ink bg-bg px-4 text-xs font-medium text-ink"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                Open CLI Terminal
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
