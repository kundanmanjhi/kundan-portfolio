import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, ArrowUpRight, Shield, Cpu, Database, CheckCircle, X, Sparkles } from 'lucide-react';

const PROJECTS = [
  {
    id: 'gudc-portal',
    title: 'GUDC Portal',
    client: 'Gujarat Urban Development Company',
    category: 'Government & Urban Infra',
    stack: ['React.js', '.NET Core', 'PostgreSQL', 'REST APIs', 'Docker'],
    summary: 'High-availability public administration and citizen urban project tracking platform processing municipal tenders, workflows, and regulatory approvals.',
    metrics: ['50K+ Monthly Active Users', '99.9% High Availability', '40% Faster Processing'],
    description: 'Architected and built the flagship digital governance platform for Gujarat Urban Development Company (GUDC). Engineered resilient backend services using .NET Core with PostgreSQL for relational integrity, coupled with a responsive, intuitive React frontend for state officers and citizens.',
    keyFeatures: [
      'Role-based multi-tier approval workflow engine with cryptographic audit trails',
      'High-throughput PostgreSQL schema with partitioned document storage',
      'Real-time municipal tender and infrastructure milestone dashboards',
      'Automated email and SMS notification pipeline via asynchronous background jobs',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-orange-600/40 via-amber-900/30 to-[#0B0F19]',
  },
  {
    id: 'msidc-portal',
    title: 'MSIDC Portal',
    client: 'Maharashtra State Infrastructure & Mining',
    category: 'Enterprise Infrastructure',
    stack: ['ASP.NET Core', 'SQL Server', 'Entity Framework Core', 'Bootstrap', 'IIS'],
    summary: 'Comprehensive enterprise asset tracking, mining permit regulation, and vendor accounting ecosystem for state-wide infrastructure monitoring.',
    metrics: ['State-wide Deployment', '10,000+ Industrial Assets', 'Zero Downtime Migrations'],
    description: 'Designed and deployed the central enterprise resource portal for MSIDC. Handled complex business logic for mining royalty calculations, contractor invoicing, permit renewals, and strict regulatory compliance verification.',
    keyFeatures: [
      'Advanced stored procedures and query execution plan tuning on SQL Server',
      'Custom workflow states for government inspection audits and automated certificate generation',
      'Exportable reporting engine for Excel/PDF executive summaries',
      'Integration with government treasury payment gateways',
    ],
    accentColor: '#F4511E',
    bannerGradient: 'from-red-600/40 via-orange-950/30 to-[#0B0F19]',
  },
  {
    id: 'rodic-hub',
    title: 'Rodic Hub',
    client: 'Rodic Consultants',
    category: 'Corporate Intranet & Operations',
    stack: ['Blazor', '.NET Core', 'Microservices', 'SQL Server', 'Azure AD'],
    summary: 'Enterprise corporate operations platform unifying project management, employee KPIs, and resource allocation across national engineering hubs.',
    metrics: ['2,500+ Engineers Connected', 'Real-Time Telemetry', '45% Overhead Reduction'],
    description: 'Built a full-stack Blazor WebAssembly intranet for Rodic Consultants. Unified multi-region project tracking, billing approval pipelines, timesheet management, and Single Sign-On (SSO) with Azure Active Directory.',
    keyFeatures: [
      'Blazor C# interactive client UI with real-time SignalR notifications',
      'Microservice-oriented backend split across HR, Finance, and Project tracking modules',
      'Role-based security integrated directly with Azure AD and JWT validation',
      'Interactive executive dashboards for milestone tracking and budget forecast',
    ],
    accentColor: '#FF8A50',
    bannerGradient: 'from-amber-600/40 via-orange-900/30 to-[#0B0F19]',
  },
  {
    id: 'company-organizer',
    title: 'Company Organizer 2.0',
    client: 'Internal Enterprise Product',
    category: 'Resource Planning & ERP',
    stack: ['React.js', '.NET Core', 'REST APIs', 'RabbitMQ', 'PostgreSQL'],
    summary: 'Next-generation internal ERP system streamlining departmental logistics, timesheet auditing, inventory workflows, and cross-team task delegation.',
    metrics: ['3x Productivity Boost', 'Event-Driven Sync', 'Sub-100ms API Latency'],
    description: 'A ground-up rebuild of legacy enterprise resource planning tools into a modern decoupled architecture. Features event-driven messaging with RabbitMQ to maintain eventual consistency between distributed logistics and human resource services.',
    keyFeatures: [
      'Modular micro-frontend architecture using React, Vite, and Tailwind CSS',
      'Decoupled event-driven background processing with RabbitMQ message broker',
      'Comprehensive audit logging and real-time activity feeds',
      'Custom reporting query builder with instant CSV/PDF export',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-orange-500/40 via-rose-950/30 to-[#0B0F19]',
  },
  {
    id: 'clickvalley-cms',
    title: 'ClickValley CMS',
    client: 'Digital Media & Publishing',
    category: 'Content Management & SEO',
    stack: ['Umbraco', '.NET', 'C#', 'SQL Server', 'Redis'],
    summary: 'High-speed headless content management solution powering multi-tenant media publishing with instantaneous caching and automated SEO syndication.',
    metrics: ['1M+ Monthly Pageviews', 'Core Web Vitals 95+', 'Instant Redis Caching'],
    description: 'Engineered an enterprise Umbraco .NET content management ecosystem supporting rich editorial workflows, digital asset pipelines, multi-author editorial permissioning, and high-frequency cache invalidation with Redis.',
    keyFeatures: [
      'Custom Umbraco document types, property editors, and media pickers',
      'Hybrid multi-tier caching with Redis and in-memory .NET MemoryCache',
      'Structured schema markup for search engines and automated social sharing',
      'Asset pipeline with automated WebP conversion and responsive resizing',
    ],
    accentColor: '#FFA270',
    bannerGradient: 'from-orange-700/40 via-amber-950/30 to-[#0B0F19]',
  },
  {
    id: 'finedge-microservices',
    title: 'FinEdge Core Services',
    client: 'FinTech Banking & Insurance',
    category: 'High-Throughput Transactions',
    stack: ['.NET 8', 'Ocelot Gateway', 'RabbitMQ', 'PostgreSQL', 'Docker'],
    summary: 'Distributed microservices architecture powering multi-currency ledger reconciliation, claim validation, and secure payment settlement webhooks.',
    metrics: ['10,000 TPS Benchmark', 'Zero Data Loss', 'Full Audit Compliance'],
    description: 'Designed a high-throughput transaction routing backbone utilizing Ocelot API Gateway as the front facade, delegating requests across containerized .NET 8 microservices with RabbitMQ guaranteed delivery.',
    keyFeatures: [
      'Ocelot API Gateway handling SSL termination, rate limiting, and route rewriting',
      'Idempotent payment webhook consumers with exponential retry queues',
      'Strict database transaction isolation and distributed locking with Redis',
      'Centralized telemetry and distributed tracing via OpenTelemetry',
    ],
    accentColor: '#FF641E',
    bannerGradient: 'from-amber-500/40 via-orange-950/30 to-[#0B0F19]',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#0B0F19]">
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
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Portfolio Highlights</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 max-w-2xl text-base md:text-lg"
          >
            A curated showcase of real-world enterprise platforms, government digital portals, and scalable cloud architectures built from the ground up.
          </motion.p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-[#FF641E]/50 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#FF641E]/20"
            >
              <div>
                {/* Visual Header / Mockup Banner */}
                <div className={`relative h-48 bg-gradient-to-br ${project.bannerGradient} p-6 flex flex-col justify-between overflow-hidden border-b border-white/10`}>
                  {/* Subtle code pattern backdrop */}
                  <div className="absolute inset-0 opacity-15 font-mono text-[10px] leading-3 text-orange-200 pointer-events-none p-3 overflow-hidden select-none">
                    {'// Architecture: ' + project.stack.join(' -> ')}
                    <br />
                    {'[ApiController] [Route("api/v1/' + project.id + '")]'}
                    <br />
                    {'public async Task<IActionResult> ProcessRequest() { ... }'}
                  </div>

                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/50 backdrop-blur-md text-orange-300 border border-white/10">
                      {project.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#FF641E] group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Project Brand Banner */}
                  <div className="relative z-10">
                    <div className="text-xs font-medium text-gray-300 mb-0.5">{project.client}</div>
                    <div className="text-2xl font-black text-white tracking-tight">{project.title}</div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-white/5 text-gray-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  {/* Key metric highlights */}
                  <div className="space-y-1.5 mb-6 pt-4 border-t border-white/5">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric} className="flex items-center gap-2 text-xs text-gray-400">
                        <CheckCircle className="w-3.5 h-3.5 text-[#FF641E] shrink-0" />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Project Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-white bg-white/10 hover:bg-[#FF641E] border border-white/15 hover:border-[#FF641E] transition-all duration-200 group-hover:shadow-lg group-hover:shadow-[#FF641E]/30"
                >
                  <span>View Project Details</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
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
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0F1422] border border-white/15 shadow-2xl p-6 sm:p-8 z-10 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category & Client */}
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF641E]/20 text-[#FF8A50] border border-[#FF641E]/30">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-gray-400">• {selectedProject.client}</span>
              </div>

              {/* Title */}
              <h3 className="text-3xl font-extrabold text-white mb-4">
                {selectedProject.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-orange-200 mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#FF641E]" />
                  Architectural & Engineering Highlights
                </h4>
                <div className="space-y-2.5">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-[#FF641E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="mb-8">
                <h4 className="text-sm font-bold uppercase tracking-wider text-orange-200 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#FF641E]" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((stk) => (
                    <span
                      key={stk}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white/5 text-gray-200 border border-white/10"
                    >
                      {stk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {selectedProject.metrics.map((m, i) => (
                    <span key={i} className="text-xs font-semibold text-gray-400 bg-white/5 px-2.5 py-1 rounded-md">
                      {m}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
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
