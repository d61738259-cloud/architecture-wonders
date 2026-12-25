import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';
import { CURTAIN_EASE } from './MotionPrimitives';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="aw-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.75 } }}
          className="fixed inset-0 z-[9999] pointer-events-none"
        >
          {/* Left sliding architectural panel */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '-100%', transition: { duration: 0.85, ease: CURTAIN_EASE } }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#EFECE5] border-r border-[#DED7C9]"
          />
          {/* Right sliding architectural panel */}
          <motion.div
            initial={{ x: '0%' }}
            exit={{ x: '100%', transition: { duration: 0.85, ease: CURTAIN_EASE } }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#EFECE5] border-l border-[#DED7C9]"
          />

          {/* Center Logo & Expanding Hairline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center"
          >
            <img
              src={logo}
              alt="Architecture Wonders"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <div className="mt-7 w-40 h-[1.5px] bg-[#D8CEBE] overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gradient-to-r from-[#204A4D] to-[#B46A4E]"
              />
            </div>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-4 text-[10px] uppercase tracking-[0.34em] text-[#204A4D] font-semibold"
            >
              Quiet Architecture · Interiors
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
