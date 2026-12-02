/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { KnowledgeMapSection } from './components/KnowledgeMapSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WritingSection } from './components/WritingSection';
import { JourneySection } from './components/JourneySection';
import { ProblemSolvingSection } from './components/ProblemSolvingSection';
import { AiEraSection } from './components/AiEraSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F4F5]">
      <Navbar onNavigateSection={scrollToSection} />

      <main>
        <HeroSection
          onViewProjects={() => scrollToSection('projects')}
          onExploreThinking={() => scrollToSection('philosophy')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <PhilosophySection />
        <KnowledgeMapSection />
        <ProjectsSection />
        <WritingSection />
        <JourneySection />
        <ProblemSolvingSection />
        <AiEraSection />
      </main>

      <ContactSection />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
