import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import { CaseStudyView } from '@/components/projects/CaseStudyView';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return PORTFOLIO.projectsSection.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO.projectsSection.projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }
  return {
    title: project.title,
    description: project.oneLineOutcome,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = PORTFOLIO.projectsSection.projects;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index]!;
  const nextProject = projects[(index + 1) % projects.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
