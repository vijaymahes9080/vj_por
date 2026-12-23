'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Terminal, X } from 'lucide-react';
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
  const scrollProgress = useLabStore((s) => s.scrollProgress);

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const ids: LabZoneId[] = ['identity', 'capabilities', 'projects', 'lab', 'contact'];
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
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [isHome, setActiveZone, setScrollProgress]);

  const currentZone =
    PORTFOLIO.navigation.find((item) => item.id === activeZone) ?? PORTFOLIO.navigation[0];

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hud-glass border-x-0 border-t-0">
        <div className="lab-shell flex h-16 items-center justify-between gap-3">
          <Link
            href={isHome ? '#identity' : '/'}
            prefetch={false}
            className="inline-flex min-w-0 items-center gap-2.5 text-alabaster"
            aria-label="The Intelligence Lab — Home"
          >
            <span
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-electric/50 bg-electric/15 font-mono text-[10px] font-semibold text-cyan"
              aria-hidden="true"
            >
              IL
            </span>
            <span className="hidden truncate font-display text-xs font-semibold uppercase tracking-[0.16em] sm:inline">
              {PORTFOLIO.brand.labName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-lime tabular-nums">
              {currentZone.zone}
            </span>
          </Link>

          <nav aria-label="Primary lab navigation" className="hidden items-center gap-1 lg:flex">
            {PORTFOLIO.navigation.map((item) => {
              const active = isHome && activeZone === item.id;
              return (
                <Link
                  key={item.id}
                  href={sectionHref(item.id)}
                  prefetch={false}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'rounded px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors',
                    active
                      ? 'bg-electric/15 text-cyan border border-electric/40'
                      : 'text-muted hover:text-alabaster border border-transparent',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden md:block">
              <MotionToggle />
            </div>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open interactive engineering terminal"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-line-strong bg-carbon px-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-alabaster transition-colors hover:border-lime hover:text-lime"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">CLI</span>
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="lab-mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((p) => !p)}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-line-strong bg-carbon text-alabaster lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Continuous zone progress bar */}
        <div className="h-[2px] w-full bg-line" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-electric via-cyan to-lime transition-[width] duration-150"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="lab-mobile-menu"
          className="hud-glass space-y-4 border-x-0 border-t-0 px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile lab navigation" className="grid gap-1">
            {PORTFOLIO.navigation.map((item) => {
              const active = isHome && activeZone === item.id;
              return (
                <Link
                  key={item.id}
                  href={sectionHref(item.id)}
                  prefetch={false}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded px-3 font-mono text-xs uppercase tracking-[0.12em]',
                    active ? 'bg-electric/15 text-cyan' : 'text-muted hover:text-alabaster',
                  )}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] text-lime">{item.zone}</span>
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-line pt-3">
            <MotionToggle />
          </div>
        </div>
      ) : null}
    </header>
  );
}
