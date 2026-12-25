import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
} from 'framer-motion';

export const LUXE_EASE = [0.22, 1, 0.36, 1];
export const CURTAIN_EASE = [0.76, 0, 0.24, 1];

/**
 * Lightweight GPU-only top scroll progress hairline
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.002,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] bg-gradient-to-r from-[#204A4D] via-[#4C7A7B] to-[#B46A4E] pointer-events-none will-change-transform"
    />
  );
}

/**
 * Disabled heavy blur/blend aura for locked 60fps performance
 */
export function AmbientCursorAura() {
  return null;
}

/**
 * Smooth GPU-composited masked line reveal
 */
export function MaskLine({ children, delay = 0, className = '' }) {
  return (
    <span className="block overflow-hidden pb-1 -mb-1">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.72, delay, ease: LUXE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Hero line reveal (transform + opacity only, zero blur)
 */
export function HeroMaskLine({ children, delay = 0, className = '' }) {
  return (
    <span className="block overflow-hidden pb-2 -mb-2">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: LUXE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Snappy compositor-only rise reveal
 */
export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: LUXE_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * GPU-friendly reveal image frame (transform + opacity — replaces heavy clipPath)
 */
export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  immediate = false,
}) {
  const animProps = immediate
    ? {
        initial: { opacity: 0, y: 26, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
      }
    : {
        initial: { opacity: 0, y: 28, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, amount: 0.12 },
      };

  return (
    <motion.div
      {...animProps}
      transition={{ duration: 0.85, delay, ease: LUXE_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={immediate ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

/**
 * Silky image window with smooth CSS hover zoom (zero scroll-jank listeners)
 */
export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  children,
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}

/**
 * Subtle magnetic button interaction wrapper (lightweight spring)
 */
export function Magnetic({ children, strength = 0.18, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 24 });
  const sy = useSpring(y, { stiffness: 300, damping: 24 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Rotating circular architectural emblem (lightweight pure CSS spin)
 */
export function RotatingStamp({ text = 'ARCHITECTURE WONDERS · EST. 2023 · ', className = '' }) {
  return (
    <div className={`relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-slow-spin"
        aria-hidden="true"
      >
        <defs>
          <path
            id="awCirclePath"
            d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
          />
        </defs>
        <text
          fill="#204A4D"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.8"
          className="uppercase font-sans"
        >
          <textPath href="#awCirclePath">{text}</textPath>
        </text>
      </svg>
      <div className="absolute w-9 h-9 rounded-full bg-studio-coral/15 border border-studio-coral/35 flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-studio-coral" />
      </div>
    </div>
  );
}
