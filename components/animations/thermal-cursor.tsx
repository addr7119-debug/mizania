'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function ThermalCursor() {
  const [isVisible, setIsVisible] = useState(false);

  // Smooth springs for cursor follower
  const springConfig = { damping: 28, stiffness: 220, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    // Only enable on pointer-capable desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const moveHandler = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const leaveHandler = () => setIsVisible(false);
    const enterHandler = () => setIsVisible(true);

    window.addEventListener('mousemove', moveHandler);
    document.addEventListener('mouseleave', leaveHandler);
    document.addEventListener('mouseenter', enterHandler);

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      document.removeEventListener('mouseleave', leaveHandler);
      document.removeEventListener('mouseenter', enterHandler);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-50 rounded-full blur-[45px] opacity-35 dark:opacity-45 mix-blend-screen transition-opacity duration-300"
      style={{
        left: cursorX,
        top: cursorY,
        translateX: '-50%',
        translateY: '-50%',
        width: 320,
        height: 320,
        background:
          'radial-gradient(circle, rgba(34,199,216,0.3) 0%, rgba(54,123,255,0.2) 40%, rgba(139,92,246,0.15) 70%, transparent 100%)',
      }}
    />
  );
}
