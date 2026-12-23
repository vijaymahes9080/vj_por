import { PORTFOLIO } from '@/data/portfolio';
import { Hero } from '@/components/sections/Hero';
import { IdentityCard } from '@/components/sections/IdentityCard';
import { SkillElements } from '@/components/sections/SkillElements';
import { Projects } from '@/components/sections/Projects';
import { GitHubArchive } from '@/components/sections/GitHubArchive';
import { AILab } from '@/components/sections/AILab';
import { EngineeringPipeline } from '@/components/sections/EngineeringPipeline';
import { KineticTransition } from '@/components/sections/KineticTransition';
import { CredentialsVault } from '@/components/sections/CredentialsVault';
import { Journey } from '@/components/sections/Journey';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  const { sections } = PORTFOLIO;

  return (
    <>
      {sections.hero ? <Hero /> : null}
      {sections.identityCard ? <IdentityCard /> : null}
      {sections.capabilities ? <SkillElements /> : null}
      {sections.projects ? <Projects /> : null}
      {sections.githubArchive ? <GitHubArchive /> : null}
      {sections.aiLab ? <AILab /> : null}
      {sections.pipeline ? <EngineeringPipeline /> : null}
      {sections.kinetic ? <KineticTransition /> : null}
      {sections.credentials ? <CredentialsVault /> : null}
      {sections.journey ? <Journey /> : null}
      {sections.contact ? <Contact /> : null}
    </>
  );
}
