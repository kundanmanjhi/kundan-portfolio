import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Subtle cursor-magnetic wrapper for buttons and icon links.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, { stiffness: 320, damping: 20, mass: 0.4 });
  const y = useSpring(yRaw, { stiffness: 320, damping: 20, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    xRaw.set((e.clientX - centerX) * strength);
    yRaw.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    xRaw.set(0);
    yRaw.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
