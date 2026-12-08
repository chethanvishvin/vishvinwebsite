import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Camera, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  ArrowRight, 
  MapPin, 
  Building2
} from 'lucide-react';
import TelemetryGridCanvas from '../components/motion/TelemetryGridCanvas';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import './Gallery.css';

// Authentic Assets
import aboutBannerImg from '../assets/about-hero-banner.jpg';
import certifiedBgImg from '../assets/certified-bg.jpg';
import datacenterServerImg from '../assets/datacenter-server.jpg';
import aboutWhyImg from '../assets/about-why-graphic.jpg';

import droneDamImg from '../assets/services/drone-dam.jpg';
import droneGeospatialImg from '../assets/services/drone-geospatial.jpg';
import droneAiDamImg from '../assets/services/drone-ai-dam.jpg';
import dronePowerlineImg from '../assets/services/drone-powerline.jpg';
import droneWindmillImg from '../assets/services/drone-windmill.jpg';
import droneSolarImg from '../assets/services/drone-solar.jpg';

import meterInstallationImg from '../assets/services/meter-installation.jpg';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import amiBlueImg from '../assets/services/ami-blue.jpg';
import amiDiagramImg from '../assets/services/ami-diagram.jpg';

import digitalLibraryImg from '../assets/services/digital-library-new.jpg';
import itInfraImg from '../assets/services/it-infra.jpg';
import homeItInfraImg from '../assets/services/home-it-infra.jpg';
import ccpsPortalImg from '../assets/services/ccps-portal.jpg';
import smartPolesImg from '../assets/services/smart-poles-new-1.jpg';
import cloudIotImg from '../assets/services/home-cloud-iot.jpg';
import networkRackImg from '../assets/services/network-integration-rack.jpg';
import itOtSocImg from '../assets/services/it-ot-soc.jpg';

