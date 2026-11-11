import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ceoImg from '../assets/ceo.jpg';
import cfoImg from '../assets/cfo.avif';
import itInfraImg from '../assets/services/home-it-infra.jpg';
import './About.css';

const timeline = [
  { 
    year: '2017', 
    event: 'Commenced Operations & Facility Management Services', 
    bulletPoints: ['Provided skilled manpower for operating Any Time Payment machines at BESCOM.', 'Commenced initial operations across O&M divisions in September 2017.']
  },
  { 
    year: '2018', 
    event: 'Expanded Manpower Services for Utility Metering', 
    bulletPoints: ['Secured a 3-year contract with BESCOM.', 'Provided manpower for spot meter reading and energy bill issuance in RAPDRP areas.', 'Handled the Build, Own, Operate & Maintain (BOOM) basis for ATP machines.']
  },
  { 
    year: '2019', 
    event: 'Scaling Operations & System Integrations', 
    bulletPoints: ['Expanded utility support services across multiple new districts.', 'Began integrating modernized data logging systems for field operations.']
  },
  { 
    year: '2020', 
    event: 'Hardware Infrastructure & Enterprise Services', 
    bulletPoints: ['Supplied and commissioned IT hardware and office infrastructure for field offices.', 'Partnered with KPTCL to provide comprehensive corporate office manpower services.']
  },
  { 
    year: '2021', 
    event: 'Facility Management & GIS Maintenance', 
    bulletPoints: ['Delivered Facility Management Services (FMS) for 21 RAPDRP towns under CESCOM.', 'Provided manpower services for the maintenance of GIS systems at BWSSB.', 'Extended IPDS IT Phase-II implementation services to BESCOM.']
  },
  { 
    year: '2022', 
    event: 'Statewide IT Hardware Commissioning', 
    bulletPoints: ['Supplied and installed IT hardware for Customer Care Centres under IPDS Phase-II for BESCOM.', 'Provided FMS across GESCOM, MESCOM, and CESCOM IPDS towns.', 'Managed ticketing systems and resolution for thousands of IT assets.']
  },
  { 
    year: '2023', 
    event: 'Smart Metering & Drone Inspections', 
    bulletPoints: ['Executed replacement of electromechanical meters with electrostatic meters for HESCOM.', 'Conducted aerial inspections of EHV Transmission lines using Unmanned Aviation Systems (UAS/Drones) for KPTCL.', 'Supplied IT infrastructure to the Department of Public Library across Karnataka.']
  },
  { 
    year: '2024', 
    event: 'Zero Trust Network & Application Security', 
    bulletPoints: [
      'Awarded & successfully implemented Zero Trust Network Architecture for securing internet users of KPTCL, inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',
      'Deployed Application Access Control Systems and Secured Structured Cabling for KPTCL networks.',
      'Implemented scalable web software for power requirements decision-making at KPTCL.'
    ]
  },
  { 
    year: '2025', 
    event: 'Cloud Solutions & Metering Overhauls', 
    bulletPoints: ['Replacing existing meters with new Static Meters across Kalaburagi O&M Zone for GESCOM.', 'Implementing an Enterprise Office Suite and Email Cloud solution for KPTCL.', 'Supplying and commissioning extensive desktop hardware for multiple client divisions.']
  },
  { 
    year: '2026', 
    event: 'Substations Resilient Network Architecture & UAS', 
    bulletPoints: [
      'Awarded contract for implementing Resilient Network Architecture across electrical substations of KPTCL to secure the entire OT infrastructure of KPTCL.',
      'Conducting comprehensive UAS/Drone-based inspections and data modeling for the Bhadra Dam (KNNL).',
      'Executing long-term hardware and network maintenance contracts.'
    ]
  },
  { 
    year: '2027', 
    event: 'Next-Gen IT-OT SOC & NOC for Grid Cyber-Resilience', 
    bulletPoints: [
      'Proposing unified indigenous IT-OT SOC & NOC for State Load Dispatch Centres (SLDCs) aligning with CEA Guidelines 2021 & Regulations 2026.',
      'Deploying NG-SIEM, SOAR, NBAD, UEBA, Data Diodes, and 24x7 Information Security Division (ISD) aligned with NLDC Model BoQ (Annexure-II) under PSDF funding.',
      'Delivering Class-I Make in India cybersecurity solutions (≥50% indigenous content) in partnership with domestic OT-security leaders such as Shieldworkz.'
    ]
  },
];

