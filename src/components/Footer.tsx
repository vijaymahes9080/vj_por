import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_ITEMS } from '../data/site';
import LocalTime from './LocalTime';

export default function Footer() {
  return (
    <footer className="border-t border-ink/15 bg-paper text-ink">
      <div className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <a href="#hero" className="inline-flex items-baseline gap-2">
              <span className="font-display text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[-0.03em]">
                {PROFILE.name}
              </span>
              <span className="h-2 w-2 shrink-0 bg-flare" />
            </a>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              AI systems · full-stack engineering · {PROFILE.location}
            </p>
          </div>

          <a
            href="#hero"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center border border-ink/20 transition-colors group-hover:border-flare-deep group-hover:text-flare-deep">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>

        <div className="mt-10 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/75">Navigate</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {NAV_ITEMS.slice(0, 3).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65 transition-colors hover:text-flare-deep"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/75">More</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {NAV_ITEMS.slice(3).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65 transition-colors hover:text-flare-deep"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/75">Elsewhere</p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted transition-colors hover:text-flare-deep"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted transition-colors hover:text-flare-deep"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Vijay Pradhap S"
                className="text-muted transition-colors hover:text-flare-deep"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/75">Local time</p>
            <LocalTime className="mt-3 block font-mono text-[10px] uppercase tracking-[0.1em] text-ink/65" />
            <p className="mt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-muted/75">
              Built with React, TypeScript &amp; intent.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted/75">
          <span>© {new Date().getFullYear()} Vijay Pradhap S. All rights reserved.</span>
          <span>No template. Designed &amp; built from scratch.</span>
        </div>
      </div>
    </footer>
  );
}
