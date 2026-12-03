import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { useReducedMotion } from './hooks/useReducedMotion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import GitHubSection from './components/GitHubSection';
import ContactSection from './components/ContactSection';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';

const EditorialSilkCanvas = lazy(() => import('./scenes/EditorialSilkCanvas'));

function PortfolioPage() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen bg-void text-ink">
      <WebGLErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <EditorialSilkCanvas reducedMotion={reducedMotion} />
        </Suspense>
      </WebGLErrorBoundary>

      <div className="relative z-10">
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
