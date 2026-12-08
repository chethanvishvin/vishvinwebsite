import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Gauge, Radar, Network, Library, ShieldAlert, ShieldCheck, Lock, Cpu, Users } from 'lucide-react';
import servicesHeroImg from '../assets/about-hero-banner.jpg';
import TelemetryGridCanvas from '../components/motion/TelemetryGridCanvas';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import ServiceSchematicIcon from '../components/motion/ServiceSchematicIcon';

// Import service visuals
import itOtSocImg from '../assets/services/it-ot-soc.jpg';
import zeroTrustImg from '../assets/services/zero-trust-ztna.jpg';
import aiMlSoftwareImg from '../assets/services/ai-ml-software.jpg';
import droneGeospatialImg from '../assets/services/drone-geospatial.png';
import digitalLibraryImg from '../assets/services/digital-library-new.jpg';
import wfmsPlatformImg from '../assets/services/wfms-platform.jpg';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import amiNewImg from '../assets/services/ami-new.jpg';
import networkRackImg from '../assets/services/network-integration-rack.jpg';
import ccpsPortalImg from '../assets/services/ccps-portal.jpg';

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
    bg: zeroTrustImg,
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
    bg: aiMlSoftwareImg,
  },
  { 
    id: 'wfms',
    icon: <Users />, 
    title: 'Work Force Management System (WFMS)',     
    desc: 'Automated mobile workforce scheduling, real-time GPS roster tracking, task dispatching, and field maintenance audit verification for utility engineers and linemen.',              
    tag: 'Workforce Mobility',  
    bg: wfmsPlatformImg,
  },
  { 
    id: 'ccps',
    icon: <ShieldAlert />, 
    title: 'Cyber Crime Police Station (CCPS) Application',  
    desc: 'Automated cyber fraud resolution platform for Bangalore District Police—featuring WhatsApp complaint intake, bank Excel parsing (10k+ rows in < 5 mins), automated FIR generation, and notice dispatch.',                  
    tag: 'Cyber Fraud & Police IT',  
    bg: ccpsPortalImg,
  },
  { 
    id: 'rna-software',
    icon: <Network />, 
    title: 'RNA software (Resilient Network Architecture)',  
    desc: 'Specialized network resilience monitoring and configuration software actively securing and hardening Operational Technology (OT) networks across electrical substations of KPTCL.',                  
    tag: 'OT Network Defense',  
    bg: networkRackImg,
  },
  { 
    id: 'meter-replacement-software',
    icon: <Gauge />, 
    title: 'Meter Replacement Software',  
    desc: 'Field tracking and audit software for old-to-new meter replacements—logging consumer account details, old meter serial & final reading, new meter serial binding, GPS location, and photo proof.',                  
    tag: 'Meter Replacement Tracking',  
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

// Reusable Compact Horizontal Portfolio Row Card (All items visible at once, Blue-only corporate theme)
function PortfolioItemCard({ svc, index, navigate, shouldReduceMotion, variant = 'service' }) {
  const isProduct = variant === 'product';
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ display: 'flex', flex: 1 }}
    >
      <SpotlightCard
        as="article"
        variant="light"
        className={`services-horizontal-card${isProduct ? ' services-horizontal-card-product' : ''}`}
        onClick={() => navigate(`/services/${svc.id}`)}
      >
        {/* Left Thumbnail */}
        <div className="services-horizontal-thumb">
          <img
            src={svc.bg}
            alt={svc.title}
            className="services-portfolio-item-img"
          />
          <div className="services-horizontal-icon">
            {React.cloneElement(svc.icon, {
              size: 15,
              strokeWidth: 2.2,
            })}
          </div>
        </div>

        {/* Right Content */}
        <div className="services-horizontal-body">
          <div className="services-horizontal-meta">
            <span className="services-horizontal-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ServiceSchematicIcon variant={svc.id} size={13} color="var(--accent-blue)" />
              {svc.tag}
            </span>
            <span className="services-horizontal-num">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h4 className="services-horizontal-title">{svc.title}</h4>

          <p className="services-horizontal-desc">{svc.desc}</p>

          <div className="services-horizontal-cta">
            <span>Explore Details</span>
            <ArrowRight size={13} strokeWidth={2.3} />
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function Services() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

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
        <TelemetryGridCanvas opacity={0.55} style={{ zIndex: 2 }} />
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
              <MagneticButton>
                <Link to="/contact" className="btn-corp-primary">
                  Get a Quote <ArrowRight size={15} />
                </Link>
              </MagneticButton>
              <Link to="/about" className="btn-corp-outline-light">
                About Our Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════ SERVICE PORTFOLIO (SIDE-BY-SIDE FULL VISIBILITY — BLUE ONLY) ════ */}
      <section
        style={{
          padding: '48px 0',
          position: 'relative',
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)',
          width: '100%',
        }}
      >
        <div className="wrap" style={{ boxSizing: 'border-box' }}>
          {/* Main Section Header */}
          <div style={{ marginBottom: '32px', textAlign: 'center' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '8px' }}>
              ENTERPRISE CAPABILITIES
            </div>
            <h2
              style={{
                fontWeight: 800,
                color: 'var(--text-main)',
                margin: 0,
              }}
            >
              Our Service <span style={{ color: 'var(--accent-blue)' }}>Portfolio</span>
            </h2>
          </div>

          {/* Side-by-Side 2-Column Division Panels: All items visible immediately */}
          <div className="services-side-by-side-grid services-two-col-panels">
            {/* LEFT COLUMN: IT INFRASTRUCTURE / SERVICES (5) */}
            <div className="services-division-panel services-division-panel-services">
              <div className="services-division-header">
                <div>
                  <div className="services-division-kicker">
                    MISSION-CRITICAL SYSTEMS &amp; FIELD INTEGRATION
                  </div>
                  <h3 className="services-division-title">
                    IT Infrastructure / Services
                  </h3>
                </div>
                <span className="services-division-count services-division-count-solid">
                  {String(itInfrastructure.length).padStart(2, '0')} Solutions
                </span>
              </div>

              <div className="services-division-stack">
                {itInfrastructure.map((svc, idx) => (
                  <PortfolioItemCard
                    key={svc.id}
                    svc={svc}
                    index={idx}
                    navigate={navigate}
                    shouldReduceMotion={shouldReduceMotion}
                    variant="service"
                  />
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: OUR PRODUCTS (4) */}
            <div className="services-division-panel services-division-panel-products">
              <div className="services-division-header">
                <div>
                  <div className="services-division-kicker">
                    PROPRIETARY DIGITAL PLATFORMS
                  </div>
                  <h3 className="services-division-title">
                    Software Products
                  </h3>
                </div>
                <span className="services-division-count services-division-count-solid">
                  {String(products.length).padStart(2, '0')} Platforms
                </span>
              </div>

              <div className="services-division-stack">
                {products.map((svc, idx) => (
                  <PortfolioItemCard
                    key={svc.id}
                    svc={svc}
                    index={idx}
                    navigate={navigate}
                    shouldReduceMotion={shouldReduceMotion}
                    variant="product"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ TECH PARTNERS (OUR ALLIANCE NETWORK) ════ */}
      <section style={{ padding: '48px 0', background: 'var(--bg-dark)', color: 'var(--text-inverse)', width: '100%', overflow: 'hidden' }}>
        
        {/* Section Header */}
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontWeight: 800, color: '#ffffff', marginBottom: '14px' }}>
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
        <div className="wrap">
          <div style={{ textAlign: 'center' }} className="reveal">
            <h3 style={{ fontWeight: 800, marginBottom: '12px', color: '#ffffff' }}>
              Need a Custom Solution?
            </h3>
            <p style={{ fontSize: '15px', color: '#cbd5e1', marginBottom: '24px', fontWeight: 400, maxWidth: '540px', margin: '0 auto 24px', textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center', lineHeight: 1.7 }}>
              Talk to our systems engineering team about your specific infrastructure requirements.
            </p>
            <MagneticButton>
              <Link to="/contact" className="btn-corp-primary">
                Contact Our Team <ArrowRight size={14} />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

    </div>
  );
}
