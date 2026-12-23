import type { MetadataRoute } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import { getSiteUrl, withBasePath } from '@/lib/utils';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const baseRoutes = ['/', '/resume/', '/privacy/', '/accessibility/'];
  const projectRoutes = PORTFOLIO.projectsSection.projects.map(
    (project) => `/projects/${project.slug}/`,
  );

  return [...baseRoutes, ...projectRoutes].map((route) => ({
    url: `${siteUrl}${withBasePath(route)}`,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : route.startsWith('/projects/') ? 0.8 : 0.5,
  }));
}
