import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Gauge, Radar, Network, Library, ShieldAlert, ShieldCheck, Lock, Cpu, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import servicesHeroImg from '../assets/about-hero-banner.jpg';

// Import service visuals
import itOtSocImg from '../assets/services/it-ot-soc.jpg';
import homeCloudIotImg from '../assets/services/home-cloud-iot.jpg';
import homeItInfraImg from '../assets/services/home-it-infra.jpg';
import droneGeospatialImg from '../assets/services/drone-geospatial.png';
import digitalLibraryImg from '../assets/services/digital-library-new.jpg';
import meterInstallationImg from '../assets/services/meter-installation.jpg';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import datacenterImg from '../assets/datacenter-server.jpg';
import amiNewImg from '../assets/services/ami-new.jpg';

// Import local partner logos
import logoDell from '../assets/partners/DELL Tech.png';
import logoDLink from '../assets/partners/D_Link.png';
import logoFortinet from '../assets/partners/Fortinet.png';
import logoHP from '../assets/partners/HP.png';
import logoRedHat from '../assets/partners/Red_Hat.png';
import logoSangoma from '../assets/partners/Sangoma.jpg';
import logoSophos from '../assets/partners/Sophos.png';
import logoVertiv from '../assets/partners/Vertiv.jpg';
import logoZscaler from '../assets/partners/Zscaler.png';
import logoCiscoMeraki from '../assets/partners/cisco-meraki (2).png';
import logoCisco from '../assets/partners/cisco.png';
import logoDinstar from '../assets/partners/dinstar.png';
import logoKaspersky from '../assets/partners/kaspersky.png';
import logoLenovo from '../assets/partners/lenovo.png';
import logoTrendMicro from '../assets/partners/trend-micro.png';
import logoShieldWorkz from '../assets/partners/ShieldWorkz.png';
import logoEnGenius from '../assets/partners/EnGenius.png';
import logoExtremeNetworks from '../assets/partners/ExtremeNetworks.jpg';
import logoXaasio from '../assets/partners/XAASIO.png';
import logoCheckPoint from '../assets/partners/CheckPoint.png';

const services = [
  { 
    id: 'soc-noc',
    icon: <ShieldCheck />, 
    title: 'IT & OT Security Operations Center (SOC) for Energy Department',          
    desc: 'Indigenous converged 24x7 Security & Network Operations Centre for power utilities and Energy Department, engineered in strict accordance with CEA Guidelines 2021 & Regulations 2026.',        
    tag: 'Cybersecurity / OT-IT',
    bg: itOtSocImg,
  },
  { 
    id: 'zero-trust',
    icon: <Lock />, 
    title: 'Zero Trust Cyber Security System (Zscaler)',          
    desc: 'Turnkey Zero Trust Network Architecture deployed for securing KPTCL and Energy Department internet users, officially inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',        
    tag: 'Zero Trust / SASE',
    bg: homeCloudIotImg,
  },
  { 
    id: 'ai-ml-software',
    icon: <Cpu />, 
    title: 'Web Enabled Software Development & Deployment by using AI & ML',          
    desc: 'High-availability enterprise web portals, predictive power demand-forecasting models, automated workflow approvals, and deep learning analytics for power utility governance.',        
    tag: 'AI & Enterprise Web',
    bg: homeItInfraImg,
  },
  { 
    id: 'drone',
    icon: <Radar />, 
    title: 'Drone Based Services – Aerial Inspection & Analysis',       
    desc: 'High-resolution aerial scanning, LiDAR mapping, thermal defect detection, and automated AI image analysis across EHV transmission corridors and dams.',                
    tag: 'Aerial Survey & AI',
    bg: droneGeospatialImg,
  },
  { 
    id: 'digital-library',
    icon: <Library />, 
    title: 'Digital Library Solutions',    
    desc: 'Cloud-hosted enterprise repository platforms to catalog, preserve, and distribute high-throughput academic and institutional knowledge across Karnataka.',     
    tag: 'Cloud Content & KMS',
    bg: digitalLibraryImg,
  },
  { 
    id: 'meter-installation',
    icon: <Gauge />, 
    title: 'Supply & Replacement of EM Meters to ES Meters',  
    desc: 'Turnkey physical migration and replacement of electromechanical (EM) meters with electrostatic (ES) static meters, testing, sealing, and baseline consumer indexing for ESCOMs.',                  
    tag: 'Metering & Migration',  
    bg: meterInstallationImg,
  },
  { 
    id: 'wfms',
    icon: <Users />, 
    title: 'Work Force Management System (WFMS)',     
    desc: 'Automated mobile workforce scheduling, real-time GPS roster tracking, task dispatching, and field maintenance audit verification for utility engineers and linemen.',              
    tag: 'Workforce Mobility',  
    bg: meteringBillingHomeImg,
  },
  { 
    id: 'ccps',
    icon: <ShieldAlert />, 
    title: 'Cyber Crime Police Station (CCPS) Application',  
    desc: 'Automated cyber fraud resolution platform for Bangalore District Police—featuring WhatsApp complaint intake, bank Excel parsing (10k+ rows in < 5 mins), automated FIR generation, and notice dispatch.',                  
    tag: 'Cyber Fraud & Police IT',  
    bg: datacenterImg,
  },
  { 
    id: 'rna-software',
    icon: <Network />, 
    title: 'RNA software (Resilient Network Architecture)',  
    desc: 'Specialized network resilience monitoring and configuration software actively securing and hardening Operational Technology (OT) networks across electrical substations of KPTCL.',                  
    tag: 'OT Network Defense',  
    bg: amiNewImg,
  },
];

