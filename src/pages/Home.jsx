import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, Users, Activity } from 'lucide-react';
import TelemetryGridCanvas from '../components/motion/TelemetryGridCanvas';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import ServiceSchematicIcon from '../components/motion/ServiceSchematicIcon';

// Import local assets
import heroVideo from '../assets/Video Project 2.mp4';
import itInfraCapacityImg from '../assets/services/it-infra.jpg';
import expertiseInfraImg from '../assets/expertise-infrastructure.jpg';
import itOtSocImg from '../assets/services/it-ot-soc.jpg';
import zeroTrustImg from '../assets/services/zero-trust-ztna.jpg';
import aiMlSoftwareImg from '../assets/services/ai-ml-software.jpg';
import droneGeospatialImg from '../assets/services/drone-geospatial.png';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import digitalLibraryImg from '../assets/services/digital-library-new.jpg';
import wfmsPlatformImg from '../assets/services/wfms-platform.jpg';
import networkRackImg from '../assets/services/network-integration-rack.jpg';
import ccpsPortalImg from '../assets/services/ccps-portal.jpg';
import logoKreis from '../assets/services/07 KREIS.avif';
import logoGok from '../assets/services/08 GOK.avif';
import logoTribal from '../assets/services/09 Department of tribal welfare.avif';
import logoRevenue from '../assets/services/10 revenue department karnataka.avif';
import logoCollegiate from '../assets/services/11 Department of college education.avif';
import logoLibrary from '../assets/services/12 Department of public liberary.avif';
import logoKnnl from '../assets/services/13 karnataka neeravery nigam limited.avif';
import logoAdvarra from '../assets/services/14 advarra.avif';
import logoCims from '../assets/services/15 Cimscrnagara Karnataka.avif';
import certifiedBgImg from '../assets/certified-bg.jpg';

