import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LogoIntro from './components/LogoIntro';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Career from './pages/Career';
import Contact from './pages/Contact';
import Apply from './pages/Apply';
import HrPortal from './pages/HrPortal';
import Gallery from './pages/Gallery';
import ServiceDetail from './pages/ServiceDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Disable default browser scroll restoration on history navigation
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Scroll to top helper on route change - instant jump before paint
function ScrollToTop({ lenisRef }) {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // Instant reset to top before browser paints the screen
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, lenisRef]);

  return null;
}

function App() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  const [showIntro, setShowIntro] = useState(() => {
    // Show intro on initial page load / session
    return true;
  });

  // Precision smooth scroll via Lenis (disabled automatically for reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) =>
        Boolean(
          node?.closest?.(
            '.timeline-showcase-card, .showcase-card-compact, .gallery-modal-overlay, [data-lenis-prevent]'
          )
        ),
    });

    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, []);

  // Smooth scroll handler for in-page hash links (e.g. #vacancies, #services)
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -80 });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Scroll reveal observer on route change
  useEffect(() => {
    let observer = null;
    const timer = setTimeout(() => {
      const revealEls = document.querySelectorAll(
        '.reveal, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale'
      );
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02 }
      );

      revealEls.forEach((el) => {
        el.classList.remove('in');
        observer.observe(el);
      });
    }, 150);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.55 }}>
      <div className="app-container">
        {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
        <ScrollToTop lenisRef={lenisRef} />
        {pathname !== '/hr-portal' && <Navbar />}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/hr-portal" element={<HrPortal />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
