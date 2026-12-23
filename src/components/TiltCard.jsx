import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

/**
 * 3D cursor-tracked tilt card with an optional radial orange spotlight overlay.
 * GPU-composited and automatically falls back to static transform for reduced-motion users.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  spotlight = true,
  spotlightColor = 'rgba(255, 100, 30, 0.16)',
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const spotX = useMotionValue(-1000);
  const spotY = useMotionValue(-1000);
  const spotOpacity = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.5 };
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 220, damping: 26 });

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const normX = (px / rect.width) * 2 - 1;
    const normY = (py / rect.height) * 2 - 1;

    rotateXRaw.set(-normY * maxTilt);
    rotateYRaw.set(normX * maxTilt);
    spotX.set(px);
    spotY.set(py);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative will-change-transform ${className}`}
      {...props}
    >
      {spotlight && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
          style={{
            background: spotlightBg,
            opacity: smoothOpacity,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
