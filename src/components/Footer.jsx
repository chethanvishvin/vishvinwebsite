import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import './motion/motion.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/career', label: 'Career' },
    { to: '/contact', label: 'Contact' },
    { to: '/gallery', label: 'Gallery' },
  ];

  const serviceLinks = [
    { name: 'IT-OT SOC for Energy Dept', id: 'soc-noc' },
    { name: 'Zero Trust Security (Zscaler)', id: 'zero-trust' },
    { name: 'Web Software & AI/ML', id: 'ai-ml-software' },
    { name: 'Drone Inspection & Analysis', id: 'drone' },
    { name: 'Digital Library Solutions', id: 'digital-library' },
    { name: 'EM to ES Meter Replacement', id: 'meter-installation' },
    { name: 'Work Force Management (WFMS)', id: 'wfms' },
    { name: 'Cyber Crime Police Station (CCPS)', id: 'ccps' },
    { name: 'RNA Software (Resilient Network)', id: 'rna-software' },
  ];

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', padding: isHome ? '44px 0 104px' : '44px 0 24px' }}>
      <div className="wrap">

        <div className="footer-grid">

          {/* Col 1: Brand */}
          <div className="footer-col footer-col-brand">
            <Link to="/" style={{ display: 'inline-block', marginBottom: '14px' }}>
              <img src={logoImg} alt="Vishvin Technologies" style={{ height: '38px', objectFit: 'contain' }} />
            </Link>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, textAlign: 'left !important', textJustify: 'auto !important' }}>
              Empowering India's digital future with resilient utility networks, state-of-the-art smart infrastructure, and enterprise modernization solutions.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="footer-col footer-col-company">
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '14px' }}>Company</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {navLinks.map(l => (
                <Link key={l.to} to={l.to} className="footer-link" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 3: Services */}
          <div className="footer-col footer-col-services">
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '14px' }}>Core Solutions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {serviceLinks.map(s => (
                <Link key={s.id} to={`/services/${s.id}`} className="footer-link" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', transition: 'color 0.2s ease', lineHeight: 1.45 }}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="footer-col footer-col-contact">
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '14px' }}>Headquarters</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Global Office</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  #3359, 2nd Floor, Above More Supermarket,<br />
                  Hosakerehalli Cross, BSK 3rd Stage,<br />
                  Bengaluru – 560 085
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="mailto:support@vishvin.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                  support@vishvin.com
                </a>
                <a href="tel:08035711232" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  080-35711232
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
          <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
            © {year} Vishvin Technologies Pvt. Ltd. All rights reserved.
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <span className="telemetry-status-pill telemetry-status-pill--footer">
              <span className="telemetry-status-dot" aria-hidden="true" />
              <span>BENGALURU HQ</span>
            </span>
            <Link to="/privacy-policy" className="footer-link" style={{ fontSize: '12.5px', color: 'var(--text-muted)', transition: 'color 0.2s ease' }}>Privacy Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
