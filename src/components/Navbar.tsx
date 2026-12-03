import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_IDS, NAV_ITEMS } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const trigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const focusable = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []).filter(
        (element) => element.offsetParent !== null
      );

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled ? 'border-line/90 bg-paper/90 backdrop-blur-xl' : 'border-transparent bg-paper/70 backdrop-blur-sm'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-4">
          <a href="#hero" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center bg-ink font-display text-xl leading-none text-paper transition-colors duration-300 group-hover:bg-flare">
              VP
            </span>
            <span className="hidden sm:block">
              <span className="block text-[13px] font-semibold leading-tight tracking-[-0.01em]">
                {PROFILE.name}
              </span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.17em] text-muted">
                AI systems · full-stack
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className="mr-1.5 text-[8px] text-flare-deep">{item.index}</span>
                  {item.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-flare transition-transform duration-300 ${
                      isActive ? 'w-full scale-x-100' : 'w-full scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted xl:inline-flex">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-moss" />
              Open to work
            </span>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-flare sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center border border-ink/20 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[85] flex flex-col bg-ink text-paper motion-safe:animate-[fadeIn_0.25s_ease-out]"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="shell flex h-[74px] shrink-0 items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
              Navigation / 01—06
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center border border-paper/20 text-paper transition-colors hover:border-paper"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="shell flex flex-1 flex-col justify-center overflow-y-auto py-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-paper/10 py-5 sm:py-6"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] text-flare">{item.index}</span>
                  <span className="display-title text-4xl transition-colors group-hover:text-flare sm:text-5xl">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-paper/35 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-flare" />
              </a>
            ))}
          </nav>

          <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 py-6 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/45">
            <a href={`mailto:${PROFILE.email}`} className="hover:text-paper">
              {PROFILE.email}
            </a>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      )}
    </>
  );
}
