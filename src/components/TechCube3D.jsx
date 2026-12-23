import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const FACES = [
  { label: '.NET', sub: 'Core / MVC', transform: 'rotateY(0deg) translateZ(56px)' },
  { label: 'C#', sub: 'Backend', transform: 'rotateY(90deg) translateZ(56px)' },
  { label: 'React', sub: 'Frontend', transform: 'rotateY(180deg) translateZ(56px)' },
  { label: 'Blazor', sub: 'Full Stack', transform: 'rotateY(-90deg) translateZ(56px)' },
  { label: 'SQL', sub: 'Server / PG', transform: 'rotateX(90deg) translateZ(56px)' },
  { label: 'AI', sub: 'Workflows', transform: 'rotateX(-90deg) translateZ(56px)' },
];

/**
 * Interactive CSS 3D cube (0 KB WebGL dependency) that auto-rotates gently
 * and lets visitors drag to spin it in any direction.
 */
export default function TechCube3D() {
  const prefersReducedMotion = useReducedMotion();
  const [rotation, setRotation] = useState({ x: -18, y: 28 });
  const [isDragging, setIsDragging] = useState(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    setIsDragging(true);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    setRotation((prev) => ({
      x: prev.x - dy * 0.55,
      y: prev.y + dx * 0.55,
    }));
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <div
        role="img"
        aria-label="Interactive 3D tech stack cube displaying .NET, C#, React, Blazor, SQL, and AI. Drag to rotate."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-32 h-32 flex items-center justify-center touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '650px' }}
      >
        <motion.div
          animate={
            isDragging || prefersReducedMotion
              ? { rotateX: rotation.x, rotateY: rotation.y }
              : {
                  rotateX: [rotation.x, rotation.x + 14, rotation.x - 10, rotation.x],
                  rotateY: [rotation.y, rotation.y + 360],
                }
          }
          transition={
            isDragging || prefersReducedMotion
              ? { type: 'spring', stiffness: 180, damping: 22 }
              : {
                  rotateX: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
                  rotateY: { duration: 22, repeat: Infinity, ease: 'linear' },
                }
          }
          className="relative w-28 h-28"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {FACES.map((face) => (
            <div
              key={face.label}
              style={{ transform: face.transform }}
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF641E]/25 via-white/90 to-orange-100/80 dark:from-[#FF641E]/30 dark:via-[#141928]/90 dark:to-[#0B0F19]/95 border border-[#FF641E]/45 shadow-lg shadow-orange-500/20 backdrop-blur-md flex flex-col items-center justify-center backface-visible"
            >
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
                {face.label}
              </span>
              <span className="text-[10px] font-mono font-semibold text-[#C2410C] dark:text-orange-200 uppercase tracking-wider">
                {face.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
      <span className="text-[11px] font-mono text-slate-500 dark:text-gray-400">
        Drag to spin 3D stack
      </span>
    </div>
  );
}