const SHOWCASE_ITEMS = [
  {
    id: 'g-ztna',
    title: 'Zero Trust Cyber Security System (Zscaler) Inauguration',
    badge: 'Ministerial Inauguration',
    category: 'Ministerial & Public Events',
    client: 'Karnataka Power Transmission Corporation Limited (KPTCL)',
    location: 'Bengaluru, Karnataka',
    date: 'Aug 2024',
    desc: 'Statewide turnkey implementation of Zero Trust Network Architecture (ZTNA) securing internet access and OT endpoints across KPTCL. The landmark cybersecurity deployment was officially inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',
    images: [datacenterServerImg, itInfraImg, homeItInfraImg],
    tags: ['Zscaler ZTNA', 'KPTCL HQ', 'Ministerial Event', 'Cyber Defense']
  },
  {
    id: 'g-substations',
    title: 'Resilient Network Architecture Across Electrical Substations',
    badge: 'Statewide OT Defense',
    category: 'Utility & Grid Deployments',
    client: 'KPTCL (State Transmission Utility)',
    location: 'Substations Across Karnataka',
    date: 'Jul 2026',
    desc: 'Contract implementation of specialized Resilient Network Architecture (RNA) software and industrial ring redundancy defense actively hardening, monitoring, and securing the entire OT infrastructure across electrical substations.',
    images: [cloudIotImg, datacenterServerImg, networkRackImg],
    tags: ['OT Network Defense', 'Substations', 'Ring Redundancy', 'SCADA Hardening']
  },
  {
    id: 'g-bhadra',
    title: 'Bhadra Dam Aerial Inspection & 3D LiDAR Digital Twin',
    badge: 'UAS Photogrammetry',
    category: 'Drone & Aerial Survey',
    client: 'Karnataka Neeravari Nigam Limited (KNNL)',
    location: 'Bhadra Dam, Karnataka',
    date: 'Sep 2026',
    desc: 'Comprehensive UAS drone diagnostic inspection combining sub-centimeter visual photogrammetry, thermal defect scans, and LiDAR elevation modeling. Delivered 3D digital twins and volumetric sedimentation analysis for dam structural integrity.',
    images: [droneDamImg, droneGeospatialImg, droneAiDamImg],
    tags: ['Dam Safety Survey', 'KNNL', 'LiDAR 3D Mesh', 'Thermal Imaging']
  },
  {
    id: 'g-powerlines',
    title: 'EHV Transmission Line Aerial Scans & AI Defect Analysis',
    badge: 'Transmission Diagnostics',
    category: 'Drone & Aerial Survey',
    client: 'State Power Utilities (KPTCL & ESCOMs)',
    location: 'Western Ghats & Southern Corridors',
    date: 'Jun 2026',
    desc: 'Autonomous long-range drone sweeps across Extra High Voltage (EHV) 220kV and 400kV transmission corridors. Machine learning modules identified insulator crack anomalies, conductor sag, and dangerous right-of-way canopy encroachments.',
    images: [dronePowerlineImg, droneWindmillImg, droneSolarImg],
    tags: ['400kV EHV Lines', 'Insulator Inspection', 'Vegetation Clearance', 'AI Vision']
  },
  {
    id: 'g-meters',
    title: 'Supply & Replacement of EM Meters to ES Meters',
    badge: 'Metering Modernization',
    category: 'Utility & Grid Deployments',
    client: 'HESCOM & GESCOM, Karnataka',
    location: 'Hubballi & Kalaburagi Circles',
    date: 'Apr 2026',
    desc: 'Turnkey field migration and replacement of electromechanical (EM) induction meters with electrostatic (ES) static smart electronic meters. Full optical calibration, consumer indexing, and AMR/AMI telemetry integration to eliminate commercial losses.',
    images: [meteringBillingHomeImg, meterInstallationImg, amiBlueImg, amiDiagramImg],
    tags: ['Static Electronic Meters', 'HESCOM / GESCOM', 'AMR/AMI', 'Optical Calibration']
  },
  {
    id: 'g-ccps',
    title: 'Cyber Crime Police Station (CCPS) Application Review',
    badge: 'Police IT & Forensics',
    category: 'Ministerial & Public Events',
    client: 'Bangalore District Police',
    location: 'Police Commissionerate, Bengaluru',
    date: 'Oct 2026',
    desc: 'Operational review and deployment presentation of the specialized CCPS cyber fraud platform aligned with Karnataka Police IT standards. Features automated WhatsApp victim complaint intake, high-speed bank Excel parsing (10k+ rows in <5 min), and Section 91 CrPC notice dispatch.',
    images: [ccpsPortalImg, datacenterServerImg, homeItInfraImg],
    tags: ['Bangalore Police IT', 'WhatsApp Intake', 'Automated FIR', 'Section 91 CrPC']
  },
  {
    id: 'g-iso',
    title: 'ISO 27001:2022 & CMMI Level 3 Appraisal Ceremony',
    badge: 'Accreditation Milestone',
    category: 'Certifications & Standards',
    client: 'Institutional Accreditation Bodies',
    location: 'Corporate Headquarters, Bengaluru',
    date: 'Jan 2026',
    desc: 'Concluded comprehensive ISO 27001 Information Security Management audit and CMMI Level 3 process maturity appraisal, reaffirming Vishvin\'s defense-grade quality management, sovereign data protection, and high-maturity delivery frameworks.',
    images: [certifiedBgImg, aboutBannerImg, datacenterServerImg],
    tags: ['ISO 27001:2022', 'CMMI Level 3', 'Quality Assurance', 'InfoSec Compliance']
  },
  {
    id: 'g-library',
    title: 'Statewide Digital Public Library Infrastructure Handover',
    badge: 'Public Sector Digitization',
    category: 'Utility & Grid Deployments',
    client: 'Dept of Public Libraries, Govt of Karnataka',
    location: 'Central Library, Bengaluru',
    date: 'Feb 2026',
    desc: 'Commissioning of cloud-hosted digital library software platforms, optical character recognition (OCR) indexing, and high-speed book digitizers across public library networks, providing seamless digital access to citizens statewide.',
    images: [digitalLibraryImg, itInfraImg, homeItInfraImg],
    tags: ['Public Libraries IT', 'Digital Archiving', 'Cloud KMS', 'Govt of Karnataka']
  },
  {
    id: 'g-conclave',
    title: 'National Power Utility Cyber Conclave & OEM Technology Day',
    badge: 'Industry Summit',
    category: 'Ministerial & Public Events',
    client: 'State Power Utilities & Technology Alliance',
    location: 'BIEC Convention Centre, Bengaluru',
    date: 'May 2026',
    desc: 'Executive symposium presenting converged SLDC SOC-NOC architectures, CEA Cyber Security in Power Sector Regulations 2026 compliance pathways, and Make-in-India OT protection hardware in collaboration with leading OEM partners.',
    images: [itOtSocImg, aboutWhyImg, smartPolesImg],
    tags: ['CEA 2026 Mandate', 'SLDC SOC Demo', 'OEM Technology Day', 'Energy Tech']
  }
];

