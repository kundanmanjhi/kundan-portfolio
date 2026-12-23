import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, ArrowUpRight, Shield, Cpu, Database, CheckCircle, X, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';
import ProjectDiagram from './ProjectDiagram';

const PROJECTS = [
  {
    id: 'healthcare-solutions',
    title: 'Healthcare Solutions',
    client: 'MyTendio',
    category: 'Healthcare',
    stack: ['C#', '.NET MVC', 'REST APIs', 'SQL Server', 'RDLC Reports'],
    summary: 'Caregiver and senior-care portal used primarily by Caring Senior Service for staff logins, caregiver applications, and care coordination.',
    metrics: ['United States', 'Maintenance & Enhancements', 'Caring Senior Service'],
    description: 'Maintained and enhanced MyTendio, a caregiver and senior-care portal used primarily by Caring Senior Service for staff logins, caregiver applications, and care coordination.',
    keyFeatures: [
      'Ongoing portal maintenance and feature enhancements',
      'Staff login, caregiver application, and care coordination workflows',
      'REST API integrations and SQL Server data management',
      'Operational reporting built with RDLC Reports',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-orange-600/40 via-amber-900/30 to-[#0B0F19]',
  },
  {
    id: 'insurance-solutions',
    title: 'Insurance Solutions',
    client: 'ABC Insurance Trust',
    category: 'Insurance',
    stack: ['C#', 'DotNetNuke', 'VB.NET', '.NET 8 Core MVC'],
    summary: 'ERISA employee-benefits trust founded in 1957 for Associated Builders and Contractors (ABC) members, delivering construction-focused group insurance and compliance services.',
    metrics: ['United States', 'Bug Fixing & Full Migration', 'ERISA Benefits Trust'],
    description: 'Maintained and migrated the platform for ABC Insurance Trust — an ERISA employee-benefits trust founded in 1957 for members of Associated Builders and Contractors (ABC) in the United States providing construction-focused group insurance and compliance services — fixing existing bugs and migrating the full project to .NET 8 Core MVC.',
    keyFeatures: [
      'Full project migration from legacy DotNetNuke / VB.NET to .NET 8 Core MVC',
      'Troubleshooting and fixing existing production bugs',
      'Construction-focused group insurance and compliance workflows',
      'Member portal support for Associated Builders and Contractors (ABC)',
    ],
    accentColor: '#F4511E',
    bannerGradient: 'from-red-600/40 via-orange-950/30 to-[#0B0F19]',
  },
  {
    id: 'government-websites',
    title: 'Government Websites',
    client: 'GUDC & MSIDC',
    category: 'Government',
    stack: ['C#', '.NET Core MVC', 'PostgreSQL', 'jQuery', 'JavaScript'],
    summary: 'Public-sector portals for Gujarat Urban Development Company Ltd. (GUDC) and Maharashtra State Infrastructure Development Corporation (MSIDC).',
    metrics: ['Gujarat & Maharashtra, India', 'Urban & Infrastructure Portals', 'Public-sector Systems'],
    description: 'Delivered public-sector portals for Gujarat Urban Development Company Ltd. (GUDC) — facilitating urban development through policy formulation, institutional capacity building, funding, and project implementation — and Maharashtra State Infrastructure Development Corporation (MSIDC), a Government of Maharashtra undertaking developing physical infrastructure sustainably (environmentally, economically, and socially) across the state, country, and globe.',
    keyFeatures: [
      'GUDC portals supporting policy formulation, capacity building, funding, and project implementation',
      'MSIDC platforms supporting sustainable physical infrastructure across environmental, economic, and social pillars',
      'Web applications built with C#, .NET Core MVC, jQuery, and JavaScript',
      'PostgreSQL database design and management for public-sector workflows',
    ],
    accentColor: '#FF8A50',
    bannerGradient: 'from-amber-600/40 via-orange-900/30 to-[#0B0F19]',
  },
  {
    id: 'erp',
    title: 'Sanchay ERP',
    client: 'Sanchay Tech',
    category: 'ERP',
    stack: ['C#', '.NET MVC', 'jQuery', 'JavaScript'],
    summary: 'Modular ERP platform (also known as Sanchay Suite) for small, midsize, and enterprise businesses across manufacturing, retail, education, and services.',
    metrics: ['Sanchay Suite', 'Manufacturing, Retail & Education', 'Modular ERP'],
    description: 'Worked on Sanchay ERP (also referred to as Sanchay Suite), a modular enterprise resource planning platform by Sanchay Tech for small, midsize, and enterprise businesses — most notably in manufacturing, retail, education, and services.',
    keyFeatures: [
      'Modular ERP workflows for manufacturing, retail, education, and services',
      'Designed for small, midsize, and enterprise business operations',
      'Server-side application modules built with C# and .NET MVC',
      'Interactive UI enhancements using jQuery and JavaScript',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-orange-500/40 via-rose-950/30 to-[#0B0F19]',
  },
  {
    id: 'company-digital-platforms',
    title: 'Rodic Hub',
    client: 'Rodic Consultants',
    category: 'Company Digital Platforms',
    stack: ['C#', '.NET Core', 'Blazor', 'SQL Server'],
    summary: 'Internal company digital platform covering user management, domestic & international travel allowance, design tracking, and rewards & recognition.',
    metrics: ['Rodic Consultants', 'Internal Enterprise Platform', 'Multi-module System'],
    description: 'Developed Rodic Hub, an internal company digital platform for Rodic Consultants built with C#, .NET Core, Blazor, and SQL Server, spanning key operational modules including user management, domestic and international travel allowance, design tracking, and rewards & recognition.',
    keyFeatures: [
      'User management and access-control workflows',
      'Domestic and international travel allowance module',
      'Design tracking across project operations',
      'Rewards & recognition module for employee engagement',
    ],
    accentColor: '#FFA270',
    bannerGradient: 'from-orange-700/40 via-amber-950/30 to-[#0B0F19]',
  },
  {
    id: 'company-organizer-2',
    title: 'Company Organizer 2.0',
    client: 'Enterprise Platform',
    category: 'Modernization',
    stack: ['C#', '.NET 10', 'React.js', 'Microservices', 'RabbitMQ', 'Ocelot API Gateway', 'Dapper', 'Claude AI'],
    summary: 'Full modernization of Company Organizer — migrating from legacy .NET MVC 4 to latest C# & .NET 10 with a clean multi-layer architecture over the existing database.',
    metrics: ['.NET MVC 4 → .NET 10', 'Clean Multi-layer Architecture', 'Existing DB Preserved'],
    description: 'Modernized Company Organizer by migrating the entire application from legacy .NET MVC 4 to the latest C# and .NET 10 with a clean multi-layer architecture while keeping the existing database intact. Built using microservices, RabbitMQ, Ocelot API Gateway, Dapper, and React.js, accelerated through Claude AI-assisted development.',
    keyFeatures: [
      'Complete migration from legacy .NET MVC 4 to C# & .NET 10',
      'Clean multi-layer architecture preserving the existing database',
      'Microservices architecture with RabbitMQ and Ocelot API Gateway',
      'Fast data access with Dapper and modern React.js UI',
      'Accelerated delivery using Claude AI-assisted development',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-orange-600/40 via-indigo-950/30 to-[#0B0F19]',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openModal = (project, triggerEl) => {
    lastFocusedRef.current = triggerEl || document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) {
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into dialog
    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedProject(null);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#FAF9F7] dark:bg-[#0B0F19] transition-colors duration-300">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#FF641E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F4511E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#C2410C] dark:text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Featured Projects</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Digital work with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">real-world impact</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-gray-300 max-w-2xl text-base md:text-lg"
          >
            Selected work spanning healthcare, insurance, enterprise software and public-sector websites across the United States, India and Sweden.
          </motion.p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              maxTilt={4.5}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-3xl bg-white dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.06] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 hover:border-[#FF641E]/50 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-colors duration-300 shadow-lg shadow-slate-900/5 dark:shadow-xl hover:shadow-2xl hover:shadow-[#FF641E]/15 dark:hover:shadow-[#FF641E]/20"
            >
              <div className="relative z-10">
                {/* Visual Header / Animated Architecture Banner (intentionally dark in both themes for crisp contrast) */}
                <div className={`relative h-56 bg-slate-900 bg-gradient-to-br ${project.bannerGradient} p-6 flex flex-col justify-between overflow-hidden border-b border-slate-200/50 dark:border-white/10`}>
                  {/* Animated SVG architecture flow backdrop */}
                  <ProjectDiagram projectId={project.id} />

                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between relative z-10">
                    <motion.span
                      layoutId={`project-category-${project.id}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-black/50 backdrop-blur-md text-orange-300 border border-white/10"
                    >
                      {project.category}
                    </motion.span>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#FF641E] group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Project Brand Banner */}
                  <div className="relative z-10">
                    <div className="text-xs font-medium text-gray-300 mb-0.5">{project.client}</div>
                    <motion.div
                      layoutId={`project-title-${project.id}`}
                      className="text-2xl font-black text-white tracking-tight"
                    >
                      {project.title}
                    </motion.div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  {/* Key metric highlights */}
                  <div className="space-y-1.5 mb-6 pt-4 border-t border-slate-200/80 dark:border-white/5">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric} className="flex items-center gap-2 text-xs text-slate-600 dark:text-gray-400">
                        <CheckCircle className="w-3.5 h-3.5 text-[#FF641E] shrink-0" />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Project Button */}
              <div className="relative z-10 p-6 pt-0">
                <button
                  type="button"
                  onClick={(e) => openModal(project, e.currentTarget)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-[#FF641E] hover:text-white border border-slate-200 dark:border-white/15 hover:border-[#FF641E] transition-all duration-200 group-hover:shadow-lg group-hover:shadow-[#FF641E]/25"
                >
                  <span>View Project Details</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              aria-hidden="true"
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              aria-describedby="project-modal-description"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0F1422] border border-slate-200 dark:border-white/15 shadow-2xl p-6 sm:p-8 z-10 text-left"
            >
              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close project details dialog"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Category & Client */}
              <div className="flex items-center gap-2 mb-2">
                <motion.span
                  layoutId={`project-category-${selectedProject.id}`}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF641E]/15 dark:bg-[#FF641E]/20 text-[#C2410C] dark:text-[#FF8A50] border border-[#FF641E]/30"
                >
                  {selectedProject.category}
                </motion.span>
                <span className="text-xs text-slate-500 dark:text-gray-400">• {selectedProject.client}</span>
              </div>

              {/* Title */}
              <motion.h3
                layoutId={`project-title-${selectedProject.id}`}
                id="project-modal-title"
                className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 pr-10"
              >
                {selectedProject.title}
              </motion.h3>

              {/* Description */}
              <p id="project-modal-description" className="text-slate-600 dark:text-gray-300 text-base leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-200 mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#FF641E]" />
                  Architectural & Engineering Highlights
                </h4>
                <div className="space-y-2.5">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-gray-300">
                      <CheckCircle className="w-4 h-4 text-[#FF641E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="mb-8">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#C2410C] dark:text-orange-200 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#FF641E]" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((stk) => (
                    <span
                      key={stk}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-gray-200 border border-slate-200 dark:border-white/10"
                    >
                      {stk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.metrics.map((m, i) => (
                    <span key={i} className="text-xs font-semibold text-slate-600 dark:text-gray-400 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded-md">
                      {m}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#FF641E] to-[#F4511E] shadow-md shadow-orange-500/30 hover:scale-105 transition-all"
                >
                  <span>Discuss Similar Project</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
