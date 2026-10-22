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