const partners = [
  { name: 'Zscaler', src: logoZscaler, category: 'Security' },
  { name: 'Cisco Meraki', src: logoCiscoMeraki, category: 'Networking' },
  { name: 'Trend Micro', src: logoTrendMicro, category: 'Security' },
  { name: 'Sophos', src: logoSophos, category: 'Security' },
  { name: 'HP', src: logoHP, category: 'Hardware' },
  { name: 'Kaspersky', src: logoKaspersky, category: 'Security' },
  { name: 'Sangoma', src: logoSangoma, category: 'Communications' },
  { name: 'Dinstar', src: logoDinstar, category: 'Communications' },
  { name: 'D-Link', src: logoDLink, category: 'Networking' },
  { name: 'Dell', src: logoDell, category: 'Hardware' },
  { name: 'Fortinet', src: logoFortinet, category: 'Security' },
  { name: 'Red Hat', src: logoRedHat, category: 'Cloud' },
  { name: 'Cisco', src: logoCisco, category: 'Networking' },
  { name: 'Lenovo', src: logoLenovo, category: 'Hardware' },
  { name: 'Vertiv', src: logoVertiv, category: 'Infrastructure' },
  { name: 'ShieldWorkz', src: logoShieldWorkz, category: 'Security' },
  { name: 'EnGenius', src: logoEnGenius, category: 'Networking' },
  { name: 'Extreme Networks', src: logoExtremeNetworks, category: 'Networking' },
  { name: 'XAASIO', src: logoXaasio, category: 'Cloud' },
  { name: 'Check Point', src: logoCheckPoint, category: 'Security' },
];

