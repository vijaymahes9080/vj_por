'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch, Search } from 'lucide-react';
import {
  GITHUB_PROFILE_URL,
  GITHUB_REPOS,
  GITHUB_REPO_COUNT,
  REPO_DOMAINS,
  type RepoDomain,
} from '@/data/github-repos';
import { cn, safeExternalUrl } from '@/lib/utils';

const INITIAL_SHOW = 18;

export function GitHubArchive() {
  const [domain, setDomain] = useState<'All' | RepoDomain>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const map = {} as Record<'All' | RepoDomain, number>;
    for (const d of REPO_DOMAINS) {
      map[d] =
        d === 'All' ? GITHUB_REPOS.length : GITHUB_REPOS.filter((r) => r.domain === d).length;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      GITHUB_REPOS.filter((repo) => {
        if (domain !== 'All' && repo.domain !== domain) return false;
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          repo.displayName.toLowerCase().includes(q) ||
          repo.description.toLowerCase().includes(q) ||
          repo.language.toLowerCase().includes(q) ||
          repo.domain.toLowerCase().includes(q)
        );
      }),
    [domain, q],
  );

  const visible = showAll || q.length > 0 ? filtered : filtered.slice(0, INITIAL_SHOW);
  const hasMore = filtered.length > visible.length;

  return (
    <section
      id="github-repos"
      aria-labelledby="github-archive-heading"
      className="border-t border-line bg-void py-20 sm:py-24"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric">
              Live GitHub Inventory · Zero Fabricated Metrics
            </p>
            <h2
              id="github-archive-heading"
              className="mt-2 text-3xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-5xl"
            >
              All {GITHUB_REPO_COUNT} Public Repositories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Synced from the public GitHub REST API (excluding forks and local-only scratch repos). Filter by engineering domain or search by technology, name, or keyword.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-electric/50 bg-electric/15 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cyan hover:bg-electric hover:text-void"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            Visit GitHub Profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter GitHub repositories by domain" className="flex flex-wrap gap-1.5">
            {REPO_DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={domain === d}
                onClick={() => {
                  setDomain(d);
                  setShowAll(false);
                }}
                className={cn(
                  'inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors',
                  domain === d
                    ? 'border-electric bg-electric font-semibold text-void'
                    : 'border-line bg-carbon text-muted hover:border-line-strong hover:text-alabaster',
                )}
              >
                <span>{d}</span>
                <span className="tabular-nums opacity-80">{counts[d]}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="gh-search" className="sr-only">
              Search all public GitHub repositories
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="gh-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, Agent, Datheon, IoT…"
              className="min-h-[40px] w-full rounded-lg border border-line-strong bg-carbon pl-9 pr-3 text-xs text-alabaster placeholder:text-dim focus:border-cyan focus:outline-none"
            />
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-muted tabular-nums">
          Showing {visible.length} of {filtered.length} public repositories.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((repo) => {
            const safeUrl = safeExternalUrl(repo.url);
            if (!safeUrl) return null;
            return (
              <a
                key={repo.name}
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-line bg-carbon p-4 transition-colors hover:border-cyan/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.1em]">
                    <span className="rounded border border-line-strong bg-void px-1.5 py-0.5 text-cyan">
                      {repo.language}
                    </span>
                    <span className="text-muted tabular-nums">{repo.updatedAt}</span>
                  </div>
                  <h3 className="mt-2.5 truncate text-sm font-semibold text-alabaster group-hover:text-cyan">
                    {repo.displayName}
                  </h3>
                  {repo.description ? (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                      {repo.description}
                    </p>
                  ) : (
                    <p className="mt-1 font-mono text-[10px] text-dim">{repo.domain}</p>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-electric">
                  <span className="truncate">{repo.domain}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>

        {(hasMore || (showAll && filtered.length > INITIAL_SHOW && !q)) ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line-strong bg-carbon px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-cyan hover:border-lime hover:text-lime"
            >
              {showAll ? (
                <>
                  Collapse repositories
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show all {filtered.length} repositories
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