export default function About() {
  const capabilities = [
    {
      num: '01',
      title: 'Systems & Network Integration',
      desc: 'Architecting secure LAN/WAN topologies, campus-wide optical fiber backbones, structured cabling, server virtualization, and datacenter infrastructure engineered for high availability and strict network segmentation.'
    },
    {
      num: '02',
      title: 'Smart Metering & Telemetry (AMI / AMR)',
      desc: 'Deploying static energy meters (1-Phase & 3-Phase), bi-directional RF/cellular communication gateways, automated meter reading, data validation pipelines, and digital billing systems for state electricity utilities.'
    },
    {
      num: '03',
      title: 'Autonomous Drone Geospatial Analytics',
      desc: 'Conducting high-resolution UAS aerial inspections, thermal fault diagnostics on high-voltage transmission lines, and LiDAR-based terrain mapping to transform survey data into actionable digital twin models.'
    },
    {
      num: '04',
      title: 'Cloud IoT & SCADA Monitoring',
      desc: 'Integrating field telemetry, street pole environmental sensing, and distributed substation equipment with centralized cloud telemetry dashboards for real-time asset visibility and predictive maintenance.'
    },
    {
      num: '05',
      title: 'IT-OT SOC & NOC / Grid Cyber-Resilience',
      desc: 'Deploying unified indigenous Security & Network Operations Centres for SLDCs under CEA Guidelines 2021 & Regulations 2026. Delivering 24x7 Information Security Divisions (ISD), Purdue-model boundary isolation, automated 6-hour CSIRT-Power reporting, and Class-I Make in India OT security.'
    }
  ];

  const values = [
    {
      id: '01',
      tag: 'MISSION',
      title: 'Precision Integration',
      desc: 'Delivering resilient, field-proven technology infrastructure through precise engineering execution, multi-OEM compatibility, and dependable multi-year operational support across public and private utilities.'
    },
    {
      id: '02',
      tag: 'VISION',
      title: 'Operational Excellence',
      desc: 'Serving as India\'s preferred integration partner for critical digital infrastructure, establishing benchmarks in network uptime, data reliability, and long-term public asset modernization.'
    },
    {
      id: '03',
      tag: 'ETHOS',
      title: 'Accountability on the Ground',
      desc: 'Taking full ownership of technical challenges through transparent collaboration, agile field deployment, and unwavering adherence to government and enterprise utility regulations.'
    }
  ];

  const partners = [
    'DELL Technologies',
    'Cisco Systems',
    'Fortinet',
    'Hewlett Packard Enterprise',
    'Red Hat',
    'Vertiv',
    'Sophos',
    'Zscaler',
    'Shieldworkz (OT Security)',
    'EnGenius',
    'D-Link'
  ];

  const leaders = [
    {
      name: 'Lokesh M',
      designation: 'Managing Director & Chief Executive Officer',
      portrait: ceoImg,
      paragraphs: [
        'Establishing a business that caters to new frontier technologies of the information age and building it to last has been our founding vision at Vishvin. Progress is our constant motivation; once one milestone is accomplished, the next operational horizon is already underway.',
        'Vishvin started in IT-enabled services and has strategically expanded into enterprise IT infrastructure, utility-scale smart metering, and drone geospatial analytics. With a disciplined engineering team, we remain committed to overcoming complex field challenges and delivering dependable infrastructure for government and enterprise clients nationwide.'
      ]
    },
    {
      name: 'Ashok M',
      designation: 'Director & Chief Financial Officer',
      portrait: cfoImg,
      paragraphs: [
        'We view Vishvin as an engineering unit that creates lasting differentiation through technical quality, cost optimization, and dependable post-delivery performance. Our financial and operations strategy focuses on strengthening capital allocation and sustainable governance across all projects.',
        'We manage growth across three primary operating levers:'
      ],
      points: [
        'Prudent Capital Allocation & Cost of Capital Control',
        'Operational Efficiency & Short-Term Delivery Profitability',
        'Maximizing Long-Term Value Creation for Enterprise & Public Stakeholders'
      ]
    }
  ];

  const timelineCardRef = useRef(null);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const activeTimelineIdxRef = useRef(0);
  const lastWheelTimeTimeline = useRef(0);
  const isHoveringTimeline = useRef(false);

  useEffect(() => {
    activeTimelineIdxRef.current = activeTimelineIdx;
  }, [activeTimelineIdx]);

  // Auto-advance timeline when not hovered
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveringTimeline.current) {
        setActiveTimelineIdx((prev) => (prev + 1) % timeline.length);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Smooth wheel handler for Timeline Card - locks scroll inside component until complete
  useEffect(() => {
    const el = timelineCardRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const maxIdx = timeline.length - 1;
      if (e.deltaY > 0) {
        // User scrolling DOWN
        if (activeTimelineIdxRef.current < maxIdx) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeTimeline.current >= 200) {
            lastWheelTimeTimeline.current = now;
            setActiveTimelineIdx((prev) => Math.min(prev + 1, maxIdx));
          }
        }
        // When at maxIdx, do NOT call preventDefault -> page scrolls down to next section!
      } else if (e.deltaY < 0) {
        // User scrolling UP
        if (activeTimelineIdxRef.current > 0) {
          e.preventDefault();
          e.stopPropagation();
          const now = Date.now();
          if (now - lastWheelTimeTimeline.current >= 200) {
            lastWheelTimeTimeline.current = now;
            setActiveTimelineIdx((prev) => Math.max(prev - 1, 0));
          }
        }
        // When at 0, do NOT call preventDefault -> page scrolls up to previous section!
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const nextMilestone = () => {
    setActiveTimelineIdx((prev) => Math.min(prev + 1, timeline.length - 1));
  };

  const prevMilestone = () => {
    setActiveTimelineIdx((prev) => Math.max(prev - 1, 0));
  };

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
        setActiveTimelineIdx((prev) => Math.min(prev + 1, timeline.length - 1));
      } else {
        // Swipe Right -> Prev
        setActiveTimelineIdx((prev) => Math.max(prev - 1, 0));
      }
    }
  };

  return (
    <div className="about-page">

      {/* ════ 1. HERO: COMPANY OVERVIEW & IDENTITY ════ */}
      <section className="dark-cinema-hero">
        {/* Full-Bleed Atmospheric Backdrop Image */}
        <img
          src={itInfraImg}
          alt="Vishvin Systems Integration Lab"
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
              Engineering Resilient <br />
              Critical Infrastructure.
            </h1>

            <p className="dark-cinema-desc">
              Vishvin Technologies delivers mission-critical IT infrastructure, converged IT-OT SOC/NOC, smart grid automation, and zero-trust cybersecurity for power utilities, state load dispatch centers, and large enterprises.
            </p>

            {/* 4-Pillar Glass HUD Telemetry Cards */}
            <div className="dark-cinema-hud-grid">
              <div className="dark-cinema-hud-card">
                <div className="dark-cinema-hud-val">2017</div>
                <div className="dark-cinema-hud-lbl">Established</div>
              </div>
              <div className="dark-cinema-hud-card">
                <div className="dark-cinema-hud-val">Bengaluru</div>
                <div className="dark-cinema-hud-lbl">HQ & Labs</div>
              </div>
              <div className="dark-cinema-hud-card">
                <div className="dark-cinema-hud-val">500+</div>
                <div className="dark-cinema-hud-lbl">Specialists</div>
              </div>
              <div className="dark-cinema-hud-card">
                <div className="dark-cinema-hud-val">CMMI L3</div>
                <div className="dark-cinema-hud-lbl">ISO 9001:2015</div>
              </div>
            </div>

            {/* Actions */}
            <div className="dark-cinema-actions">
              <Link to="/services" className="btn-corp-primary">
                Our Capabilities <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn-corp-outline-light">
                Contact Leadership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 2. STRATEGIC NARRATIVE & CAPABILITIES ════ */}
      <section className="about-narrative-section">
        <div className="wrap">
          <div className="about-narrative-grid">
            <div className="about-narrative-left reveal">
              <div className="kicker" style={{ marginBottom: '12px' }}>
                OPERATIONAL SCOPE
              </div>
              <h2 className="sec-title" style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', marginBottom: '18px' }}>
                Built to deliver reliable infrastructure where downtime is not an option.
              </h2>
              <p className="sec-desc" style={{ marginBottom: '32px', textAlign: 'justify', textJustify: 'inter-word' }}>
                Public utilities and enterprise data networks operate under zero-tolerance conditions. Vishvin pairs field-tested hardware with certified engineering workflows to deploy robust, compliant, and scalable technology architectures.
              </p>
              <Link to="/services" className="btn-corp-outline" style={{ display: 'inline-flex' }}>
                View All Technical Services <ArrowRight size={14} />
              </Link>
            </div>

            <div className="about-capabilities-index reveal-stagger">
              {capabilities.map((item) => (
                <div key={item.num} className="corp-card capability-card">
                  <div className="capability-num">{item.num}</div>
                  <div className="capability-info">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ 3. COMPANY HISTORY & TIMELINE: OUR JOURNEY ════ */}
      <section className="about-timeline-section" style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '8px' }}>
              COMPANY HISTORY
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
              Our <span style={{ color: 'var(--accent-blue)' }}>Journey</span>
            </h2>
            <p
              style={{
                fontSize: '15.5px',
                color: 'var(--text-secondary)',
                maxWidth: '640px',
                margin: '12px auto 0',
                lineHeight: 1.7,
                textAlign: 'justify',
                textJustify: 'inter-word',
                textAlignLast: 'center',
              }}
            >
              A decade of pioneering critical digital infrastructure, state power utility modernization, and sovereign cyber resilience across Karnataka.
            </p>
          </div>

          <div style={{ maxWidth: '960px', margin: '0 auto' }}>
            {/* Timeline Animation Container (Original UI/UX) */}
            <div
              ref={timelineCardRef}
              className="showcase-card-compact showcase-card-inner-padding timeline-showcase-card"
              onMouseEnter={() => {
                isHoveringTimeline.current = true;
              }}
              onMouseLeave={() => {
                isHoveringTimeline.current = false;
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{
                display: 'flex',
                gap: '24px',
                alignItems: 'center',
                height: '460px',
                background: 'var(--bg-primary)',
                borderRadius: '20px',
                border: '1px solid var(--border-light)',
                padding: '38px 32px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Left Ruler & Animated Vertical Sliding Year Indicator */}
              <div
                className="showcase-ruler-col"
                style={{
                  width: '180px',
                  height: '100%',
                  flexShrink: 0,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  borderRight: '1px solid var(--border-light)',
                  paddingRight: '14px',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                }}
              >
                {/* Fake Ruler */}
                <div
                  style={{
                    position: 'absolute',
                    left: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  {timeline.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: i === activeTimelineIdx ? '16px' : '8px',
                        height: i === activeTimelineIdx ? '2px' : '1px',
                        background:
                          i === activeTimelineIdx
                            ? 'var(--accent-blue)'
                            : 'var(--text-muted)',
                        transition: 'all 0.3s ease',
                      }}
                    />
                  ))}
                </div>

                {/* Big Animated Sliding Year Digits (No Truncation) */}
                <div
                  className="showcase-ruler-digits"
                  style={{
                    position: 'absolute',
                    left: '34px',
                    top: '50%',
                    width: '130px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition:
                      'transform 0.5s cubic-bezier(0.2, 1, 0.3, 1)',
                    transform: `translateY(calc(-32px - (64px * ${activeTimelineIdx})))`,
                    zIndex: 1,
                  }}
                >
                  {timeline.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        height: '64px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <div
                        className="showcase-ruler-digit-text"
                        style={{
                          fontSize: 'clamp(32px, 3vw, 42px)',
                          fontWeight: 800,
                          lineHeight: 1,
                          color:
                            i === activeTimelineIdx
                              ? 'var(--accent-blue)'
                              : 'var(--border-medium)',
                          transition:
                            'color 0.3s ease, transform 0.3s ease',
                          transform:
                            i === activeTimelineIdx
                              ? 'scale(1.1)'
                              : 'scale(0.9)',
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          letterSpacing: '0.02em',
                        }}
                      >
                        {item.year}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Event Details with Smooth Transition */}
              <div
                style={{
                  flex: 1,
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  paddingLeft: '4px',
                }}
              >
                {timeline.map((item, i) => {
                  const isActive = i === activeTimelineIdx;
                  return (
                    <div
                      key={i}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: '14px',
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? 'translateY(0) scale(1)'
                          : i < activeTimelineIdx
                          ? 'translateY(-25px) scale(0.95)'
                          : 'translateY(25px) scale(0.95)',
                        pointerEvents: isActive ? 'auto' : 'none',
                        transition:
                          'all 0.5s cubic-bezier(0.2, 1, 0.3, 1)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span
                          className="mono-text"
                          style={{
                            fontSize: '11px',
                            color: 'var(--accent-blue)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                          }}
                        >
                          JANUARY {item.year}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              fontSize: '11px',
                              color: 'var(--text-muted)',
                            }}
                          >
                            Milestone {i + 1}/{timeline.length}
                          </span>
                          <button
                            type="button"
                            aria-label="Previous Milestone"
                            onClick={prevMilestone}
                            disabled={activeTimelineIdx === 0}
                            style={{
                              border: '1px solid var(--border-light)',
                              background: 'transparent',
                              borderRadius: '6px',
                              padding: '3px 5px',
                              cursor: activeTimelineIdx === 0 ? 'not-allowed' : 'pointer',
                              color: activeTimelineIdx === 0 ? 'var(--border-medium)' : 'var(--text-main)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <ChevronLeft size={12} />
                          </button>
                          <button
                            type="button"
                            aria-label="Next Milestone"
                            onClick={nextMilestone}
                            disabled={activeTimelineIdx === timeline.length - 1}
                            style={{
                              border: '1px solid var(--border-light)',
                              background: 'transparent',
                              borderRadius: '6px',
                              padding: '3px 5px',
                              cursor: activeTimelineIdx === timeline.length - 1 ? 'not-allowed' : 'pointer',
                              color: activeTimelineIdx === timeline.length - 1 ? 'var(--border-medium)' : 'var(--text-main)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>

                      <h3
                        style={{
                          fontSize: 'clamp(18px, 1.6vw, 22px)',
                          fontWeight: 700,
                          lineHeight: 1.35,
                          color: 'var(--text-main)',
                          margin: 0,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {item.event}
                      </h3>

                      {item.bulletPoints && (
                        <ul
                          style={{
                            margin: 0,
                            paddingLeft: '18px',
                            color: 'var(--text-secondary)',
                            fontSize: '14px',
                            lineHeight: 1.6,
                            fontWeight: 400,
                            textAlign: 'justify',
                            textJustify: 'inter-word',
                          }}
                        >
                          {item.bulletPoints.map((bp, idx) => (
                            <li key={idx} style={{ marginBottom: '6px' }}>
                              {bp}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Year Indicator Bar */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                justifyContent: 'center',
                marginTop: '16px',
                flexShrink: 0,
              }}
            >
              {timeline.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setActiveTimelineIdx(i)}
                  title={item.year}
                  style={{
                    width: i === activeTimelineIdx ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background:
                      i === activeTimelineIdx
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

      {/* ════ 4. OPERATING PRINCIPLES & VALUES ════ */}
      <section className="about-values-section">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              OPERATING PRINCIPLES
            </div>
            <h2 className="sec-title">
              Corporate Operating Principles
            </h2>
            <p className="sec-desc" style={{ margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
              The engineering discipline and governance standards guiding our field deployments and institutional relationships.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((v) => (
              <div key={v.id} className="reveal-stagger corp-card about-value-card">
                <div className="value-card-header">
                  <span className="value-card-tag">{v.tag}</span>
                  <span className="value-card-id">{v.id}</span>
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 5. EXECUTIVE LEADERSHIP ════ */}
      <section className="about-exec-section">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              EXECUTIVE LEADERSHIP
            </div>
            <h2 className="sec-title">
              Steered by Technical Vision & Prudent Governance
            </h2>
            <p className="sec-desc" style={{ margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
              Guiding technical strategy, capital governance, and long-term utility impact nationwide.
            </p>
          </div>

          <div className="about-exec-grid">
            {leaders.map((leader, idx) => (
              <div key={idx} className="reveal-stagger corp-card about-exec-card">
                <div className="exec-top-row">
                  <img
                    src={leader.portrait}
                    alt={leader.name}
                    className="exec-portrait"
                  />
                  <div className="exec-info">
                    <h3>{leader.name}</h3>
                    <div className="exec-role-badge">{leader.designation}</div>
                  </div>
                </div>

                <div className="exec-quote-body">
                  {leader.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {leader.points && (
                    <ul className="exec-points-list">
                      {leader.points.map((pt, ptIdx) => (
                        <li key={ptIdx}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 6. ENTERPRISE OEM ECOSYSTEM ════ */}
      <section className="about-partners-section">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              TECHNOLOGY ECOSYSTEM
            </div>
            <h2 className="sec-title">
              Enterprise Technology Partners
            </h2>
            <p className="sec-desc" style={{ margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
              We integrate proven, enterprise-grade hardware and software stacks from the world's leading technology brands.
            </p>
          </div>

          <div className="about-partners-grid reveal-stagger">
            {partners.map((p, idx) => (
              <div key={idx} className="partner-badge">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 7. EXECUTIVE CTA BANNER ════ */}
      <section className="about-cta-banner">
        <div className="wrap">
          <div className="about-cta-inner reveal" style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="about-cta-copy" style={{ textAlign: 'center', marginBottom: '28px' }}>
              <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 38px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.25, letterSpacing: '-0.02em', marginBottom: '14px' }}>
                Modernize your utility and enterprise infrastructure.
              </h2>
              <p style={{ fontSize: '15px', color: '#cbd5e1', maxWidth: '640px', margin: '0 auto', lineHeight: 1.75, textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center' }}>
                Connect with our technical leads in Bengaluru to discuss deployment scopes, state utility compliance, or turnkey integration services.
              </p>
            </div>

            <div className="about-cta-actions" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn-corp-primary">
                Explore Our Services <ArrowRight size={14} />
              </Link>
              <Link 
                to="/contact" 
                className="btn-corp-outline-light"
                style={{
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.45)',
                  background: 'transparent'
                }}
              >
                Contact Engineering <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