export default function Services() {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const activeSvcIdxRef = useRef(0);
  const isHovering = useRef(false);
  const lastWheelTime = useRef(0);

  useEffect(() => {
    activeSvcIdxRef.current = activeSvcIdx;
  }, [activeSvcIdx]);

  // Auto-advance services showcase when not hovered
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHovering.current) {
        setActiveSvcIdx((prev) => (prev + 1) % services.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Wheel handler for Service Showcase Card - locks scroll inside component until complete
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const maxIdx = services.length - 1;
      if (e.deltaY > 0) {
        // User scrolling DOWN
        if (activeSvcIdxRef.current < maxIdx) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTime.current >= 200) {
            lastWheelTime.current = now;
            setActiveSvcIdx((prev) => Math.min(prev + 1, maxIdx));
          }
        }
        // At maxIdx, do NOT call preventDefault -> page scrolls down to "Our Alliance Network"!
      } else if (e.deltaY < 0) {
        // User scrolling UP
        if (activeSvcIdxRef.current > 0) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTime.current >= 200) {
            lastWheelTime.current = now;
            setActiveSvcIdx((prev) => Math.max(prev - 1, 0));
          }
        }
        // At 0, do NOT call preventDefault -> page scrolls up to Hero!
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Touch Swipe Support for mobile devices
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        // Swipe Left -> Next
        setActiveSvcIdx((prev) => Math.min(prev + 1, services.length - 1));
      } else {
        // Swipe Right -> Prev
        setActiveSvcIdx((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  return (
    <div style={{ background: 'var(--bg-primary)' }}>

      {/* ════ HERO ════ */}
      <section className="dark-cinema-hero">
        {/* Full-Bleed Atmospheric Backdrop Image */}
        <img
          src={servicesHeroImg}
          alt="Technology & IT Services"
          className="dark-cinema-backdrop"
        />

        {/* Cinematic Vignette Overlay */}
        <div className="dark-cinema-overlay" aria-hidden="true" />
        <div className="dark-cinema-grid" aria-hidden="true" />
        <div className="dark-cinema-glow-blue" aria-hidden="true" />
        <div className="dark-cinema-glow-cyan" aria-hidden="true" />

        {/* Central Commanding Content */}
        <div className="dark-cinema-container">
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="dark-cinema-title">
              Mission-Critical Solutions & <br />
              Power Grid Engineering.
            </h1>

            <p className="dark-cinema-desc">
              From SLDC Security Operations Centers and zero-trust cybersecurity to smart telemetry, AI-driven software, and drone geospatial inspection — engineered for utility resilience where downtime is not an option.
            </p>

            {/* 4-Pillar Glass Capabilities Strip */}
            <div className="dark-cinema-caps-strip">
              <div className="dark-cinema-cap-item">
                <ShieldCheck size={18} />
                <span>Zero Trust Cyber Defense</span>
              </div>
              <div className="dark-cinema-cap-item">
                <Cpu size={18} />
                <span>IT/OT Converged SOC/NOC</span>
              </div>
              <div className="dark-cinema-cap-item">
                <Radar size={18} />
                <span>Autonomous Drone AI</span>
              </div>
              <div className="dark-cinema-cap-item">
                <Network size={18} />
                <span>Smart Metering Telemetry</span>
              </div>
            </div>

            {/* Actions */}
            <div className="dark-cinema-actions">
              <Link to="/contact" className="btn-corp-primary">
                Get a Quote <ArrowRight size={15} />
              </Link>
              <Link to="/about" className="btn-corp-outline-light">
                About Our Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════ SERVICE PORTFOLIO ANIMATED SHOWCASE ════ */}
      <section
        style={{
          padding: '80px 0',
          position: 'relative',
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div className="wrap" style={{ width: '100%', maxWidth: '1240px', margin: '0 auto', padding: '0 24px', boxSizing: 'border-box' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ marginBottom: '28px', flexShrink: 0, textAlign: 'center' }}>
              <div className="kicker" style={{ justifyContent: 'center', marginBottom: '8px' }}>
                ENTERPRISE CAPABILITIES
              </div>
              <h2
                style={{
                  fontSize: 'clamp(28px, 2.6vw, 38px)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-main)',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Our Service <span style={{ color: 'var(--accent-blue)' }}>Portfolio</span>
              </h2>
            </div>

            {/* Active Animated Service Card Showcase (Full-Length 1240px Responsive Split Card) */}
            <div
              ref={cardRef}
              className="showcase-card-compact service-portfolio-card"
              onMouseEnter={() => {
                isHovering.current = true;
              }}
              onMouseLeave={() => {
                isHovering.current = false;
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{
                position: 'relative',
                height: '480px',
                borderRadius: '24px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-primary)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.18)',
                overflow: 'hidden',
              }}
            >
                {services.map((svc, i) => {
                  const isActive = i === activeSvcIdx;
                  return (
                    <div
                      key={i}
                      className="showcase-card-inner-padding service-card-inner-grid"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        padding: '36px 40px',
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
                        gap: '36px',
                        alignItems: 'center',
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? 'translateY(0) scale(1)'
                          : i < activeSvcIdx
                          ? 'translateY(-30px) scale(0.97)'
                          : 'translateY(30px) scale(0.97)',
                        pointerEvents: isActive ? 'auto' : 'none',
                        transition: 'all 0.5s cubic-bezier(0.2, 1, 0.3, 1)',
                      }}
                    >
                      {/* Left: Info */}
                      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minWidth: 0 }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                            <div
                              style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid var(--accent-blue)',
                                color: 'var(--accent-blue)',
                              }}
                            >
                              {React.cloneElement(svc.icon, {
                                size: 28,
                                strokeWidth: 1.5,
                              })}
                            </div>
                            <span
                              style={{
                                fontSize: '11px',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: 'var(--accent-blue)',
                                border: '1px solid var(--accent-blue)',
                                padding: '6px 16px',
                                borderRadius: '20px',
                                fontWeight: 600,
                              }}
                            >
                              {svc.tag}
                            </span>
                          </div>

                          <h3
                            style={{
                              fontSize: 'clamp(21px, 1.8vw, 25px)',
                              fontWeight: 700,
                              marginBottom: '12px',
                              color: 'var(--text-main)',
                              letterSpacing: '-0.01em',
                              lineHeight: 1.3,
                            }}
                          >
                            {svc.title}
                          </h3>
                          <p
                            style={{
                              fontSize: '15px',
                              color: 'var(--text-secondary)',
                              lineHeight: 1.7,
                              margin: 0,
                              fontWeight: 400,
                              textAlign: 'justify',
                              textJustify: 'inter-word',
                            }}
                          >
                            {svc.desc}
                          </p>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderTop: '1px solid var(--border-light)',
                            paddingTop: '18px',
                            marginTop: '16px',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => navigate(`/services/${svc.id}`)}
                            className="btn-corp-primary"
                            style={{ padding: '10px 22px', fontSize: '13px' }}
                          >
                            Explore Service Details <ArrowRight size={14} strokeWidth={1.5} />
                          </button>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                            }}
                          >
                            <span
                              style={{
                                fontSize: '12px',
                                color: 'var(--text-muted)',
                                fontWeight: 600,
                                fontFamily: "'JetBrains Mono', monospace",
                              }}
                            >
                              0{i + 1} / 0{services.length}
                            </span>
                            <button
                              type="button"
                              aria-label="Previous Service"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSvcIdx((prev) => Math.max(prev - 1, 0));
                              }}
                              disabled={activeSvcIdx === 0}
                              style={{
                                border: '1px solid var(--border-light)',
                                background: 'transparent',
                                borderRadius: '6px',
                                padding: '3px 6px',
                                cursor: activeSvcIdx === 0 ? 'not-allowed' : 'pointer',
                                color: activeSvcIdx === 0 ? 'var(--border-medium)' : 'var(--text-main)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <ChevronLeft size={13} />
                            </button>
                            <button
                              type="button"
                              aria-label="Next Service"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSvcIdx((prev) => Math.min(prev + 1, services.length - 1));
                              }}
                              disabled={activeSvcIdx === services.length - 1}
                              style={{
                                border: '1px solid var(--border-light)',
                                background: 'transparent',
                                borderRadius: '6px',
                                padding: '3px 6px',
                                cursor: activeSvcIdx === services.length - 1 ? 'not-allowed' : 'pointer',
                                color: activeSvcIdx === services.length - 1 ? 'var(--border-medium)' : 'var(--text-main)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <ChevronRight size={13} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Right: Visual Image Preview */}
                      <div
                        className="service-card-preview-img"
                        style={{
                          height: '100%',
                          minHeight: '340px',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          border: '1px solid var(--border-light)',
                          position: 'relative',
                          boxShadow: 'var(--shadow-md)',
                          background: '#090d16',
                        }}
                      >
                        <img
                          src={svc.bg}
                          alt={svc.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(7, 10, 18, 0.8) 0%, rgba(7, 10, 18, 0.15) 50%, transparent 100%)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Dot Progress Bar */}
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                  marginTop: '20px',
                  flexShrink: 0,
                }}
              >
                {services.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveSvcIdx(i)}
                    style={{
                      width: i === activeSvcIdx ? '32px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      background:
                        i === activeSvcIdx
                          ? 'var(--accent-blue)'
                          : 'var(--border-medium)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

      {/* ════ TECH PARTNERS (OUR ALLIANCE NETWORK) ════ */}
      <section style={{ padding: '80px 0', background: 'var(--bg-dark)', color: 'var(--text-inverse)' }}>
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff', marginBottom: '12px' }}>
              Our Alliance Network
            </h2>
            <p style={{ fontSize: '15.5px', color: '#cbd5e1', fontWeight: 400, maxWidth: '640px', margin: '0 auto', lineHeight: 1.7, textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center' }}>
              Authorized resellers and integrators for the world's leading enterprise technology brands.
            </p>
          </div>

          {/* Continuous Infinite Marquee Scrolling Towards Right Side */}
          <div 
            style={{ 
              overflow: 'hidden', 
              width: '100%', 
              position: 'relative',
              marginBottom: '48px',
              maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)'
            }}
          >
            <div 
              className="marquee-track-right"
              style={{ 
                gap: '28px', 
                padding: '12px 0'
              }}
            >
              {[...partners, ...partners].map((p, i) => (
                <div 
                  key={i} 
                  className="partner-logo-card" 
                  style={{ 
                    flexShrink: 0, 
                    width: '200px', 
                    background: '#ffffff', 
                    borderRadius: '14px', 
                    padding: '14px 18px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    height: '120px', 
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                  }}
                >
                  <img 
                    src={p.src} 
                    alt={p.name} 
                    style={{ 
                      maxWidth: '140px', 
                      maxHeight: '56px', 
                      width: 'auto', 
                      height: 'auto', 
                      objectFit: 'contain',
                      display: 'block' 
                    }} 
                  />
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center' }} className="reveal">
            <h3 style={{ fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '12px', color: '#ffffff' }}>
              Need a Custom Solution?
            </h3>
            <p style={{ fontSize: '15px', color: '#cbd5e1', marginBottom: '24px', fontWeight: 400, maxWidth: '540px', margin: '0 auto 24px', textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center', lineHeight: 1.7 }}>
              Talk to our systems engineering team about your specific infrastructure requirements.
            </p>
            <Link to="/contact" className="btn-corp-primary">
              Contact Our Team <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
