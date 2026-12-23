'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO } from '@/data/portfolio';
import type { ProjectFilterTag } from '@/lib/types';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectFilterBar } from '@/components/projects/ProjectFilterBar';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAnnounce } from '@/components/ui/LiveRegion';
import { trackEvent } from '@/lib/analytics';

export function ProjectsSection() {
  const { projectsSection, flags } = PORTFOLIO;
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTag>('All');
  const announce = useAnnounce();

  const counts = useMemo(() => {
    const map = {} as Record<ProjectFilterTag, number>;
    for (const tag of projectsSection.filters) {
      map[tag] =
        tag === 'All'
          ? projectsSection.projects.length
          : projectsSection.projects.filter((project) => project.filterTags.includes(tag)).length;
    }
    return map;
  }, [projectsSection.filters, projectsSection.projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsSection.projects;
    return projectsSection.projects.filter((project) => project.filterTags.includes(activeFilter));
  }, [activeFilter, projectsSection.projects]);

  const featured = filteredProjects.filter((project) => project.featured);
  const secondary = filteredProjects.filter((project) => !project.featured);

  function handleFilterChange(filter: ProjectFilterTag) {
    setActiveFilter(filter);
    trackEvent('project_filter', { filter });
    const count = counts[filter];
    announce(`Showing ${count} ${count === 1 ? 'project' : 'projects'} for ${filter}.`);
  }

  return (
    <SectionWrapper id="projects" labelledBy="projects-heading" tone="surface">
      <SectionHeader
        id="projects-heading"
        label="Selected systems"
        title={projectsSection.title}
        subtitle={projectsSection.subtitle}
      />

      {flags.showSampleBanner ? (
        <div className="mt-6 rounded-xl border border-accent-violet/25 bg-accent-violet-soft/60 px-4 py-3 text-xs leading-relaxed text-ink-secondary">
          <strong className="font-semibold text-accent-violet-text">Privacy-safe sample records:</strong>{' '}
          Case studies below are anonymized architectural adaptations ready for replacement with verified repository links and benchmark results inside{' '}
          <code className="font-mono text-ink">data/portfolio.ts</code>. Unverified results display{' '}
          <code className="font-mono text-ink">{projectsSection.evaluationFallback}</code>.
        </div>
      ) : null}

      <div className="mt-8">
        <ProjectFilterBar
          filters={projectsSection.filters}
          activeFilter={activeFilter}
          counts={counts}
          onChange={handleFilterChange}
        />
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState
          className="mt-8"
          title="No projects match this filter yet"
          description="Select another capability filter or add a project entry in data/portfolio.ts."
        />
      ) : (
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0.72, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 space-y-8"
        >
          {featured.length > 0 ? (
            <div className="space-y-6">
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} featuredLayout />
              ))}
            </div>
          ) : null}

          {secondary.length > 0 ? (
            <div className="pt-2">
              <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
                Additional architectures &amp; concept explorations
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {secondary.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}
        </motion.div>
      )}
    </SectionWrapper>
  );
}
