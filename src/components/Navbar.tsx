import { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { href: '#hero', label: 'Universe' },
  { href: '#about', label: 'Identity' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6"
      >
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-violet font-display text-base font-extrabold text-void shadow-lg shadow-electric/20">
            M
          </span>
          <div>
            <span className="font-display text-sm font-bold tracking-wider text-white block leading-none">
              {PROFILE.brand}
            </span>
            <span className="font-mono text-[10px] text-slate-400">VIJAY PRADHAP S</span>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/5 hover:text-electric"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-electric/40 bg-electric/10 px-3.5 py-2 font-mono text-xs font-semibold text-electric transition hover:bg-electric hover:text-void"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-200 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 font-mono text-sm text-slate-200 hover:bg-white/5 hover:text-electric"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-4 py-2.5 font-mono text-xs font-bold text-void"
            >
              <FileText className="h-4 w-4" />
              Download Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
