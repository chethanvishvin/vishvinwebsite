import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
      badge: 'COMPLETED & INAUGURATED',
      title: 'Zero Trust Network Architecture for KPTCL',
      client: 'Karnataka Power Transmission Corporation Limited (KPTCL)',
      desc: 'Turnkey work award and successful implementation of Zero Trust Network Architecture for securing the internet users of KPTCL across Karnataka. The landmark cybersecurity deployment was officially inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',
      highlights: ['Zero Trust Identity & Access', 'Perimeter & Internet Security', 'Ministerial Inauguration']
    },
    {
      badge: 'ACTIVE CONTRACT / IN PROGRESS',
      title: 'Resilient Network Architecture Across 1,474 Substations',
      client: 'KPTCL, Government of Karnataka',
      desc: 'Awarded state-wide contract for the implementation of Resilient Network Architecture across 1,474 electrical substations of KPTCL. The project is actively in progress to secure and harden the entire Operational Technology (OT) infrastructure of KPTCL.',
      highlights: ['1,474 Electrical Substations', 'OT Infrastructure Defense', 'Secured Industrial Cabling']
    },
    {
      badge: 'CEA 2026 COMPLIANCE FRAMEWORK',
      title: 'Next-Gen Indigenous IT-OT SOC & NOC for SLDCs',
      client: 'State Load Dispatch Centres (SLDCs) / Power Utilities',
      desc: 'Proposing converged 24x7 Security & Network Operations Centres (SOC-NOC) aligning with CEA Cyber Security in Power Sector Regulations 2026 and NLDC Model BoQ (Annexure-II) under PSDF grants. Delivers Class-I Make in India cyber defense (≥50% indigenous content) with domestic OEM Shieldworkz.',
      highlights: ['CEA 2026 Mandate Alignment', '24x7 ISD & 6-Hour CSIRT Reporting', 'NLDC Model BoQ & PSDF Grants']
    },
    {
      badge: 'STATEWIDE INFRASTRUCTURE',
      title: 'Customer Care Centres & Multi-Town FMS',
      client: 'BESCOM, GESCOM, CESCOM, MESCOM',
      desc: 'Deployment and commissioning of mission-critical Customer Care Centre IT infrastructure for BESCOM and GESCOM, backed by continuous Facility Management Services (FMS) across RAPDRP, Non-RAPDRP, and IPDS towns for Karnataka electricity distribution companies.',
      highlights: ['Call Centre IT Integration', 'Multi-District FMS Operations', 'SLA-Driven Field Support']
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
        <div className="about-hero-container">
          <div>
            <div className="about-kicker">Company Overview</div>
            <h1 className="about-hero-heading">
              IT Infrastructure, Software Solutions & Cybersecurity for Power Utilities & Critical Infrastructure.
            </h1>
            <p className="about-hero-lead">
              Vishvin Technologies Pvt. Ltd. is a leading IT Infrastructure, IT-Enabled Services (ITeS), Software Solutions, and Cybersecurity Solutions provider, specializing in serving the Power Utilities and Critical Infrastructure sectors. We deliver integrated IT and OT solutions encompassing Cybersecurity, Security Operations Centre (SOC), Network Operations Centre (NOC), resilient network architecture, and managed IT services.
            </p>
            <p className="about-hero-lead">
              With a strong focus on innovation, operational excellence, and security, we help organizations protect critical assets, strengthen cyber resilience, enhance network reliability, and ensure the secure and uninterrupted operation of mission-critical infrastructure. Through our technology expertise and industry-focused approach, we empower utilities and critical infrastructure organizations to navigate evolving cybersecurity challenges and accelerate their digital transformation.
            </p>
            <div className="about-hero-meta">
              <div className="about-meta-col">
                <span className="about-meta-val">2017</span>
                <span className="about-meta-lbl">Established Foundation</span>
              </div>
              <div className="about-meta-col">
                <span className="about-meta-val">Bengaluru</span>
                <span className="about-meta-lbl">Engineering Headquarters</span>
              </div>
            </div>
          </div>

          <div className="about-hero-img-wrap">
            <div className="about-hero-img-frame">
              <img
                src={itInfraImg}
                alt="Vishvin Systems & SCADA Telemetry Rack Integration"
                loading="eager"
              />
              <div className="about-hero-caption">
                <span>SYSTEMS INTEGRATION & NETWORK RACKS</span>
                <span>BANGALORE HQ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 2. STRATEGIC NARRATIVE & CAPABILITIES ════ */}
      <section className="about-narrative-section">
        <div className="about-narrative-container">
          <div className="about-narrative-left">
            <span className="narrative-kicker">Operational Scope</span>
            <h2 className="narrative-heading">
              Built to deliver reliable infrastructure where downtime is not an option.
            </h2>
            <p className="narrative-summary">
              Public utilities and enterprise data networks operate under zero-tolerance conditions. Vishvin pairs field-tested hardware with precision engineering workflows to deploy robust, compliant, and scalable technology architectures.
            </p>
            <Link to="/services" className="narrative-cta-link">
              View All Technical Capabilities <ArrowRight size={16} />
            </Link>
          </div>

          <div className="about-capabilities-index">
            {capabilities.map((item) => (
              <div key={item.num} className="capability-row">
                <div className="capability-num">{item.num}</div>
                <div className="capability-info">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 2.5 FLAGSHIP UTILITY PROJECTS & TRACK RECORD ════ */}
      <section style={{ padding: '90px 0', background: '#090d16', color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#38bdf8', marginBottom: '16px' }}>
              KEY PROJECTS & TRACK RECORD
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 800, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.02em' }}>
              Field-Tested Power Utility & Cybersecurity Deployments
            </h2>
            <p style={{ fontSize: '16px', color: '#94a3b8', margin: 0, maxWidth: '720px', lineHeight: 1.7 }}>
              Proven engineering delivery across mission-critical power utilities, electrical substations, and state grid infrastructure.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            {utilityProjects.map((proj, idx) => (
              <div key={idx} style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'all 0.3s ease' }}>
                <div>
                  <div style={{ display: 'inline-block', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#38bdf8', background: 'rgba(56,189,248,0.12)', padding: '6px 14px', borderRadius: '4px', marginBottom: '20px' }}>
                    {proj.badge}
                  </div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '20px', fontWeight: 700, color: '#f8fafc', margin: '0 0 8px', lineHeight: 1.3 }}>
                    {proj.title}
                  </h3>
                  <div style={{ fontSize: '13px', color: '#60a5fa', fontWeight: 500, marginBottom: '16px' }}>
                    {proj.client}
                  </div>
                  <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.75, margin: '0 0 24px', fontWeight: 300, textAlign: 'justify' }}>
                    {proj.desc}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {proj.highlights.map((h, hIdx) => (
                    <span key={hIdx} style={{ fontSize: '11px', color: '#cbd5e1', background: 'rgba(255,255,255,0.06)', padding: '4px 10px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      • {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 3. STRATEGIC OBJECTIVES & VALUES ════ */}
      <section className="about-values-section">
        <div className="about-values-container">
          <div className="about-values-header">
            <h2>Corporate Operating Principles</h2>
            <p>The engineering discipline and governance standards guiding our field deployments and institutional relationships.</p>
          </div>

          <div className="about-values-grid">
            {values.map((v) => (
              <div key={v.id} className="about-value-card">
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

      {/* ════ 4. EXECUTIVE LEADERSHIP ════ */}
      <section className="about-exec-section">
        <div className="about-exec-container">
          <div className="about-exec-header">
            <h2>Executive Leadership</h2>
            <p>Guiding technical strategy, capital governance, and long-term utility impact.</p>
          </div>

          <div className="about-exec-grid">
            {leaders.map((leader, idx) => (
              <div key={idx} className="about-exec-card">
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

      {/* ════ 5. MULTI-OEM INTEGRATION ECOSYSTEM ════ */}
      <section className="about-partners-section">
        <div className="about-partners-container">
          <div className="about-partners-desc">
            <h3>Enterprise OEM Ecosystem</h3>
            <p>We integrate proven, enterprise-grade hardware and software stacks from global technology leaders.</p>
          </div>

          <div className="about-partners-grid">
            {partners.map((p, idx) => (
              <div key={idx} className="partner-chip">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ 6. EXECUTIVE ACTIONABLE CTA ════ */}
      <section className="about-cta-banner">
        <div className="about-cta-inner">
          <div className="about-cta-copy">
            <h2>Modernize your utility and enterprise infrastructure.</h2>
            <p>
              Connect with our technical leads in Bengaluru to discuss deployment scopes, state utility compliance, or turnkey integration services.
            </p>
          </div>

          <div className="about-cta-actions">
            <Link to="/services" className="btn-primary-corp">
              Explore Our Services <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-secondary-corp">
              Contact Engineering <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
