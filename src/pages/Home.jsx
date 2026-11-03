import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Import local assets
import heroVideo from '../assets/Video Project 2.mp4';
import datacenterImg from '../assets/datacenter-server.jpg';
import homeItInfraImg from '../assets/services/home-it-infra.jpg';
import homeCloudIotImg from '../assets/services/home-cloud-iot.jpg';
import amiNewImg from '../assets/services/ami-new.jpg';
import droneGeospatialImg from '../assets/services/drone-geospatial.png';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import digitalLibraryImg from '../assets/services/digital-library-new.jpg';
import meterInstallationImg from '../assets/services/meter-installation.jpg';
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
  const stats = [
    { num: '75+', label: 'Years Combined Experience' },
    { num: '25+', label: 'Enterprise Clients' },
    { num: '500+', label: 'Skilled Professionals' },
    { num: '99.9%', label: 'Network Uptime SLA' },
  ];

  const services = [
    {
      id: 'soc-noc',
      title: 'IT & OT Security Operations Center (SOC) for Energy Department',
      desc: (
        <>
          Establishing unified, indigenous <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Security Operations Centres (SOC) and Network Operations Centres (NOC) for State Load Dispatch Centres (SLDCs)</strong> and Energy Department utilities. Engineered in accordance with <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>CEA Cyber Security Guidelines 2021 & Regulations 2026</strong>, our architecture provides 24x7 Information Security Division (ISD) oversight, Purdue-model OT/IT boundary isolation via hardware Data Diodes, automated 6-hour incident escalation to CSIRT-Power/CERT-In, and full alignment with the <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>NLDC Model BoQ (Annexure-II)</strong> under Make in India.
        </>
      ),
      bg: datacenterImg
    },
    {
      id: 'zero-trust',
      title: 'Zero Trust Cyber Security System (Zscaler)',
      desc: (
        <>
          Turnkey deployment and successful implementation of <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Zero Trust Network Architecture (ZTNA)</strong> securing internet and corporate application users across <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Karnataka Power Transmission Corporation Limited (KPTCL)</strong>. Officially inaugurated by the Hon'ble Minister of Energy, Government of Karnataka, this deployment enforces granular Least Privilege access, identity federation, and outbound SSL inspection powered by Zscaler technology.
        </>
      ),
      bg: homeCloudIotImg
    },
    {
      id: 'ai-ml-software',
      title: 'Web Enabled Software Development & Deployment by using AI & ML',
      desc: (
        <>
          Custom high-availability enterprise web applications, real-time power analytics, and deep learning neural pipelines built to optimize energy management, decision-making, and consumer operations. Engineered for <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>state utility dispatchers and executives</strong>, our software platforms transform raw electrical datasets into predictive power requirement models and automated operational intelligence.
        </>
      ),
      bg: homeItInfraImg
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
      bg: meterInstallationImg
    },
    {
      id: 'wfms',
      title: 'Work Force Management System (WFMS)',
      desc: (
        <>
          Intelligent field mobility and workforce dispatching platform pairing a centralized web management console with an <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>offline-first mobile application for utility linemen and engineers</strong>. Features automated ticket dispatching, live GPS roster tracking, digital Permit-to-Work (PTW) safety sign-offs, and geo-fenced on-site audit verification.
        </>
      ),
      bg: meteringBillingHomeImg
    },
    {
      id: 'ccps',
      title: 'Cyber Crime Police Station (CCPS)',
      desc: (
        <>
          Turnkey digital forensics lab setup and law enforcement cyber investigation environments. Providing <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>hardware write-blocked extraction stations, mobile device decoders, tamper-evident evidence repositories</strong>, and standardized chain-of-custody tracking systems compliant with the IT Act 2000 and Indian Evidence Act.
        </>
      ),
      bg: datacenterImg
    },
    {
      id: 'rna-software',
      title: 'RNA software (Resilient Network Architecture)',
      desc: (
        <>
          Specialized network resilience monitoring and automated configuration software actively deployed to secure and harden <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Operational Technology (OT) networks across 1,474 electrical substations of KPTCL</strong>. Delivers sub-second Ethernet ring failover, port-level MAC defense, and industrial VLAN isolation for zero-downtime grid telemetry.
        </>
      ),
      bg: homeItInfraImg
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

        {/* Hero Content — Smoothly emerges after binary intro */}
        <div className="wrap" style={{
          position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: '1100px', margin: '0 auto',
          padding: '0 24px',
          opacity: 1,
          transform: 'translateY(0)',
        }}>
          {/* Formal Executive Status Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            padding: '8px 22px', borderRadius: '9999px', marginBottom: '28px',
            backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)'
          }}>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em',
              color: '#ffffff', textTransform: 'uppercase'
            }}>
              SECURE CRITICAL INFRASTRUCTURE
            </span>
          </div>

          {/* Grand Heading */}
          <h1 style={{
            fontSize: 'clamp(36px, 4.8vw, 58px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.2,
            color: '#fff', textTransform: 'none', marginBottom: '24px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.8)'
          }}>
            Your Secure Digital<br />
            <span style={{
              background: 'linear-gradient(135deg, #ffffff 30%, #bfdbfe 70%, #60a5fa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block',
              textTransform: 'none'
            }}>
              Infrastructure Partner
            </span>
          </h1>

          {/* Subtitle */}
          <div
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(11px, 1.05vw, 15px)',
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: '#ffffff',
              width: '100%',
              maxWidth: '1200px',
              margin: '0 auto 36px',
              lineHeight: 1.6,
              fontFamily: "'Inter', sans-serif",
              textAlign: 'center',
              whiteSpace: 'nowrap',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.75)',
            }}
          >
            IT/OT Cybersecurity &nbsp;|&nbsp; Security Operations Center (SOC) &nbsp;|&nbsp; Zero Trust Architecture &nbsp;|&nbsp; Resilient Network Infrastructure &nbsp;|&nbsp; Software Products
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="#services"
              className="btn-corp-primary"
            >
              Explore Solutions <ArrowRight size={16} />
            </a>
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
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '80px 0' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div className="reveal-left">
              <div className="kicker kicker-dark" style={{ marginBottom: '14px' }}>OUR EXPERTISE</div>
              <h2 style={{ fontSize: 'clamp(28px, 3vw, 38px)', fontWeight: 800, lineHeight: 1.35, color: '#fff', marginBottom: '24px', letterSpacing: '-0.02em' }}>
                We build secure, resilient, and mission-critical digital infrastructure for governments, power utilities, and large enterprises.
              </h2>
              <p style={{ fontSize: '16px', color: '#cbd5e1', lineHeight: 1.8, maxWidth: '560px', textAlign: 'justify', textJustify: 'inter-word' }}>
                Vishvin Technologies delivers end-to-end solutions across <span style={{ color: '#fff', fontWeight: 600 }}>IT infrastructure, cybersecurity, IT/OT security, resilient network architecture, and digital infrastructure services</span>, enabling organizations to securely operate, connect, and protect their critical systems. With proven experience across the <span style={{ color: '#fff', fontWeight: 600 }}>power and critical infrastructure sectors</span>, we help our clients strengthen operational resilience, enhance cybersecurity, and build future-ready digital environments.
              </p>
            </div>
            <div className="reveal-right">
              <img src={datacenterImg} alt="Mission-Critical Secure Digital Infrastructure and Power Utilities" style={{ width: '100%', height: 'auto', maxHeight: '520px', objectFit: 'cover', borderRadius: '12px', filter: 'brightness(0.95)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (Alternating Rows) */}
      <section style={{ background: 'var(--bg-primary)', padding: '80px 0' }} id="services">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              OUR SERVICES
            </div>
            <h2 className="sec-title" style={{ textAlign: 'center' }}>
              We deliver exceptional products and services around the state.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '36px', maxWidth: '1240px', margin: '0 auto' }}>
            {services.map((svc, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className="corp-card" style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
                  {/* TEXT */}
                  <div className={isEven ? "reveal-left" : "reveal-right"} style={{ order: isEven ? 1 : 2, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.01em', margin: 0, lineHeight: 1.35, color: 'var(--text-main)' }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.75, margin: 0, marginBottom: '20px', maxWidth: '540px', textAlign: 'justify', textJustify: 'inter-word' }}>
                      {svc.desc}
                    </p>
                    <div>
                      <Link to={`/services/${svc.id}`} className="btn-corp-outline">
                        Explore Details <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                  {/* IMAGE */}
                  <div className={isEven ? "reveal-right" : "reveal-left"} style={{ order: isEven ? 2 : 1, textAlign: isEven ? 'right' : 'left' }}>
                    <img src={svc.bg} alt={svc.title} style={{ width: '100%', maxWidth: '500px', aspectRatio: '16/10', objectFit: 'cover', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THE SYSTEM (Full width img + left card) */}
      <section style={{
        position: 'relative', height: '80vh', minHeight: '560px',
        backgroundImage: `url(${certifiedBgImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'scroll',
        display: 'flex', alignItems: 'center'
      }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div style={{
            background: 'var(--bg-card-dark)', color: 'var(--text-inverse)', padding: '48px 40px',
            maxWidth: '500px', borderRadius: '14px', borderLeft: '3px solid var(--accent-blue)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
          }}>
            <div className="kicker kicker-dark" style={{ marginBottom: '14px' }}>
              CERTIFIED EXCELLENCE
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: '18px', color: '#fff' }}>
              Setting the benchmark for secure digital infrastructure.
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-sub-dark)', lineHeight: 1.75, marginBottom: '28px', textAlign: 'justify', textJustify: 'inter-word' }}>
              Operating at the highest levels of compliance and process-driven engineering, we leverage our ISO 9001, 27001, and CMMI Level 3 certifications to build robust and scalable systems for government domains.
            </p>
            <Link to="/about" className="btn-corp-primary">
              Read More <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. METRICS / NUMBERS SECTION */}
      <section style={{ background: 'var(--bg-primary)', padding: '80px 0' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div className="reveal-left">
              <img src={datacenterImg} alt="Engineering Capacity at Scale" style={{ width: '100%', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }} />
            </div>
            <div className="reveal-right">
              <div className="kicker" style={{ marginBottom: '12px' }}>PERFORMANCE METRICS</div>
              <h2 className="sec-title" style={{ marginBottom: '28px' }}>
                Engineering Capacity at Scale
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                {stats.map((stat, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '18px' }}>
                    <div style={{ fontSize: '44px', fontWeight: 800, color: 'var(--accent-blue)', marginBottom: '6px', letterSpacing: '-0.02em', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {stat.num}
                    </div>
                    <div className="mono-text" style={{ fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRY PARTNERS SECTION */}
      <section style={{ background: '#050505', padding: '80px 0', overflow: 'hidden' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px', alignItems: 'center' }}>
            <div className="reveal-left">
              <div className="kicker kicker-dark" style={{ marginBottom: '12px' }}>INSTITUTIONAL CLIENTS</div>
              <h2 style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff', marginBottom: '18px', lineHeight: 1.25 }}>
                Trusted By State Utilities & Enterprises
              </h2>
              <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.75, maxWidth: '300px', textAlign: 'justify', textJustify: 'inter-word' }}>
                Established as a preferred integration partner for bolstering digital growth across state utilities.
              </p>
            </div>

            <div style={{
              overflow: 'hidden',
              width: '100%',
              position: 'relative',
              maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
            }}>
              <div
                className="marquee-track"
                style={{
                  display: 'flex',
                  gap: '48px',
                  width: 'max-content',
                  animation: 'marqueeScroll 40s linear infinite',
                  padding: '20px 0' // extra padding for hover scale
                }}
              >
                {[...clients, ...clients].map((c, i) => (
                  <div key={i} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '140px', flexShrink: 0 }}>
                    <div style={{
                      background: '#fff', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      width: '140px', height: '140px', transition: 'all 0.3s',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      overflow: 'hidden'
                    }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1) translateY(-8px)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1) translateY(0)'}>
                      <img src={c.src} alt={c.name} style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: '13px', color: '#cbd5e1', marginTop: '16px', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{c.name}</div>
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
