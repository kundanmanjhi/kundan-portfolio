import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Database, 
  Terminal, 
  Layers, 
  Workflow, 
  Server, 
  GitBranch, 
  Sparkles,
  Zap,
  LayoutGrid,
  Network
} from 'lucide-react';
import TiltCard from './TiltCard';
import TechConstellation from './TechConstellation';

const CATEGORIES = ['All', 'Backend & Architecture', 'Frontend', 'Database & ORM', 'DevOps & Tools'];

const SKILLS = [
  {
    name: 'C#',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Deep mastery of asynchronous programming, LINQ, memory management, and modern C# 12/13 features.',
    icon: Code2,
    badge: 'Core Language',
  },
  {
    name: '.NET / .NET Core / MVC',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Cross-platform enterprise runtimes, ASP.NET Core middleware, Minimal APIs, MVC architectures, and Razor views.',
    icon: Cpu,
    badge: 'Framework',
  },
  {
    name: 'Entity Framework Core',
    category: 'Database & ORM',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Code-first migrations, fluent API modeling, change tracking tuning, and raw SQL query composition.',
    icon: Workflow,
    badge: 'ORM Master',
  },
  {
    name: 'Dapper',
    category: 'Database & ORM',
    level: 'Advanced',
    exp: 'Production Use',
    desc: 'Lightweight micro-ORM for high-performance SQL mapping, parameterized queries, stored procedures, and multi-mapping.',
    icon: Zap,
    badge: 'Micro ORM',
  },
  {
    name: 'Web API',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'RESTful API design, OpenAPI/Swagger specifications, versioning, rate limiting, and JWT authentication.',
    icon: Server,
    badge: 'API Design',
  },
  {
    name: 'Blazor',
    category: 'Frontend',
    level: 'Advanced',
    exp: '2 Years',
    desc: 'Full-stack .NET client-side and server-side web UI, Blazor WebAssembly, and C# event interoperability.',
    icon: Globe,
    badge: 'C# Frontend',
  },
  {
    name: 'React.js',
    category: 'Frontend',
    level: 'Advanced',
    exp: '2+ Years',
    desc: 'Interactive SPA development, custom hooks, context state management, Vite, and modern UI component systems.',
    icon: Zap,
    badge: 'Modern UI',
  },
  {
    name: 'SQL Server',
    category: 'Database & ORM',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Stored procedures, complex CTE queries, indexing strategies, execution plan tuning, and partitioning.',
    icon: Database,
    badge: 'Relational DB',
  },
  {
    name: 'PostgreSQL',
    category: 'Database & ORM',
    level: 'Advanced',
    exp: '1.5+ Years',
    desc: 'High-concurrency relational data storage, JSONB indexing, triggers, and cost-effective cloud deployments.',
    icon: Database,
    badge: 'Open Source DB',
  },
  {
    name: 'Microservices',
    category: 'Backend & Architecture',
    level: 'Advanced',
    exp: '1+ Years',
    desc: 'Decoupled domain-driven microservice boundaries, service-to-service communication, and saga orchestrations.',
    icon: Layers,
    badge: 'Architecture',
  },
  {
    name: 'IIS Configuration',
    category: 'DevOps & Tools',
    level: 'Advanced',
    exp: 'Production Use',
    desc: 'Windows Server deployment, application pools, bindings, SSL/TLS certificates, URL rewrite rules, and hosting tuning.',
    icon: Terminal,
    badge: 'Web Server',
  },
  {
    name: 'Git / GitHub',
    category: 'DevOps & Tools',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Branching strategies (GitFlow), pull request code reviews, GitHub Actions CI/CD pipelines, and releases.',
    icon: GitBranch,
    badge: 'Version Control',
  },
  {
    name: 'AI-Assisted Development',
    category: 'DevOps & Tools',
    level: 'Advanced',
    exp: 'Daily Workflow',
    desc: 'Accelerating architecture, coding, refactoring, testing, and code reviews with Claude, Codex, Antigravity, and GitHub Copilot.',
    icon: Sparkles,
    badge: 'AI Tools',
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filteredSkills = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#F3F1EE] dark:bg-[#0A0D15] transition-colors duration-300">
      {/* Background Lighting */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#FF641E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-[#F4511E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#C2410C] dark:text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Technical Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">Tech Stack</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-gray-300 max-w-2xl text-base md:text-lg"
          >
            A comprehensive toolbox of enterprise technologies, modern web frameworks, and cloud systems mastered across 7+ years of building robust software.
          </motion.p>
        </div>

        {/* Category Filter Tabs + View Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`relative isolate px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-md shadow-orange-500/20'
                      : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-slate-200 dark:border-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillCategory"
                      className="absolute inset-0 bg-[#FF641E] rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Skills view mode"
            className="inline-flex items-center p-1 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#FF641E] text-white shadow-sm'
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('constellation')}
              aria-pressed={viewMode === 'constellation'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                viewMode === 'constellation'
                  ? 'bg-[#FF641E] text-white shadow-sm'
                  : 'text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Graph</span>
            </button>
          </div>
        </div>

        {/* Animated Skill Cards Grid OR Interactive 2D Constellation Graph */}
        <AnimatePresence mode="wait">
          {viewMode === 'constellation' ? (
            <TechConstellation key="constellation" skills={filteredSkills} />
          ) : (
            <motion.div
              key="grid"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            >
              <AnimatePresence>
                {filteredSkills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <TiltCard
                      layout
                      key={skill.name}
                      maxTilt={7}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="group relative p-6 rounded-3xl bg-white/95 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.05] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 hover:border-[#FF641E]/60 backdrop-blur-xl transition-colors duration-300 shadow-md shadow-slate-900/5 dark:shadow-lg hover:shadow-xl hover:shadow-[#FF641E]/15 flex flex-col justify-between overflow-hidden"
                    >
                      {/* Top Bar with Icon and Badge */}
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF641E] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF641E] group-hover:text-white transition-all duration-300">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#FF641E]/10 dark:bg-white/5 text-[#C2410C] dark:text-orange-200 border border-[#FF641E]/20 dark:border-white/10">
                            {skill.badge}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-[#FF641E] dark:group-hover:text-[#FFA270] transition-colors">
                          {skill.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-semibold text-[#D94A10] dark:text-[#FF8A50]">{skill.level}</span>
                          <span className="text-xs text-slate-400 dark:text-gray-400" aria-hidden="true">•</span>
                          <span className="text-xs text-slate-600 dark:text-gray-300 font-mono">{skill.exp}</span>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed mb-4">
                          {skill.desc}
                        </p>
                      </div>

                      {/* Bottom category tag */}
                      <div className="relative z-10 pt-3 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 dark:text-gray-400">
                          {skill.category}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
                      </div>
                    </TiltCard>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
