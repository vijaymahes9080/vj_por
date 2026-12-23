import { ArrowRight, FileText } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { ButtonLink } from '@/components/ui/Button';
import { HeroWorkflowDiagram } from '@/components/diagrams/HeroWorkflowDiagram';

export function HeroSection() {
  const { hero, identity } = PORTFOLIO;

  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="hero-glow scroll-mt-20 border-b border-line pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="portfolio-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald-soft px-3 py-1.5 text-xs font-medium text-accent-emerald-text">
              <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
              <span>{identity.availabilityLabel}</span>
            </div>

            <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-blue-text">
              {hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.35rem]"
            >
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              {hero.supporting}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={hero.primaryCta.href} variant="primary" size="lg">
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="secondary" size="lg">
                <FileText className="h-4 w-4" aria-hidden="true" />
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 text-left">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">AI × Backend × Web</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Discipline
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">Verified outputs</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Privacy
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">Zero PII exposed</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HeroWorkflowDiagram
              title={hero.workflowTitle}
              caption={hero.workflowCaption}
              nodes={hero.workflowNodes}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
