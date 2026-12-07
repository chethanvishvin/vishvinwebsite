import { useEffect, useRef } from 'react';
import './motion.css';

const GRID_STEP = 56;
const CURSOR_RADIUS = 175;
const MAX_PULSES = 14;

/**
 * 60fps architectural telemetry blueprint canvas for dark hero/telemetry sections.
 * Automatically pauses when off-screen or when prefers-reduced-motion is enabled.
 */
export default function TelemetryGridCanvas({
  className = '',
  style = {},
  opacity = 0.9,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const pulses = [];

    const createPulse = () => {
      const cols = Math.max(2, Math.floor(width / GRID_STEP));
      const rows = Math.max(2, Math.floor(height / GRID_STEP));
      const horizontal = Math.random() > 0.45;
      const isAmber = Math.random() < 0.28;
      return {
        horizontal,
        track: horizontal
          ? Math.floor(Math.random() * rows) * GRID_STEP
          : Math.floor(Math.random() * cols) * GRID_STEP,
        pos: Math.random() * (horizontal ? width : height),
        dir: Math.random() > 0.5 ? 1 : -1,
        speed: 0.7 + Math.random() * 1.15,
        length: 64 + Math.random() * 76,
        color: isAmber ? '245, 158, 11' : '0, 229, 255',
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = (parent || canvas).getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (pulses.length === 0) {
        for (let i = 0; i < MAX_PULSES; i += 1) {
          pulses.push(createPulse());
        }
      }
    };

    const drawGridAndNodes = () => {
      ctx.clearRect(0, 0, width, height);

      // Base 1px blueprint grid
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = 0; x <= width; x += GRID_STEP) {
        const crispX = x + 0.5;
        ctx.moveTo(crispX, 0);
        ctx.lineTo(crispX, height);
      }
      for (let y = 0; y <= height; y += GRID_STEP) {
        const crispY = y + 0.5;
        ctx.moveTo(0, crispY);
        ctx.lineTo(width, crispY);
      }
      ctx.stroke();

      // Grid intersection nodes (brighten subtly near pointer)
      for (let x = 0; x <= width; x += GRID_STEP) {
        for (let y = 0; y <= height; y += GRID_STEP) {
          let nodeAlpha = 0.14;
          let radius = 1.1;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < CURSOR_RADIUS) {
              const boost = 1 - dist / CURSOR_RADIUS;
              nodeAlpha = 0.14 + boost * 0.55;
              radius = 1.1 + boost * 1.4;
            }
          }

          ctx.fillStyle = `rgba(0, 229, 255, ${nodeAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x + 0.5, y + 0.5, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const stepPulses = () => {
      for (let i = 0; i < pulses.length; i += 1) {
        const p = pulses[i];
        p.pos += p.dir * p.speed;

        const limit = p.horizontal ? width : height;
        if (p.pos < -p.length || p.pos > limit + p.length) {
          pulses[i] = createPulse();
          pulses[i].pos = pulses[i].dir > 0 ? -pulses[i].length : limit + pulses[i].length;
          continue;
        }

        const startX = p.horizontal ? p.pos - p.dir * p.length : p.track + 0.5;
        const startY = p.horizontal ? p.track + 0.5 : p.pos - p.dir * p.length;
        const endX = p.horizontal ? p.pos : p.track + 0.5;
        const endY = p.horizontal ? p.track + 0.5 : p.pos;

        const grad = ctx.createLinearGradient(startX, startY, endX, endY);
        grad.addColorStop(0, `rgba(${p.color}, 0)`);
        grad.addColorStop(0.7, `rgba(${p.color}, 0.35)`);
        grad.addColorStop(1, `rgba(${p.color}, 0.85)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Crisp pulse head
        ctx.fillStyle = `rgba(${p.color}, 0.9)`;
        ctx.beginPath();
        ctx.arc(endX, endY, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = () => {
      if (!isVisible) return;
      drawGridAndNodes();
      if (!prefersReduced) {
        stepPulses();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const targetEl = canvas.parentElement || window;

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    targetEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    targetEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawGridAndNodes();
    });
    resizeObserver.observe(canvas.parentElement || canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible && !prefersReduced) {
          rafId = window.requestAnimationFrame(renderFrame);
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    resize();
    if (prefersReduced) {
      drawGridAndNodes();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      targetEl.removeEventListener('pointermove', handlePointerMove);
      targetEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`telemetry-grid-canvas ${className}`.trim()}
      style={{ opacity, ...style }}
    />
  );
}