const UPCOMING_EVENTS = [
  {
    month: 'NOV',
    day: '24',
    year: '2026',
    category: 'GLOBAL FORUM',
    title: 'India Smart Utility Week (ISUW 2026)',
    location: 'Pragati Maidan, New Delhi',
    desc: 'Presenting technical frameworks on OT Zero Trust and Resilient Network Architecture across state-wide electrical substations and smart metering infrastructure.',
    tag: 'Technical Keynote'
  },
  {
    month: 'DEC',
    day: '15',
    year: '2026',
    category: 'CYBER SUMMIT',
    title: 'Power Grid Cyber Resilience Summit',
    location: 'BIEC, Bengaluru',
    desc: 'Demonstration workshop on SLDC 24x7 Security Operations Center (SOC) workflows, automated 6-hour CSIRT reporting, and CEA 2026 power sector compliance.',
    tag: 'Live SOC Demo'
  },
  {
    month: 'JAN',
    day: '18',
    year: '2027',
    category: 'AERIAL ROBOTICS',
    title: 'National Aerial Robotics & Infrastructure Conclave',
    location: 'HICC, Hyderabad',
    desc: 'Showcasing AI-driven multi-spectral drone photogrammetry and sub-centimeter digital twins for critical water dams and power transmission line assets.',
    tag: 'UAS Innovation'
  }
];

