import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PRINCIPLES } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-ink/10 bg-parchment">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_6%,rgba(224,74,29,0.1),transparent_55%)]"
      />
      <div className="shell relative py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            label="Manifesto"
            title={
              <>
                I care about the gap between what a model says and what the system can{' '}
                <em className="italic text-flare">prove.</em>
              </>
            }
            description={
              <>
                A portfolio should show how someone thinks, not just what they know. These are the rules I
                build by.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="max-w-[62ch] space-y-5 text-[15px] leading-relaxed text-ink/75 sm:text-base">
              <p>{PROFILE.about.intro}</p>
              <p>{PROFILE.about.philosophy}</p>
              <p>{PROFILE.about.approach}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="link-line text-ink transition-colors hover:text-flare-deep"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-muted transition-colors hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-muted transition-colors hover:text-ink"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-ink/20 bg-paper/55">
              <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4 font-mono text-[9px] uppercase tracking-[0.17em] text-muted">
                <span>Current focus</span>
                <span className="inline-flex items-center gap-2 text-flare-deep">
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-flare" />
                  Active
                </span>
              </div>

              <ul className="divide-y divide-ink/10 px-5">
                {PROFILE.about.interests.map((interest, index) => (
                  <li key={interest} className="flex gap-4 py-4 text-sm leading-relaxed text-ink/75">
                    <span className="font-mono text-[9px] text-muted/70">{String(index + 1).padStart(2, '0')}</span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-ink/15 p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-muted">Availability</p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{PROFILE.about.objective}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-flare-deep transition-colors hover:text-ink"
                >
                  Start a conversation
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-ink/15 md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <Reveal key={principle.index} delay={index * 0.06}>
              <article className="border-b border-ink/15 py-7 md:border-b-0 md:border-r md:px-7 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <span className="font-mono text-[10px] text-flare-deep">{principle.index}</span>
                <h3 className="mt-3 font-display text-2xl leading-tight">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{principle.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
