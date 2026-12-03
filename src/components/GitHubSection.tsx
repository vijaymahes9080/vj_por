import { ExternalLink, GitFork, Github, Star } from 'lucide-react';
import { useGitHubProfile } from '../hooks/useGitHubProfile';
import { PROFILE } from '../data/profile';

export default function GitHubSection() {
  const { user, repos, loading, error, fromCache } = useGitHubProfile();

  return (
    <section id="github" className="section-shell">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="section-kicker">05 // OPEN-SOURCE TELEMETRY</span>
          <h2 className="section-title">GitHub Live Integration</h2>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 font-mono text-xs font-semibold text-white hover:border-electric/50"
        >
          <Github className="h-4 w-4 text-electric" />
          @{PROFILE.githubUsername}
          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
        </a>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass-subtle h-36 animate-pulse rounded-2xl p-5" />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {user && (
            <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={user.name || user.login}
                  className="h-12 w-12 rounded-xl border border-electric/40 object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{user.name || user.login}</h3>
                  <p className="font-mono text-xs text-slate-400">
                    {user.public_repos} Public Repositories · {user.followers} Followers
                    {fromCache ? ' · Cached' : ''}
                  </p>
                </div>
              </div>
              {error && (
                <span className="font-mono text-[11px] text-amber-300">
                  Live API fallback active ({error})
                </span>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.slice(0, 6).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-subtle group flex flex-col justify-between rounded-2xl p-5 transition hover:border-electric/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-white group-hover:text-electric break-all">
                      {repo.name}
                    </h4>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-electric" />
                  </div>
                  <p className="mt-2 text-xs text-slate-400 line-clamp-2">
                    {repo.description || 'Public engineering repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-slate-400">
                  <span className="text-electric">{repo.language || 'Code'}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
