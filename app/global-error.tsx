'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '4rem 1.5rem', background: '#f8f9fc', color: '#0f172a' }}>
        <main style={{ maxWidth: '40rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Application Error</h1>
          <p style={{ marginTop: '0.75rem', color: '#475569', lineHeight: 1.6 }}>
            A fatal rendering issue occurred. Reload or retry to restore the portfolio.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '1.5rem',
              background: '#2563eb',
              color: '#ffffff',
              border: 0,
              borderRadius: '0.5rem',
              padding: '0.625rem 1.25rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Reload view
          </button>
        </main>
      </body>
    </html>
  );
}
