'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function PageLoader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check if user has already seen loader in this session or prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(100);
      setIsDone(true);
      onComplete?.();
      return;
    }

    const duration = 1350; // ~1.35 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressFraction = Math.min(1, elapsed / duration);
      
      // easeInOutCubic
      const eased =
        progressFraction < 0.5
          ? 4 * progressFraction * progressFraction * progressFraction
          : 1 - Math.pow(-2 * progressFraction + 2, 3) / 2;

      const currentVal = Math.floor(eased * 100);
      setProgress(currentVal);

      if (progressFraction < 1) {
        requestAnimationFrame(animate);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsDone(true);
          onComplete?.();
        }, 220);
      }
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="mizania-loader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            opacity: 0.95,
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1120] text-white select-none overflow-hidden"
        >
          {/* Ambient Thermal Gradients */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#367BFF]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#22C7D8]/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow delay-700" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Center Brand Block */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center z-10 px-6"
          >
            {/* Animated Thermal Emblem */}
            <div className="relative mb-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#101C3A] via-[#367BFF] to-[#22C7D8] p-[2px] shadow-thermal-glow"
              >
                <div className="w-full h-full bg-[#0B1120] rounded-2xl flex items-center justify-center">
                  <span className="text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-[#22C7D8] via-[#367BFF] to-[#8B5CF6] bg-clip-text text-transparent">
                    M
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Brand Title */}
            <h1 className="text-3xl md:text-4xl font-black tracking-wider uppercase text-white mb-2">
              MIZANIA
            </h1>

            {/* Slogan */}
            <p className="text-xs md:text-sm font-medium tracking-widest text-[#22C7D8] uppercase mb-8">
              Understand Your Money. Control Your Future.
            </p>

            {/* Thermal Progress Bar */}
            <div className="w-64 md:w-80 h-1.5 bg-slate-800/80 rounded-full overflow-hidden relative shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#367BFF] via-[#22C7D8] to-[#8B5CF6] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Counter 000 -> 100 */}
            <div className="mt-4 font-mono text-sm tracking-widest text-slate-400">
              {progress.toString().padStart(3, '0')}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
