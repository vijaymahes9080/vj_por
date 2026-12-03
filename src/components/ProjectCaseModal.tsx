import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import CaseArt from './CaseArt';

interface ProjectCaseModalProps {
  project: ProjectItem;
  index: number;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectCaseModal({ project, index, onClose }: ProjectCaseModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const focusable = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []).filter(
        (element) => element.offsetParent !== null
      );

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[110] overflow-y-auto bg-paper motion-safe:animate-[sheetIn_0.4s_cubic-bezier(0.22,1,0.36,1)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-file-title"
    >
      <div className="sticky top-0 z-20 border-b border-ink/15 bg-paper/90 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="text-flare-deep">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-7 bg-ink/20" />
            <span>Case file / {project.category}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-ink/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            Close
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="shell pb-20 pt-10 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="text-flare-deep">{project.category}</span>
              <span>/</span>
              <span>{project.year}</span>
              <span>/</span>
              <span>Built by Vijay Pradhap S.</span>
            </div>

            <h2
              id="case-file-title"
              className="display-title mt-4 text-[clamp(3rem,7vw,6.8rem)] leading-[0.88] tracking-[-0.04em]"
            >
              {project.title}
            </h2>
            <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-muted">
              {project.subtitle}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl">{project.tagline}</p>

            <div className="mt-12 grid gap-8 border-t border-ink/15 pt-7 sm:grid-cols-2">
              <section>
                <h3 className="eyebrow text-flare-deep">01 / The problem</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{project.problem}</p>
              </section>
              <section>
                <h3 className="eyebrow text-flare-deep">02 / The approach</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{project.solution}</p>
              </section>
            </div>

            <section className="mt-10 border-t border-ink/15 pt-7">
              <h3 className="eyebrow text-flare-deep">03 / Architecture</h3>
              <p className="mt-4 border border-ink/15 bg-parchment/60 p-4 font-mono text-[11px] leading-relaxed text-ink/75 sm:p-5">
                {project.architecture}
              </p>
              <CaseArt project={project} index={index} variant="plate" className="mt-5 aspect-[16/9] w-full" />
              <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                Architecture plate — drawn from project documentation, not a screenshot.
              </p>
            </section>

            {project.media && project.media.length > 0 ? (
              <section className="mt-10 border-t border-ink/15 pt-7">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h3 className="eyebrow text-flare-deep">04 / Project media</h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {String(project.media.length).padStart(2, '0')} assets
                  </span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.media.map((media, mediaIndex) => (
                    <figure key={media.src} className="group border border-ink/15 bg-parchment/40">
                      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                        <img
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                        <span className="absolute left-2.5 top-2.5 border border-paper/25 bg-ink/75 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/75">
                          {String(mediaIndex + 1).padStart(2, '0')} / {media.kind}
                        </span>
                      </div>
                      <figcaption className="border-t border-ink/15 px-3 py-2.5 text-[11px] leading-relaxed text-ink/65">
                        {media.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="mt-10 border-t border-ink/15 pt-7">
              <h3 className="eyebrow text-flare-deep">
                {project.media && project.media.length > 0 ? '05' : '04'} / What it does
              </h3>
              <ol className="mt-4 divide-y divide-ink/10">
                {project.features.map((feature, featureIndex) => (
                  <li key={feature} className="grid grid-cols-[36px_1fr] gap-3 py-3.5 text-sm">
                    <span className="font-mono text-[10px] text-muted">
                      {String(featureIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed text-ink/80">{feature}</span>
                  </li>
                ))}
              </ol>
            </section>

            <div className="mt-10 flex flex-wrap gap-3 border-t border-ink/15 pt-7">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Github className="h-4 w-4" />
                  View repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Live deployment
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <CaseArt project={project} index={index} className="aspect-[16/10] w-full" />
            <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
              {project.cover ? `Cover asset / ${project.cover.kind}` : 'Cover plate / architecture diagram'}
            </p>

            <div className="mt-5 border border-ink/15 p-5">
              <p className="eyebrow text-muted">Stack</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-ink/15 bg-paper px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ink/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="eyebrow mt-7 text-muted">Evidence</p>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted">
                {project.verifiedNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
