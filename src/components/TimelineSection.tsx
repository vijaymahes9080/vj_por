import { useMemo, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';
import { TIMELINE } from '../data/timeline';
import { CREDENTIALS } from '../data/credentials';

const CRED_FILTERS = [
  { id: 'all', label: 'All (182)' },
  { id: 'Internship', label: 'Internships (32)' },
  { id: 'online course', label: 'Courses (140)' },
  { id: 'Extra', label: 'Events & Extra (10)' },
] as const;

export default function TimelineSection({ reducedMotion: _reducedMotion }: { reducedMotion: boolean }) {
  const [cat, setCat] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(12);

  const filteredCreds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDENTIALS.filter((c) => {
      const okCat = cat === 'all' || c.folder === cat;
      const okQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.path.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [cat, query]);

  const visibleCreds = query.trim() ? filteredCreds : filteredCreds.slice(0, limit);
  const remaining = filteredCreds.length - visibleCreds.length;

  return (
    <section id="timeline" className="section-shell border-b border-white/[0.07] space-y-16">
      <div>
        <h2 className="section-title">Education &amp; Experience</h2>

        <div className="relative mt-10 space-y-5 border-l border-white/15 pl-6 sm:pl-8">
          {TIMELINE.map((entry) => (
            <div
              key={entry.id}
              className="surface-subtle relative rounded-xl p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[30px] sm:-left-[38px] top-6 h-2.5 w-2.5 rounded-full border-2 border-electric bg-void"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium text-electric">{entry.type}</span>
                <span className="font-mono text-xs text-muted">{entry.period}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-ink">{entry.title}</h3>
              <p className="text-xs text-muted mt-0.5">{entry.organization}</p>
              <p className="mt-2.5 text-sm text-ink/85 leading-relaxed max-w-[65ch]">{entry.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-void px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="credentials" className="surface-card rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-electric" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">Certificates &amp; Records</h3>
          </div>
          <span className="font-mono text-xs text-muted">
            Showing {filteredCreds.length} of {CREDENTIALS.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Azure, IBM, Foundry, Cognia, Python..."
              aria-label="Search verified credentials"
              className="w-full rounded-lg border border-white/10 bg-void py-2.5 pl-9 pr-4 text-sm text-ink placeholder:text-muted/60 focus:border-electric"
            />
          </div>

          {CRED_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setCat(f.id);
                setLimit(12);
              }}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition border ${
                cat === f.id
                  ? 'border-electric bg-electric text-void font-semibold'
                  : 'border-white/10 bg-void text-muted hover:text-ink hover:border-white/25'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCreds.map((c) => (
            <a
              key={c.path}
              href={encodeURI(c.path)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-start justify-between gap-3 rounded-lg border border-white/[0.08] bg-void p-3.5 transition hover:border-white/25"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  {c.ext} · {c.folder}
                </span>
                <span className="mt-1 block truncate text-sm font-medium text-ink/90 group-hover:text-electric">
                  {c.title}
                </span>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted/60 group-hover:text-electric" />
            </a>
          ))}
        </div>

        {!query.trim() && remaining > 0 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + 12)}
              className="rounded-lg border border-white/15 bg-void px-5 py-2 text-xs font-semibold text-ink hover:border-electric/50 hover:text-electric transition"
            >
              Load more ({remaining} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
