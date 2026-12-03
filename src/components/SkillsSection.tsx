import { lazy, Suspense, useMemo, useState } from 'react';
import { SKILL_CATEGORIES, SKILLS, SkillCategory, SkillNode } from '../data/skills';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const SkillUniverseCanvas = lazy(() => import('../scenes/SkillUniverseCanvas'));

export default function SkillsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS[0]);

  const visibleSkills = useMemo(
    () => (activeCategory === 'All' ? SKILLS : SKILLS.filter((s) => s.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section id="skills" className="section-shell border-b border-white/[0.07]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="section-title">Skills &amp; Stack</h2>
          <p className="mt-2 text-sm text-muted">
            Select a category or click any node in the graph to inspect how tools connect across projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition border ${
              activeCategory === 'All'
                ? 'border-electric bg-electric text-void font-semibold'
                : 'border-white/10 bg-obsidian text-muted hover:text-ink hover:border-white/25'
            }`}
          >
            All ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveCategory(cat.name)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition border ${
                activeCategory === cat.name
                  ? 'border-electric bg-electric text-void font-semibold'
                  : 'border-white/10 bg-obsidian text-muted hover:text-ink hover:border-white/25'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card relative h-[380px] sm:h-[440px] overflow-hidden rounded-xl lg:col-span-7">
          <WebGLErrorBoundary
            fallback={
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
                3D view unavailable — choose any skill on the right to inspect its connections.
              </div>
            }
          >
            <Suspense fallback={null}>
              <SkillUniverseCanvas
                activeCategory={activeCategory}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </WebGLErrorBoundary>
          <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-muted/80">
            Drag to orbit · Click a node to inspect
          </span>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="surface-card rounded-xl p-6">
            <span className="font-mono text-xs text-electric">{selectedSkill.category}</span>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">{selectedSkill.name}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{selectedSkill.description}</p>

            <div className="mt-5 pt-4 border-t border-white/[0.08]">
              <p className="text-xs font-medium text-muted mb-2.5">Often paired with</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.relations.map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => {
                      const found = SKILLS.find((s) => s.name.toLowerCase() === rel.toLowerCase());
                      if (found) setSelectedSkill(found);
                    }}
                    className="rounded-md border border-white/10 bg-void px-2.5 py-1 font-mono text-xs text-ink/90 transition hover:border-electric/50 hover:text-electric"
                  >
                    {rel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-subtle rounded-xl p-5 flex-1">
            <p className="text-xs font-medium text-muted mb-3">All in {activeCategory}</p>
            <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
              {visibleSkills.map((skill) => {
                const active = selectedSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`rounded-md px-2.5 py-1 font-mono text-xs transition border ${
                      active
                        ? 'border-electric bg-electric/15 text-electric'
                        : 'border-white/[0.08] bg-void text-muted hover:text-ink hover:border-white/20'
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
