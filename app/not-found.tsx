import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="lab-shell flex min-h-[75vh] flex-col items-start justify-center pt-20">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
        ERR // 404
      </p>
      <h1 className="mt-3 text-4xl font-bold uppercase tracking-[-0.03em] text-alabaster sm:text-6xl">
        Zone not found
      </h1>
      <p className="mt-4 max-w-[50ch] text-base text-muted">
        The requested laboratory route does not exist. Return to the main console or browse active systems.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-void hover:bg-[#d8ff66]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Lab
        </Link>
        <Link
          href="/#projects"
          prefetch={false}
          className="inline-flex min-h-[44px] items-center rounded-lg border border-line-strong bg-carbon px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-alabaster hover:border-cyan"
        >
          Explore Systems
        </Link>
      </div>
    </section>
  );
}
