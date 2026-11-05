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
              <span className="dark-cinema-title-gradient">Critical Infrastructure.</span>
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