export default function Home() {
  const [isClientsPaused, setIsClientsPaused] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCardAbout = (key) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const stats = [
    {
      num: '75+',
      label: 'Years Combined Experience',
      sub: 'Leadership & Grid Execution',
      icon: <Award size={20} strokeWidth={1.8} />,
    },
    {
      num: '25+',
      label: 'Enterprise Clients',
      sub: 'State Utilities & Government',
      icon: <Building2 size={20} strokeWidth={1.8} />,
    },
    {
      num: '500+',
      label: 'Skilled Professionals',
      sub: 'Engineers, Analysts & Field Ops',
      icon: <Users size={20} strokeWidth={1.8} />,
    },
    {
      num: '99.9%',
      label: 'Network Uptime SLA',
      sub: '24×7 SOC & SLDC Reliability',
      icon: <Activity size={20} strokeWidth={1.8} />,
    },
  ];

  const services = [
    {
      id: 'soc-noc',
      title: 'IT & OT Security Operations Center (SOC) for Energy Department',
      desc: (
        <>
          Establishing unified, indigenous <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Security Operations Centres (SOC) and Network Operations Centres (NOC) for State Load Dispatch Centres (SLDCs)</strong> and Energy Department utilities. Engineered in accordance with <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>CEA Cyber Security Guidelines 2021 & Regulations 2026</strong>, our architecture provides 24x7 Information Security Division (ISD) oversight, Purdue-model OT/IT boundary isolation via hardware Data Diodes, automated 6-hour incident escalation to CSIRT-Power/CERT-In, and strict adherence to Make in India Class-I local supplier standards.
        </>
      ),
      bg: itOtSocImg
    },
    {
      id: 'zero-trust',
      title: 'Zero Trust Cyber Security System (Zscaler)',
      desc: (
        <>
          Turnkey deployment and successful implementation of <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Zero Trust Network Architecture (ZTNA)</strong> securing internet and corporate application users across <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Karnataka Power Transmission Corporation Limited (KPTCL)</strong>. Officially inaugurated by the Hon'ble Minister of Energy, Government of Karnataka, this deployment enforces granular Least Privilege access, identity federation, and outbound SSL inspection powered by Zscaler technology.
        </>
      ),
      bg: zeroTrustImg
    },
    {
      id: 'ai-ml-software',
      title: 'Web Enabled Software Development & Deployment by using AI & ML',
      desc: (
        <>
          Custom high-availability enterprise web applications, real-time power analytics, and deep learning neural pipelines built to optimize energy management, decision-making, and consumer operations. Engineered for <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>state utility dispatchers and executives</strong>, our software platforms transform raw electrical datasets into predictive power requirement models and automated operational intelligence.
        </>
      ),
      bg: aiMlSoftwareImg
    },
    {
      id: 'drone',
      title: 'Drone Based Services – Aerial Inspection & Analysis',
      desc: (
        <>
          Delivering advanced aerial inspection, utility mapping, LiDAR-based surveys, and geospatial analytics using state-of-the-art <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Unmanned Aerial Systems (UAS)</strong>. Our solutions enable high-resolution assessment of transmission lines, towers, substations, and critical dam infrastructure (including Bhadra Dam for KNNL), supported by automated image processing and <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>AI-enabled anomaly detection</strong> to identify structural defects and vegetation encroachment.
        </>
      ),
      bg: droneGeospatialImg
    },
    {
      id: 'digital-library',
      title: 'Digital Library Solutions',
      desc: (
        <>
          Cloud-native digital repository solution engineered to index, preserve, and distribute institutional knowledge, academic publications, and public archives. Turnkey IT supply and integration powering the <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Department of Public Libraries across Karnataka</strong> with full-text search, OCR indexing, and role-based access security.
        </>
      ),
      bg: digitalLibraryImg
    },
    {
      id: 'meter-installation',
      title: 'Supply & Replacement of EM Meters to ES Meters',
      desc: (
        <>
          Comprehensive turnkey field replacement of legacy <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>electromechanical (EM) induction meters with high-precision electrostatic (ES) static energy meters</strong> for HESCOM and GESCOM. Encompassing site surveys, safe decommissioning, digital serial-key binding, live calibration, and revenue leakage plugging across urban and rural distribution zones.
        </>
      ),
      bg: meteringBillingHomeImg
    },
    {
      id: 'wfms',
      title: 'Work Force Management System (WFMS)',
      desc: (
        <>
          Intelligent field mobility and workforce dispatching platform pairing a centralized web management console with an <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>offline-first mobile application for utility linemen and engineers</strong>. Features automated ticket dispatching, live GPS roster tracking, digital Permit-to-Work (PTW) safety sign-offs, and geo-fenced on-site audit verification.
        </>
      ),
      bg: wfmsPlatformImg
    },
    {
      id: 'ccps',
      title: 'Cyber Crime Police Station (CCPS) Application',
      desc: (
        <>
          Streamlining innocent victim cyber fraud resolution workflows for Bangalore District Police in line with Karnataka Police IT standards. Features <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>automated WhatsApp complaint intake, high-speed bank Excel parsing (10k+ rows in &lt; 5 mins), intelligent data matching, automated FIR drafting</strong>, and bank/court notice dispatch on secure police infrastructure.
        </>
      ),
      bg: ccpsPortalImg
    },
    {
      id: 'rna-software',
      title: 'RNA software (Resilient Network Architecture)',
      desc: (
        <>
          Specialized network resilience monitoring and automated configuration software actively deployed to secure and harden <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Operational Technology (OT) networks across electrical substations of KPTCL</strong>. Delivers sub-second Ethernet ring failover, port-level MAC defense, and industrial VLAN isolation for zero-downtime grid telemetry.
        </>
      ),
      bg: networkRackImg
    },
  ];

  const clients = [
    { src: 'https://static.wixstatic.com/media/27df3d_01695d6f150446cb86a3eecf46b05941~mv2.jpg', name: 'KPTCL' },
    { src: 'https://static.wixstatic.com/media/27df3d_a5757f8522bf4653adebb663660c59e5~mv2.jpg', name: 'BESCOM' },
    { src: 'https://static.wixstatic.com/media/27df3d_57d1ea026eb943249520481189db8044~mv2.jpg', name: 'HESCOM' },
    { src: 'https://static.wixstatic.com/media/27df3d_5ff84dc2096247f8b4d720574b77a714~mv2.jpg', name: 'GESCOM' },
    { src: 'https://static.wixstatic.com/media/27df3d_aaa5df13556e4ab8bc7f7ab73dea7b9a~mv2.jpg', name: 'CESCOM' },
    { src: 'https://static.wixstatic.com/media/27df3d_98d162d93aa64835862d317f96b60512~mv2.jpg', name: 'BWSSB' },
    { src: logoKreis, name: 'KREIS' },
    { src: logoGok, name: 'Govt of Karnataka' },
    { src: logoTribal, name: 'Tribal Welfare' },
    { src: logoRevenue, name: 'Revenue Dept' },
    { src: logoCollegiate, name: 'Collegiate Education' },
    { src: logoLibrary, name: 'Public Libraries' },
    { src: logoKnnl, name: 'KNNL' },
    { src: logoAdvarra, name: 'ADVARRA' },
    { src: logoCims, name: 'CIMS' },
  ];

  // Helper for scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.1 });

    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: 'var(--bg-primary)' }}>

      {/* 1. HERO SECTION */}
      <section style={{
        position: 'relative', height: 'calc(100vh - 82px)', minHeight: '640px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        paddingBottom: 'clamp(76px, 11vh, 116px)', boxSizing: 'border-box',
        color: '#fff', overflow: 'hidden', background: '#020617'
      }}>
        {/* Hero Video */}
        <video
          autoPlay loop muted playsInline
          src={heroVideo}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover', zIndex: 0,
            opacity: 0.85,
            transform: 'scale(1)',
          }}
        />

        {/* Cinematic Contrast Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(ellipse at center, rgba(2,6,23,0.3) 0%, rgba(2,6,23,0.88) 100%)',
          zIndex: 1,
          opacity: 1,
        }} />

        {/* Subtle Architectural Telemetry Grid behind hero content */}
        <TelemetryGridCanvas opacity={0.75} style={{ zIndex: 2 }} />

        {/* Hero Content — Smoothly emerges after binary intro */}
        <div className="wrap" style={{
          position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: '1100px', margin: '0 auto',
          padding: '0 24px',
          opacity: 1,
          transform: 'translateY(0)',
        }}>
          {/* Grand Heading */}
          <h1 style={{
            fontWeight: 800, color: '#ffffff', textTransform: 'none', marginBottom: '24px',
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.8)'
          }}>
            Your Secure Digital<br />
            Infrastructure Partner
          </h1>

          {/* Capability Descriptor Strip (Non-Interactive Text) */}
          <div className="hero-caps-container">
            <div className="hero-caps-single-row">
              {[
                'IT/OT Cybersecurity',
                'Security Operations Center (SOC)',
                'Zero Trust Architecture',
                'Resilient Network Infrastructure',
                'Software Products',
              ].map((text, i, arr) => (
                <span key={i} className="hero-single-pill">
                  <span>{text}</span>
                  {i < arr.length - 1 && (
                    <span className="hero-cap-sep" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <MagneticButton>
              <a
                href="#services"
                className="btn-corp-primary"
              >
                Explore Solutions <ArrowRight size={16} />
              </a>
            </MagneticButton>
            <Link
              to="/contact"
              className="btn-corp-outline-light"
            >
              Contact Operations
            </Link>
          </div>
        </div>
      </section>

      {/* 2. VISION SECTION (Dark Theme) */}
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '48px 0' }}>
        <div className="wrap">
          <div className="home-vision-grid">
            <div className="reveal-left">
              <div className="kicker kicker-dark" style={{ marginBottom: '14px' }}>OUR EXPERTISE</div>
              <h2 style={{
                fontWeight: 800,
                color: '#fff',
                marginBottom: '20px',
                textAlign: 'left'
              }}>
                We build secure, resilient, and mission-critical infrastructure for governments, utilities &amp; enterprises.
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#cbd5e1',
                lineHeight: 1.8,
                margin: 0,
                textAlign: 'left',
                textJustify: 'auto'
              }}>
                Vishvin Technologies delivers end-to-end solutions across <span style={{ color: '#fff', fontWeight: 600 }}>IT infrastructure, cybersecurity, IT/OT security, resilient network architecture, and digital infrastructure services</span>, enabling organizations to securely operate, connect, and protect their critical systems. With proven experience across the <span style={{ color: '#fff', fontWeight: 600 }}>power and critical infrastructure sectors</span>, we help our clients strengthen operational resilience, enhance cybersecurity, and build future-ready digital environments.
              </p>
            </div>
            <div className="reveal-right">
              <img src={expertiseInfraImg} alt="Mission-Critical Secure Digital Infrastructure and Power Utilities" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (Balanced 3x3 Grid) */}
      <section style={{ background: 'var(--bg-primary)', padding: '48px 0' }} id="services">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '10px' }}>
              OUR SERVICES
            </div>
            <h2 className="sec-title" style={{ textAlign: 'center', marginBottom: 0 }}>
              We deliver exceptional products and services around the state.
            </h2>
          </div>

          <div className="home-services-grid">
            {services.map((svc, i) => {
              const cardKey = svc.id || i;
              const isExpanded = Boolean(expandedCards[cardKey]);
              return (
                <SpotlightCard key={cardKey} variant="light" className="corp-card home-service-card reveal-stagger">
                  <div className="home-service-card-thumb">
                    <img src={svc.bg} alt={svc.title} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: 'var(--fs-caption)', fontWeight: 700, letterSpacing: 'var(--ls-caption)', color: 'var(--accent-blue)', textTransform: 'uppercase' }}>
                      <ServiceSchematicIcon variant={svc.id} size={17} color="var(--accent-blue)" />
                      SOLUTION {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 style={{ fontWeight: 700, margin: '0 0 8px 0', color: 'var(--text-main)' }}>
                    {svc.title}
                  </h4>
                  <p className={`home-service-card-desc${isExpanded ? '' : ' is-minimized'}`}>
                    {svc.desc}
                  </p>
                  <button
                    type="button"
                    className="home-service-toggle-btn"
                    onClick={() => toggleCardAbout(cardKey)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? 'Minimize about ▴' : 'Read about ▾'}
                  </button>
                  <div style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--border-light)' }}>
                    <Link to={`/services/${svc.id}`} className="btn-corp-outline" style={{ minHeight: '42px', padding: '9px 20px', fontSize: '12.5px' }}>
                      Explore Details <ArrowRight size={14} />
                    </Link>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE SYSTEM (Full width img + left card) */}
      <section style={{
        position: 'relative', minHeight: '560px', padding: '56px 0',
        backgroundImage: `url(${certifiedBgImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'scroll',
        display: 'flex', alignItems: 'center'
      }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '28px' }}>
            <SpotlightCard
              variant="dark"
              style={{
                background: 'var(--bg-card-dark)', color: 'var(--text-inverse)', padding: '44px 38px',
                maxWidth: '500px', borderRadius: '14px', borderLeft: '3px solid var(--accent-blue)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
              }}
            >
              <div className="kicker kicker-dark" style={{ marginBottom: '14px' }}>
                CERTIFIED EXCELLENCE
              </div>
              <h2 style={{ fontWeight: 800, marginBottom: '18px', color: '#fff' }}>
                Setting the benchmark for secure digital infrastructure.
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--text-sub-dark)', lineHeight: 1.75, marginBottom: '28px', textAlign: 'justify', textJustify: 'inter-word' }}>
                Operating at the highest levels of compliance and process-driven engineering, we leverage our ISO 9001, 27001, and CMMI Level 3 certifications to build robust and scalable systems for government domains.
              </p>
              <MagneticButton>
                <Link to="/about" className="btn-corp-primary">
                  Read More <ArrowRight size={14} />
                </Link>
              </MagneticButton>
            </SpotlightCard>

            <div className="accreditation-grid" style={{ flex: '1 1 420px', maxWidth: '680px', marginTop: 0 }}>
              {[
                { code: 'ISO 9001:2015', label: 'Quality Management' },
                { code: 'ISO 27001', label: 'Information Security' },
                { code: 'ISO 20001', label: 'IT Service Management' },
                { code: 'ISO 45001', label: 'Occupational Safety' },
                { code: 'CMMI L3', label: 'Process Maturity' },
              ].map((acc) => (
                <SpotlightCard key={acc.code} variant="dark" className="accreditation-badge-card">
                  <span className="accreditation-badge-code">{acc.code}</span>
                  <span className="accreditation-badge-label">{acc.label}</span>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. METRICS / NUMBERS SECTION */}
      <section style={{ background: 'var(--bg-primary)', padding: '48px 0' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
            <div className="reveal-left">
              <img src={itInfraCapacityImg} alt="Engineering Capacity at Scale" style={{ width: '100%', display: 'block', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }} />
            </div>
            <div className="reveal-right">
              <div className="kicker" style={{ marginBottom: '12px' }}>PERFORMANCE METRICS</div>
              <h2 className="sec-title" style={{ marginBottom: '28px' }}>
                Engineering Capacity at Scale
              </h2>
              <div className="kpi-precision-grid">
                {stats.map((stat, i) => (
                  <SpotlightCard key={i} variant="light" className="kpi-metric-card">
                    <div className="kpi-metric-top">
                      <div className="kpi-metric-num">{stat.num}</div>
                      <div className="kpi-metric-icon" aria-hidden="true">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="kpi-metric-footer">
                      <div className="kpi-metric-label">{stat.label}</div>
                      <div className="kpi-metric-sub">{stat.sub}</div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRY PARTNERS SECTION (Fixed at bottom on Home) */}
      <section
        aria-label="Our Clients"
        className="home-clients-fixed-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 90,
          background: 'rgba(5, 5, 5, 0.94)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.55)',
          padding: '8px 0',
          overflow: 'visible',
        }}
      >
        <div style={{ width: '100%', padding: '0 clamp(16px, 2vw, 28px)', boxSizing: 'border-box' }}>
          <div className="home-clients-fixed-grid">
            <div className="home-clients-fixed-copy" style={{ position: 'relative', zIndex: 30 }}>
              <div className="kicker kicker-dark" style={{ marginBottom: '3px', fontSize: '10px' }}>
                OUR CLIENTS
              </div>
              <div
                role="heading"
                aria-level={2}
                style={{
                  fontSize: 'clamp(13.5px, 1.15vw, 16.5px)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#fff',
                  marginBottom: '2px',
                  lineHeight: 1.2,
                }}
              >
                Trusted By State Utilities &amp; Enterprises
              </div>
              <p
                className="home-clients-fixed-desc"
                style={{
                  fontSize: '11px',
                  color: '#cbd5e1',
                  lineHeight: 1.35,
                  maxWidth: '340px',
                  margin: 0,
                  textAlign: 'left',
                  textJustify: 'auto',
                }}
              >
                Preferred technology and systems integration partner for critical public infrastructure and utilities.
              </p>
            </div>

            <div
              className="home-clients-marquee-viewport"
              onMouseEnter={() => setIsClientsPaused(true)}
              onMouseLeave={() => setIsClientsPaused(false)}
              style={{
                minWidth: 0,
                overflow: 'visible',
                clipPath: 'inset(-90px 0px -12px 0px)',
                WebkitClipPath: 'inset(-90px 0px -12px 0px)',
                width: '100%',
                position: 'relative',
              }}
            >
              {/* Left & Right edge fades (behind hovered items at zIndex 40) */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '48px',
                  background: 'linear-gradient(to right, rgba(5, 5, 5, 0.96), transparent)',
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  right: 0,
                  width: '48px',
                  background: 'linear-gradient(to left, rgba(5, 5, 5, 0.96), transparent)',
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              />

              <div
                className="marquee-track"
                style={{
                  display: 'flex',
                  gap: '32px',
                  width: 'max-content',
                  animation: 'marqueeScroll 36s linear infinite',
                  animationPlayState: isClientsPaused ? 'paused' : 'running',
                  padding: '4px 0',
                }}
              >
                {[...clients, ...clients].map((c, i) => (
                  <div
                    key={i}
                    className="home-clients-item"
                    onMouseEnter={() => setIsClientsPaused(true)}
                    style={{
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      minWidth: '72px',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      className="home-clients-orb"
                      style={{
                        background: '#fff',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '42px',
                        height: '42px',
                        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, border-color 0.28s ease',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.55)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        overflow: 'hidden',
                      }}
                    >
                      <img src={c.src} alt={c.name} style={{ width: '82%', height: '82%', objectFit: 'contain' }} />
                    </div>
                    <div
                      className="home-clients-label"
                      style={{
                        fontSize: '10px',
                        color: '#cbd5e1',
                        marginTop: '6px',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        transition: 'color 0.22s ease, transform 0.22s ease',
                      }}
                    >
                      {c.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>



    </div>
  );
}
