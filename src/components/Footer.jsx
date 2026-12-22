import React from 'react';
import { ArrowUp, Mail, Phone, Heart } from 'lucide-react';
import { LinkedinIcon, GithubIcon, UpworkIcon } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#ECE9E4] dark:bg-[#070A11] border-t border-slate-200 dark:border-white/10 pt-16 pb-12 overflow-hidden transition-colors duration-300">
      {/* Subtle orange accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-[#FF641E] to-transparent" />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          {/* Brand & Role */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF641E] to-[#FFA270] flex items-center justify-center text-white font-bold text-xs">
                KM
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                Kundan <span className="text-[#FF641E]">Manjhi</span>
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-gray-400 font-medium">
              Full Stack .NET Developer • 7+ Years Experience
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600 dark:text-gray-400">
            <a href="#home" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/kundan-manjhi-239204103/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/kundanmanjhi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.upwork.com/freelancers/kundanm8?viewMode=1"
              target="_blank"
              rel="noreferrer"
              aria-label="Upwork"
              className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] transition-all"
            >
              <UpworkIcon className="w-4 h-4" />
            </a>

            <a
              href="mailto:kundannirala7@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-gray-400 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-full bg-[#FF641E]/15 dark:bg-[#FF641E]/20 hover:bg-[#FF641E] border border-[#FF641E]/40 text-[#C2410C] dark:text-[#FF8A50] hover:text-white flex items-center justify-center transition-all ml-2"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="pt-8 border-t border-slate-300/70 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-gray-400">
          <div>
            © 2026 Kundan Manjhi. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Built with React, Vite & Framer Motion</span>
            <span>•</span>
            <span className="text-[#C2410C] dark:text-[#FF8A50] font-medium">High Performance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
