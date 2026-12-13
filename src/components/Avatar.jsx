import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Rocket, Lightbulb, Sparkles } from 'lucide-react';

const POSES = {
  front: '/avatar/front.jpg',
  left: '/avatar/left.jpg',
  right: '/avatar/right.jpg',
  top: '/avatar/top.jpg',
  bottom: '/avatar/bottom.jpg',
};

export default function Avatar({ cursorState }) {
  const [currentPose, setCurrentPose] = useState('front');
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const avatarRef = useRef(null);
  const targetRotRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef(null);

  // Check touch devices
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      setIsTouchDevice(true);
    }
  }, []);

  // Preload all pose images for instantaneous seamless transitions
  useEffect(() => {
    Object.values(POSES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Handle cursor tracking & direction detection
  useEffect(() => {
    if (isTouchDevice) {
      // Gentle idle animation for touch / mobile
      const posesList = ['front', 'top', 'front', 'right', 'front'];
      let idx = 0;
      const interval = setInterval(() => {
        idx = (idx + 1) % posesList.length;
        setCurrentPose(posesList[idx]);
      }, 3500);
      return () => clearInterval(interval);
    }

    if (!cursorState.isHovering) {
      targetRotRef.current = { x: 0, y: 0 };
      setCurrentPose('front');
      return;
    }

    const { dx, dy } = cursorState;
    // Calculate clamped rotation limits: X within [-8, 8], Y within [-12, 12]
    const targetX = Math.max(-8, Math.min(8, -dy * 14));
    const targetY = Math.max(-12, Math.min(12, dx * 20));
    targetRotRef.current = { x: targetX, y: targetY };

    // Determine gaze pose direction based on relative cursor position
    const distance = Math.hypot(dx, dy);

    if (distance < 0.16) {
      setCurrentPose('front');
    } else {
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI; // -180 to 180

      if (angleDeg >= -40 && angleDeg <= 40) {
        setCurrentPose('right');
      } else if (angleDeg > 40 && angleDeg < 140) {
        setCurrentPose('bottom');
      } else if (angleDeg < -40 && angleDeg > -140) {
        setCurrentPose('top');
      } else {
        setCurrentPose('left');
      }
    }
  }, [cursorState, isTouchDevice]);

  // Smooth lerping interpolation loop for natural movement
  useEffect(() => {
    let currentX = 0;
    let currentY = 0;

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animateLoop = () => {
      currentX = lerp(currentX, targetRotRef.current.x, 0.12);
      currentY = lerp(currentY, targetRotRef.current.y, 0.12);

      setRotation({
        x: Math.round(currentX * 100) / 100,
        y: Math.round(currentY * 100) / 100,
      });

      animFrameRef.current = requestAnimationFrame(animateLoop);
    };

    animFrameRef.current = requestAnimationFrame(animateLoop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none" ref={avatarRef}>
      {/* Decorative Interactive Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute -top-7 right-4 md:right-8 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-gray-900 shadow-xl border border-orange-200/80 backdrop-blur-md"
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF641E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF641E]"></span>
        </span>
        <span className="text-xs font-semibold tracking-wide">
          Move your cursor here, I'll look! <span className="inline-block animate-bounce">👀</span>
        </span>
      </motion.div>

      {/* 3D Perspective Avatar Container */}
      <div
        className="relative perspective-1000 w-full"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 bg-gradient-to-b from-[#FF641E]/15 via-orange-950/20 to-black/40 backdrop-blur-sm"
          style={{
            transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.08s ease-out',
            boxShadow: '0 25px 60px -15px rgba(255,100,30,0.3), 0 0 35px rgba(255,100,30,0.15)',
          }}
        >
          {/* Ambient Inner Lighting Glow */}
          <div className="absolute inset-0 bg-radial-at-t from-[#FF641E]/20 via-transparent to-black/30 pointer-events-none z-10" />

          {/* Active Avatar Image Layers with Smooth Opacity Crossfade */}
          <div className="relative aspect-square w-full bg-[#E85918] overflow-hidden">
            {Object.entries(POSES).map(([poseKey, src]) => (
              <img
                key={poseKey}
                src={src}
                alt={`Kundan Manjhi looking ${poseKey}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ease-out ${
                  currentPose === poseKey ? 'opacity-100 scale-100' : 'opacity-0 scale-102 pointer-events-none'
                }`}
                loading="eager"
              />
            ))}
          </div>

          {/* Bottom Desk Edge Highlight / Reflection */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FF641E] to-transparent z-20 opacity-70" />

          {/* Live Gaze Direction Indicator (Subtle overlay pill) */}
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-orange-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF641E] animate-pulse" />
            <span>Pose: {currentPose.toUpperCase()}</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Pill Cards (from Hero Mockup) */}
      <div className="hidden lg:flex flex-col gap-3 absolute -right-20 top-24 z-20 pointer-events-none">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0B0F19]/80 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-[#FF641E] flex items-center justify-center font-bold">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Clean Code</div>
            <div className="text-[10px] text-gray-400">Maintainable & Scalable</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0B0F19]/80 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40 translate-x-4"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-[#FF641E] flex items-center justify-center font-bold">
            <Rocket className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Modern Tech</div>
            <div className="text-[10px] text-gray-400">.NET 8/10, React, Cloud</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0B0F19]/80 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40"
        >
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-[#FF641E] flex items-center justify-center font-bold">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Real Solutions</div>
            <div className="text-[10px] text-gray-400">Enterprise to Products</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
