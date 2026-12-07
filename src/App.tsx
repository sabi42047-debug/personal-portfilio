import { useCallback, useRef, useState } from 'react';
import AboutCapabilitiesSection from './components/AboutCapabilitiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectLightbox from './components/ProjectLightbox';
import WorkSection from './components/WorkSection';
import { PROJECTS, ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [suggestedSubject, setSuggestedSubject] = useState<string | null>(null);
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  }, []);

  const handleNavigateLightbox = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIndex = PROJECTS.findIndex((item) => item.id === selectedProject.id);
      if (currentIndex === -1) return;

      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % PROJECTS.length
          : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;

      setSelectedProject(PROJECTS[nextIndex]);
    },
    [selectedProject],
  );

  const handleInquireSimilar = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(null);
      setSuggestedSubject(project.title);
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleClearSuggestedSubject = useCallback(() => {
    setSuggestedSubject(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar onContactClick={scrollToContact} />

      <main>
        <HeroSection onContactClick={scrollToContact} />
        <WorkSection onSelectProject={setSelectedProject} />
        <AboutCapabilitiesSection />
        <ContactSection
          nameInputRef={contactNameRef}
          suggestedSubject={suggestedSubject}
          onClearSuggestedSubject={handleClearSuggestedSubject}
        />
      </main>

      <Footer />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateLightbox}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
