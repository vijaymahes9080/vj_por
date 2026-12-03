import { HashRouter, Route, Routes } from 'react-router-dom';
import { useReducedMotion } from './hooks/useReducedMotion';
import { CustomCursor, Preloader } from './components/PreloaderAndCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import GitHubSection from './components/GitHubSection';
import ContactSection from './components/ContactSection';

function PortfolioPage() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-void text-slate-100">
      <Preloader reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />
      <Navbar />
      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <AboutSection reducedMotion={reducedMotion} />
        <SkillsSection reducedMotion={reducedMotion} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <TimelineSection reducedMotion={reducedMotion} />
        <GitHubSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<PortfolioPage />} />
      </Routes>
    </HashRouter>
  );
}
