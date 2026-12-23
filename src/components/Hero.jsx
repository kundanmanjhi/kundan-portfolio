import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Phone, ArrowRight, Sparkles, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, UpworkIcon } from './Icons';
import confetti from 'canvas-confetti';
import Avatar from './Avatar';
import ParticleCanvas from './ParticleCanvas';
import MagneticButton from './MagneticButton';

export default function Hero({ onOpenContact }) {
  const heroRef = useRef(null);
  const avatarWrapperRef = useRef(null);

  const handleDownloadCV = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF641E', '#F4511E', '#FFFFFF', '#FFA270'],
    });

    // Provide CV download or preview
    const link = document.createElement('a');
    link.href = '#contact';
    link.setAttribute('download', 'Kundan_Manjhi_FullStack_NET_Resume.pdf');
    // Open resume or scroll to contact
    window.open('https://www.linkedin.com/in/kundan-manjhi-239204103/', '_blank');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF1E8] via-[#FFF8F3] to-[#FAF9F7] dark:from-[#1A0A03] dark:via-[#0E0602] dark:to-[#0B0F19] cursor-default transition-colors duration-300"
    >
      {/* Background Radiant Orange Lighting (Mockup Aesthetic) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Main top warm radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] md:w-[900px] md:h-[650px] bg-gradient-to-b from-[#FF641E]/18 via-[#F4511E]/8 to-transparent dark:from-[#FF641E]/30 dark:via-[#F4511E]/15 dark:to-transparent rounded-full blur-3xl opacity-80" />
        
        {/* Left ambient highlight */}
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-[#FF641E]/12 dark:bg-[#FF641E]/20 rounded-full blur-3xl" />
        
        {/* Right ambient highlight */}
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#F4511E]/12 dark:bg-[#F4511E]/20 rounded-full blur-3xl" />

        {/* Interactive 2D Particle / Constellation Field */}
        <ParticleCanvas />
      </div>

      {/* Main Container Content */}
      <div className="container mx-auto px-6 max-w-7xl relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & Actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/15 backdrop-blur-md mb-6 shadow-sm"
            >
              <span className="flex h-2.5 w-2.5 relative" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-700 dark:text-gray-200 tracking-wide">
                Available for New Projects & Roles
              </span>
            </motion.div>

            {/* Introductory Salutation */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl font-medium text-[#C2410C] dark:text-orange-200 tracking-wide mb-1"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white mb-2 leading-[1.05]"
            >
              Kundan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FF8A50]">Manjhi</span>
            </motion.h1>

            {/* Role Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 dark:text-gray-200 mb-6 flex flex-wrap items-center gap-3"
            >
              Full Stack .NET Developer
              <span className="inline-block px-2.5 py-0.5 text-xs font-mono font-semibold rounded-md bg-[#FF641E]/10 dark:bg-[#FF641E]/20 text-[#C2410C] dark:text-[#FF8A50] border border-[#FF641E]/30">
                7+ Yrs Exp
              </span>
            </motion.h2>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-xl leading-relaxed mb-8 font-normal"
            >
              7+ years of experience building scalable web applications, REST APIs, modern user interfaces, and real-world business solutions across government, healthcare, insurance, and enterprise ecosystems.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <MagneticButton>
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#FF641E] to-[#F4511E] shadow-[0_10px_25px_-5px_rgba(255,100,30,0.5)] hover:shadow-[0_15px_35px_-5px_rgba(255,100,30,0.7)] hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <span>Let's Connect</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={handleDownloadCV}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-slate-800 dark:text-white bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-300/80 dark:border-white/20 backdrop-blur-md shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <Download className="w-4 h-4 text-[#EA580C] dark:text-[#FF8A50]" />
                  <span>Download CV</span>
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-3 pt-2"
            >
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-gray-400 mr-2">
                Connect:
              </span>
              
              <MagneticButton strength={0.35}>
                <a
                  href="https://www.linkedin.com/in/kundan-manjhi-239204103/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] shadow-sm shadow-slate-900/5 dark:shadow-none hover:scale-110 transition-all duration-200"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href="https://github.com/kundanmanjhi"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] shadow-sm shadow-slate-900/5 dark:shadow-none hover:scale-110 transition-all duration-200"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href="https://www.upwork.com/freelancers/kundanm8?viewMode=1"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Upwork Profile"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] shadow-sm shadow-slate-900/5 dark:shadow-none hover:scale-110 transition-all duration-200"
                >
                  <UpworkIcon className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href="mailto:kundannirala7@gmail.com"
                  aria-label="Send Email"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] shadow-sm shadow-slate-900/5 dark:shadow-none hover:scale-110 transition-all duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.35}>
                <a
                  href="tel:+918295791904"
                  aria-label="Call Kundan"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] shadow-sm shadow-slate-900/5 dark:shadow-none hover:scale-110 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Character & Desk Avatar */}
          <motion.div
            ref={avatarWrapperRef}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <Avatar />
          </motion.div>

        </div>
      </div>

      {/* Bottom Soft Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#C2410C] dark:text-orange-200">Scroll Down</span>
        <div className="w-4 h-7 rounded-full border border-[#FF641E]/50 dark:border-orange-400/40 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-[#FF641E] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
