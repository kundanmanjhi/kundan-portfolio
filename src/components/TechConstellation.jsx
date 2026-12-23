import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Curated normalized positions (0-100) for a balanced 2D constellation layout
const NODE_POSITIONS = {
  'C#': { x: 50, y: 20 },
  '.NET / .NET Core / MVC': { x: 50, y: 48 },
  'Entity Framework Core': { x: 24, y: 38 },
  Dapper: { x: 28, y: 66 },
  'Web API': { x: 74, y: 35 },
  Blazor: { x: 78, y: 63 },
  'React.js': { x: 64, y: 83 },
  'SQL Server': { x: 14, y: 52 },
  PostgreSQL: { x: 16, y: 80 },
  Microservices: { x: 48, y: 74 },
  'IIS Configuration': { x: 88, y: 22 },
  'Git / GitHub': { x: 86, y: 82 },
  'AI-Assisted Development': { x: 38, y: 90 },
};

const EDGES = [
  ['C#', '.NET / .NET Core / MVC'],
  ['C#', 'Entity Framework Core'],
  ['C#', 'Blazor'],
  ['.NET / .NET Core / MVC', 'Web API'],
  ['.NET / .NET Core / MVC', 'Entity Framework Core'],
  ['.NET / .NET Core / MVC', 'Dapper'],
  ['.NET / .NET Core / MVC', 'Microservices'],
  ['.NET / .NET Core / MVC', 'IIS Configuration'],
  ['Entity Framework Core', 'SQL Server'],
  ['Entity Framework Core', 'PostgreSQL'],
  ['Dapper', 'SQL Server'],
  ['Dapper', 'PostgreSQL'],
  ['Web API', 'React.js'],
  ['Web API', 'Blazor'],
  ['Web API', 'Microservices'],
  ['Microservices', 'React.js'],
  ['Microservices', 'PostgreSQL'],
  ['Git / GitHub', 'AI-Assisted Development'],
  ['AI-Assisted Development', '.NET / .NET Core / MVC'],
  ['AI-Assisted Development', 'React.js'],
  ['IIS Configuration', 'Web API'],
];

/**
 * Interactive 2D node-graph constellation of skills.
 */
export default function TechConstellation({ skills }) {
  const [activeSkillName, setActiveSkillName] = useState(
    skills[0]?.name ?? '.NET / .NET Core / MVC'
  );

  const skillByName = useMemo(
    () => new Map(skills.map((s) => [s.name, s])),
    [skills]
  );

  const visibleEdges = useMemo(
    () => EDGES.filter(([a, b]) => skillByName.has(a) && skillByName.has(b)),
    [skillByName]
  );

  const activeSkill = skillByName.get(activeSkillName) || skills[0];

  const isConnected = (name) => {
    if (!activeSkill) return false;
    if (name === activeSkill.name) return true;
    return visibleEdges.some(
      ([a, b]) =>
        (a === activeSkill.name && b === name) ||
        (b === activeSkill.name && a === name)
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* Interactive 2D Graph */}
      <div className="lg:col-span-8 relative min-h-[380px] sm:min-h-[440px] rounded-3xl bg-white/90 dark:bg-[#0D1220]/90 border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-2xl overflow-hidden p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(255, 100, 30, 0.7) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {visibleEdges.map(([from, to]) => {
            const p1 = NODE_POSITIONS[from];
            const p2 = NODE_POSITIONS[to];
            if (!p1 || !p2) return null;
            const highlighted =
              activeSkill && (from === activeSkill.name || to === activeSkill.name);
            return (
              <motion.line
                key={`${from}-${to}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={highlighted ? '#FF641E' : 'currentColor'}
                strokeWidth={highlighted ? 0.55 : 0.25}
                strokeDasharray={highlighted ? undefined : '1.2 1.2'}
                className={
                  highlighted
                    ? 'opacity-90'
                    : 'text-slate-400/40 dark:text-white/15'
                }
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 }}
              />
            );
          })}
        </svg>

        {skills.map((skill, idx) => {
          const pos = NODE_POSITIONS[skill.name] || {
            x: 20 + ((idx * 21) % 60),
            y: 20 + ((idx * 17) % 60),
          };
          const Icon = skill.icon;
          const isSelected = activeSkill?.name === skill.name;
          const connected = isConnected(skill.name);

          return (
            <motion.button
              type="button"
              key={skill.name}
              onClick={() => setActiveSkillName(skill.name)}
              onMouseEnter={() => setActiveSkillName(skill.name)}
              onFocus={() => setActiveSkillName(skill.name)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: connected ? 1 : 0.72,
                scale: isSelected ? 1.08 : 1,
              }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border backdrop-blur-md transition-colors whitespace-nowrap z-10 ${
                isSelected
                  ? 'bg-[#FF641E] text-white border-[#FF8A50] shadow-lg shadow-orange-500/40 z-20'
                  : connected
                  ? 'bg-white dark:bg-[#141A2C] text-slate-900 dark:text-gray-100 border-[#FF641E]/50 hover:border-[#FF641E] shadow-sm'
                  : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-gray-300 border-slate-300 dark:border-white/15 hover:border-[#FF641E]/60'
              }`}
              aria-pressed={isSelected}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{skill.name.replace(' / .NET Core / MVC', ' / Core / MVC')}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Skill Detail Panel */}
      <div className="lg:col-span-4 flex">
        <AnimatePresence mode="wait">
          {activeSkill && (
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="w-full p-7 rounded-3xl bg-white/95 dark:bg-[#0D1220]/90 border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF641E]/15 border border-[#FF641E]/30 text-[#FF641E] flex items-center justify-center">
                    <activeSkill.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#FF641E]/10 dark:bg-white/5 text-[#C2410C] dark:text-orange-200 border border-[#FF641E]/25 dark:border-white/10">
                    {activeSkill.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                  {activeSkill.name}
                </h3>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold text-[#D94A10] dark:text-[#FF8A50]">
                    {activeSkill.level}
                  </span>
                  <span className="text-xs text-slate-400" aria-hidden="true">•</span>
                  <span className="text-xs font-mono text-slate-600 dark:text-gray-300">
                    {activeSkill.exp}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed mb-6">
                  {activeSkill.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-gray-400 mb-2">
                  Connected Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {visibleEdges
                    .filter(([a, b]) => a === activeSkill.name || b === activeSkill.name)
                    .map(([a, b]) => (a === activeSkill.name ? b : a))
                    .map((peer) => (
                      <button
                        type="button"
                        key={peer}
                        onClick={() => setActiveSkillName(peer)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-white/5 hover:bg-[#FF641E] hover:text-white text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/10 transition-colors"
                      >
                        {peer}
                      </button>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
