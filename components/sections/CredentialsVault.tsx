'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, ShieldCheck } from 'lucide-react';
import {
  ALL_CREDENTIALS,
  CREDENTIAL_CATEGORIES,
  CREDENTIAL_TOTALS,
  type CredentialCategory,
} from '@/data/credentials';
import { cn } from '@/lib/utils';

const INITIAL_VISIBLE = 24;

const BADGE_STYLE: Record<CredentialCategory, string> = {
  'Internship & Virtual AI': 'text-cyan border-cyan/35 bg-cyan/10',
  'Cloud, AI & Foundry': 'text-electric border-electric/35 bg-electric/10',
  'Data, ML & Analytics': 'text-violet border-violet/35 bg-violet/10',
  'Full-Stack & Languages': 'text-alabaster border-line-strong bg-surface',
  'Security & DevOps': 'text-lime border-lime/35 bg-lime/10',
  'Competitions & Events': 'text-lime border-lime/45 bg-lime/15',
};

export function CredentialsVault() {
  const [category, setCategory] = useState<'All' | CredentialCategory>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const map = {} as Record<'All' | CredentialCategory, number>;
    for (const c of CREDENTIAL_CATEGORIES) {
      map[c] =
        c === 'All'
          ? ALL_CREDENTIALS.length
          : ALL_CREDENTIALS.filter((item) => item.category === c).length;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      ALL_CREDENTIALS.filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.issuer.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.sourceBucket.toLowerCase().includes(q)
        );
      }),
    [category, q],
  );

  const visible = showAll || q.length > 0 ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > visible.length;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-line bg-carbon py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              Complete Indexed Archive · Privacy-Redacted
            </p>
            <h2
              id="credentials-heading"
              className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
            >
              Internships &amp; Certificates Vault
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              All <strong className="text-alabaster tabular-nums">{CREDENTIAL_TOTALS.total}</strong> indexed records from the Internship, Online Course, and Extra folders—registration/offer-letter IDs and raw PDFs are kept out of public hosting.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="rounded-xl border border-line bg-void px-3.5 py-2.5">
              <p className="text-xl font-bold text-cyan tabular-nums">{CREDENTIAL_TOTALS.internships}</p>
              <p className="text-[10px] uppercase tracking-[0.08em] text-muted">Internships</p>
            </div>
            <div className="rounded-xl border border-line bg-void px-3.5 py-2.5">
              <p className="text-xl font-bold text-electric tabular-nums">{CREDENTIAL_TOTALS.courses}</p>
              <p className="text-[10px] uppercase tracking-[0.08em] text-muted">Courses</p>
            </div>
            <div className="rounded-xl border border-line bg-void px-3.5 py-2.5">
              <p className="text-xl font-bold text-lime tabular-nums">{CREDENTIAL_TOTALS.competitions}</p>
              <p className="text-[10px] uppercase tracking-[0.08em] text-muted">Events</p>
            </div>
          </div>
        </div>

        {/* Category filter tabs + instant search */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter credentials by category" className="flex flex-wrap gap-1.5">
            {CREDENTIAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setShowAll(false);
                }}
                className={cn(
                  'inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors',
                  category === cat
                    ? 'border-lime bg-lime font-semibold text-void'
                    : 'border-line bg-void text-muted hover:border-line-strong hover:text-alabaster',
                )}
              >
                <span>{cat}</span>
                <span className="tabular-nums opacity-80">{counts[cat]}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="cred-search" className="sr-only">
              Search all 182 credentials
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="cred-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Azure, IBM, RAG, Datheon…"
              className="min-h-[40px] w-full rounded-lg border border-line-strong bg-void pl-9 pr-3 text-xs text-alabaster placeholder:text-dim focus:border-cyan focus:outline-none"
            />
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-muted tabular-nums">
          Showing {visible.length} of {filtered.length} matching records
          {q ? ` for “${query.trim()}”` : ''}.
        </p>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-line-strong bg-void p-8 text-center text-sm text-muted">
            No credentials matched “{query}”. Clear search or pick another category.
          </div>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-line bg-void p-4 transition-colors hover:border-electric/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.1em]">
                    <span className={cn('rounded border px-1.5 py-0.5', BADGE_STYLE[item.category])}>
                      {item.sourceBucket}
                    </span>
                    <span className="text-muted">{item.fileType}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-medium leading-snug text-alabaster">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[10px]">
                  <span className="truncate text-cyan">{item.issuer}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-lime">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Indexed
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {(hasMore || (showAll && filtered.length > INITIAL_VISIBLE && !q)) ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line-strong bg-void px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-cyan hover:border-lime hover:text-lime"
            >
              {showAll ? (
                <>
                  Collapse list
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show all {filtered.length} records
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
