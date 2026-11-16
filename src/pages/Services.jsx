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
import networkRackImg from '../assets/services/network-integration-rack.jpg';
import vmsImg from '../assets/services/vms.jpg';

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

// 1. Mission-Critical IT & Grid Infrastructure Solutions
const itInfrastructure = [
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
    bg: datacenterImg,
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
    id: 'meter-installation',
    icon: <Gauge />, 
    title: 'Supply & Replacement of EM Meters to ES Meters',  
    desc: 'Turnkey physical migration and replacement of electromechanical (EM) meters with electrostatic (ES) static meters, testing, sealing, and baseline consumer indexing for ESCOMs.',                  
    tag: 'Metering & Migration',  
    bg: meteringBillingHomeImg,
  },
  { 
    id: 'digital-library',
    icon: <Library />, 
    title: 'Digital Library Solutions',    
    desc: 'Cloud-hosted enterprise repository platforms to catalog, preserve, and distribute high-throughput academic and institutional knowledge across Karnataka.',     
    tag: 'Cloud Content & KMS',
    bg: digitalLibraryImg,
  },
];

// 2. Our Proprietary Software Products & Digital Platforms
const products = [
  { 
    id: 'ai-ml-software',
    icon: <Cpu />, 
    title: 'Web Enabled Software Development & Deployment by using AI & ML',          
    desc: 'High-availability enterprise web portals, predictive power demand-forecasting models, automated workflow approvals, and deep learning analytics for power utility governance.',        
    tag: 'AI & Enterprise Web',
    bg: homeItInfraImg,
  },
  { 
    id: 'wfms',
    icon: <Users />, 
    title: 'Work Force Management System (WFMS)',     
    desc: 'Automated mobile workforce scheduling, real-time GPS roster tracking, task dispatching, and field maintenance audit verification for utility engineers and linemen.',              
    tag: 'Workforce Mobility',  
    bg: meterInstallationImg,
  },
  { 
    id: 'ccps',
    icon: <ShieldAlert />, 
    title: 'Cyber Crime Police Station (CCPS) Application',  
    desc: 'Automated cyber fraud resolution platform for Bangalore District Police—featuring WhatsApp complaint intake, bank Excel parsing (10k+ rows in < 5 mins), automated FIR generation, and notice dispatch.',                  
    tag: 'Cyber Fraud & Police IT',  
    bg: vmsImg,
  },
  { 
    id: 'rna-software',
    icon: <Network />, 
    title: 'RNA software (Resilient Network Architecture)',  
    desc: 'Specialized network resilience monitoring and configuration software actively securing and hardening Operational Technology (OT) networks across electrical substations of KPTCL.',                  
    tag: 'OT Network Defense',  
    bg: networkRackImg,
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

// Reusable Modular Showcase Card Component for Distinct Divisions
function ShowcaseCarouselCard({
  items,
  activeIdx,
  setActiveIdx,
  navigate,
  cardRef,
  isHoveringRef,
}) {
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
        setActiveIdx((prev) => Math.min(prev + 1, items.length - 1));
      } else {
        setActiveIdx((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div
        ref={cardRef}
        className="showcase-card-compact"
        onMouseEnter={() => {
          isHoveringRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          height: '570px',
          borderRadius: '20px',
          border: '1px solid var(--border-light)',
          background: 'var(--bg-primary)',
          boxShadow: '0 12px 36px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        }}
      >
        {items.map((svc, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                inset: 0,
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: isActive ? 1 : 0,
                transform: isActive
                  ? 'translateY(0) scale(1)'
                  : i < activeIdx
                  ? 'translateY(-24px) scale(0.97)'
                  : 'translateY(24px) scale(0.97)',
                pointerEvents: isActive ? 'auto' : 'none',
                transition: 'all 0.5s cubic-bezier(0.2, 1, 0.3, 1)',
              }}
            >
              {/* Top Visual Image Banner with Tag & Icon Overlay */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '190px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  background: '#090d16',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                  flexShrink: 0,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(`/services/${svc.id}`)}
              >
                <img
                  src={svc.bg}
                  alt={svc.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.2) 60%, transparent 100%)',
                  }}
                />

                {/* Floating Tag Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#60a5fa',
                  }}
                >
                  {svc.tag}
                </div>

                {/* Floating Icon Badge */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'rgba(37, 99, 235, 0.9)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(37,99,235,0.4)',
                  }}
                >
                  {React.cloneElement(svc.icon, {
                    size: 20,
                    strokeWidth: 2,
                  })}
                </div>
              </div>

              {/* Middle: Title & Justified Description */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '16px 2px 8px' }}>
                <h3
                  onClick={() => navigate(`/services/${svc.id}`)}
                  style={{
                    fontSize: 'clamp(18px, 1.35vw, 21px)',
                    fontWeight: 700,
                    marginBottom: '10px',
                    color: 'var(--text-main)',
                    letterSpacing: '-0.015em',
                    lineHeight: 1.3,
                    cursor: 'pointer',
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.68,
                    margin: 0,
                    fontWeight: 400,
                    textAlign: 'justify',
                    textJustify: 'inter-word',
                  }}
                >
                  {svc.desc}
                </p>
              </div>

              {/* Bottom: Action Buttons & Navigation Controls */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid var(--border-light)',
                  paddingTop: '16px',
                  marginTop: 'auto',
                }}
              >
                <button
                  type="button"
                  onClick={() => navigate(`/services/${svc.id}`)}
                  className="btn-corp-primary"
                  style={{ padding: '9px 20px', fontSize: '12.5px', minHeight: '40px' }}
                >
                  Explore Details <ArrowRight size={14} strokeWidth={2} />
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    aria-label="Previous Project"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((prev) => Math.max(prev - 1, 0));
                    }}
                    disabled={activeIdx === 0}
                    style={{
                      border: '1px solid var(--border-light)',
                      background: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      padding: '7px 11px',
                      cursor: activeIdx === 0 ? 'not-allowed' : 'pointer',
                      color: activeIdx === 0 ? 'var(--border-medium)' : 'var(--text-main)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next Project"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((prev) => Math.min(prev + 1, items.length - 1));
                    }}
                    disabled={activeIdx === items.length - 1}
                    style={{
                      border: '1px solid var(--border-light)',
                      background: 'var(--bg-secondary)',
                      borderRadius: '8px',
                      padding: '7px 11px',
                      cursor: activeIdx === items.length - 1 ? 'not-allowed' : 'pointer',
                      color: activeIdx === items.length - 1 ? 'var(--border-medium)' : 'var(--text-main)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Dot Progress Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '16px',
        }}
      >
        {items.map((_, i) => (
          <div
            key={i}
            onClick={() => setActiveIdx(i)}
            style={{
              width: i === activeIdx ? '28px' : '8px',
              height: '7px',
              borderRadius: '4px',
              background:
                i === activeIdx
                  ? 'var(--accent-blue)'
                  : 'var(--border-medium)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const navigate = useNavigate();

  // 1. Products Carousel State & Wheel Listener
  const productCardRef = useRef(null);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const activeProductIdxRef = useRef(0);
  const isHoveringProduct = useRef(false);
  const lastWheelTimeProduct = useRef(0);

  useEffect(() => {
    activeProductIdxRef.current = activeProductIdx;
  }, [activeProductIdx]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveringProduct.current) {
        setActiveProductIdx((prev) => (prev + 1) % products.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = productCardRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const maxIdx = products.length - 1;
      if (e.deltaY > 0) {
        if (activeProductIdxRef.current < maxIdx) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeProduct.current >= 200) {
            lastWheelTimeProduct.current = now;
            setActiveProductIdx((prev) => Math.min(prev + 1, maxIdx));
          }
        }
      } else if (e.deltaY < 0) {
        if (activeProductIdxRef.current > 0) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeProduct.current >= 200) {
            lastWheelTimeProduct.current = now;
            setActiveProductIdx((prev) => Math.max(prev - 1, 0));
          }
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // 2. IT Infrastructure Carousel State & Wheel Listener
  const infraCardRef = useRef(null);
  const [activeInfraIdx, setActiveInfraIdx] = useState(0);
  const activeInfraIdxRef = useRef(0);
  const isHoveringInfra = useRef(false);
  const lastWheelTimeInfra = useRef(0);

  useEffect(() => {
    activeInfraIdxRef.current = activeInfraIdx;
  }, [activeInfraIdx]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveringInfra.current) {
        setActiveInfraIdx((prev) => (prev + 1) % itInfrastructure.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = infraCardRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const maxIdx = itInfrastructure.length - 1;
      if (e.deltaY > 0) {
        if (activeInfraIdxRef.current < maxIdx) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeInfra.current >= 200) {
            lastWheelTimeInfra.current = now;
            setActiveInfraIdx((prev) => Math.min(prev + 1, maxIdx));
          }
        }
      } else if (e.deltaY < 0) {
        if (activeInfraIdxRef.current > 0) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeInfra.current >= 200) {
            lastWheelTimeInfra.current = now;
            setActiveInfraIdx((prev) => Math.max(prev - 1, 0));
          }
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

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
          width: '100%',
        }}
      >
        <div className="wrap" style={{ width: '100%', maxWidth: '1560px', margin: '0 auto', padding: '0 clamp(20px, 3.5vw, 48px)', boxSizing: 'border-box' }}>
          
          {/* Main Section Header */}
          <div style={{ marginBottom: '40px', textAlign: 'center' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '8px' }}>
              ENTERPRISE CAPABILITIES
            </div>
            <h2
              style={{
                fontSize: 'clamp(28px, 2.6vw, 38px)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--text-main)',
                margin: '0 0 20px 0',
                lineHeight: 1.2,
              }}
            >
              Our Service <span style={{ color: 'var(--accent-blue)' }}>Portfolio</span>
            </h2>

          </div>

          {/* Side-by-Side Parallel Grid: IT Infrastructure / Services on the Left & Our Products on the Right */}
          <div
            className="services-side-by-side-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '32px',
              alignItems: 'stretch',
              width: '100%',
            }}
          >
            {/* 1. IT INFRASTRUCTURE & SERVICES DIVISION */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-blue)',
                      fontWeight: 700,
                      marginBottom: '4px',
                    }}
                  >
                    MISSION-CRITICAL SYSTEMS & FIELD INTEGRATION
                  </div>
                  <h3
                    style={{
                      fontSize: 'clamp(22px, 2vw, 26px)',
                      fontWeight: 800,
                      color: 'var(--text-main)',
                      letterSpacing: '-0.015em',
                      margin: 0,
                    }}
                  >
                    IT Infrastructure / Services
                  </h3>
                </div>
              </div>

              <ShowcaseCarouselCard
                items={itInfrastructure}
                activeIdx={activeInfraIdx}
                setActiveIdx={setActiveInfraIdx}
                navigate={navigate}
                cardRef={infraCardRef}
                isHoveringRef={isHoveringInfra}
              />
            </div>

            {/* 2. OUR PRODUCTS DIVISION */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-blue)',
                      fontWeight: 700,
                      marginBottom: '4px',
                    }}
                  >
                    PROPRIETARY DIGITAL PLATFORMS
                  </div>
                  <h3
                    style={{
                      fontSize: 'clamp(22px, 2vw, 26px)',
                      fontWeight: 800,
                      color: 'var(--text-main)',
                      letterSpacing: '-0.015em',
                      margin: 0,
                    }}
                  >
                    Our Products
                  </h3>
                </div>
              </div>

              <ShowcaseCarouselCard
                items={products}
                activeIdx={activeProductIdx}
                setActiveIdx={setActiveProductIdx}
                navigate={navigate}
                cardRef={productCardRef}
                isHoveringRef={isHoveringProduct}
              />
            </div>
          </div>

        </div>
      </section>

      {/* ════ TECH PARTNERS (OUR ALLIANCE NETWORK) ════ */}
      <section style={{ padding: '80px 0', background: 'var(--bg-dark)', color: 'var(--text-inverse)', width: '100%', overflow: 'hidden' }}>
        
        {/* Section Header */}
        <div className="wrap" style={{ width: '100%', maxWidth: '1560px', margin: '0 auto', padding: '0 clamp(20px, 3.5vw, 48px)' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff', marginBottom: '14px' }}>
              Our Alliance Network
            </h2>
            <p style={{ fontSize: '15.5px', color: '#cbd5e1', fontWeight: 400, maxWidth: '680px', margin: '0 auto', lineHeight: 1.7, textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center' }}>
              Authorized resellers and integrators for the world's leading enterprise technology brands.
            </p>
          </div>
        </div>

        {/* Continuous Full-Bleed Edge-to-Edge Infinite Marquee (100% Full Screen Space) */}
        <div 
          style={{ 
            overflow: 'hidden', 
            width: '100%', 
            maxWidth: '100vw',
            position: 'relative',
            marginBottom: '48px',
            maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)'
          }}
        >
          <div 
            className="marquee-track-right"
            style={{ 
              gap: '24px', 
              padding: '12px 0'
            }}
          >
            {[...partners, ...partners].map((p, i) => (
              <div 
                key={i} 
                className="partner-logo-card" 
                style={{ 
                  flexShrink: 0, 
                  width: '220px', 
                  height: '115px',
                  background: '#ffffff', 
                  borderRadius: '14px', 
                  padding: '12px 20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                }}
              >
                <img 
                  src={p.src} 
                  alt={p.name} 
                  style={{ 
                    maxWidth: '180px', 
                    maxHeight: '78px', 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'contain',
                    display: 'block' 
                  }} 
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="wrap" style={{ width: '100%', maxWidth: '1560px', margin: '0 auto', padding: '0 clamp(20px, 3.5vw, 48px)' }}>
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
