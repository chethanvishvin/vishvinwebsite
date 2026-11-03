import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Shield, Activity, Award, Cpu, Globe } from 'lucide-react';
import ceoImg from '../assets/ceo.jpg';
import cfoImg from '../assets/cfo.avif';
import itInfraImg from '../assets/services/home-it-infra.jpg';
import './About.css';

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

  const utilityProjects = [
    {
      id: 'soc-noc',
      badge: 'CEA 2026 COMPLIANCE FRAMEWORK',
      title: 'IT & OT Security Operations Center (SOC) for Energy Department',
      client: 'State Load Dispatch Centres (SLDCs) / Energy Department',
      desc: 'Proposing converged 24x7 Security & Network Operations Centres (SOC-NOC) aligning with CEA Cyber Security in Power Sector Regulations 2026 and NLDC Model BoQ (Annexure-II) under PSDF grants. Delivers Class-I Make in India cyber defense (≥50% indigenous content) with domestic OEM Shieldworkz.',
      highlights: ['CEA 2026 Mandate Alignment', '24x7 ISD & 6-Hour CSIRT Reporting', 'NLDC Model BoQ & PSDF Grants']
    },
    {
      id: 'zero-trust',
      badge: 'COMPLETED & INAUGURATED',
      title: 'Zero Trust Cyber Security System (Zscaler)',
      client: 'Karnataka Power Transmission Corporation Limited (KPTCL)',
      desc: 'Turnkey work award and successful implementation of Zero Trust Network Architecture for securing the internet users of KPTCL across Karnataka. The landmark cybersecurity deployment was officially inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',
      highlights: ['Zero Trust Identity & Access', 'Perimeter & Internet Security', 'Ministerial Inauguration']
    },
    {
      id: 'ai-ml-software',
      badge: 'DECISION SUPPORT AI',
      title: 'Web Enabled Software Development & Deployment by using AI & ML',
      client: 'Power Utilities & Energy Governance',
      desc: 'Engineered high-availability web-enabled software systems, automated workflow approval platforms, and machine-learning energy demand-forecasting models for state utility operational planning.',
      highlights: ['Predictive Load Analytics', 'AI Computer Vision Modules', 'High-Concurrency Cloud Portals']
    },
    {
      id: 'drone',
      badge: 'AERIAL SURVEY CONTRACT',
      title: 'Drone Based Services – Aerial Inspection & Analysis',
      client: 'Karnataka Neeravari Nigam Limited (KNNL) & KPTCL',
      desc: 'High-resolution aerial scanning, LiDAR mapping, thermal defect detection, and automated AI image analysis across EHV transmission corridors, powerlines, and comprehensive drone inspections of the Bhadra Dam.',
      highlights: ['UAS/Drone Dam Modeling', 'EHV Transmission Line Scans', 'AI Defect Detection']
    },
    {
      id: 'digital-library',
      badge: 'ENTERPRISE KMS',
      title: 'Digital Library Solutions',
      client: 'Department of Public Libraries, Government of Karnataka',
      desc: 'Turnkey cloud-hosted enterprise repository platforms and digital infrastructure supplying public library networks across Karnataka with full-text search, OCR indexing, and secure access management.',
      highlights: ['State-Wide Library IT Supply', 'Granular Full-Text Indexing', 'Multi-Format Digital Archiving']
    },
    {
      id: 'meter-installation',
      badge: 'UTILITY MIGRATION',
      title: 'Supply & Replacement of EM Meters to ES Meters',
      client: 'HESCOM & GESCOM, Karnataka',
      desc: 'Mass turnkey field migration and replacement of electromechanical (EM) induction meters with electrostatic (ES) static electronic meters, including on-site calibration, optical validation, and consumer indexing.',
      highlights: ['Static Meter Retrofits', 'Feeder & Consumer Calibration', 'Revenue Leakage Elimination']
    },
    {
      id: 'wfms',
      badge: 'FIELD MOBILITY PLATFORM',
      title: 'Work Force Management System (WFMS)',
      client: 'Power Distribution Companies (ESCOMs)',
      desc: 'Mobile workforce management platform delivering automated ticket dispatching, live GPS roster tracking, digital Permit-to-Work (PTW) safety sign-offs, and field maintenance audit verification for utility engineers.',
      highlights: ['Geo-Fenced Lineman Dispatch', 'Offline Remote Sync', 'Digital Safety Checklists']
    },
    {
      id: 'ccps',
      badge: 'DIGITAL FORENSICS',
      title: 'Cyber Crime Police Station (CCPS)',
      client: 'State Law Enforcement & Police Authorities',
      desc: 'Turnkey digital forensics lab setup, write-blocked forensic extraction workstations, mobile decoding suites, and tamper-evident evidence management systems compliant with the IT Act 2000.',
      highlights: ['Hardened Forensic Lab Setup', 'Chain-of-Custody Integrity', 'Digital Evidence Preservation']
    },
    {
      id: 'rna-software',
      badge: 'ACTIVE CONTRACT / IN PROGRESS',
      title: 'RNA software (Resilient Network Architecture)',
      client: 'KPTCL, Government of Karnataka',
      desc: 'Awarded state-wide contract for the implementation of Resilient Network Architecture and specialized monitoring software across 1,474 electrical substations of KPTCL to secure and harden the entire OT infrastructure.',
      highlights: ['1,474 Electrical Substations', 'OT Ring Redundancy Defense', 'Secured Industrial Cabling']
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

  return (
    <div className="about-page">

      {/* ════ 1. HERO: COMPANY OVERVIEW & IDENTITY ════ */}
      <section className="about-hero">
        <div className="wrap" style={{ width: '100%' }}>
          <div className="about-hero-grid">
            <div className="reveal">
              <div className="kicker" style={{ marginBottom: '14px' }}>
                COMPANY OVERVIEW
              </div>
              <h1 className="page-hero-title">
                Engineering Resilient <br />
                <span style={{ color: 'var(--accent-blue)' }}>Critical Infrastructure.</span>
              </h1>
              <p className="page-hero-desc" style={{ maxWidth: '560px', marginBottom: '28px' }}>
                Vishvin Technologies is a premier IT infrastructure, enterprise software, and cybersecurity solutions provider specializing in Power Utilities and Mission-Critical Infrastructure — delivering converged IT-OT SOC/NOC, smart grid automation, and resilient network architectures.
              </p>

              {/* Four Pillar Quick Metrics */}
              <div className="about-hero-meta-grid">
                <div className="about-meta-col">
                  <span className="about-meta-val">2017</span>
                  <span className="about-meta-lbl">Established</span>
                </div>
                <div className="about-meta-col">
                  <span className="about-meta-val">Bengaluru</span>
                  <span className="about-meta-lbl">HQ & Labs</span>
                </div>
                <div className="about-meta-col">
                  <span className="about-meta-val">500+</span>
                  <span className="about-meta-lbl">Specialists</span>
                </div>
                <div className="about-meta-col">
                  <span className="about-meta-val">CMMI L3</span>
                  <span className="about-meta-lbl">ISO Certified</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/services" className="btn-corp-primary">
                  Our Capabilities <ArrowRight size={14} />
                </Link>
                <Link to="/contact" className="btn-corp-outline">
                  Contact Leadership <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="reveal-stagger about-hero-img-wrap">
              <div className="about-hero-img-frame">
                <img
                  src={itInfraImg}
                  alt="Vishvin Systems & SCADA Telemetry Rack Integration"
                  loading="eager"
                />
                <div className="about-hero-caption">
                  <span>SYSTEMS INTEGRATION & OT LAB</span>
                  <span>BENGALURU HQ</span>
                </div>
              </div>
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
              <p className="sec-desc" style={{ marginBottom: '32px' }}>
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

      {/* ════ 3. KEY PROJECTS & TRACK RECORD (High-Contrast Corporate Section) ════ */}
      <section style={{ padding: '80px 0', background: 'var(--bg-dark)', color: 'var(--text-inverse)', borderTop: '1px solid var(--border-dark)', borderBottom: '1px solid var(--border-dark)' }}>
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="kicker kicker-dark" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              KEY PROJECTS & TRACK RECORD
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 800, color: 'var(--text-inverse)', margin: '0 0 14px', letterSpacing: '-0.02em' }}>
              Field-Tested Power Utility & Cybersecurity Deployments
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted-dark)', margin: '0 auto', maxWidth: '720px', lineHeight: 1.7 }}>
              Proven engineering delivery across mission-critical power utilities, electrical substations, and state grid infrastructure.
            </p>
          </div>

          <div className="about-projects-grid">
            {utilityProjects.map((proj, idx) => (
              <div 
                key={idx} 
                className="reveal-stagger about-project-card"
              >
                <div>
                  <div style={{ display: 'inline-block', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-blue)', background: 'var(--accent-blue-light)', padding: '5px 10px', borderRadius: '4px', marginBottom: '16px' }}>
                    {proj.badge}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-light-primary)', margin: '0 0 8px', lineHeight: 1.35, letterSpacing: '-0.01em' }}>
                    {proj.title}
                  </h3>
                  <div style={{ fontSize: '13px', color: '#60a5fa', fontWeight: 600, marginBottom: '14px', fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.4 }}>
                    {proj.client}
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted-dark)', lineHeight: 1.65, margin: '0 0 20px', fontWeight: 400, textAlign: 'justify', textJustify: 'inter-word' }}>
                    {proj.desc}
                  </p>
                </div>

                <div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px', marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {proj.highlights.map((h, hIdx) => (
                      <span key={hIdx} style={{ fontSize: '11.5px', color: 'var(--text-sub-dark)', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.08)', fontFamily: "'JetBrains Mono', monospace" }}>
                        • {h}
                      </span>
                    ))}
                  </div>

                  <Link to={`/services/${proj.id}`} className="btn-corp-outline-light" style={{ width: '100%', justifyContent: 'center', fontSize: '12px', padding: '10px 16px' }}>
                    View Architecture Scope <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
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
            <p className="sec-desc" style={{ margin: '0 auto' }}>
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
            <p className="sec-desc" style={{ margin: '0 auto' }}>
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
            <p className="sec-desc" style={{ margin: '0 auto' }}>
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
          <div className="about-cta-inner reveal">
            <div className="about-cta-copy">
              <h2>Modernize your utility and enterprise infrastructure.</h2>
              <p>
                Connect with our technical leads in Bengaluru to discuss deployment scopes, state utility compliance, or turnkey integration services.
              </p>
            </div>

            <div className="about-cta-actions">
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
