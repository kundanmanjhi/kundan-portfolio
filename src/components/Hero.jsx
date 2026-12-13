import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Phone, ArrowRight, Sparkles, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';
import Avatar from './Avatar';
import CursorFollower from './CursorFollower';

export default function Hero({ onOpenContact }) {
  const heroRef = useRef(null);
  const avatarWrapperRef = useRef(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorState, setCursorState] = useState({
    dx: 0,
    dy: 0,
    isHovering: false,
    distance: 0,
  });

  const [lineCoords, setLineCoords] = useState({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    controlX: 0,
    controlY: 0,
    showLine: false,
  });

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const heroRect = heroRef.current.getBoundingClientRect();
    const heroX = e.clientX - heroRect.left;
    const heroY = e.clientY - heroRect.top;

    setMousePos({ x: e.clientX, y: e.clientY });

    // Calculate avatar center point relative to hero container
    let avatarCenter = { x: heroRect.width * 0.72, y: heroRect.height * 0.45 };
    if (avatarWrapperRef.current) {
      const aRect = avatarWrapperRef.current.getBoundingClientRect();
      avatarCenter = {
        x: aRect.left - heroRect.left + aRect.width * 0.5,
        y: aRect.top - heroRect.top + aRect.height * 0.35, // Kundan's head height
      };
    }

    // Normalized relative offset (-1 to +1)
    const dx = (heroX - avatarCenter.x) / (heroRect.width * 0.45);
    const dy = (heroY - avatarCenter.y) / (heroRect.height * 0.45);
    const distance = Math.hypot(dx, dy);

    setCursorState({
      dx: Math.max(-1, Math.min(1, dx)),
      dy: Math.max(-1, Math.min(1, dy)),
      isHovering: true,
      distance,
    });

    // Calculate dynamic curved dashed line from avatar eyes to cursor
    const startX = avatarCenter.x;
    const startY = avatarCenter.y;
    const endX = heroX;
    const endY = heroY;
    // Curved control point arching upwards
    const controlX = (startX + endX) / 2 + (startX - endX) * 0.15;
    const controlY = Math.min(startY, endY) - 50;

    setLineCoords({
      startX,
      startY,
      endX,
      endY,
      controlX,
      controlY,
      showLine: true,
    });
  };

  const handleMouseEnter = () => {
    setCursorState((prev) => ({ ...prev, isHovering: true }));
  };

  const handleMouseLeave = () => {
    setCursorState({
      dx: 0,
      dy: 0,
      isHovering: false,
      distance: 0,
    });
    setLineCoords((prev) => ({ ...prev, showLine: false }));
  };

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
    window.open('https://linkedin.com/in/kundan-manjhi', '_blank');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#1A0A03] via-[#0E0602] to-[#0B0F19] cursor-default"
    >
      {/* Background Radiant Orange Lighting (Mockup Aesthetic) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Main top warm radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] md:w-[900px] md:h-[650px] bg-gradient-to-b from-[#FF641E]/30 via-[#F4511E]/15 to-transparent rounded-full blur-3xl opacity-80" />
        
        {/* Left ambient highlight */}
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-[#FF641E]/20 rounded-full blur-3xl" />
        
        {/* Right ambient highlight */}
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#F4511E]/20 rounded-full blur-3xl" />

        {/* Decorative Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 100, 30, 0.4) 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      {/* Dynamic Curved Dashed SVG Line Connecting Avatar to Cursor */}
      {lineCoords.showLine && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-30"
          style={{ filter: 'drop-shadow(0 0 6px rgba(255,100,30,0.6))' }}
        >
          <path
            d={`M ${lineCoords.startX} ${lineCoords.startY} Q ${lineCoords.controlX} ${lineCoords.controlY} ${lineCoords.endX} ${lineCoords.endY}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFA270" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF641E" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <circle
            cx={lineCoords.endX}
            cy={lineCoords.endY}
            r="4"
            fill="#FFFFFF"
            stroke="#FF641E"
            strokeWidth="2"
          />
        </svg>
      )}

      {/* Custom Hero Cursor Follower */}
      <CursorFollower isHeroActive={cursorState.isHovering} mousePos={mousePos} />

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
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6 shadow-sm"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-gray-200 tracking-wide">
                Available for New Projects & Roles
              </span>
            </motion.div>

            {/* Introductory Salutation */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl font-medium text-orange-200 tracking-wide mb-1"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-2 leading-[1.05]"
            >
              Kundan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF641E] to-[#FF8A50]">Manjhi</span>
            </motion.h1>

            {/* Role Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-200 mb-6 flex items-center gap-3"
            >
              Full Stack .NET Developer
              <span className="inline-block px-2.5 py-0.5 text-xs font-mono font-semibold rounded-md bg-[#FF641E]/20 text-[#FF8A50] border border-[#FF641E]/30">
                7+ Yrs Exp
              </span>
            </motion.h2>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed mb-8 font-normal"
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
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#FF641E] to-[#F4511E] shadow-[0_10px_25px_-5px_rgba(255,100,30,0.5)] hover:shadow-[0_15px_35px_-5px_rgba(255,100,30,0.7)] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Let's Connect</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <Download className="w-4 h-4 text-[#FF8A50]" />
                <span>Download CV</span>
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-3 pt-2"
            >
              <span className="text-xs uppercase tracking-wider font-semibold text-gray-400 mr-2">
                Connect:
              </span>
              
              <a
                href="https://linkedin.com/in/kundan-manjhi"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] hover:scale-110 transition-all duration-200"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href="https://github.com/kundanmanjhi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] hover:scale-110 transition-all duration-200"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href="mailto:kundan.manjhi@outlook.com"
                aria-label="Send Email"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] hover:scale-110 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="tel:+919876543210"
                aria-label="Call Kundan"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-[#FF641E] hover:border-[#FF641E] hover:scale-110 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
              </a>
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
            <Avatar cursorState={cursorState} />
          </motion.div>

        </div>
      </div>

      {/* Bottom Soft Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-orange-200">Scroll Down</span>
        <div className="w-4 h-7 rounded-full border border-orange-400/40 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-[#FF641E] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
