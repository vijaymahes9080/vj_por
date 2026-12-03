import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, SkillCategory } from '../data/skills';
import { CORE_STACK } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>(SKILL_CATEGORIES[0].name);
  const activeMeta = SKILL_CATEGORIES.find((category) => category.name === activeCategory) ?? SKILL_CATEGORIES[0];
  const activeSkills = SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="capabilities" className="relative">
      <div className="shell py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="03"
            label="Capabilities"
            title={
              <>
                Depth in AI. <em className="italic text-flare">Range</em> across the stack.
              </>
            }
            description={
              <>
                {SKILLS.length} tools grouped by how I use them, not by how many logos I can fit on a slide.
                Select a discipline to inspect the working set.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-muted">Disciplines / 05</p>
              <div className="mt-4 border-t border-ink/15">
                {SKILL_CATEGORIES.map((category, index) => {
                  const isActive = category.name === activeCategory;
                  const count = SKILLS.filter((skill) => skill.category === category.name).length;
                  return (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() => setActiveCategory(category.name)}
                      aria-pressed={isActive}
                      className={`group flex w-full items-center gap-3 border-b border-ink/15 py-4 text-left transition-colors ${
                        isActive ? 'bg-ink px-4 text-paper' : 'px-0 text-muted hover:px-3 hover:text-ink'
                      }`}
                    >
                      <span
                        className={`font-mono text-[9px] ${isActive ? 'text-flare' : 'text-muted'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`flex-1 font-display text-[1.55rem] leading-none ${
                          isActive ? 'text-paper' : 'text-ink'
                        }`}
                      >
                        {category.name}
                      </span>
                      <span
                        className={`font-mono text-[9px] ${isActive ? 'text-paper/45' : 'text-muted'}`}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          isActive ? 'text-flare' : 'text-muted/50 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 border border-ink/15 p-5">
                <p className="eyebrow text-muted">Daily stack</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {CORE_STACK.join(' · ')}
                </p>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  Selected {String(activeSkills.length).padStart(2, '0')} of {SKILLS.length} tools
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8" aria-live="polite">
            <div className="flex items-center justify-between border-b border-ink/15 pb-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Working set / {activeMeta.name}
              </p>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: activeMeta.color.startsWith('#') ? activeMeta.color : '#e04a1d' }} />
            </div>

            <div className="grid gap-px border-x border-b border-line bg-line sm:grid-cols-2">
              {activeSkills.map((skill, index) => (
                <Reveal key={skill.id} delay={index * 0.03}>
                  <article className="group flex h-full min-h-[210px] flex-col justify-between bg-paper p-6 transition-colors duration-300 hover:bg-ink sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[9px] text-muted transition-colors group-hover:text-paper/35">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                    </div>

                    <div className="mt-8">
                      <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em] transition-colors group-hover:text-paper">
                        {skill.name}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-muted transition-colors group-hover:text-paper/55">
                        {skill.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4 transition-colors group-hover:border-paper/15">
                      {skill.relations.slice(0, 3).map((relation) => (
                        <span
                          key={relation}
                          className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted transition-colors group-hover:text-paper/40"
                        >
                          {relation}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}

              {activeSkills.length % 2 === 1 && (
                <a
                  href="#work"
                  className="hidden min-h-[210px] flex-col justify-between bg-ink p-6 text-paper transition-colors duration-300 hover:bg-graphite sm:flex sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/35">
                      Field note / {String(activeSkills.length + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-flare" />
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em]">
                      Evidence over posture.
                    </h3>
                    <p className="mt-3 max-w-[30ch] text-xs leading-relaxed text-paper/55">
                      A tool only matters when it survives real constraints. See how this working set is
                      applied across the selected systems.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-paper/15 pt-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-paper/35">
                      Open a case file
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-flare" />
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
