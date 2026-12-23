import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/projects';
import { getSiteUrl, withBasePath } from '@/lib/utils';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = ['/', ...PROJECTS.map((p) => `/projects/${p.slug}/`)];

  return routes.map((route) => ({
    url: `${siteUrl}${withBasePath(route)}`,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : 0.8,
  }));
}
