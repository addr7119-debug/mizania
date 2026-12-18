'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SpringCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'blue' | 'cyan' | 'emerald' | 'heat' | 'purple' | 'none';
  onClick?: () => void;
}

export function SpringCard({
  children,
  className = '',
  glow = 'blue',
  onClick,
}: SpringCardProps) {
  const glowClasses = {
    blue: 'hover:shadow-thermal-glow hover:border-mizania-electricBlue/40',
    cyan: 'hover:shadow-thermal-cyan hover:border-mizania-cyan/40',
    emerald: 'hover:shadow-thermal-emerald hover:border-mizania-emerald/40',
    heat: 'hover:shadow-thermal-heat hover:border-mizania-orange/40',
    purple: 'hover:shadow-[0_0_25px_-5px_rgba(139,92,246,0.35)] hover:border-mizania-purple/40',
    none: '',
  };

  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.008,
        transition: { type: 'spring', stiffness: 320, damping: 18 }, // Lumora Hover Spring
      }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`relative rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-mizania-darkCard shadow-sm transition-all duration-300 ${glowClasses[glow]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
