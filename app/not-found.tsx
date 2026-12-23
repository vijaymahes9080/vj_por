import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="portfolio-shell flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-blue-text">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
        The requested route does not exist or may have moved. Return to the main portfolio overview or browse the documented case studies.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonClasses('primary', 'md')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to overview
        </Link>
        <Link href="/#projects" className={buttonClasses('secondary', 'md')}>
          Browse projects
        </Link>
      </div>
    </section>
  );
}
