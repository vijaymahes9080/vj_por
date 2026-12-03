import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { CREDENTIALS } from '../data/credentials';

const FILTERS = [
  { id: 'all', label: 'All records' },
  { id: 'Internship', label: 'Internships' },
  { id: 'online course', label: 'Courses' },
  { id: 'Extra', label: 'Events & extra' },
] as const;

export default function CredentialsVault() {
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(9);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return CREDENTIALS.filter((credential) => {
      const matchesCategory = category === 'all' || credential.folder === category;
      const matchesQuery =
        !term ||
        credential.title.toLowerCase().includes(term) ||
        credential.category.toLowerCase().includes(term) ||
        credential.path.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    })
      .map((credential) => {
        if (!term) return { credential, relevance: 0 };
        const titleMatch = credential.title.toLowerCase().includes(term);
        const pathMatch = credential.path.toLowerCase().includes(term);
        const categoryMatch = credential.category.toLowerCase().includes(term);
        const relevance = (titleMatch ? 4 : 0) + (pathMatch ? 2 : 0) + (categoryMatch ? 1 : 0);
        return { credential, relevance };
      })
      .sort((a, b) => b.relevance - a.relevance)
      .map(({ credential }) => credential);
  }, [category, query]);

  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  const countFor = (id: string) =>
    id === 'all' ? CREDENTIALS.length : CREDENTIALS.filter((credential) => credential.folder === id).length;

  return (
    <div id="credentials" className="border-y border-ink/15 bg-parchment">
      <div className="shell py-16 sm:py-20">
        <div className="pt-1">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-3 eyebrow text-muted">
                <span className="text-flare-deep">04b</span>
                <span className="h-px w-8 bg-ink/20" />
                <span>Credential archive</span>
              </div>
              <h3 className="display-title mt-4 text-[clamp(2.4rem,5vw,4.2rem)] leading-none">
                {CREDENTIALS.length} records, <em className="italic text-flare">all linked.</em>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Every certificate, internship offer, and competition record opens the original document.
              Search by title, provider, or filename.
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 border-y border-ink/15 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setLimit(9);
                }}
                placeholder="Search Azure, IBM, Foundry, Cognia…"
                aria-label="Search verified credentials"
                className="w-full border border-ink/25 bg-paper/50 py-2.5 pl-10 pr-4 font-mono text-[11px] text-ink placeholder:text-muted/65 focus:border-flare-deep focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setCategory(filter.id);
                    setLimit(9);
                  }}
                  aria-pressed={category === filter.id}
                  className={`border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                    category === filter.id
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/20 text-muted hover:border-ink/50 hover:text-ink'
                  }`}
                >
                  {filter.label} ({countFor(filter.id)})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-1 grid sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((credential) => (
              <a
                key={credential.path}
                href={encodeURI(credential.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col justify-between gap-5 border-b border-ink/12 px-0 py-5 transition-colors hover:bg-paper/60 sm:px-5 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0 lg:px-5 lg:odd:border-r lg:even:border-r lg:last:border-r-0 lg:first:pl-0 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n)]:pr-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      {credential.ext} / {credential.folder}
                    </span>
                    <span className="mt-2 block text-sm font-medium leading-snug text-ink/85 transition-colors group-hover:text-flare-deep">
                      {credential.title}
                    </span>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted/55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare-deep" />
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted/65 transition-colors group-hover:text-ink/65">
                  Open original
                </span>
              </a>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="border-b border-ink/12 py-12 text-center">
              <p className="font-display text-2xl text-ink/70">No record matches that search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setLimit(9);
                }}
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-flare-deep hover:text-ink"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Showing {visible.length} of {filtered.length} records
            </span>
            {remaining > 0 && (
              <button
                type="button"
                onClick={() => setLimit((current) => current + 9)}
                className="inline-flex items-center gap-2 border border-ink/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                Load {Math.min(remaining, 9)} more
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
