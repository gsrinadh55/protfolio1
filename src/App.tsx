import React, { useState } from 'react';
import { CursorGlow } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import {
  AboutSection,
  ContactSection,
  HeroSection,
  ProcessSection,
  ServicesSection,
  SkillsSection,
  WorkSection,
} from './components/PortfolioSections';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectCaseStudy } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#f4f2ec] font-sans">
      <CursorGlow />

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#e8a838] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0b0a08]"
      >
        Skip to projects
      </a>

      <Navbar />

      {/* Exact section order: Hero -> About Me -> Projects -> Skills -> Services -> Process -> Contact */}
      <main>
        <HeroSection />
        <AboutSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
