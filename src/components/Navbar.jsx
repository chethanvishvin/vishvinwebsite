import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import emblemImg from '../assets/logo-slices/navbar-emblem.png';
import textDarkImg from '../assets/logo-slices/navbar-text-dark.png';
import textWhiteImg from '../assets/logo-slices/navbar-text-white.png';
import MagneticButton from './motion/MagneticButton';
import './motion/motion.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Focus first link when drawer opens for accessibility
  useEffect(() => {
    if (mobileOpen) {
      const firstLink = document.querySelector('.drawer-simple-nav a');
      firstLink?.focus();
    }
  }, [mobileOpen]);
  const [scrolled, setScrolled] = useState(false);
  const [servicesAccordion, setServicesAccordion] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-close menu when resizing to desktop/large screens
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) {
        setMobileOpen(false);
        setServicesAccordion(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const close = () => {
    setMobileOpen(false);
    setServicesAccordion(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    close();
    if (window.location.pathname === '/') {
      window.location.reload();
    } else {
      window.location.href = '/';
    }
  };

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/career', label: 'Career' },
    { to: '/gallery', label: 'Gallery' },
  ];

  // 9 Canonical Products & Services of Vishvin Technologies
  const servicesList = [
    { slug: 'soc-energy-department', title: 'IT & OT Security Operations Center (SOC) for Energy Department' },
    { slug: 'zero-trust-cyber-security', title: 'Zero Trust Cyber Security System (Zscaler)' },
    { slug: 'ai-ml-software', title: 'Web Enabled Software Development & Deployment by using AI & ML' },
    { slug: 'drone-aerial-inspection', title: 'Drone Based Services – Aerial Inspection & Analysis' },
    { slug: 'digital-library', title: 'Digital Library' },
    { slug: 'em-meters-replacement', title: 'Supply & Replacement of EM Meters to ES Meters' },
    { slug: 'work-force-management-system', title: 'Work Force Management System (WFMS)' },
    { slug: 'cyber-crime-police-station', title: 'Cyber Crime Police Station (CCPS)' },
    { slug: 'rna-software', title: 'RNA software' },
  ];

  return (
    <>
      <nav>
        <div className={`navbar-wrapper${scrolled ? ' scrolled' : ''}`}>
          <div className="navbar-inner" style={{ width: '100%', maxWidth: '100%', padding: '0 clamp(16px, 2vw, 28px)', boxSizing: 'border-box' }}>

            {/* Split Logo: Emblem Icon + Enlarged Text */}
            <a href="/" onClick={handleLogoClick} className="nav-logo-wrap">
              <img src={emblemImg} className="nav-logo-icon" alt="Vishvin Emblem" />
              <img src={textDarkImg} className="nav-logo-text" alt="Vishvin Technologies" />
            </a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              {/* Desktop Links */}
              <div className="nav-links">
                {navLinks.map(l => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>

              {/* Desktop CTA */}
              <div className="nav-cta">
                <MagneticButton>
                  <Link to="/contact" className="btn btn-outline btn-sm">
                    Contact Us
                  </Link>
                </MagneticButton>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                className="nav-mobile-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                title="Menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Clean, Simple Mobile Menu Drawer */}
      <div className={`dark-drawer-overlay${mobileOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <div className="drawer-shell">

          {/* Top Bar: Brand Logo (Left) | Close (Right) */}
          <div className="drawer-top-bar">
            {/* Vishvin Brand */}
            <a href="/" onClick={handleLogoClick} className="drawer-brand">
              <img src={emblemImg} className="drawer-brand-icon" alt="Vishvin Emblem" />
              <img src={textWhiteImg} className="drawer-brand-logo" alt="Vishvin Technologies" />
            </a>

            {/* Clean Close Button */}
            <button className="drawer-close-btn" onClick={close} aria-label="Close menu">
              <span>Close</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Simple Navigation Links (Small, Sleek, Refined Typography) */}
          <div className="drawer-simple-nav">

            {/* 1. Home */}
            <Link to="/" onClick={close} className="drawer-nav-item">
              <span>Home</span>
            </Link>

            {/* 2. Services & Products (Expandable) */}
            <div className="drawer-nav-group">
              <div
                className={`drawer-nav-item has-arrow${servicesAccordion ? ' active' : ''}`}
                onClick={() => setServicesAccordion(!servicesAccordion)}
              >
                <span>Services & Products</span>
                <svg className={`drawer-arrow${servicesAccordion ? ' open' : ''}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </div>

              {servicesAccordion && (
                <div className="drawer-subnav">
                  <Link to="/services" onClick={close} className="drawer-subnav-highlight">
                    View All Services Portfolio →
                  </Link>
                  {servicesList.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      onClick={close}
                      className="drawer-subnav-item"
                    >
                      <span>{srv.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 3. About Us (Direct Link) */}
            <Link to="/about" onClick={close} className="drawer-nav-item">
              <span>About Us</span>
            </Link>

            {/* 4. Gallery & Insights */}
            <Link to="/gallery" onClick={close} className="drawer-nav-item">
              <span>Gallery & Insights</span>
            </Link>

            {/* 5. Careers */}
            <Link to="/career" onClick={close} className="drawer-nav-item">
              <span>Careers</span>
            </Link>

            {/* 6. Contact Us */}
            <Link to="/contact" onClick={close} className="drawer-nav-item">
              <span>Contact Us</span>
            </Link>

          </div>

        </div>
      </div>
    </>
  );
}
