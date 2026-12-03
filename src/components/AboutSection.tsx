import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function AboutSection({ reducedMotion: _reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="about" className="section-shell border-b border-white/[0.07]">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="surface-card overflow-hidden rounded-xl p-4">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-void">
              <img
                src={PROFILE.photoUrl}
                alt={`${PROFILE.name} portrait`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.08]">
              <p className="font-display text-lg font-bold text-ink">{PROFILE.name}</p>
              <p className="mt-0.5 text-xs text-muted">{PROFILE.educationShort}</p>

              <div className="mt-3 flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Vijay Pradhap S"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-muted transition hover:border-electric/50 hover:text-electric"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-muted transition hover:border-electric/50 hover:text-electric"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-muted transition hover:border-electric/50 hover:text-electric"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <h2 className="section-title">About</h2>

          <div className="space-y-4 max-w-[65ch] text-base text-ink/90 leading-relaxed">
            <p>{PROFILE.about.intro}</p>
            <p className="text-muted">{PROFILE.about.philosophy}</p>
            <p className="text-muted">{PROFILE.about.approach}</p>
          </div>

          <div className="grid gap-8 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-electric mb-3">
                Current Focus
              </h3>
              <ul className="space-y-2 text-sm text-muted">
                {PROFILE.about.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-electric mb-3">
                Availability
              </h3>
              <p className="text-sm text-muted leading-relaxed">{PROFILE.about.objective}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
