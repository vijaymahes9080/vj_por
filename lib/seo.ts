import type { Metadata } from 'next';
import { PORTFOLIO } from '@/data/portfolio';
import { getSiteUrl, withBasePath } from '@/lib/utils';

export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const ogImageUrl = `${siteUrl}${withBasePath('/og-image.svg')}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: PORTFOLIO.identity.seoTitle,
      template: `%s | ${PORTFOLIO.identity.roleTitle}`,
    },
    description: PORTFOLIO.identity.seoDescription,
    applicationName: PORTFOLIO.identity.roleTitle,
    authors: [{ name: PORTFOLIO.identity.roleTitle }],
    creator: PORTFOLIO.identity.roleTitle,
    publisher: PORTFOLIO.identity.roleTitle,
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: [{ url: withBasePath('/icon.svg'), type: 'image/svg+xml' }],
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${siteUrl}${withBasePath('/')}`,
      siteName: PORTFOLIO.identity.roleTitle,
      title: PORTFOLIO.identity.seoTitle,
      description: PORTFOLIO.identity.seoDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${PORTFOLIO.identity.roleTitle} — ${PORTFOLIO.hero.headline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: PORTFOLIO.identity.seoTitle,
      description: PORTFOLIO.identity.seoDescription,
      images: [ogImageUrl],
    },
  };
}

export function buildProfileJsonLd(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: PORTFOLIO.identity.seoTitle,
    description: PORTFOLIO.identity.seoDescription,
    url: `${siteUrl}${withBasePath('/')}`,
    mainEntity: {
      '@type': 'Person',
      name: PORTFOLIO.identity.roleTitle,
      jobTitle: PORTFOLIO.identity.roleTitle,
      description: PORTFOLIO.hero.supporting,
      knowsAbout: PORTFOLIO.expertiseSection.categories.flatMap((category) =>
        category.items.filter((item) => item.enabled).map((item) => item.name),
      ),
    },
  };
}
