import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const PRECISION_EASE = [0.16, 1, 0.3, 1];

function getEraLabel(yearStr) {
  const yr = parseInt(yearStr, 10);
  if (yr <= 2019) return 'FOUNDATION & OPERATIONS';
  if (yr <= 2022) return 'STATEWIDE INFRASTRUCTURE SCALE';
  if (yr <= 2025) return 'SMART GRID & ZERO TRUST';
  return 'SOVEREIGN OT CYBER RESILIENCE';
}

export default function JourneyTimeline({ timeline }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const cardRef = useRef(null);
  const railWrapperRef = useRef(null);
  const activeIdxRef = useRef(0);
  const lastWheelRef = useRef(0);
  const isHoveringRef = useRef(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const railItemRefs = useRef([]);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    activeIdxRef.current = activeIdx;
    // Scroll ONLY the horizontal rail container (never the vertical page window)
    const rail = railWrapperRef.current;
    const activeNode = railItemRefs.current[activeIdx];
    if (rail && activeNode && rail.scrollWidth > rail.clientWidth) {
      const targetLeft =
        activeNode.offsetLeft - rail.clientWidth / 2 + activeNode.offsetWidth / 2;
      rail.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeIdx]);

  const goTo = (nextIdx) => {
    const clamped = Math.max(0, Math.min(nextIdx, timeline.length - 1));
    if (clamped === activeIdxRef.current) return;
    setDirection(clamped > activeIdxRef.current ? 1 : -1);
    setActiveIdx(clamped);
  };

  // Auto-advance through milestones unless hovered, paused, or completed at final milestone
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return undefined;
    const timer = setInterval(() => {
      if (!isHoveringRef.current) {
        setActiveIdx((prev) => {
          if (prev >= timeline.length - 1) {
            return prev;
          }
          setDirection(1);
          return prev + 1;
        });
      }
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, timeline.length]);

  // Smooth wheel handler for Timeline Card - locks scroll inside component until complete
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const handleWheel = (e) => {
      const maxIdx = timeline.length - 1;
      if (e.deltaY > 0) {
        if (activeIdxRef.current < maxIdx) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelRef.current >= 220) {
            lastWheelRef.current = now;
            setDirection(1);
            setActiveIdx((prev) => Math.min(prev + 1, maxIdx));
          }
        }
      } else if (e.deltaY < 0) {
        if (activeIdxRef.current > 0) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelRef.current >= 220) {
            lastWheelRef.current = now;
            setDirection(-1);
            setActiveIdx((prev) => Math.max(prev - 1, 0));
          }
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [timeline.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goTo(activeIdxRef.current + 1);
      } else {
        goTo(activeIdxRef.current - 1);
      }
    }
  };

  const currentItem = timeline[activeIdx];
  const progressPct = (activeIdx / Math.max(timeline.length - 1, 1)) * 100;
  const circleRadius = 22;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const circleOffset = circleCircumference - ((activeIdx + 1) / timeline.length) * circleCircumference;

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
      {/* ── TOP INTERACTIVE CHRONOLOGICAL RAIL (TECH MAHINDRA STYLE) ── */}
      <div ref={railWrapperRef} className="journey-rail-wrapper">
        <div className="journey-rail-track" aria-label="Timeline Years">
          {/* Base rail line */}
          <div className="journey-rail-line-bg" aria-hidden="true" />

          {/* Animated active progress rail line */}
          <motion.div
            className="journey-rail-line-fill"
            aria-hidden="true"
            animate={{ width: `${progressPct}%` }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: PRECISION_EASE }}
          />

          {timeline.map((item, i) => {
            const isActive = i === activeIdx;
            const isPast = i < activeIdx;
            return (
              <button
                key={item.year}
                type="button"
                ref={(el) => {
                  railItemRefs.current[i] = el;
                }}
                onClick={() => goTo(i)}
                className={`journey-rail-node${isActive ? ' active' : ''}${isPast ? ' past' : ''}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="journey-rail-dot-wrap">
                  {isActive && !shouldReduceMotion && (
                    <motion.span
                      className="journey-rail-pulse"
                      animate={{ scale: [1, 1.9, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  <span className="journey-rail-dot">
                    <span className="journey-rail-dot-core" />
                  </span>
                </span>
                <span className="journey-rail-year">{item.year}</span>
                {isActive && (
                  <motion.span
                    layoutId="journey-active-underline"
                    className="journey-rail-underline"
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: PRECISION_EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── MAIN KINETIC SHOWCASE STAGE ── */}
      <div
        ref={cardRef}
        className="showcase-card-compact timeline-showcase-card journey-stage-card"
        onMouseEnter={() => {
          isHoveringRef.current = true;
          setIsPaused(true);
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
          setIsPaused(false);
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="journey-stage-inner">
          {/* LEFT: Kinetic Giant Year Display + Orbital Milestone Ring */}
          <div className="journey-year-col">
            <div className="journey-era-badge">
              <span className="journey-era-dot" aria-hidden="true" />
              <span>{getEraLabel(currentItem.year)}</span>
            </div>

            <div className="journey-year-viewport">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentItem.year}
                  custom={direction}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: direction * 28, filter: 'blur(6px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -direction * 28, filter: 'blur(4px)' }
                  }
                  transition={{ duration: 0.42, ease: PRECISION_EASE }}
                  className="journey-giant-year"
                >
                  {currentItem.year}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Orbital SVG Progress Ring + Vertical Year Neighbor Preview */}
            <div className="journey-orbital-row">
              <div className="journey-orbital-wrap">
                <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
                  <circle
                    cx="27"
                    cy="27"
                    r={circleRadius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    cx="27"
                    cy="27"
                    r={circleRadius}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circleCircumference}
                    animate={{ strokeDashoffset: circleOffset }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: PRECISION_EASE }}
                    transform="rotate(-90 27 27)"
                  />
                </svg>
                <span className="journey-orbital-count">
                  {String(activeIdx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="journey-orbital-meta">
                <div className="journey-orbital-title">
                  Milestone {activeIdx + 1} of {timeline.length}
                </div>
                <div className="journey-orbital-hint">
                  Scroll, click year, or use arrows
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Staggered Animated Milestone Narrative */}
          <div className="journey-content-col">
            <div className="journey-content-topbar">
              <span className="journey-month-tag">JANUARY {currentItem.year}</span>

              <div className="journey-controls">
                <button
                  type="button"
                  aria-label={isPaused ? 'Resume Autoplay' : 'Pause Autoplay'}
                  onClick={() => setIsPaused((p) => !p)}
                  className="journey-ctrl-btn"
                  title={isPaused ? 'Play' : 'Pause'}
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
                <button
                  type="button"
                  aria-label="Previous Milestone"
                  onClick={() => goTo(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  className="journey-ctrl-btn"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label="Next Milestone"
                  onClick={() => goTo(activeIdx + 1)}
                  disabled={activeIdx === timeline.length - 1}
                  className="journey-ctrl-btn"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="journey-animated-body">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentItem.year}
                  custom={direction}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction * 26 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -direction * 22 }
                  }
                  transition={{ duration: 0.4, ease: PRECISION_EASE }}
                >
                  <h3 className="journey-event-heading">{currentItem.event}</h3>

                  {currentItem.bulletPoints && (
                    <motion.ul
                      className="journey-bullets-list"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: {},
                        visible: {
                          transition: {
                            staggerChildren: shouldReduceMotion ? 0 : 0.075,
                            delayChildren: shouldReduceMotion ? 0 : 0.08,
                          },
                        },
                      }}
                    >
                      {currentItem.bulletPoints.map((bp, idx) => (
                        <motion.li
                          key={idx}
                          variants={{
                            hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.36, ease: PRECISION_EASE },
                            },
                          }}
                        >
                          <span className="journey-bullet-marker" aria-hidden="true" />
                          <span>{bp}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Auto-Advance Progress Sweep */}
        <div className="journey-autoplay-bar-track" aria-hidden="true">
          {!isPaused && !shouldReduceMotion && activeIdx < timeline.length - 1 && (
            <motion.div
              key={activeIdx}
              className="journey-autoplay-bar-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.5, ease: 'linear' }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
