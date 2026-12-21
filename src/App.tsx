import React, { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Lightbox, LightboxSlide } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { PhotographyGallery } from './components/PhotographyGallery';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ReelsSection } from './components/ReelsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsAndProcess } from './components/SkillsAndProcess';
import { ProjectItem, PROJECTS } from './data/portfolioData';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Graphic Design');

  // Support deep linking via URL hash (#project/scholars-point)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        const match = PROJECTS.find((p) => p.id === id);
        if (match) {
          setActiveProject(match);
          return;
        }
      }
      if (!hash.startsWith('#project/')) {
        setActiveProject(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    window.history.pushState(null, '', `#project/${project.id}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleOpenLightbox = useCallback((slides: LightboxSlide[], startIndex: number) => {
    setLightboxSlides(slides);
    setLightboxIndex(startIndex);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHireWithType = useCallback(
    (projectType: string) => {
      setSelectedProjectType(projectType);
      window.setTimeout(() => {
        scrollToSection('contact');
      }, 60);
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar onHireClick={() => handleHireWithType('Other Creative Project')} />

      <main>
        <Hero
          onExploreWork={() => scrollToSection('projects')}
          onHireClick={() => handleHireWithType('Other Creative Project')}
        />

        <AboutSection />

        <ProjectsSection onOpenProject={handleOpenProject} />

        <PhotographyGallery onOpenLightbox={handleOpenLightbox} />

        <ReelsSection />

        <ServicesSection onDiscussProject={handleHireWithType} />

        <SkillsAndProcess />

        <OpportunitiesSection
          onHireClick={() => handleHireWithType('Full-Time / Job Opportunity')}
          onJobContactClick={() => handleHireWithType('Full-Time / Job Opportunity')}
          onViewPortfolio={() => scrollToSection('projects')}
        />

        <ContactSection
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer />

      <BackToTop />

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
        onOpenLightbox={handleOpenLightbox}
        onContactForSimilar={handleHireWithType}
      />

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
