import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TIMELINE } from '../data/timeline';
import CredentialsVault from './CredentialsVault';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function TimelineSection() {
  return (
    <section id="trajectory">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="04"
            label="Trajectory"
            title={
              <>
                A record of <em className="italic text-flare">doing the work.</em>
              </>
            }
            description={
              <>
                Education, structured internships, and competition work. The short version is in the CV;
                the evidence is in the archive below.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-muted">Timeline / 05 entries</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Five records across postgraduate study, 32 internship tracks, and national-level
                competition work.
              </p>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-ink/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-9">
            <div className="border-t border-ink/15">
              {TIMELINE.map((entry, index) => (
                <Reveal key={entry.id} delay={index * 0.04}>
                  <article className="group grid gap-4 border-b border-ink/15 py-7 transition-colors hover:bg-parchment/50 sm:grid-cols-[150px_1fr] sm:gap-8 lg:grid-cols-[190px_1fr]">
                    <div className="flex items-baseline justify-between gap-2 sm:block">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-flare-deep">
                        {entry.type}
                      </span>
                      <p className="font-mono text-[10px] text-muted sm:mt-2">{entry.period}</p>
                    </div>

                    <div>
                      <h3 className="display-title text-[1.8rem] leading-[1.02] sm:text-[2.2rem]">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        {entry.organization}
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                        {entry.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-ink/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Verified records / 2024—2026
              </p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-muted transition-colors hover:text-ink"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <CredentialsVault />
    </section>
  );
}
