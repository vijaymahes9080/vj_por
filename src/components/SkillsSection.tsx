import { lazy, Suspense, useMemo, useState } from 'react';
import { Network } from 'lucide-react';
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
    <section id="skills" className="section-shell">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="section-kicker">02 // 3D SKILL UNIVERSE</span>
          <h2 className="section-title">Interactive Technology Constellation</h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition border ${
              activeCategory === 'All'
                ? 'border-electric bg-electric text-void font-bold'
                : 'border-white/10 bg-obsidian text-slate-300 hover:border-electric/40'
            }`}
          >
            All ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveCategory(cat.name)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition border ${
                activeCategory === cat.name
                  ? 'border-electric bg-electric text-void font-bold'
                  : 'border-white/10 bg-obsidian text-slate-300 hover:border-electric/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel relative h-[380px] sm:h-[440px] overflow-hidden rounded-3xl lg:col-span-7">
          <WebGLErrorBoundary
            fallback={
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-400">
                3D Skill Constellation unavailable — select any skill pill on the right to inspect relationships.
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
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[11px] text-slate-400">
            Drag to rotate · Hover or click any 3D node
          </span>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-electric">
                {selectedSkill.category}
              </span>
              <Network className="h-4 w-4 text-violet-300" />
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">{selectedSkill.name}</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{selectedSkill.description}</p>

            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                Connected Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedSkill.relations.map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => {
                      const found = SKILLS.find((s) => s.name.toLowerCase() === rel.toLowerCase());
                      if (found) setSelectedSkill(found);
                    }}
                    className="rounded-lg border border-electric/30 bg-electric/10 px-2.5 py-1 font-mono text-xs text-electric hover:bg-electric/20"
                  >
                    {rel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-subtle rounded-3xl p-5 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
              Accessible Skill Index
            </p>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
              {visibleSkills.map((skill) => {
                const active = selectedSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-xs transition border ${
                      active
                        ? 'border-electric bg-electric/20 text-white'
                        : 'border-white/10 bg-void/60 text-slate-300 hover:border-electric/40'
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
