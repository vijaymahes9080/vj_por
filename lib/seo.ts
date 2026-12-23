import type { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import { SKILL_ELEMENTS } from '@/data/skills';
import { getSiteUrl, withBasePath } from '@/lib/utils';

export function buildLabMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const ogUrl = `${siteUrl}${withBasePath('/og-image.svg')}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: PORTFOLIO.brand.seoTitle,
      template: `%s | ${PORTFOLIO.brand.labName}`,
    },
    description: PORTFOLIO.brand.seoDescription,
    applicationName: PORTFOLIO.brand.labName,
    authors: [{ name: PORTFOLIO.brand.ownerName }],
    robots: { index: true, follow: true },
    icons: { icon: [{ url: withBasePath('/icon.svg'), type: 'image/svg+xml' }] },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteUrl}${withBasePath('/')}`,
      siteName: PORTFOLIO.brand.labName,
      title: PORTFOLIO.brand.seoTitle,
      description: PORTFOLIO.brand.seoDescription,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `${PORTFOLIO.brand.labName} — ${PORTFOLIO.hero.headlineLines.join(' ')}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: PORTFOLIO.brand.seoTitle,
      description: PORTFOLIO.brand.seoDescription,
      images: [ogUrl],
    },
  };
}

export function buildLabJsonLd(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: PORTFOLIO.brand.seoTitle,
    description: PORTFOLIO.brand.seoDescription,
    url: `${siteUrl}${withBasePath('/')}`,
    mainEntity: {
      '@type': 'Person',
      name: PORTFOLIO.brand.ownerName,
      jobTitle: PORTFOLIO.brand.title,
      description: PORTFOLIO.hero.supporting,
      knowsAbout: SKILL_ELEMENTS.filter((s) => s.enabled).map((s) => s.name),
    },
  };
}
