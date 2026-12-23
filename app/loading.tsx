export default function Loading() {
  return (
    <div
      className="portfolio-shell py-20"
      aria-busy="true"
      aria-label="Loading portfolio content"
    >
      <div className="h-6 w-40 animate-pulse rounded bg-surface-muted" />
      <div className="mt-4 h-12 w-full max-w-xl animate-pulse rounded bg-surface-muted" />
      <div className="mt-6 h-4 w-full max-w-md animate-pulse rounded bg-surface-muted" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="h-40 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="h-40 animate-pulse rounded-2xl bg-surface-muted" />
        <div className="h-40 animate-pulse rounded-2xl bg-surface-muted" />
      </div>
    </div>
  );
}
