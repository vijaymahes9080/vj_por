import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description: 'WCAG 2.1/2.2 AA accessibility design practices, keyboard support, and motion preferences.',
};

export default function AccessibilityPage() {
  return (
    <article className="portfolio-shell max-w-3xl py-12 sm:py-16 lg:py-20">
      <Link
        href="/"
        className="mb-8 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to overview
      </Link>

      <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
        Accessibility Statement
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-secondary">
        {PORTFOLIO.legal.accessibilitySummary}
      </p>

      <div className="mt-10 space-y-6">
        {PORTFOLIO.legal.accessibilityPoints.map((point) => (
          <section key={point.title} className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-semibold text-ink">{point.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{point.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
