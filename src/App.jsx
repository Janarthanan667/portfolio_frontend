import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import SelectedWorks from './components/SelectedWorks';
import CaseStudyModal from './components/CaseStudyModal';
import Expertise from './components/Expertise';
import ToolsAndAI from './components/ToolsAndAI';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    document.body.classList.add('theme-dark');
    localStorage.setItem('portfolio-theme', 'dark');
  }, []);

  return (
    <div className="portfolio-app">
      {/* Main Sticky Navigation */}
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Hero Section */}
      <Hero />

      {/* Continuous Skills Ribbon */}
      <Marquee />

      {/* Selected Works / Case Studies */}
      <SelectedWorks onSelectProject={(project) => setSelectedProject(project)} />

      {/* Detailed Case Study Viewer Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 6 Core Pillars of Craft & Strategy */}
      <Expertise />

      {/* Tools & AI-Augmented Workflows */}
      <ToolsAndAI />

      {/* About Me & Career Timeline */}
      <About />

      {/* Contact & Inquiries */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}
