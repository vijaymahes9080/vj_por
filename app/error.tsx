'use client';

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log strictly non-PII diagnostic message in development only.
    if (process.env.NODE_ENV === 'development') {
      console.error('Route error boundary triggered:', error.message);
    }
  }, [error]);

  return (
    <section className="portfolio-shell flex min-h-[55vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-danger">
        Unexpected error
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-ink">
        Something went wrong while rendering this view
      </h1>
      <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
        You can retry loading this section without losing your theme preference or navigation state.
      </p>
      <Button variant="primary" size="md" className="mt-6" onClick={reset}>
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </Button>
    </section>
  );
}
