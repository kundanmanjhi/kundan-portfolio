import React from 'react';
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
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex flex-col font-sans selection:bg-[#FF641E] selection:text-white">
      {/* Sticky, Transparent-to-Blurred Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Full-screen Hero with Interactive Gaze-Tracking Character */}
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
  );
}
