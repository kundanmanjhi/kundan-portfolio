import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building, Sparkles, Code, Cpu } from 'lucide-react';

const TIMELINE = [
  {
    role: 'Full Stack .NET Developer',
    company: 'Rodic Consultants / Silver Touch Technologies',
    period: '2022 – Present',
    type: 'Full-Time',
    location: 'India',
    description: 'Leading architecture, development, and scalability of multi-tenant enterprise and government portal systems with .NET Core, Microservices, and React.',
    highlights: [
      'Architected and deployed high-traffic Government Portals (GUDC, MSIDC) handling critical citizen data and regulatory approvals.',
      'Developed resilient RESTful APIs, modular backend services, and reliable third-party system integrations.',
      'Spearheaded performance tuning and query optimization on SQL Server and PostgreSQL, reducing peak latency by over 40%.',
      'Engineered internal ERP/CRM tools and corporate intranet (Rodic Hub) with Blazor and .NET microservices.',
      'Adopted AI-assisted development workflows to boost code review velocity, automated testing coverage, and documentation parity.',
    ],
    skills: ['C#', '.NET 8', 'React.js', 'Blazor', 'Microservices', 'PostgreSQL', 'SQL Server', 'AI Workflows'],
    current: true,
  },
  {
    role: 'Software Developer',
    company: 'Enterprise Software Solutions',
    period: '2019 – 2022',
    type: 'Full-Time',
    location: 'India',
    description: 'Developed end-to-end web applications, healthcare record management platforms, insurance policy issuance portals, and distributed database systems.',
    highlights: [
      'Delivered secure Healthcare Applications ensuring patient records, appointment scheduling, and HIPAA-conscious data isolation.',
      'Constructed scalable Insurance Application modules for dynamic premium calculations, claim lifecycles, and policy generation.',
      'Built monolithic and modular .NET and Web API backends backed by Entity Framework and SQL Server.',
      'Designed responsive front-end user experiences using modern JavaScript, HTML5, CSS3, and component frameworks.',
      'Collaborated closely with cross-functional Agile sprint teams, driving continuous integration and automated deployment setups.',
    ],
    skills: ['C#', 'Web API', 'SQL Server', 'Entity Framework', 'JavaScript', 'HTML5/CSS3', 'Git', 'Agile'],
    current: false,
  },
];

const EXPERTISE_AREAS = [
  'Government Portals',
  'Healthcare Applications',
  'Insurance Applications',
  'Enterprise ERP / CRM',
  'REST & Microservices API Design',
  'Database Optimization & Indexing',
  'AI-Assisted Development',
];

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#F3F1EE] dark:bg-[#0A0D15] transition-colors duration-300">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#FF641E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#F4511E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF641E]/10 dark:bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#C2410C] dark:text-[#FF8A50] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <span>Career Milestones</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FFA270]">Experience</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-gray-300 max-w-2xl text-base md:text-lg"
          >
            Over 7+ years of progressive software engineering journey driving scalable systems from conception to mission-critical deployments.
          </motion.p>
        </div>

        {/* Highlighted Core Competencies Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-16 max-w-4xl mx-auto"
        >
          {EXPERTISE_AREAS.map((area) => (
            <div
              key={area}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/85 dark:bg-white/[0.04] text-[#C2410C] dark:text-orange-200 border border-slate-200/80 dark:border-white/10 hover:border-[#FF641E]/40 hover:bg-white dark:hover:bg-white/[0.08] shadow-sm shadow-slate-900/5 dark:shadow-none transition-colors"
            >
              ✓ {area}
            </div>
          ))}
        </motion.div>

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Subtle Base Rail */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-300/60 dark:bg-white/10 md:-translate-x-1/2"
          />
          {/* Scroll-linked Glowing Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#FF641E] via-[#FF8A50] to-[#FFA270] md:-translate-x-1/2 shadow-[0_0_12px_rgba(255,100,30,0.65)]"
          />

          <div className="space-y-12">
            {TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.role + item.period}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-[#F3F1EE] dark:bg-[#0B0F19] border-2 border-[#FF641E] flex items-center justify-center shadow-lg shadow-[#FF641E]/40 dark:shadow-[#FF641E]/50">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#FF641E] animate-pulse" />
                    </div>
                  </div>

                  {/* Card Content (Responsive offset from line) */}
                  <div className="w-full pl-12 md:pl-0 md:w-1/2 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="p-8 rounded-3xl bg-white/95 dark:bg-transparent dark:bg-gradient-to-b dark:from-white/[0.06] dark:to-white/[0.02] border border-slate-200/80 dark:border-white/10 hover:border-[#FF641E]/50 backdrop-blur-xl transition-all duration-300 shadow-lg shadow-slate-900/5 dark:shadow-xl group"
                    >
                      {/* Top Header Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FF641E]/10 dark:bg-[#FF641E]/20 text-[#C2410C] dark:text-[#FF8A50] border border-[#FF641E]/30">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                            Current Role
                          </span>
                        )}
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#FF641E] dark:group-hover:text-[#FFA270] transition-colors mb-1">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-gray-300 font-medium mb-4">
                        <Building className="w-4 h-4 text-[#FF641E]" />
                        <span>{item.company}</span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Key Highlights */}
                      <div className="space-y-2 mb-6">
                        {item.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-[#FF641E] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Chips */}
                      <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-1.5">
                        {item.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#FF641E]/10 dark:bg-white/5 text-[#C2410C] dark:text-orange-200 border border-[#FF641E]/20 dark:border-white/10"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
