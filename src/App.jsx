import { useEffect, useLayoutEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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
function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // Instant reset to top before browser paints the screen
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

function App() {
  const { pathname } = useLocation();
  const [showIntro, setShowIntro] = useState(() => {
    // Show intro on initial page load / session
    return true;
  });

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
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Scroll reveal observer on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      const revealEls = document.querySelectorAll(
        '.reveal, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale'
      );
      const observer = new IntersectionObserver(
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

      return () => observer.disconnect();
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="app-container">
      {showIntro && <LogoIntro onComplete={() => setShowIntro(false)} />}
      <ScrollToTop />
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
  );
}

export default App;
