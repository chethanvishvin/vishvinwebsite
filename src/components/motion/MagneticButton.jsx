import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import './motion.css';

/**
 * Subtle magnetic cursor pull wrapper (max 5px offset) for primary action buttons.
 * Respects reduced-motion preferences cleanly.
 */
export default function MagneticButton({
  children,
  maxPull = 5,
  className = '',
  style = {},
}) {
  const wrapRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.45 });

  const clampPull = (val) => Math.max(-maxPull, Math.min(maxPull, val));

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
    x.set(clampPull(relX * maxPull));
    y.set(clampPull(relY * maxPull));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (shouldReduceMotion) {
    return (
      <span className={`magnetic-btn-wrap ${className}`.trim()} style={style}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-btn-wrap ${className}`.trim()}
      style={{ x: springX, y: springY, ...style }}
    >
      {children}
    </motion.span>
  );
}
