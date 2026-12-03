import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  fromCache: boolean;
}

const CACHE_KEY = 'maji_gh_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const FALLBACK_USER: GitHubUser = {
  login: PROFILE.githubUsername,
  name: PROFILE.name,
  avatar_url: PROFILE.photoUrl,
  html_url: PROFILE.githubUrl,
  public_repos: 208,
  followers: 1,
  following: 0,
  bio: null,
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'IOT_application',
    description: 'ORBIT-X (AGRILINKSAT): Autonomous Satellite & Agricultural IoT Monitoring + AI Anomaly Service.',
    html_url: 'https://github.com/vijaymahes9080/IOT_application',
    homepage: 'https://vijaymahes9080.github.io/IOT_application/',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
    description: 'Evidence-first GitHub repository intelligence with grounded LinkedIn drafts.',
    html_url: 'https://github.com/vijaymahes9080/RepoVision-AI-GitHub-Repository-to-LinkedIn-Auto-Publisher',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
    description: 'Open-source, evidence-first career workspace with transparent match scoring and human-approved applications.',
    html_url: 'https://github.com/vijaymahes9080/AI-Job-Hunter-Intelligent-Job-Matching-Auto-Apply',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'AgentOps-Observatory',
    description: 'Agent operations and observability tooling.',
    html_url: 'https://github.com/vijaymahes9080/AgentOps-Observatory',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'AI-CyberShield',
    description: 'AI-assisted cybersecurity exploration.',
    html_url: 'https://github.com/vijaymahes9080/AI-CyberShield',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 6,
    name: 'MCP-Sentinel-Mesh',
    description: 'Model Context Protocol security and orchestration mesh.',
    html_url: 'https://github.com/vijaymahes9080/MCP-Sentinel-Mesh',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-01-01T00:00:00Z',
  },
];

export function useGitHubProfile(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    user: null,
    repos: [],
    loading: true,
    error: null,
    fromCache: false,
  });

  useEffect(() => {
    let cancelled = false;

    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as { ts: number; user: GitHubUser; repos: GitHubRepo[] };
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          setState({ user: parsed.user, repos: parsed.repos, loading: false, error: null, fromCache: true });
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    async function load() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=9`),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error(`GitHub API returned ${uRes.status}`);
        const user = (await uRes.json()) as GitHubUser;
        const repos = (await rRes.json()) as GitHubRepo[];
        if (cancelled) return;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
        } catch {
          // Ignore quota errors
        }
        setState({ user, repos, loading: false, error: null, fromCache: false });
      } catch (err) {
        if (cancelled) return;
        setState({
          user: FALLBACK_USER,
          repos: FALLBACK_REPOS,
          loading: false,
          error: err instanceof Error ? err.message : 'Unable to reach GitHub API; showing verified snapshot.',
          fromCache: false,
        });
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