export default function Gallery() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCardAbout = (e, id) => {
    e.stopPropagation();
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Lightbox keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (!selectedEvent) return;
    if (e.key === 'Escape') {
      setSelectedEvent(null);
    } else if (e.key === 'ArrowLeft') {
      setActiveImgIdx(prev => (prev === 0 ? selectedEvent.images.length - 1 : prev - 1));
    } else if (e.key === 'ArrowRight') {
      setActiveImgIdx(prev => (prev === selectedEvent.images.length - 1 ? 0 : prev + 1));
    }
  }, [selectedEvent]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedEvent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedEvent]);

  return (
    <div className="gallery-page">

      {/* ════ 1. CINEMATIC HERO ════ */}
      <section className="dark-cinema-hero">
        <img
          src={aboutBannerImg}
          alt="Vishvin Corporate Gallery & Events"
          className="dark-cinema-backdrop"
        />

        <div className="dark-cinema-overlay" aria-hidden="true" />
        <div className="dark-cinema-grid" aria-hidden="true" />
        <TelemetryGridCanvas opacity={0.5} style={{ zIndex: 2 }} />
        <div className="dark-cinema-glow-blue" aria-hidden="true" />
        <div className="dark-cinema-glow-cyan" aria-hidden="true" />

        <div className="dark-cinema-container">
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="dark-cinema-title">
              Corporate Milestones & <br />
              Field Deployments.
            </h1>

            <p className="dark-cinema-desc">
              Visual records of our state utility rollouts, ministerial project inaugurations, advanced drone diagnostics, and sovereign engineering milestones across Karnataka and India.
            </p>

            {/* 4-Item HUD Telemetry Grid */}
            <div className="gallery-hero-meta">
              <div className="gallery-meta-card">
                <div className="gallery-meta-val">15+</div>
                <div className="gallery-meta-lbl">Years Delivery</div>
              </div>
              <div className="gallery-meta-card">
                <div className="gallery-meta-val">Statewide</div>
                <div className="gallery-meta-lbl">Grid Deployments</div>
              </div>
              <div className="gallery-meta-card">
                <div className="gallery-meta-val">500+</div>
                <div className="gallery-meta-lbl">Engineers & Staff</div>
              </div>
              <div className="gallery-meta-card">
                <div className="gallery-meta-val">ISO & CMMI</div>
                <div className="gallery-meta-lbl">Certified Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 2. SHOWCASE GRID ════ */}
      <section className="gallery-grid-section">
        <div className="wrap">
          <div className="gallery-cards-grid">
            {SHOWCASE_ITEMS.map((item) => {
              const isExpanded = Boolean(expandedCards[item.id]);
              return (
              <SpotlightCard
                key={item.id}
                variant="light"
                onClick={() => {
                  setSelectedEvent(item);
                  setActiveImgIdx(0);
                }}
                className="gallery-card reveal-stagger"
              >
                {/* Thumbnail Image Container */}
                <div className="gallery-card-thumb-wrap">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="gallery-card-thumb"
                  />
                  <div className="gallery-card-badge-cat">
                    {item.badge}
                  </div>
                  <div className="gallery-card-badge-photos">
                    <Camera size={13} strokeWidth={2} />
                    <span>{item.images.length} Photos</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="gallery-card-body">
                  <div className="gallery-card-meta-row">
                    <span className="gallery-card-meta-item">
                      <Building2 size={13} strokeWidth={2} />
                      {item.client}
                    </span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>

                  <h4 className="gallery-card-title">
                    {item.title}
                  </h4>

                  <p className={`gallery-card-desc${isExpanded ? '' : ' is-minimized'}`}>
                    {item.desc}
                  </p>
                  <button
                    type="button"
                    className="gallery-card-toggle-btn"
                    onClick={(e) => toggleCardAbout(e, item.id)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? 'Minimize about ▴' : 'Read about ▾'}
                  </button>

                  {/* Tags */}
                  <div className="gallery-card-tags">
                    {item.tags.map((t, tIdx) => (
                      <span key={tIdx} className="gallery-card-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer Meta */}
                  <div className="gallery-card-footer">
                    <div className="gallery-card-date">
                      <Calendar size={13} strokeWidth={2} />
                      <span>{item.date}</span>
                    </div>
                    <div className="gallery-card-action">
                      <span>View Gallery</span>
                      <ArrowRight size={13} strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════ 4. UPCOMING EVENTS & CONCLAVES SECTION ════ */}
      <section className="gallery-events-section">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontWeight: 800, color: 'var(--text-main)', marginBottom: '12px' }}>
              Industry Conclaves & Symposia
            </h2>
            <p style={{ fontSize: '15.5px', color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center', lineHeight: 1.7 }}>
              Connect with Vishvin's senior systems architects, grid defense engineers, and aerial robotics leads at upcoming power sector forums.
            </p>
          </div>

          <div className="gallery-events-grid">
            {UPCOMING_EVENTS.map((ev, i) => (
              <SpotlightCard key={i} variant="light" className="gallery-event-item reveal-stagger">
                <div className="gallery-event-header">
                  <div className="gallery-event-calendar-box">
                    <span className="gallery-event-cal-month">{ev.month}</span>
                    <span className="gallery-event-cal-day">{ev.day}</span>
                  </div>
                  <div>
                    <div className="gallery-event-badge">{ev.category}</div>
                    <h4 className="gallery-event-title">{ev.title}</h4>
                  </div>
                </div>

                <p className="gallery-event-desc">
                  {ev.desc}
                </p>

                <div className="gallery-event-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--accent-blue)', fontWeight: 600 }}>
                    <MapPin size={13} /> {ev.location}
                  </span>
                  <span>•</span>
                  <span>{ev.tag}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 5. EXECUTIVE CTA BANNER ════ */}
      <section style={{ padding: '85px 0', background: '#050505', color: '#ffffff', borderTop: '1px solid #1a1a1a', textAlign: 'center' }}>
        <div className="wrap">
          <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="reveal">
            <h2 style={{ fontWeight: 800, color: '#ffffff', margin: '0 0 14px' }}>
              Partner With Our Engineering Division
            </h2>
            <p style={{ fontSize: '15px', color: '#cbd5e1', maxWidth: '640px', margin: '0 auto 28px', lineHeight: 1.75, textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center' }}>
              From state utility smart grid rollouts and 24x7 SOC deployments to high-precision UAS drone diagnostics — explore collaboration scopes with our technical leadership.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <MagneticButton>
                <Link to="/contact" className="btn-corp-primary">
                  Contact Systems Team <ArrowRight size={14} />
                </Link>
              </MagneticButton>
              <Link 
                to="/services" 
                style={{
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.25s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.borderColor = '#ffffff';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                }}
              >
                Explore All Services <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 6. INTERACTIVE LIGHTBOX MODAL ════ */}
      {selectedEvent && (
        <div 
          className="gallery-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >
          {/* Top Bar */}
          <div className="gallery-modal-topbar" onClick={e => e.stopPropagation()}>
            <div className="gallery-modal-title-group">
              <div className="gallery-modal-title" role="heading" aria-level={2}>{selectedEvent.title}</div>
              <div className="gallery-modal-title-meta">
                <span style={{ color: '#60a5fa', fontWeight: 600 }}>{selectedEvent.badge}</span>
                <span>•</span>
                <span>{selectedEvent.client}</span>
                <span>•</span>
                <span>{selectedEvent.location}</span>
                <span>•</span>
                <span>{selectedEvent.date}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedEvent(null)}
              className="gallery-modal-close-btn"
              title="Close (Esc)"
            >
              <X size={20} />
            </button>
          </div>

          {/* Main Stage */}
          <div className="gallery-modal-stage" onClick={e => e.stopPropagation()}>
            <img
              src={selectedEvent.images[activeImgIdx]}
              alt={`${selectedEvent.title} - photo ${activeImgIdx + 1}`}
              className="gallery-modal-img"
            />

            {selectedEvent.images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImgIdx(prev => (prev === 0 ? selectedEvent.images.length - 1 : prev - 1))}
                  className="gallery-modal-nav-btn prev"
                  title="Previous photo (Arrow Left)"
                >
                  <ChevronLeft size={26} />
                </button>

                <button
                  onClick={() => setActiveImgIdx(prev => (prev === selectedEvent.images.length - 1 ? 0 : prev + 1))}
                  className="gallery-modal-nav-btn next"
                  title="Next photo (Arrow Right)"
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}
          </div>

          {/* Bottom Bar: Caption, Counter & Thumbnails */}
          <div className="gallery-modal-bottom" onClick={e => e.stopPropagation()}>
            <p className="gallery-modal-caption">
              {selectedEvent.desc}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div className="gallery-modal-counter">
                Photo {activeImgIdx + 1} of {selectedEvent.images.length}
              </div>

              {selectedEvent.images.length > 1 && (
                <div className="gallery-modal-thumbs">
                  {selectedEvent.images.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIdx(idx)}
                      className={`gallery-modal-thumb-btn ${activeImgIdx === idx ? 'active' : ''}`}
                    >
                      <img src={imgSrc} alt={`Thumbnail ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
