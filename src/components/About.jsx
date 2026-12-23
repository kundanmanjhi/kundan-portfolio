import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Infinity as InfinityIcon, ShieldCheck, Zap, Database, Layers } from 'lucide-react';
import TiltCard from './TiltCard';
import CountUp from './CountUp';
import TechCube3D from './TechCube3D';

const STATS = [
  {
    value: '7+',
    label: 'Years Experience',
    sub: 'Full Stack & Enterprise Dev',
    icon: Award,
  },
  {
    value: '20+',
    label: 'Projects Delivered',
    sub: 'Govt, Healthcare & ERP',
    icon: Briefcase,
  },
  {
    value: '.NET',
    label: 'Core Expertise',
    sub: 'C#, .NET, APIs',
    icon: Code,
  },
  {
    value: '∞',
    label: 'Continuous Learning',
    sub: 'Modern Architecture & AI',
    icon: InfinityIcon,
  },
];

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Clean & Scalable Architecture',
    desc: 'Deep mastery in Onion, Clean Architecture, CQRS, and Domain-Driven Design for enterprise resilience.',
  },
  {
    icon: Zap,
    title: 'High-Throughput APIs & Services',
    desc: 'Architecting robust RESTful APIs, scalable backend services, and reliable system integrations.',
  },
  {
    icon: Database,
    title: 'Database & Performance Tuning',
    desc: 'Expert SQL Server and PostgreSQL query optimization, EF Core indexing, stored procedures, and Redis caching.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security & Compliance',
    desc: 'IdentityServer, JWT authentication, role-based access control (RBAC), and enterprise-grade data protection.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#FAF9F7] dark:bg-[#0B0F19] transition-colors duration-300">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#FF641E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#F4511E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#C2410C] dark:text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Engineering Story</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">Me</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl leading-relaxed"
          >
            I'm <span className="text-slate-900 dark:text-white font-semibold">Kundan Manjhi</span>, a Full Stack .NET Developer with <span className="text-[#D94A10] dark:text-[#FF8A50] font-semibold">7+ years of experience</span> building scalable web applications, REST APIs, modern UI systems, and enterprise solutions.
          </motion.p>
        </div>

        {/* 4 Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <TiltCard
                key={stat.label}
                maxTilt={6}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative p-6 rounded-3xl bg-white/90 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.07] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl group hover:border-[#FF641E]/50 transition-colors duration-300 shadow-lg shadow-slate-900/5 dark:shadow-lg overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF641E] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#FF641E] group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-1 group-hover:text-[#FF641E] dark:group-hover:text-[#FFA270] transition-colors">
                    {stat.value === '7+' ? (
                      <CountUp target={7} suffix="+" />
                    ) : stat.value === '20+' ? (
                      <CountUp target={20} suffix="+" />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-800 dark:text-gray-200 mb-0.5">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-gray-400">
                    {stat.sub}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Detailed Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-white via-[#FFF7F2] to-white dark:from-[#16121D]/90 dark:via-[#100D16]/80 dark:to-[#0B0F19] border border-slate-200/80 dark:border-white/10 shadow-xl shadow-slate-900/5 dark:shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF641E]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="mb-6 flex justify-center">
              <TechCube3D />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              Transforming Complexity into Elegant Software
            </h3>
            <p className="text-slate-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-4">
              Over the past 7 years, I have architected mission-critical platforms for state governments, healthcare providers, insurance corporations, and fast-paced tech consulting firms.
            </p>
            <p className="text-slate-500 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
              My engineering philosophy revolves around creating maintainable codebases, robust microservices, resilient database schemas, and intuitive front-end workflows that solve tangible business problems.
            </p>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              {['C# / .NET', 'React.js', 'Blazor', 'Microservices', 'PostgreSQL'].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-[#FF641E]/10 dark:bg-white/5 text-[#C2410C] dark:text-orange-200 border border-[#FF641E]/20 dark:border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Core Strengths 2x2 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <TiltCard
                  key={item.title}
                  maxTilt={5}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-white/80 dark:bg-white/[0.03] hover:bg-white dark:hover:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 hover:border-[#FF641E]/40 backdrop-blur-md shadow-sm shadow-slate-900/5 dark:shadow-none transition-colors duration-300 overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[#FF641E]/10 text-[#EA580C] dark:text-[#FF8A50] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </TiltCard>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
