import { PORTFOLIO } from '@/data/portfolio';

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function getBasePath(): string {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim();
  if (!raw || raw === '/') return '';
  return `/${raw.replace(/^\/+|\/+$/g, '')}`;
}

export function withBasePath(path: string): string {
  const base = getBasePath();
  const norm = path.startsWith('/') ? path : `/${path}`;
  return `${base}${norm}`;
}

export function safeExternalUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatVerifiedResult(value: string | undefined): {
  text: string;
  verified: boolean;
} {
  const trimmed = value?.trim();
  if (!trimmed) {
    return { text: 'Evaluation in progress', verified: false };
  }
  return { text: trimmed, verified: true };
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
      // ignore invalid env
    }
  }
  return PORTFOLIO.brand.defaultSiteUrl.replace(/\/+$/, '');
}
