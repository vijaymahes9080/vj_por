import { PORTFOLIO } from '@/data/portfolio';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function getBasePath(): string {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim();
  if (!raw || raw === '/') return '';
  return `/${raw.replace(/^\/+|\/+$/g, '')}`;
}

export function withBasePath(path: string): string {
  const base = getBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function safeExternalUrl(url: string | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatMeasuredResult(value: string | undefined): {
  text: string;
  isVerified: boolean;
} {
  const trimmed = value?.trim();
  if (!trimmed) {
    return {
      text: PORTFOLIO.projectsSection.evaluationFallback,
      isVerified: false,
    };
  }
  return {
    text: trimmed,
    isVerified: true,
  };
}

export function getSiteUrl(): string {
  const envUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim();
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString().replace(/\/+$/, '');
      }
    } catch {
      // Fallback to default configured placeholder domain
    }
  }
  return PORTFOLIO.identity.defaultSiteUrl.replace(/\/+$/, '');
}
