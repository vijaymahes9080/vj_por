'use client';

import { useMemo, useRef, useState } from 'react';
import { Award, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search, ShieldCheck } from 'lucide-react';
import {
  ALL_CREDENTIALS,
  CREDENTIAL_CATEGORIES,
  CREDENTIAL_TOTALS,
  type CredentialCategory,
} from '@/data/credentials';
import { cn } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

const INITIAL_VISIBLE = 24;

export function CredentialsVault() {
  const [category, setCategory] = useState<'All' | CredentialCategory>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);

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

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({
      left: dir * Math.max(320, railRef.current.clientWidth * 0.8),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-line bg-surface py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel index="05">Credentials &amp; Learning</SectionLabel>
            <div className="mt-5">
              <DisplayHeading id="credentials-heading" lead="Always" accent="learning." />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              All <strong className="text-ink tabular-nums">{ALL_CREDENTIALS.length}</strong>{' '}
              indexed records across internships, online courses, and events. Private PDFs and
              registration IDs are strictly excluded.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { label: 'Internships', value: CREDENTIAL_TOTALS.internships },
              { label: 'Courses', value: CREDENTIAL_TOTALS.courses },
              { label: 'Events', value: CREDENTIAL_TOTALS.competitions },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-bg px-4 py-3"
              >
                <p className="font-display text-2xl font-bold text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Category tabs + search + rail controls */}
        <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter credentials by category"
            className="flex flex-wrap gap-1.5"
          >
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
                  'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                  category === cat
                    ? 'border-ink bg-ink text-on-ink'
                    : 'border-line bg-bg text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                <span>{cat}</span>
                <span className="font-mono text-[10px] opacity-70 tabular-nums">{counts[cat]}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-full sm:w-64">
              <label htmlFor="cred-search" className="sr-only">
                Search all 182 credentials
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="cred-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Azure, IBM, RAG, Datheon…"
                className="min-h-[40px] w-full rounded-full border border-line-strong bg-bg pl-10 pr-4 text-xs text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Previous credentials"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong bg-bg text-ink hover:border-ink hover:bg-ink hover:text-on-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Next credentials"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong bg-bg text-ink hover:border-ink hover:bg-ink hover:text-on-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 font-mono text-[11px] text-muted tabular-nums">
          Showing {visible.length} of {filtered.length} matching records
          {q ? ` for “${query.trim()}”` : ''}.
        </p>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-bg p-8 text-center text-sm text-muted">
            No credentials matched “{query}”. Clear search or pick another category.
          </div>
        ) : (
          <div
            ref={railRef}
            tabIndex={0}
            aria-label="Credentials horizontal gallery"
            data-lenis-prevent
            className="no-scrollbar mt-5 grid snap-x snap-mandatory grid-flow-col auto-cols-[minmax(270px,320px)] gap-4 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-ink"
          >
            {visible.map((item, i) => (
              <article
                key={item.id}
                className={cn(
                  'flex min-h-[210px] snap-start flex-col justify-between rounded-card border border-line p-5 transition-colors hover:border-ink',
                  i % 2 === 0 ? 'bg-bg' : 'bg-surface-2',
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-ink">
                      <Award className="h-3 w-3 text-accent-gold" aria-hidden="true" />
                      {item.sourceBucket}
                    </span>
                    <span className="text-muted">{item.fileType}</span>
                  </div>
                  <h3 className="mt-3.5 font-display text-sm font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[10px]">
                  <span className="truncate text-ink-soft">{item.issuer}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-accent-green">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Indexed
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {hasMore || (showAll && filtered.length > INITIAL_VISIBLE && !q) ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-ink px-6 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-on-ink"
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
