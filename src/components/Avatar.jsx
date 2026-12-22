import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Rocket, Lightbulb } from 'lucide-react';

export default function Avatar() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Decorative Tech Stack Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute -top-4 right-4 md:right-6 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-gray-900 shadow-xl border border-orange-200/80 backdrop-blur-md"
      >
        <span className="flex h-2 w-2 relative" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF641E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF641E]"></span>
        </span>
        <span className="text-xs font-semibold tracking-wide">
          .NET • React • AI
        </span>
      </motion.div>

      {/* 3D Perspective Avatar Container */}
      <div
        className="relative perspective-1000 w-full"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white dark:border-white/20 bg-gradient-to-b from-[#FF641E]/15 via-orange-100/40 dark:via-orange-950/20 to-slate-900/10 dark:to-black/40 backdrop-blur-sm"
          style={{
            transformStyle: 'preserve-3d',
            boxShadow: '0 25px 60px -15px rgba(255,100,30,0.3), 0 0 35px rgba(255,100,30,0.15)',
          }}
        >
          {/* Ambient Inner Lighting Glow */}
          <div className="absolute inset-0 bg-radial-at-t from-[#FF641E]/20 via-transparent to-black/30 pointer-events-none z-10" />

          {/* Portrait */}
          <div className="relative aspect-square w-full bg-[#E85918] overflow-hidden">
            <img
              src="/avatar/profile.png"
              alt="Portrait of Kundan Manjhi, Full Stack .NET Developer"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>

          {/* Bottom Desk Edge Highlight / Reflection */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FF641E] to-transparent z-20 opacity-70" />
        </motion.div>
      </div>

      {/* Highlight Pill Cards: stacked cleanly below on mobile–xl to prevent clipping, floating on 2xl+ */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 2xl:mt-0 2xl:flex 2xl:flex-col 2xl:gap-3 2xl:absolute 2xl:-right-12 2xl:top-24 2xl:z-20 2xl:pointer-events-none">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/90 dark:bg-[#0B0F19]/85 border border-slate-200/80 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-slate-900/10 dark:shadow-black/40"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/15 dark:bg-orange-500/20 text-[#FF641E] flex items-center justify-center shrink-0">
            <Code2 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Clean Code</div>
            <div className="text-[11px] text-slate-500 dark:text-gray-400">Maintainable & Scalable</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/90 dark:bg-[#0B0F19]/85 border border-slate-200/80 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-slate-900/10 dark:shadow-black/40 2xl:translate-x-3"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/15 dark:bg-orange-500/20 text-[#FF641E] flex items-center justify-center shrink-0">
            <Rocket className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Modern Tech</div>
            <div className="text-[11px] text-slate-500 dark:text-gray-400">.NET, React, Cloud</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white/90 dark:bg-[#0B0F19]/85 border border-slate-200/80 dark:border-white/15 backdrop-blur-xl shadow-lg shadow-slate-900/10 dark:shadow-black/40"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/15 dark:bg-orange-500/20 text-[#FF641E] flex items-center justify-center shrink-0">
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white">Real Solutions</div>
            <div className="text-[11px] text-slate-500 dark:text-gray-400">Enterprise to Products</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
