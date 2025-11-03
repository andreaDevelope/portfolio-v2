import { useState } from 'react';
import { MatrixRain } from './components/MatrixRain';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectsFooter } from './components/ProjectsFooter';
import { AboutPage } from './components/AboutPage';
import { SkillsPage } from './components/SkillsPage';
import { ContactPage } from './components/ContactPage';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'projects' | 'about' | 'skills' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateToHome = () => setCurrentPage('home');

  // Render different pages based on current page
  if (currentPage === 'projects') {
    return (
      <>
        <div className="relative min-h-screen" style={{ background: '#0a0e27' }}>
          <MatrixRain />
          <div className="relative z-10">
            <ProjectsPage onBackToHome={navigateToHome} />
            <ProjectsFooter />
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  if (currentPage === 'about') {
    return (
      <>
        <div className="relative min-h-screen" style={{ background: '#0a0e27' }}>
          <MatrixRain />
          <div className="relative z-10">
            <AboutPage onBackToHome={navigateToHome} />
            <ProjectsFooter />
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  if (currentPage === 'skills') {
    return (
      <>
        <div className="relative min-h-screen" style={{ background: '#0a0e27' }}>
          <MatrixRain />
          <div className="relative z-10">
            <SkillsPage onBackToHome={navigateToHome} />
            <ProjectsFooter />
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  if (currentPage === 'contact') {
    return (
      <>
        <div className="relative min-h-screen" style={{ background: '#0a0e27' }}>
          <MatrixRain />
          <div className="relative z-10">
            <ContactPage onBackToHome={navigateToHome} />
            <ProjectsFooter />
          </div>
        </div>
        <Toaster />
      </>
    );
  }

  // Home page
  return (
    <>
      <div className="relative min-h-screen" style={{ background: '#0a0e27' }}>
        <MatrixRain />
        <main className="relative z-10">
          <Hero onViewProjects={() => setCurrentPage('projects')} />
          <Skills onViewMore={() => setCurrentPage('skills')} />
          <Projects onViewProjects={() => setCurrentPage('projects')} />
          <About onViewMore={() => setCurrentPage('about')} />
        </main>
        <Footer onNavigate={setCurrentPage} />
      </div>
      <Toaster />
    </>
  );
}
