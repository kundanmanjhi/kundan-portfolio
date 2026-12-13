import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower({ isHeroActive, mousePos }) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      setIsTouchDevice(true);
    }
  }, []);

  if (isTouchDevice || !isHeroActive) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer ambient glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: 80,
          height: 80,
          x: -40,
          y: -40,
          background: 'radial-gradient(circle, rgba(255,100,30,0.3) 0%, rgba(255,100,30,0) 70%)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
      />

      {/* Trailing orange circle */}
      <motion.div
        className="absolute rounded-full border border-[#FF641E]/60 bg-[#FF641E]/10 backdrop-blur-xs"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: 32,
          height: 32,
          x: -16,
          y: -16,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'easeInOut',
        }}
      />

      {/* Precision cursor dot / arrow badge */}
      <motion.div
        className="absolute"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          x: 2,
          y: 2,
        }}
      >
        <div className="relative">
          {/* Custom Stylized Pointer Arrow */}
          <svg
            className="w-7 h-7 drop-shadow-[0_2px_10px_rgba(255,100,30,0.8)]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
              fill="#FFFFFF"
              stroke="#FF641E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute -right-2 -bottom-2 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF641E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF641E]"></span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
