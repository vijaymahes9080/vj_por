'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, GitBranch, Search } from 'lucide-react';
import {
  GITHUB_PROFILE_URL,
  GITHUB_REPOS,
  REPO_DOMAINS,
  type RepoDomain,
} from '@/data/github-repos';
import { cn, safeExternalUrl } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

const INITIAL_SHOW = 18;

export function GitHubArchive() {
  const [domain, setDomain] = useState<'All' | RepoDomain>('All');
  const [language, setLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'updated' | 'name'>('updated');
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

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const r of GITHUB_REPOS) {
      if (r.language) set.add(r.language);
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(() => {
    const list = GITHUB_REPOS.filter((repo) => {
      if (domain !== 'All' && repo.domain !== domain) return false;
      if (language !== 'All' && repo.language !== language) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.displayName.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.domain.toLowerCase().includes(q)
      );
    });
    return sortBy === 'name'
      ? [...list].sort((a, b) => a.displayName.localeCompare(b.displayName))
      : [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [domain, language, q, sortBy]);

  const visible = showAll || q.length > 0 ? filtered : filtered.slice(0, INITIAL_SHOW);
  const hasMore = filtered.length > visible.length;

  return (
    <section
      id="github-repos"
      aria-labelledby="github-archive-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="lab-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel index="03B">Repository Library</SectionLabel>
            <div className="mt-5">
              <DisplayHeading
                id="github-archive-heading"
                lead={`All ${GITHUB_REPOS.length} Public`}
                accent="Repositories."
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Synced from the public GitHub REST API (excluding forks). Search, filter by domain or
              language, and sort directly—zero fabricated stars or counts.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-medium text-on-ink transition-colors hover:bg-ink-soft"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            Visit GitHub Profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Filter bar */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter GitHub repositories by domain"
            className="flex flex-wrap gap-1.5"
          >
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
                  'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                  domain === d
                    ? 'border-ink bg-ink text-on-ink'
                    : 'border-line bg-surface text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                <span>{d}</span>
                <span className="font-mono text-[10px] opacity-70 tabular-nums">{counts[d]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="gh-lang" className="sr-only">
              Filter by language
            </label>
            <select
              id="gh-lang"
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value);
                setShowAll(false);
              }}
              className="min-h-[40px] rounded-full border border-line-strong bg-surface px-3.5 text-xs text-ink focus:border-ink focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All languages' : lang}
                </option>
              ))}
            </select>

            <label htmlFor="gh-sort" className="sr-only">
              Sort repositories
            </label>
            <select
              id="gh-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'updated' | 'name')}
              className="min-h-[40px] rounded-full border border-line-strong bg-surface px-3.5 text-xs text-ink focus:border-ink focus:outline-none"
            >
              <option value="updated">Recently updated</option>
              <option value="name">Name (A–Z)</option>
            </select>

            <div className="relative w-full sm:w-64">
              <label htmlFor="gh-search" className="sr-only">
                Search all public GitHub repositories
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="gh-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Python, Agent, IoT…"
                className="min-h-[40px] w-full rounded-full border border-line-strong bg-surface pl-10 pr-4 text-xs text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-5 font-mono text-[11px] text-muted tabular-nums">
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
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-ink hover:bg-ink hover:text-on-ink"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-ink group-hover:border-on-ink/30 group-hover:text-on-ink">
                      {repo.language || 'Code'}
                    </span>
                    <span className="text-muted tabular-nums group-hover:text-on-ink/65">
                      {repo.updatedAt}
                    </span>
                  </div>
                  <h3 className="mt-3 truncate font-display text-sm font-semibold text-ink group-hover:text-on-ink">
                    {repo.displayName}
                  </h3>
                  {repo.description ? (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted group-hover:text-on-ink/75">
                      {repo.description}
                    </p>
                  ) : (
                    <p className="mt-1 font-mono text-[10px] text-muted group-hover:text-on-ink/65">
                      {repo.domain}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-muted group-hover:border-on-ink/15 group-hover:text-[#c8a97e]">
                  <span className="truncate">{repo.domain}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>

        {hasMore || (showAll && filtered.length > INITIAL_SHOW && !q) ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-6 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-on-ink"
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
