import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Database, 
  Cloud, 
  Terminal, 
  Layers, 
  Workflow, 
  Server, 
  Box, 
  GitBranch, 
  Radio, 
  Sparkles,
  Zap
} from 'lucide-react';

const CATEGORIES = ['All', 'Backend & Architecture', 'Frontend', 'Database & ORM', 'Cloud & DevOps'];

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
    name: '.NET 8 / 10',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'High-performance cross-platform enterprise runtimes, Minimal APIs, Native AOT, and LTS optimizations.',
    icon: Cpu,
    badge: 'Framework',
  },
  {
    name: 'ASP.NET Core',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Building resilient web services, dependency injection, middleware pipelines, and identity auth systems.',
    icon: Globe,
    badge: 'Web Engine',
  },
  {
    name: 'ASP.NET MVC',
    category: 'Backend & Architecture',
    level: 'Expert',
    exp: '6+ Years',
    desc: 'Enterprise MVC pattern architectures, Razor views, custom model binders, and validation filters.',
    icon: Layers,
    badge: 'Full Stack',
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
    name: 'React.js',
    category: 'Frontend',
    level: 'Advanced',
    exp: '5+ Years',
    desc: 'Interactive SPA development, custom hooks, context state management, Vite, and modern UI component systems.',
    icon: Zap,
    badge: 'Modern UI',
  },
  {
    name: 'Blazor',
    category: 'Frontend',
    level: 'Advanced',
    exp: '4+ Years',
    desc: 'Full-stack .NET client-side and server-side web UI, Blazor WebAssembly, and C# event interoperability.',
    icon: Globe,
    badge: 'C# Frontend',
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
    exp: '5+ Years',
    desc: 'High-concurrency relational data storage, JSONB indexing, triggers, and cost-effective cloud deployments.',
    icon: Database,
    badge: 'Open Source DB',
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
    name: 'RabbitMQ',
    category: 'Backend & Architecture',
    level: 'Proficient',
    exp: '3+ Years',
    desc: 'Event-driven asynchronous messaging, topic queues, retry policies, and resilient consumer workers.',
    icon: Radio,
    badge: 'Message Broker',
  },
  {
    name: 'Ocelot API Gateway',
    category: 'Backend & Architecture',
    level: 'Advanced',
    exp: '4+ Years',
    desc: 'Reverse proxy routing, token aggregation, service discovery, request downstream re-routing and auth delegation.',
    icon: Server,
    badge: 'Gateway',
  },
  {
    name: 'Microservices',
    category: 'Backend & Architecture',
    level: 'Advanced',
    exp: '5+ Years',
    desc: 'Decoupled domain-driven microservice boundaries, service-to-service communication, and saga orchestrations.',
    icon: Layers,
    badge: 'Architecture',
  },
  {
    name: 'Azure',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    exp: '4+ Years',
    desc: 'App Services, Azure SQL, Blob Storage, Key Vault, Application Insights, and Azure Functions serverless.',
    icon: Cloud,
    badge: 'Cloud Platform',
  },
  {
    name: 'Docker',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    exp: '4+ Years',
    desc: 'Containerizing .NET and React microservices, multi-stage Dockerfiles, Docker Compose, and environment parity.',
    icon: Box,
    badge: 'Containers',
  },
  {
    name: 'Git / GitHub',
    category: 'Cloud & DevOps',
    level: 'Expert',
    exp: '7+ Years',
    desc: 'Branching strategies (GitFlow), pull request code reviews, GitHub Actions CI/CD pipelines, and releases.',
    icon: GitBranch,
    badge: 'Version Control',
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0A0D15]">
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
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Technical Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">Tech Stack</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 max-w-2xl text-base md:text-lg"
          >
            A comprehensive toolbox of enterprise technologies, modern web frameworks, and cloud systems mastered across 7+ years of building robust software.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'text-white shadow-md shadow-orange-500/20'
                    : 'text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillCategory"
                    className="absolute inset-0 bg-[#FF641E] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Animated Skill Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative p-6 rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 hover:border-[#FF641E]/60 backdrop-blur-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#FF641E]/15 flex flex-col justify-between"
                >
                  {/* Top Bar with Icon and Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF641E] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF641E] group-hover:text-white transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-white/5 text-orange-200 border border-white/10">
                        {skill.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#FFA270] transition-colors">
                      {skill.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-semibold text-[#FF641E]">{skill.level}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-400 font-mono">{skill.exp}</span>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed mb-4">
                      {skill.desc}
                    </p>
                  </div>

                  {/* Bottom category tag */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">
                      {skill.category}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
