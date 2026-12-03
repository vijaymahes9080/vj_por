import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TechMarquee from './components/TechMarquee';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import TimelineSection from './components/TimelineSection';
import GitHubSection from './components/GitHubSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <a href="#work" className="skip-link">
        Skip to selected work
      </a>
      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TechMarquee />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
        <GitHubSection />
        <ContactSection />
      </main>

      <Footer />
      <div className="noise-overlay" aria-hidden="true" />
    </div>
  );
}
