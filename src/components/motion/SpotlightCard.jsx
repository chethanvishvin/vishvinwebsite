import { useRef } from 'react';
import './motion.css';

/**
 * Interactive pointer-tracking spotlight card using CSS custom properties (--mx, --my).
 * Zero React re-renders on pointer movement.
 */
export default function SpotlightCard({
  as = 'div',
  variant = 'light',
  className = '',
  style = {},
  onMouseMove,
  children,
  ...rest
}) {
  const cardRef = useRef(null);
  const Component = as;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    if (onMouseMove) onMouseMove(e);
  };

  const variantClass = variant === 'dark' ? 'spotlight-card--dark' : 'spotlight-card--light';

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${variantClass} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
}

