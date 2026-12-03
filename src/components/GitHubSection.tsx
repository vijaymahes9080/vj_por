import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useGitHubProfile } from '../hooks/useGitHubProfile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Dart: '#00b4ab',
};

const REPO_DESCRIPTIONS: Record<string, string> = {
  vj_por: 'This portfolio: an editorial React build with a lazy-loaded Three.js case-study core.',
  'RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher':
    'Evidence-first repository intelligence with grounded LinkedIn drafts.',
  'AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply':
    'Transparent job matching with human approval before every application.',
};

function monthYear(value: string) {
  return new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(new Date(value));
}

export default function GitHubSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const { user, repos, loading, error, fromCache } = useGitHubProfile(nearViewport);
  const languageCount = new Set(repos.map((repo) => repo.language).filter(Boolean)).size;

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="github" ref={sectionRef} className="relative">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="05"
            label="Open source"
            title={
              <>
                Public work, <em className="italic text-flare">in public.</em>
              </>
            }
            description={
              <>
                Recent repositories from GitHub, fetched live when this section comes into view. The
                snapshot stays readable if the API is unavailable.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="border border-ink/15 bg-parchment/40 p-6">
              <div className="flex items-center gap-4">
                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    className="h-14 w-14 border border-ink/15 object-cover"
                  />
                ) : (
                  <span className="grid h-14 w-14 place-items-center border border-ink/15 font-display text-2xl">VP</span>
                )}
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">GitHub profile</p>
                  <h3 className="mt-1 font-display text-2xl leading-none">@{PROFILE.githubUsername}</h3>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 border-y border-ink/15 py-4">
                <div>
                  <p className="font-display text-4xl leading-none">{user?.public_repos ?? 208}</p>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Public repositories</p>
                </div>
                <div className="border-l border-ink/15 pl-5">
                  <p className="font-display text-4xl leading-none">
                    {loading ? '—' : String(languageCount).padStart(2, '0')}
                  </p>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    Languages in view
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted">
                AI tooling, full-stack applications, IoT systems, and internship work. Everything public is
                open to inspection.
              </p>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between border border-ink/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  Open GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              {error && (
                <p className="mt-4 font-mono text-[9px] leading-relaxed text-muted">
                  {fromCache ? 'Cached snapshot.' : 'Live API unavailable; showing a verified snapshot.'}
                </p>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="flex items-center justify-between border-b border-ink/15 pb-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Recently updated</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {loading ? 'Loading' : `${repos.length} repos`}
              </span>
            </div>

            {loading ? (
              <div>
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="border-b border-ink/15 py-6">
                    <div className="h-4 w-1/3 animate-pulse bg-line/70" />
                    <div className="mt-3 h-3 w-2/3 animate-pulse bg-line/50" />
                  </div>
                ))}
              </div>
            ) : (
              <div>
                {repos.slice(0, 7).map((repo, index) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-3 border-b border-ink/15 py-5 transition-colors hover:bg-ink hover:px-4 sm:grid-cols-[34px_1fr_auto] sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-[9px] text-muted transition-colors group-hover:text-paper/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-semibold tracking-[-0.01em] transition-colors group-hover:text-paper">
                          {repo.name}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted transition-colors group-hover:text-paper/40">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: LANGUAGE_COLORS[repo.language ?? ''] ?? '#8a8376' }}
                          />
                          {repo.language ?? 'Code'}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-1 text-xs leading-relaxed text-muted transition-colors group-hover:text-paper/50">
                        {repo.description ||
                          REPO_DESCRIPTIONS[repo.name] ||
                          'Public engineering repository on GitHub.'}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 font-mono text-[9px] text-muted transition-colors group-hover:text-paper/45">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="hidden sm:inline">{monthYear(repo.updated_at)}</span>
                      <ArrowUpRight className="h-4 w-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare" />
                    </div>
                  </a>
                ))}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <a
                href="https://github.com/vijaymahes9080?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-muted transition-colors hover:text-ink"
              >
                View all repositories
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
