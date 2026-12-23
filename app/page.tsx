import { HeroSection } from '@/components/sections/HeroSection';
import { ValueSection } from '@/components/sections/ValueSection';
import { ExpertiseSection } from '@/components/sections/ExpertiseSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AILabSection } from '@/components/sections/AILabSection';
import { SoftwareEngineeringSection } from '@/components/sections/SoftwareEngineeringSection';
import { SystemDesignSection } from '@/components/sections/SystemDesignSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProblemSolvingSection } from '@/components/sections/ProblemSolvingSection';
import { CodeQualitySection } from '@/components/sections/CodeQualitySection';
import { ActivitySection } from '@/components/sections/ActivitySection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueSection />
      <ExpertiseSection />
      <ProjectsSection />
      <AILabSection />
      <SoftwareEngineeringSection />
      <SystemDesignSection />
      <ExperienceSection />
      <ProblemSolvingSection />
      <CodeQualitySection />
      <ActivitySection />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
