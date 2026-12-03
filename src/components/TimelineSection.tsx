import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Search } from 'lucide-react';
import { TIMELINE } from '../data/timeline';
import { CREDENTIALS } from '../data/credentials';

const CRED_FILTERS = [
  { id: 'all', label: 'All (182)' },
  { id: 'Internship', label: 'Internships (32)' },
  { id: 'online course', label: 'Courses (140)' },
  { id: 'Extra', label: 'Events & Extra (10)' },
] as const;

export default function TimelineSection({ reducedMotion }: { reducedMotion: boolean }) {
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
    <section id="timeline" className="section-shell space-y-16">
      <div>
        <span className="section-kicker">04 // TIMELINE &amp; ACHIEVEMENTS</span>
        <h2 className="section-title">Education, Internships &amp; Verified Vault</h2>

        <div className="relative mt-10 space-y-6 border-l border-electric/25 pl-6 sm:pl-8">
          {TIMELINE.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-subtle relative rounded-2xl p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-6 h-3 w-3 rounded-full border-2 border-electric bg-void shadow-[0_0_10px_#38bdf8]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-electric">{entry.type}</span>
                <span className="font-mono text-xs text-slate-400">{entry.period}</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">{entry.title}</h3>
              <p className="font-mono text-xs text-violet-300 mt-0.5">{entry.organization}</p>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{entry.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-void/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div id="credentials" className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-electric" />
            <h3 className="font-display text-2xl font-bold text-white">Verified Credential Vault</h3>
          </div>
          <span className="font-mono text-xs text-electric">
            {filteredCreds.length} / {CREDENTIALS.length} CREDENTIALS
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Azure, IBM, Foundry, Cognia, Python..."
              aria-label="Search verified credentials"
              className="w-full rounded-xl border border-white/10 bg-void/80 py-2.5 pl-9 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-electric"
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
              className={`rounded-full px-3.5 py-2 font-mono text-xs transition border ${
                cat === f.id
                  ? 'border-electric bg-electric text-void font-bold'
                  : 'border-white/10 bg-void/70 text-slate-300 hover:border-electric/40'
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
              className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-void/60 p-3.5 transition hover:border-electric/50 hover:bg-obsidian"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-violet-300">
                  {c.ext} · {c.folder}
                </span>
                <span className="mt-1 block truncate text-sm font-medium text-slate-200 group-hover:text-white">
                  {c.title}
                </span>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-electric" />
            </a>
          ))}
        </div>

        {!query.trim() && remaining > 0 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + 12)}
              className="rounded-xl border border-electric/40 bg-electric/10 px-5 py-2.5 font-mono text-xs font-semibold text-electric hover:bg-electric hover:text-void transition"
            >
              Load More ({remaining} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
