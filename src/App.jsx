import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F7] text-slate-900 dark:bg-[#0B0F19] dark:text-gray-100 flex flex-col font-sans selection:bg-[#FF641E] selection:text-white transition-colors duration-300">
        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FF641E] focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Sticky, Transparent-to-Blurred Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main id="main-content" className="flex-1">
          {/* Full-screen Hero with Interactive Portrait */}
          <Hero />

          {/* About Me & Core Architecture Highlights */}
          <About />

          {/* Skills & Enterprise Capabilities */}
          <Skills />

          {/* Projects Grid with Interactive Modal Overviews */}
          <Projects />

          {/* Work Experience Vertical Timeline */}
          <Experience />

          {/* Contact & Connect Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
