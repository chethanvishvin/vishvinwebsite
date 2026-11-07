import React, { useEffect, useLayoutEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Activity, Shield, Zap, Server, Database, Layers, Target, CheckCircle2, Cpu, Globe, Check, Radio, Signal, Radar, Library, ShieldAlert, Wrench, ShieldCheck, Lock, AlertTriangle, Eye, Clock, Award, FileText } from 'lucide-react';

import commandCenterVideo from '../assets/command-center.mp4';
import datacenterImg from '../assets/datacenter-server.jpg';
import itOtSocImg from '../assets/services/it-ot-soc.jpg';
import shieldworkzLogo from '../assets/partners/ShieldWorkz.png';
import smartPolesNew1Img from '../assets/services/smart-poles-new-1.jpg';
import amiBlueImg from '../assets/services/ami-blue.jpg';
import amiNewImg from '../assets/services/ami-new.jpg';
import amrNewImg from '../assets/services/amr-new.jpg';
import damVideo from '../assets/dam-footage.mp4';
import dronePowerlineImg from '../assets/services/drone-powerline.jpg';
import droneDamImg from '../assets/services/drone-geospatial.png';
import droneWindmillImg from '../assets/services/drone-windmill.jpg';
import droneSolarImg from '../assets/services/drone-solar.jpg';
import itInfraImg from '../assets/services/it-infra.jpg';
import homeItInfraImg from '../assets/services/home-it-infra.jpg';
import digitalLibraryNewImg from '../assets/services/digital-library-new.jpg';
import vmsImg from '../assets/services/vms.jpg';
import meterInstallationImg from '../assets/services/meter-installation.jpg';
import meteringBillingHomeImg from '../assets/services/metering-billing-home.jpg';
import amiDiagramImg from '../assets/services/ami-diagram.jpg';

const socNocHeroImg = itOtSocImg;

const serviceOrder = [
  { id: 'soc-noc', name: 'IT & OT Security Operations Center (SOC) for Energy Department', tag: 'Cybersecurity & Grid Resilience' },
  { id: 'zero-trust', name: 'Zero Trust Cyber Security System (Zscaler)', tag: 'Zero Trust / SASE' },
  { id: 'ai-ml-software', name: 'Web Enabled Software Development & Deployment by using AI & ML', tag: 'AI & Enterprise Web' },
  { id: 'drone', name: 'Drone Based Services – Aerial Inspection & Analysis', tag: 'Aerial Analytics & Survey' },
  { id: 'digital-library', name: 'Digital Library Solutions', tag: 'Cloud Content & KMS' },
  { id: 'meter-installation', name: 'Supply & Replacement of EM Meters to ES Meters', tag: 'Field Metering & Migration' },
  { id: 'wfms', name: 'Work Force Management System (WFMS)', tag: 'Enterprise Workforce Mobility' },
  { id: 'ccps', name: 'Cyber Crime Police Station (CCPS)', tag: 'Digital Forensics & Law Enforcement' },
  { id: 'rna-software', name: 'RNA software (Resilient Network Architecture)', tag: 'OT Substation Network Defense' },
];

const DashboardLayout = ({ title, tag, image, video, children, rightTitle, rightSubtitle, currentId, specs = [] }) => {
  const navigate = useNavigate();
  const rawIndex = serviceOrder.findIndex(s => s.id === currentId);
  const currentIndex = rawIndex !== -1 ? rawIndex : 0;
  const nextService = serviceOrder[(currentIndex + 1) % serviceOrder.length] || serviceOrder[0];

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* ── HERO HEADER ── */}
      <section style={{ position: 'relative', height: '65vh', minHeight: '520px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        {video ? (
          <video src={video} autoPlay loop muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <img src={image} alt={title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
        {/* Focused Gradient Overlays (Top for back button, Bottom for title text, center completely clear for video) */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '180px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '260px', background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)', pointerEvents: 'none' }} />
        
        {/* Navigation Bar / Back */}
        <div style={{ position: 'absolute', top: '100px', left: 0, width: '100%', zIndex: 10 }}>
          <div className="wrap">
            <button 
              onClick={() => navigate('/services')} 
              className="btn-corp-outline-light"
              style={{ 
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                fontSize: '12px'
              }}
            >
              <ArrowLeft size={14} /> Back to Services
            </button>
          </div>
        </div>

        {/* Hero Title */}
        <div className="wrap" style={{ position: 'relative', zIndex: 5, paddingBottom: '70px', width: '100%' }}>
          <h1 className="reveal" style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', fontWeight: 800, color: '#fff', lineHeight: 1.15, letterSpacing: '-0.02em', maxWidth: '920px', textShadow: '0 4px 24px rgba(0,0,0,0.8)' }}>
            {title}
          </h1>
        </div>
      </section>

      {/* ── MAIN CONTENT (Split Layout) ── */}
      <section style={{ flex: 1, padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '60px', alignItems: 'start' }}>
            
            {/* LEFT SIDEBAR: Specs & Quick Action */}
            <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="corp-card" style={{ padding: '32px' }}>
                <div className="kicker" style={{ marginBottom: '20px' }}>
                  SPECIFICATIONS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { label: 'Category', value: tag },
                    { label: 'Standards', value: 'ISO 9001 / 27001 / CMMI' },
                    { label: 'Deployment', value: 'Enterprise & State Grids' },
                    ...specs
                  ].map((s, idx) => (
                    <div key={idx} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: '4px' }}>{s.label}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: 500 }}>{s.value}</div>
                    </div>
                  ))}
                </div>

                <Link to="/contact" className="btn-corp-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '28px' }}>
                  Request Consultation <ArrowRight size={14} />
                </Link>
              </div>

              <div className="corp-card" style={{ padding: '24px 28px' }}>
                <div className="kicker" style={{ marginBottom: '8px' }}>SUPPORT SLA</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>24 / 7 Monitoring & Dispatch</div>
              </div>
            </div>

            {/* RIGHT SIDE: Main Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div className="reveal">
                <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 38px)', fontWeight: 800, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
                  {rightTitle}
                </h2>
                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '820px', margin: 0, fontWeight: 400, textAlign: 'justify', textJustify: 'inter-word' }}>
                  {rightSubtitle}
                </p>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {children}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── BOTTOM NEXT SERVICE FOOTER ── */}
      <section style={{ padding: '60px 0', background: '#050505', color: '#ffffff', borderTop: '1px solid #1a1a1a' }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '28px' }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#38bdf8', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>
                Next Service Vertical
              </div>
              <h3 style={{ fontSize: 'clamp(20px, 2.4vw, 26px)', fontWeight: 800, letterSpacing: '-0.02em', margin: 0, color: '#ffffff' }}>
                {nextService.name}
              </h3>
            </div>
            
            <Link 
              to={`/services/${nextService.id}`} 
              className="btn-corp-primary"
            >
              Explore Next <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

const SpecGrid = ({ title, items }) => (
  <div className="corp-card" style={{ padding: '36px' }}>
    <h4 style={{ margin: '0 0 20px', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-main)' }}>{title}</h4>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '14px', border: '1px solid var(--border-light)', borderRadius: '8px', background: 'var(--bg-secondary)' }}>
          <div style={{ color: 'var(--accent-blue)', marginTop: '2px' }}><Check size={16} strokeWidth={2.5} /></div>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, fontWeight: 400 }}>{item}</span>
        </div>
      ))}
    </div>
  </div>
);

// 0. IT & OT Security Operations Center (SOC) for Energy Department
const SOCNOC = () => (
  <DashboardLayout 
    currentId="soc-noc"
    title="IT & OT Security Operations Center (SOC) for Energy Department" 
    tag="CYBERSECURITY & GRID RESILIENCE" 
    image={socNocHeroImg}
    rightTitle="Unified Indigenous IT-OT Cyber-Defense for Power Utilities"
    rightSubtitle="A single pane of glass protecting, monitoring, and sustaining 24x7 operational availability across sensors, SCADA, RTUs, and enterprise IT — strictly aligned with CEA Guidelines 2021 & Regulations 2026, NLDC Model BoQ, and Make in India OT security framework."
    specs={[
      { label: 'Regulatory Mandate', value: 'CEA Guidelines 2021 & Regulations 2026' },
      { label: 'Incident Escalation', value: 'Mandatory 6-Hour reporting to CSIRT-Power & CERT-In' },
      { label: 'Statutory Body', value: '24x7 Information Security Division (ISD) & CISO' },
      { label: 'OT/IT Boundary', value: 'Purdue Model, Data Diodes & Zoned Firewalls' },
      { label: 'Benchmark Standard', value: 'NLDC Model BoQ (Annexure-II) under PSDF Funding' },
      { label: 'Indigenous Sourcing', value: 'Class-I Local Supplier (≥50% Indigenous Content)' },
      { label: 'OEM Partnership', value: 'Shieldworkz (Make in India Critical OT Security)' },
      { label: 'Compliance & Audits', value: 'ISO/IEC 27001 ISMS & MITRE ATT&CK for ICS' }
    ]}
  >
    {/* Converged IT/OT Architecture Visual Showcase */}
    <div className="corp-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '32px', borderRadius: '14px', border: '1px solid var(--border-light)' }}>
      <div style={{ position: 'relative', width: '100%', maxHeight: '420px', overflow: 'hidden', background: '#0a0a0a' }}>
        <img 
          src={itOtSocImg} 
          alt="Converged IT & OT Security Operations Center Architecture" 
          style={{ width: '100%', height: '100%', maxHeight: '420px', objectFit: 'cover', display: 'block' }} 
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, transparent 55%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#38bdf8', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              CONVERGED CYBER DEFENSE TOPOLOGY
            </span>
            <span style={{ fontSize: '16.5px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
              Bridging Enterprise IT Networks & Industrial OT / SCADA Control Infrastructure
            </span>
          </div>
          <span style={{ fontSize: '11.5px', color: '#94a3b8', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '4px 10px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
            CEA 2026 Mandate
          </span>
        </div>
      </div>
    </div>

    {/* 1. Integrated Cybersecurity Solutions Overview */}
    <div className="corp-card" style={{ padding: '36px 40px', marginBottom: '36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
        <div style={{ fontSize: '11.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-blue)', fontWeight: 700 }}>
          Centralized Visibility • Intelligent Detection • Coordinated Response
        </div>
        <span style={{ fontSize: '11px', color: '#38bdf8', background: 'rgba(56, 189, 248, 0.08)', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(56, 189, 248, 0.25)', fontWeight: 600 }}>
          CEA Regulations 2026 Ready
        </span>
      </div>

      <h3 style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 800, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
        Integrated Cybersecurity Solutions
      </h3>

      <div style={{
        padding: '14px 20px',
        borderRadius: '8px',
        background: 'rgba(37, 99, 235, 0.06)',
        borderLeft: '3px solid var(--accent-blue)',
        marginBottom: '20px',
        fontStyle: 'italic',
        color: 'var(--text-main)',
        fontSize: '14.5px',
        fontWeight: 600
      }}>
        "See more. Detect earlier. Respond with confidence. Protect what matters."
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.8, fontWeight: 400, marginBottom: '18px', textAlign: 'justify', textJustify: 'inter-word' }}>
        Strengthen your organization’s security visibility with an integrated approach to monitoring, analytics, automation, and data protection. Vishvin Technologies’ cybersecurity solution portfolio brings together <strong>Security Information and Event Management (SIEM)</strong>, <strong>Security Orchestration, Automation and Response (SOAR)</strong>, <strong>Network Behavior Anomaly Detection (NBAD)</strong>, <strong>User and Entity Behavior Analytics (UEBA)</strong>, and <strong>Database Activity Monitoring (DAM)</strong>. These capabilities help security teams collect and analyze relevant activity, identify unusual behavior, investigate potential threats, coordinate response workflows, and improve oversight of critical systems and data across power utilities and enterprise environments.
      </p>

      <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border-light)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h5 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '8px' }}>
            Power Sector Cyber-Resilience
          </h5>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>
            State Load Dispatch Centres (SLDCs) sit at the operational heart of India's power grid. Vishvin's converged SOC/NOC safeguards control centers, substations, RTUs, and SCADA per mandatory CEA Regulations 2026.
          </p>
        </div>
        <div>
          <h5 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '8px' }}>
            PSDF Grant & Indigenous Sourcing
          </h5>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>
            Eligible for PSDF grant funding under CERC Regulations 2019, strictly meeting NLDC Model BoQ Annexure-II specifications with Class-I Local Supplier indigenous content sovereignty (≥50%).
          </p>
        </div>
      </div>
    </div>

    {/* 2. Core Cybersecurity Solution Portfolio */}
    <div style={{ marginBottom: '36px' }}>
      <div style={{ marginBottom: '22px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '6px', fontWeight: 700 }}>
          INTEGRATED DEFENSE PORTFOLIO
        </div>
        <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.01em', margin: 0 }}>
          Core Cybersecurity Solution Modules
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {[
          {
            name: 'SIEM — Security Information and Event Management',
            subtitle: 'Centralized Security Visibility and Intelligent Event Analysis',
            desc: 'SIEM provides centralized collection, normalization, correlation, and analysis of security logs and events from supported sources across an organization’s IT environment. By bringing information from servers, endpoints, network devices, firewalls, applications, and other integrated systems into a unified view, SIEM helps security teams identify patterns that may otherwise remain isolated.',
            capabilities: [
              { title: 'Centralized Log Collection', detail: 'Collect security logs and event records from supported infrastructure, applications, and security devices.' },
              { title: 'Log Normalization and Enrichment', detail: 'Organize event data into a consistent format and add relevant context where supported.' },
              { title: 'Event Correlation', detail: 'Correlate related events across multiple sources to identify suspicious sequences and potential attack patterns.' },
              { title: 'Real-Time Alerting', detail: 'Generate alerts based on configured rules, correlation logic, and defined thresholds.' },
              { title: 'Threat Investigation', detail: 'Search and review historical event data to support incident analysis and investigation.' },
              { title: 'Dashboards and Reporting', detail: 'Present security events, alert trends, incident summaries, and operational insights in a consolidated view.' }
            ],
            businessValue: 'SIEM improves security visibility, reduces fragmented log review, supports investigation, and provides a structured record of security activity. It gives security teams a common operational view for identifying and prioritizing potential threats.',
            highlights: ['Centralized Logging', 'Event Correlation', 'Security Alerting', 'Investigation', 'Compliance Reporting'],
            icon: <Database size={22} strokeWidth={1.5} />
          },
          {
            name: 'SOAR — Security Orchestration, Automation and Response',
            subtitle: 'Streamline Security Workflows and Coordinate Response',
            desc: 'SOAR connects security tools, organizes response processes, and automates selected repetitive tasks through defined workflows and playbooks. It helps security teams coordinate activities across integrated technologies and follow consistent procedures when responding to security alerts and incidents.',
            capabilities: [
              { title: 'Security Tool Integration', detail: 'Connect supported security platforms and services to coordinate information and actions.' },
              { title: 'Automated Playbooks', detail: 'Execute predefined workflows for common alert and incident scenarios.' },
              { title: 'Alert Enrichment', detail: 'Gather additional context from integrated tools and approved information sources to support triage.' },
              { title: 'Incident and Case Management', detail: 'Create, assign, track, and document security cases and response activities.' },
              { title: 'Notification and Escalation', detail: 'Route alerts and cases to designated teams or stakeholders based on configured rules.' },
              { title: 'Response Coordination', detail: 'Support approved response actions through integrations, permissions, and defined authorization controls.' }
            ],
            businessValue: 'SOAR can reduce manual effort in repeatable workflows, improve consistency in incident handling, support clearer ownership and escalation, and help teams coordinate response activities. Automation should follow approved procedures and access controls.',
            highlights: ['Workflow Automation', 'Playbook Management', 'Tool Integration', 'Case Tracking', 'Response Coordination'],
            icon: <Cpu size={22} strokeWidth={1.5} />
          },
          {
            name: 'NBAD — Network Behavior Anomaly Detection',
            subtitle: 'Identify Unusual Network Activity and Potential Threats',
            desc: 'NBAD analyzes network traffic patterns and activity to identify deviations from established or expected behavior. By examining indicators such as traffic volume, connection patterns, protocol usage, communication frequency, and other available network telemetry, NBAD can help highlight activity that may require further security investigation.',
            capabilities: [
              { title: 'Network Traffic Analysis', detail: 'Review available network traffic metadata and communication patterns across monitored segments.' },
              { title: 'Baseline Behavior Monitoring', detail: 'Establish or use expected network activity patterns to identify significant deviations.' },
              { title: 'Anomaly Detection', detail: 'Identify unusual traffic spikes, unexpected connections, irregular communication patterns, and other configured indicators.' },
              { title: 'Suspicious Communication Identification', detail: 'Highlight potentially risky communication between internal and external systems.' },
              { title: 'Network Event Visualization', detail: 'Present network activity, anomalies, trends, and alerts through dashboards and reports.' },
              { title: 'Investigation Support', detail: 'Provide contextual information to help analysts assess and investigate unusual network behavior.' }
            ],
            businessValue: 'NBAD adds a behavior-focused view of network security. It can help identify suspicious activity that may not be detected by examining individual events alone and can complement SIEM, firewall, IDS/IPS, and endpoint security capabilities.',
            highlights: ['Network Visibility', 'Behavior Baselines', 'Anomaly Detection', 'Traffic Analysis', 'Investigation Support'],
            icon: <Activity size={22} strokeWidth={1.5} />
          },
          {
            name: 'UEBA — User and Entity Behavior Analytics',
            subtitle: 'Understand Behavior. Detect Risk. Protect Identities and Assets.',
            desc: 'UEBA analyzes activity associated with users, devices, service accounts, and other entities to identify behavior that differs from established patterns. By evaluating relevant activity over time and considering contextual signals, UEBA can help security teams identify potential account compromise, misuse of privileges, insider-risk indicators, and unusual access behavior.',
            capabilities: [
              { title: 'Behavioral Baseline Analysis', detail: 'Build or use profiles of typical user and entity activity based on available data.' },
              { title: 'Anomaly Identification', detail: 'Highlight deviations such as unusual login times, access locations, activity volumes, or resource usage.' },
              { title: 'Privilege and Access Monitoring', detail: 'Identify unusual use of privileged accounts or access to sensitive resources.' },
              { title: 'Risk-Based Prioritization', detail: 'Combine relevant behavioral signals to help prioritize users, entities, or events for review.' },
              { title: 'Cross-Source Analytics', detail: 'Correlate identity, endpoint, application, and other supported activity to provide investigation context.' },
              { title: 'Investigation and Reporting', detail: 'Present behavioral findings, risk indicators, and activity timelines for analyst review.' }
            ],
            businessValue: 'UEBA can uncover suspicious activity that appears legitimate when viewed as a single event. It adds behavioral context to security monitoring and supports risk-based investigation. Findings should be reviewed in context and are not proof of malicious intent on their own.',
            highlights: ['User Behavior Analytics', 'Entity Monitoring', 'Insider-Risk Indicators', 'Account Anomaly Detection', 'Risk Scoring'],
            icon: <ShieldAlert size={22} strokeWidth={1.5} />
          },
          {
            name: 'DAM — Database Activity Monitoring Dashboard',
            subtitle: 'Improve Visibility into Database Access and Activity',
            desc: 'DAM provides visibility into activity across monitored database environments. It helps organizations review database access, user actions, privileged operations, and selected data-related activities to identify unusual or potentially unauthorized behavior. A DAM dashboard presents relevant database security information in a consolidated and actionable format.',
            capabilities: [
              { title: 'Database Activity Visibility', detail: 'Monitor supported database activity, including connections, sessions, and selected operations.' },
              { title: 'User and Privileged Access Monitoring', detail: 'Review database access by users, administrators, service accounts, and privileged identities.' },
              { title: 'Sensitive Data Access Oversight', detail: 'Highlight access to designated sensitive tables, records, or database objects where monitoring is configured.' },
              { title: 'Policy-Based Alerts', detail: 'Generate alerts for configured activities, access patterns, and policy violations.' },
              { title: 'Suspicious Activity Detection', detail: 'Identify unusual access times, unexpected query patterns, excessive access attempts, or other configured indicators.' },
              { title: 'Audit Trail and Reporting', detail: 'Maintain searchable activity records and generate reports to support internal reviews and audit requirements.' },
              { title: 'Dashboard Visualization', detail: 'Display database activity trends, alert summaries, user activity, privileged operations, and incident status.' }
            ],
            businessValue: 'DAM improves accountability and visibility over database activity, supports investigation of potentially unauthorized access, and strengthens oversight of critical data repositories. Monitoring coverage depends on database platforms, deployment method, permissions, and configured activity sources.',
            highlights: ['Database Visibility', 'Privileged Activity Monitoring', 'Sensitive Data Access', 'Audit Trails', 'Database Alerts'],
            icon: <Server size={22} strokeWidth={1.5} />
          }
        ].map((item, idx) => (
          <div key={idx} className="corp-card" style={{ padding: '36px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '36px', alignItems: 'start' }}>
              {/* LEFT COLUMN: Overview, Business Value & Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0, background: 'var(--bg-secondary)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: 'var(--text-main)', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                      {item.name}
                    </h4>
                    <span style={{ fontSize: '13px', color: 'var(--accent-blue)', fontWeight: 600 }}>
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.75, margin: 0, fontWeight: 400, textAlign: 'justify', textJustify: 'inter-word' }}>
                  {item.desc}
                </p>

                {/* Business Value Callout */}
                <div style={{ padding: '16px 20px', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '6px' }}>
                    Business Value
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>
                    {item.businessValue}
                  </p>
                </div>

                {/* Highlights Pill Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                  {item.highlights.map((hl, hidx) => (
                    <span key={hidx} style={{ fontSize: '11.5px', fontWeight: 600, padding: '4px 10px', borderRadius: '6px', background: 'var(--bg-secondary)', color: 'var(--text-main)', border: '1px solid var(--border-light)' }}>
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: Key Capabilities */}
              <div style={{ background: 'var(--bg-secondary)', padding: '24px 28px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-blue)', fontWeight: 700, marginBottom: '16px' }}>
                  Key Capabilities
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {item.capabilities.map((cap, cidx) => (
                    <div key={cidx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <div>
                        <strong style={{ fontSize: '13.5px', color: 'var(--text-main)', fontWeight: 600, display: 'block', marginBottom: '2px' }}>
                          {cap.title}
                        </strong>
                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, display: 'block' }}>
                          {cap.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* 3. 4-Stage SOC Functional Architecture */}
    <div style={{ marginBottom: '32px' }}>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        SOC Functional Architecture
      </h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
        
        {/* Stage 1: Detection */}
        <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
              <Eye size={20} strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', fontWeight: 600 }}>Stage 01</span>
          </div>
          <h5 style={{ fontSize: '17px', fontWeight: 500, margin: 0, color: 'var(--text-main)', textTransform: 'uppercase' }}>Detection</h5>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0, fontWeight: 400 }}>
            Real-time telemetry and log ingestion from RTUs, substations, and control centers into an indigenously tuned NG-SIEM. Includes behavioral anomaly detection, signature scanning, passive OT discovery, and live synchronization with the Cyber Asset Register.
          </p>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 500, borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
            CEA Hook: Cyber Asset Register & Passive OT Discovery
          </div>
        </div>

        {/* Stage 2: Analysis */}
        <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
              <Activity size={20} strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', fontWeight: 600 }}>Stage 02</span>
          </div>
          <h5 style={{ fontSize: '17px', fontWeight: 500, margin: 0, color: 'var(--text-main)', textTransform: 'uppercase' }}>Analysis</h5>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0, fontWeight: 400 }}>
            Triaging, alert validation, and dynamic impact assessment mapped against grid-stability and load-shedding risks. Direct correlation with MITRE ATT&CK for ICS matrix, combined with continuous threat-intelligence feeds from CSIRT-Power and CERT-In.
          </p>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 500, borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
            CEA Hook: MITRE ATT&CK/ICS & CSIRT-Power Feeds
          </div>
        </div>

        {/* Stage 3: Remediation */}
        <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
              <ShieldCheck size={20} strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', fontWeight: 600 }}>Stage 03</span>
          </div>
          <h5 style={{ fontSize: '17px', fontWeight: 500, margin: 0, color: 'var(--text-main)', textTransform: 'uppercase' }}>Remediation</h5>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0, fontWeight: 400 }}>
            Rapid containment and protocol isolation, air-gapped backup restoration, hot patching, and emergency operational handover. Automated SOAR incident playbooks ensure mandatory notification to CSIRT-Power/CERT-In within the statutory 6-hour window.
          </p>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 500, borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
            CEA Hook: 6-Hour Mandatory CSIRT-Power Reporting
          </div>
        </div>

        {/* Stage 4: Monitoring */}
        <div style={{ background: 'var(--bg-primary)', padding: '32px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)' }}>
              <Clock size={20} strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', fontWeight: 600 }}>Stage 04</span>
          </div>
          <h5 style={{ fontSize: '17px', fontWeight: 500, margin: 0, color: 'var(--text-main)', textTransform: 'uppercase' }}>Monitoring</h5>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0, fontWeight: 400 }}>
            Round-the-clock tracking operated by a dedicated 24x7 Information Security Division (ISD) staffed with L1/L2 security analysts, continuous threat hunting, post-incident forensic reviews, shift logs, and continuous playbook recalibration.
          </p>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 500, borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
            CEA Hook: Statutory 24x7 Information Security Division (ISD)
          </div>
        </div>

      </div>
    </div>

    {/* 3. Underpinning Converged NOC Function */}
    <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '32px', display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
        <Server size={26} strokeWidth={1.5} />
      </div>
      <div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: '0 0 8px', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Underpinning Converged NOC Function (Availability as Priority)
        </h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>
          Underpinning all four SOC stages is a converged Network Operations Centre (NOC) function that continuously monitors uptime, packet latency, jitter, and link health across the OT & IT network fabric — from substation LANs and WAN links connecting to RLDCs/NLDC, to servers, routers, and industrial Ethernet switches — ensuring that availability, not just security, is treated as a first-class operational priority.
        </p>
      </div>
    </div>

    {/* 4. CEA Obligations Mapping Matrix */}
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '32px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '12px', fontWeight: 600 }}>
        COMPLIANCE ARCHITECTURE MATRIX
      </div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        Mapping the SLDC SOC/NOC to CEA Obligations
      </h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {[
          {
            req: '24x7 Information Security Division (Reg. 5(9))',
            solution: 'Dedicated on-site SOC/NOC shift with qualified L1/L2 analysts, formal shift handover logs, and designated CISO / Alternate CISO oversight.'
          },
          {
            req: '6-Hour Incident Reporting to CSIRT-Power & CERT-In',
            solution: 'SOAR-driven automated incident playbooks with pre-built CSIRT-Power/CERT-In notification templates, payload scrubbers, and strict escalation timers.'
          },
          {
            req: 'Mandatory Cyber-Security Audits & ISO/IEC 27001 Alignment',
            solution: 'Standardized ISMS documentation, tamper-evident audit-ready log retention, and full technical facilitation during third-party CEA-empanelled audits.'
          },
          {
            req: 'Network Segregation & Purdue-Model OT/IT Boundary',
            solution: 'Zoned architecture utilizing hardware Data Diodes, high-availability next-generation firewalls, and unidirectional gateways between corporate IT and control OT networks.'
          },
          {
            req: 'Live Cyber Asset Register & Data Localisation',
            solution: 'Continuous passive network discovery for an accurate, live OT/IT asset inventory, with 100% of telemetry and logs hosted strictly on-premises within India.'
          },
          {
            req: 'Make in India / Indigenous Content Mandate',
            solution: 'Class-I local supplier status with ≥50% indigenous content, domestic supply-chain sovereignty, and domestically supported software/hardware via Vishvin’s partnerships.'
          }
        ].map((row, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '20px', padding: '16px', background: 'var(--bg-secondary)', borderRadius: '6px', border: '1px solid var(--border-light)', alignItems: 'center' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-main)' }}>
              • {row.req}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 400 }}>
              {row.solution}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* 5. NLDC Model BoQ (Annexure-II) Alignment */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
          NLDC MODEL BOQ: ANNEXURE-II
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-main)' }}>
          A. SOC Software & Hardware Scope
        </h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> Next-Generation SIEM & SOAR Automation Platform</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> Network Behaviour Anomaly Detection (NBAD) & UEBA</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> Database Activity Monitoring (DAM) & Video Wall Systems</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> Hyper-Converged Infrastructure (HCI) & HA Enterprise Firewalls</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> 60 Months Comprehensive O&M + 24x7 Dedicated L1/L2 Manpower</li>
        </ul>
      </div>

      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
          NLDC MODEL BOQ: ANNEXURE-II
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-main)' }}>
          B. NOC Software & Hardware Scope
        </h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> Enterprise Network Management System (NMS) & Topology Mapping</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> IT Service Management (ITSM) Helpdesk & Escalation Engine</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> High-Throughput Hardware Data Diode for Unidirectional Isolation</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> HCI Nodes, Analyst Workstations & Industrial Server Racks</li>
          <li style={{ display: 'flex', gap: '10px' }}><Check size={16} color="var(--accent-blue)" style={{ flexShrink: 0, marginTop: '2px' }} /> 60 Months Comprehensive O&M + Dedicated L1 Manpower Support</li>
        </ul>
      </div>
    </div>

    {/* 6. Proven Project Track Record & Make in India Partnership */}
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', marginBottom: '24px' }}>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '6px', fontWeight: 600 }}>
            FIELD-TESTED UTILITY EXECUTION
          </div>
          <h4 style={{ fontSize: '20px', fontWeight: 700, margin: 0, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
            Proven Track Record & Make in India OT Security Partnership
          </h4>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'var(--bg-secondary)', padding: '8px 18px', borderRadius: '40px', border: '1px solid var(--border-light)' }}>
          <img src={shieldworkzLogo} alt="Shieldworkz OEM" style={{ height: '24px', objectFit: 'contain' }} />
          <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-main)' }}>Class-I Make in India Partner</span>
        </div>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.8, fontWeight: 400, marginBottom: '24px' }}>
        Vishvin Technologies has an established record delivering high-stakes cybersecurity and infrastructure projects for the power utility sector:
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
            KPTCL Zero Trust Architecture
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.6, margin: 0, fontWeight: 400 }}>
            Work award and successful turnkey deployment of Zero Trust Network Architecture securing internet users of KPTCL, inaugurated by the Hon'ble Minister of Energy, Government of Karnataka.
          </p>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
            KPTCL Substations OT Security
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.6, margin: 0, fontWeight: 400 }}>
            Awarded contract for implementing Resilient Network Architecture across electrical substations of KPTCL, currently in progress to fortify the complete OT grid infrastructure.
          </p>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '12px', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
            BESCOM / GESCOM Customer Care & FMS
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.6, margin: 0, fontWeight: 400 }}>
            Mission-critical Customer Care Centre implementations and multi-town Facility Management Services across RAPDRP, Non-RAPDRP, and IPDS utility sectors in Karnataka.
          </p>
        </div>
      </div>
    </div>

    {/* 7. Deliverables SpecGrid */}
    <SpecGrid 
      title="Key Deliverables & Core Capabilities" 
      items={[
        "Turnkey SLDC IT-OT SOC & NOC Design & Commissioning",
        "Statutory 24x7 Information Security Division (ISD) Deployment",
        "Mandatory 6-Hour CSIRT-Power & CERT-In Incident Reporting",
        "Purdue-Model OT/IT Boundary Isolation & Hardware Data Diodes",
        "Passive OT Discovery & Live Cyber Asset Register (CAR)",
        "NG-SIEM, SOAR, NBAD, UEBA & Industrial Video Wall Integration",
        "Class-I Make in India Local Sourcing (≥50% Indigenous Content)",
        "5-Year Comprehensive O&M with Dedicated L1/L2 Technical Analysts"
      ]} 
    />
  </DashboardLayout>
);

// 1. Smart Poles
const SmartPoles = () => (
  <DashboardLayout 
    currentId="smart-poles"
    title="Smart Poles" 
    tag="SMART CITY / IOT" 
    image={smartPolesNew1Img}
    rightTitle="Integrated Urban Lighting & IoT Nodes"
    rightSubtitle="Smart poles are multi-functional civic assets that modernize public lighting while serving as unified connectivity backbones for municipal WiFi, CCTV cameras, EV chargers, and automated environmental sensors."
    specs={[
      { label: 'Protocols', value: 'MQTT, LoRaWAN, Cellular 4G/5G' },
      { label: 'Enclosure', value: 'IP66 Weather-Proof Die Cast' }
    ]}
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>ARRAY 01</div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-main)' }}>Sensory Array</h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li>• Environmental Noise Sensor</li>
          <li>• Particulate Air Pollution Detector</li>
          <li>• Ambient Temp & Humidity Sensor</li>
          <li>• Dual-drive Brightness Calibrator</li>
        </ul>
      </div>
      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>ARRAY 02</div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-main)' }}>Surveillance & Security</h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li>• 360° Panoramic Security Monitoring</li>
          <li>• High-definition Vehicle ANPR</li>
          <li>• Pedestrian Flow Density Analytics</li>
          <li>• One-touch Emergency SOS Intercom</li>
        </ul>
      </div>
      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>ARRAY 03</div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-main)' }}>Connectivity & EV</h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li>• 5G Micro-Cell Base Station Ready</li>
          <li>• Public Dual-band WiFi Access Point</li>
          <li>• Programmable Digital LED Displays</li>
          <li>• Integrated Base EV Fast Charging</li>
        </ul>
      </div>
    </div>
    
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
          <Zap size={22} strokeWidth={1.5} />
        </div>
        <div>
          <h4 style={{ fontSize: '18px', fontWeight: 400, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Adaptive Illumination</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Intelligent dimming profiles adjust lighting in real-time based on pedestrian presence, reducing municipal grid power consumption by up to 60%.</p>
        </div>
      </div>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
          <Shield size={22} strokeWidth={1.5} />
        </div>
        <div>
          <h4 style={{ fontSize: '18px', fontWeight: 400, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Tamper-Proof & Resilient</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Constructed with anti-corrosive aerospace alloys requiring minimal physical maintenance, backed by centralized remote diagnostics.</p>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

// 2. AMI
const AMI = () => (
  <DashboardLayout 
    currentId="ami"
    title="Advanced Metering Infrastructure" 
    tag="METERING SYSTEMS" 
    image={amiBlueImg}
    rightTitle="HES (MDAS) & Centralized MDM Systems"
    rightSubtitle="End-to-end AMI solutions designed to suit high-density Energy, Water, and Gas distributions. Optimize utility demand-side planning and outage remediation through systemic hardware integration."
    specs={[
      { label: 'Architecture', value: 'Bi-directional RF Mesh / Cellular' },
      { label: 'Compatibility', value: 'DLMS/COSEM, ANSI C12.19' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
      <img src={amiNewImg} alt="Smart Meters" style={{ width: '100%', height: '360px', objectFit: 'cover' }} />
      <div style={{ padding: '40px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>CORE PLATFORM</div>
        <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Head End System (HES) Automation</h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>Our Head End System acquires meter telemetries automatically without human dispatch. It enforces data authenticity via CRC checksums, time-synchronization checks, and pulse overflow validations.</p>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Activity size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Real-Time Data Harvest</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Periodically acquires telemetry from all consumer endpoints, processing instant tamper alarms and execution of remote connect/disconnect commands.</p>
      </div>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Database size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Meter Data Management</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Enterprise central repository supporting high-throughput storage, historical archiving, and automated bill-determinant validation algorithms.</p>
      </div>
    </div>
  </DashboardLayout>
);

// 3. AMR
const AMR = () => (
  <DashboardLayout 
    currentId="amr"
    title="Automatic Meter Reading" 
    tag="AUTOMATION SYSTEMS" 
    image={amrNewImg}
    rightTitle="Automated Log Collection & Revenue Optimization"
    rightSubtitle="Securely collect consumption metrics, diagnostics, and status signals from utility devices across entire districts, synchronizing telemetry straight to billing databases."
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>MANAGEMENT BENEFITS</div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '24px', color: 'var(--text-main)' }}>Operational Value</h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Minimizes physical field dispatches, ensuring staff safety in hazardous environments.</li>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Actively monitors for line bypasses, magnetic tampering, and energy theft.</li>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Lowers recurring operational overhead and eliminates manual transcription errors.</li>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Increases monthly cash flow through automated on-time billing cycles.</li>
        </ul>
      </div>
      
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>CONSUMER BENEFITS</div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, textTransform: 'uppercase', marginBottom: '24px', color: 'var(--text-main)' }}>Consumer Experience</h4>
        <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Eliminates estimated bills and subsequent billing dispute delays.</li>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Fosters confidence through transparent, timestamped consumption logs.</li>
          <li style={{ display: 'flex', gap: '12px' }}><Check size={16} color="var(--text-main)" style={{ flexShrink: 0, marginTop: '3px' }} /> Empowers consumers with historical analytics to plan power efficiency.</li>
        </ul>
      </div>
    </div>
  </DashboardLayout>
);

// 4. Drone
const Drone = () => (
  <DashboardLayout 
    currentId="drone"
    title="Drone Based Services" 
    tag="AERIAL ANALYTICS" 
    video={damVideo}
    rightTitle="UAV Aerial Inspection & LiDAR Modeling"
    rightSubtitle="Deploying high-payload Unmanned Aerial Systems (UAS) to conduct precision surveys across transmission lines, state hydro dams, solar farms, and mountainous terrains."
    specs={[
      { label: 'Sensors', value: 'LiDAR, 4K RGB, Radiometric Thermal' },
      { label: 'Accuracy', value: 'Sub-centimeter GSD Georeferenced' }
    ]}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Target size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Aerial Survey & Inspection</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>High-resolution diagnostic flights over EHV lines, hydro dams, wind turbines, and bridges without shutting down live power conduits.</p>
      </div>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Cpu size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>AI Thermal & Defect Detection</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Neural network processing models detect insulator hot-spots, micro-fractures, vegetation encroachment, and compute 3D volumetric earthworks.</p>
      </div>
    </div>

    <div>
      <div style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>DEPLOYMENT SECTORS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        {[ { name: 'EHV Powerline', img: dronePowerlineImg }, { name: 'Hydro Dams', img: droneDamImg }, { name: 'Wind Turbines', img: droneWindmillImg }, { name: 'Solar Arrays', img: droneSolarImg } ].map((card, i) => (
          <div key={i} style={{ height: '220px', position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
            <img src={card.img} alt={card.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)', display: 'flex', alignItems: 'flex-end', padding: '20px' }}>
              <span style={{ fontSize: '14px', fontWeight: 400, color: '#fff', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{card.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

// 5. IT Infra
const ITInfra = () => (
  <DashboardLayout 
    currentId="it-infra"
    title="IT Infrastructure Specialism" 
    tag="SYSTEMS & NETWORKS" 
    image={itInfraImg}
    rightTitle="Enterprise Networks & High-Availability Server Clusters"
    rightSubtitle="Architectural consulting, hardware procurement, and commissioning services modernizing mission-critical government infrastructure and data centers."
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
          <Layers size={22} strokeWidth={1.5} />
        </div>
        <div>
          <h4 style={{ fontSize: '18px', fontWeight: 400, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Enterprise Network Architecture</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Structured cabling, core switching, optical fiber backbones, and software-defined WAN rollouts ensuring low latency.</p>
        </div>
      </div>
      
      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
          <Server size={22} strokeWidth={1.5} />
        </div>
        <div>
          <h4 style={{ fontSize: '18px', fontWeight: 400, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Virtualization & Cloud Clusters</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Deployment of hyper-converged compute nodes, cloud migrations, and automated enterprise storage replication for maximum uptime.</p>
        </div>
      </div>

      <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', flexShrink: 0 }}>
          <Shield size={22} strokeWidth={1.5} />
        </div>
        <div>
          <h4 style={{ fontSize: '18px', fontWeight: 400, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Facility Management Services (FMS)</h4>
          <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>Dedicated engineering personnel on-premise managing ticketing queues, preventative hardware cycles, and round-the-clock uptime SLAs.</p>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

// 6. Digital Library
const DigitalLibrary = () => (
  <DashboardLayout 
    currentId="digital-library"
    title="Digital Library" 
    tag="CLOUD CONTENT" 
    image={digitalLibraryNewImg}
    rightTitle="Enterprise e-Content & Archive System"
    rightSubtitle="Secure cloud-native digital repository solution engineered to index, preserve, and distribute institutional knowledge, research publications, and legal records."
  >
    <SpecGrid 
      title="Core System Capabilities" 
      items={[
        "Granular metadata indexing and full-text document search",
        "Supports multi-format preservation (PDF, Word, OCR text, Video)",
        "Role-based permission architecture with IP access control",
        "Integrated online payment gateways for fee-based articles",
        "Self-service digital submission and peer-review workflows",
        "Automated digital watermarking and document copyright protection"
      ]} 
    />
  </DashboardLayout>
);

// 7. VMS
const VMS = () => (
  <DashboardLayout 
    currentId="vms"
    title="Vigilance Metering System" 
    tag="AUDIT & MONITORING" 
    image={vmsImg}
    rightTitle="Zero-Defect Revenue Assurance"
    rightSubtitle="Web portal deployment and field inspection management guaranteeing spot verification, photographic audit records, and leak elimination in distribution zones."
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Electricity distribution companies require strict vigilance checks to safeguard revenue. By pairing trained field inspectors with automated image-verification mobile software, utilities achieve verified spot audits and eliminate legacy billing loopholes.
      </p>
      <div style={{ padding: '24px 32px', background: 'var(--bg-secondary)', borderLeft: '1px solid var(--text-main)', borderRadius: '4px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>REVENUE INTEGRATION</div>
        <p style={{ color: 'var(--text-main)', fontSize: '14px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
          Direct native reconciliation with Revenue Management Systems (RMS) ensuring that inspection discrepancies are corrected before next bill cycles.
        </p>
      </div>
    </div>
  </DashboardLayout>
);

// 8. Supply & Replacement of EM Meters to ES Meters
const MeterInstallation = () => (
  <DashboardLayout 
    currentId="meter-installation"
    title="Supply & Replacement of EM Meters to ES Meters" 
    tag="METERING & FIELD OPERATIONS" 
    image={meteringBillingHomeImg}
    rightTitle="Certified Field Replacement Task Force"
    rightSubtitle="State-wide deployment of certified engineers executing mass replacements of electromechanical meters with advanced electronic and static smart meters."
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Our field workforce handles turnkey physical migrations—from initial site survey and safe decommissioning of older induction meters to precision mounting, live testing, and digital provisioning.
      </p>
    </div>

    <div>
      <div style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '20px' }}>DEPLOYMENT PIPELINE</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {[
          { step: '01', title: 'Site Inspection', desc: 'Pre-replacement auditing of electrical panels and load verification.' },
          { step: '02', title: 'Smart Swap & Handshake', desc: 'Decommissioning old unit and executing digital serial-key binding.' },
          { step: '03', title: 'Telemetry Activation', desc: 'Confirming bi-directional live link with central utility HES/MDM.' }
        ].map((s, idx) => (
          <div key={idx} style={{ padding: '32px 24px', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '24px', fontWeight: 100, color: 'var(--border-medium)', marginBottom: '16px' }}>{s.step}</div>
            <h4 style={{ fontSize: '16px', fontWeight: 400, textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '12px' }}>{s.title}</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontWeight: 400 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

// 9. IT-Enabled Metering & Billing Systems
const MeteringBilling = () => (
  <DashboardLayout 
    currentId="metering-billing"
    title="IT-Enabled Metering & Billing Systems" 
    tag="METERING & BILLING" 
    image={amiDiagramImg}
    rightTitle="End-to-End Meter Replacement, Validation & Automated Revenue Assurance"
    rightSubtitle="Implementing end-to-end IT-enabled metering solutions for efficient and accurate energy management. From replacing legacy meters with new-generation Static Energy Meters to digital bill distribution."
    specs={[
      { label: 'Meter Compatibility', value: '1-Phase & 3-Phase Static Meters' },
      { label: 'Decommissioning', value: 'Electromagnetic, DC & MNR Units' },
      { label: 'Validation Engine', value: 'Automated Multi-Stage Auditing' },
      { label: 'Billing Model', value: 'Centralized Digital Generation & Dispatch' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>SERVICE OVERVIEW</div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Integrated Energy Metering & Revenue Cycle Architecture</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Implementing end-to-end IT-enabled metering solutions for efficient and accurate energy management. Our services include the replacement of existing Electromagnetic, DC and MNR energy meters (1-Phase & 3-Phase) with new-generation Static Energy Meters, followed by systematic meter reading, data capture, validation, and processing. We enable accurate and timely energy bill generation and distribution, supported by digital workflows and centralized data management. This integrated approach improves metering accuracy, minimizes billing discrepancies, enhances revenue assurance, and provides utilities with reliable consumption data for effective energy management and customer service.
      </p>
    </div>

    {/* 4 Pillars Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '40px' }}>
      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Zap size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Static Meter Retrofitting</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>
          Systematic replacement of legacy Electromagnetic, DC, and MNR meters with high-precision 1-Phase and 3-Phase Static Energy Meters.
        </p>
      </div>

      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Database size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Data Capture & Validation</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>
          Standardized optical and digital reading, rigorous algorithmic validation checks, and consumption anomaly detection to ensure 100% data integrity.
        </p>
      </div>

      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Server size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Automated Billing Engines</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>
          Centralized tariff calculation, digital bill generation, and automated omnichannel dispatch with real-time delivery tracking.
        </p>
      </div>

      <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
          <Shield size={22} strokeWidth={1.5} />
        </div>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, color: 'var(--text-main)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Revenue Assurance & Analytics</h4>
        <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.8, fontSize: '14px', fontWeight: 400 }}>
          Minimizing billing discrepancies, plug revenue leaks, and provide utility leaders with granular consumption intelligence and audit trails.
        </p>
      </div>
    </div>

    {/* Spec Grid */}
    <SpecGrid 
      title="Key Capabilities & Deliverables" 
      items={[
        "1-Phase & 3-Phase Static Meter Swaps",
        "Electromagnetic, DC & MNR Decommissioning",
        "Automated Field Meter Reading Workflows",
        "Multi-Stage Consumption Data Validation",
        "Automated Energy Bill Generation",
        "Digital Distribution & Omnichannel Dispatch",
        "Revenue Leakage Mitigation & Assurance",
        "Centralized Utility Management Dashboards"
      ]} 
    />
  </DashboardLayout>
);

// 10. Zero Trust Cyber Security System (Zscaler)
const ZeroTrust = () => (
  <DashboardLayout 
    currentId="zero-trust"
    title="Zero Trust Cyber Security System (Zscaler)" 
    tag="ZERO TRUST / SASE" 
    image={datacenterImg}
    rightTitle="Identity-First Enterprise Cloud Perimeter"
    rightSubtitle="Turnkey Zero Trust Network Architecture deployed for securing KPTCL and Energy Department internet users across Karnataka, officially inaugurated by the Hon'ble Minister of Energy, Government of Karnataka."
    specs={[
      { label: 'Deployment Scope', value: 'State-Wide Internet Users of KPTCL' },
      { label: 'Technology Stack', value: 'Zscaler Private Access (ZPA) & Internet Access (ZIA)' },
      { label: 'Architecture', value: 'Zero Trust Least-Privilege Network Microsegmentation' },
      { label: 'Authentication', value: 'Centralized Multi-Factor Identity Provider Integration' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>EXECUTIVE CYBERSECURITY HIGHLIGHT</div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Securing Power Transmission Users Against Advanced Threat Vectors</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Inaugurated by the Hon'ble Minister of Energy, Government of Karnataka, our turnkey implementation of the Zero Trust Network Architecture secures corporate and operational network users across KPTCL. By replacing vulnerable legacy VPNs with identity-verified Least Privilege Access, users connect directly to approved utility applications without exposing internal network IP subnets to the broader internet.
      </p>
    </div>

    <SpecGrid 
      title="Core Zero Trust Capabilities" 
      items={[
        "Granular micro-segmentation preventing lateral threat movement across power subnets",
        "Zscaler Internet Access (ZIA) continuous inspection of outbound SSL/TLS web traffic",
        "Zscaler Private Access (ZPA) establishing broker-mediated, encrypted user-to-application sessions",
        "Centralized policy enforcement tied to active corporate directory and biometric MFA",
        "Automated threat telemetry ingestion into the central Energy Department SOC/NOC",
        "Comprehensive compliance reporting satisfying NCIIPC and CERT-In critical infrastructure mandates"
      ]} 
    />
  </DashboardLayout>
);

// 11. Web Enabled Software Development & Deployment by using AI & ML
const AIMLSoftware = () => (
  <DashboardLayout 
    currentId="ai-ml-software"
    title="Web Enabled Software Development & Deployment by using AI & ML" 
    tag="AI & ENTERPRISE WEB" 
    image={homeItInfraImg}
    rightTitle="Intelligent Web Portals & Predictive Machine Learning"
    rightSubtitle="Custom high-availability enterprise web applications, real-time power analytics, and deep learning neural pipelines built to optimize energy management, decision-making, and consumer operations."
    specs={[
      { label: 'Portal Stacks', value: 'High-Concurrency React, Node.js & Cloud Microservices' },
      { label: 'AI/ML Engines', value: 'Predictive Load Forecasting & Anomaly Computer Vision' },
      { label: 'Database Architecture', value: 'Distributed High-Throughput Time-Series & Relational' },
      { label: 'Security Standard', value: 'OWASP Top 10 Hardened & CERT-In Compliant' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>AI-DRIVEN DECISION SUPPORT</div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Intelligent Power Requirement Decision-Making System</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Vishvin engineers scalable, web-enabled digital systems tailored for state utility dispatchers and executives. From custom decision-making portals that model state-wide power requirements to automated computer vision models that scan field inspection logs, our software platforms transform raw electrical datasets into predictive, automated operational intelligence.
      </p>
    </div>

    <SpecGrid 
      title="Key Software & Machine Learning Modules" 
      items={[
        "Real-time power requirement forecasting models analyzing seasonal and hourly demand swings",
        "Interactive executive dashboards with dynamic geospatial heatmaps of grid substations",
        "Computer vision image analysis detecting equipment wear, hotspots, and insulator fractures",
        "Automated digital workflow engines for departmental approvals and compliance sign-offs",
        "RESTful API gateways linking enterprise web portals with SCADA and legacy MDMS backends",
        "End-to-end containerized CI/CD pipelines ensuring high availability and zero-downtime upgrades"
      ]} 
    />
  </DashboardLayout>
);

// 12. Work Force Management System (WFMS)
const WFMS = () => (
  <DashboardLayout 
    currentId="wfms"
    title="Work Force Management System (WFMS)" 
    tag="WORKFORCE MOBILITY" 
    image={meterInstallationImg}
    rightTitle="Intelligent Dispatch, Mobile Field Auditing & SLA Verification"
    rightSubtitle="End-to-end mobile and cloud platform automating field crew scheduling, live GPS roster tracking, digital work permits, and on-site maintenance verification for utility engineers and linemen."
    specs={[
      { label: 'App Architecture', value: 'Offline-First Android & iOS Native / Hybrid' },
      { label: 'Geo-Tracking', value: 'Precision GPS Tracking & Geo-Fenced Task Check-In' },
      { label: 'Dispatch Model', value: 'Skill & Proximity-Based Automated Task Allocation' },
      { label: 'Integration', value: 'Customer Care Center (CCC) & Billing RMS Bi-Directional' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>FIELD OPERATIONS EXCELLENCE</div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Digitizing Ground Operations Across Urban & Rural Feeder Networks</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Field crew efficiency directly determines utility customer satisfaction and outage duration. Vishvin's Work Force Management System (WFMS) pairs a centralized web dispatch control console with an intuitive, offline-capable mobile app for field engineers. Linemen receive automated breakdown tickets, navigate to site coordinates, log safety checklist compliance, and capture timestamped geo-tagged photographic proof of completion.
      </p>
    </div>

    <SpecGrid 
      title="WFMS Functional Modules" 
      items={[
        "Automated ticket routing assigning breakdown tickets to nearest qualified lineman squads",
        "Geo-fenced attendance and task check-in preventing proxy logging or unverified site visits",
        "Digital Permit-to-Work (PTW) workflows ensuring mandatory safety checklist completion before live-line work",
        "Offline synchronization ensuring field data capture in remote substations without cellular signal",
        "Integrated inventory tracking for logging replaced conductors, insulators, and metering hardware",
        "Real-time supervisor dashboards monitoring open work orders, average resolution times, and team SLAs"
      ]} 
    />
  </DashboardLayout>
);

// 13. Cyber Crime Police Station (CCPS)
const CCPS = () => (
  <DashboardLayout 
    currentId="ccps"
    title="Cyber Crime Police Station (CCPS) Application" 
    tag="CYBER FRAUD RESOLUTION" 
    image={datacenterImg}
    rightTitle="Automated Innocent Victim Resolution Platform for Bangalore District Police"
    rightSubtitle="A specialized digital platform designed in line with the Bangalore District Police’s digitization objectives and Karnataka Police IT standards to streamline the innocent victim resolution workflow—from complaint intake through WhatsApp integration and Excel file processing to automated FIR generation and notice dispatch."
    specs={[
      { label: 'Agency Mandate', value: 'Bangalore District Police & Karnataka State Police' },
      { label: 'Compliance Standards', value: 'Karnataka Police IT Standards & CCTNS Integration' },
      { label: 'Security & Encryption', value: 'AES-256 Encryption & Role-Based Access Control (RBAC)' },
      { label: 'Performance SLA', value: '500+ Concurrent Complaints & 10k+ Excel Rows in 5 Mins' },
      { label: 'Channel Integrations', value: 'WhatsApp Intake, Bank APIs & Judicial Channels' },
      { label: 'Hosting Architecture', value: 'Secure Karnataka Police Infrastructure / On-Premises' }
    ]}
  >
    {/* 1. Overview & Purpose Card */}
    <div className="corp-card" style={{ padding: '36px', marginBottom: '32px' }}>
      <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        Overview & Purpose of the CCPS Application
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.75, fontWeight: 400, marginBottom: '16px', textAlign: 'justify', textJustify: 'inter-word' }}>
        This Software Requirements Specification (SRS) defines the functional and non-functional requirements for the <strong>Cyber Crime Police Station (CCPS) Application</strong>, developed in direct alignment with the Bangalore District Police’s digitization roadmap and Karnataka Police IT standards. The platform addresses the critical operational gap in handling innocent victim cases within cyber fraud investigations in Bangalore District.
      </p>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.75, fontWeight: 400, margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>
        The system transforms the current manual, fragmented process into an automated, victim-centric resolution system—streamlining complaint intake through automated WhatsApp workflows, multi-bank Excel transaction parsing, intelligent data matching, automated First Information Report (FIR) drafting, and automated notice dispatch to banks and judicial authorities.
      </p>
    </div>

    {/* 2. Core Functional Modules Grid */}
    <div style={{ marginBottom: '36px' }}>
      <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        Core Functional Architecture
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {[
          {
            title: 'WhatsApp Complaint Intake & Victim Communication',
            desc: 'Interactive automated WhatsApp intake channel allowing victims to log complaints seamlessly, submit evidentiary transaction details, and receive automated case milestone notifications and self-service status tracking.',
            icon: <Globe size={20} strokeWidth={1.5} />
          },
          {
            title: 'Bank Excel Processing & Intelligent Matching',
            desc: 'High-speed parsing engine ingesting bank transaction spreadsheets to cross-match beneficiary accounts, IFSC codes, transaction reference numbers, and IP logs against known cyber fraud patterns.',
            icon: <Database size={20} strokeWidth={1.5} />
          },
          {
            title: 'Automated FIR Generation & CCTNS Integration',
            desc: 'Automated drafting of First Information Reports (FIRs) populated with victim statements, fraud amounts, and statutory IPC/IT Act sections, integrated with the Crime and Criminal Tracking Network & Systems (CCTNS).',
            icon: <FileText size={20} strokeWidth={1.5} />
          },
          {
            title: 'Bank & Court Notice Dispatch Engine',
            desc: 'Automated generation and formal digital dispatch of Section 91 CrPC notices to banking institutions, payment gateways, and judicial authorities for rapid account freezing and court proceedings.',
            icon: <ShieldAlert size={20} strokeWidth={1.5} />
          },
          {
            title: 'Role-Based Access Control (RBAC) & Security',
            desc: 'Strict multi-tier permission matrix separating Investigating Officers (IOs), Station House Officers (SHOs), and supervisory police leadership with immutable, tamper-evident audit trails.',
            icon: <Lock size={20} strokeWidth={1.5} />
          },
          {
            title: 'IO Investigation Dashboard & Analytics',
            desc: 'Centralized command console for investigating officers providing real-time case priority queues, document generation tools, suspect transaction path mapping, and compliance monitoring.',
            icon: <Cpu size={20} strokeWidth={1.5} />
          }
        ].map((mod, idx) => (
          <div key={idx} className="corp-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0, background: 'var(--bg-secondary)', marginTop: '2px' }}>
                {mod.icon}
              </div>
              <h4 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: 'var(--text-main)', letterSpacing: '-0.01em', lineHeight: 1.35 }}>
                {mod.title}
              </h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0, fontWeight: 400, textAlign: 'justify', textJustify: 'inter-word' }}>
              {mod.desc}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* 3. Non-Functional Requirements & Performance Benchmarks */}
    <div style={{ background: 'var(--bg-primary)', padding: '36px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '36px' }}>
      <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        Non-Functional Standards & Performance Benchmarks
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        {[
          { label: 'Concurrent Capacity', val: '500+ Active Complaints', detail: 'Handles concurrent victim complaint workflows simultaneously without latency or session drops.' },
          { label: 'Excel Parsing Speed', val: '10,000+ Rows in < 5 Mins', detail: 'High-performance batch ingestion engine parsing and validating complex multi-bank fraud spreadsheets.' },
          { label: 'Security & Hosting', val: 'AES-256 & Police Infra', detail: 'Hosted on hardened police infrastructure with AES-256 encryption at rest and in transit.' },
          { label: 'Inter-Agency Audits', val: 'Tamper-Evident Accountability', detail: 'Complete auditability between Bangalore CCPS, Karnataka Police HQ, banks, and judiciary.' }
        ].map((item, idx) => (
          <div key={idx} style={{ padding: '20px', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-blue)', marginBottom: '6px' }}>{item.label}</div>
            <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px', letterSpacing: '-0.01em' }}>{item.val}</div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>

    {/* 4. Technical Scope & Governance Matrix */}
    <SpecGrid 
      title="Implementation & Governance Deliverables" 
      items={[
        "End-to-end cyber fraud resolution workflows from WhatsApp complaint intake to formal notice dispatch",
        "High-performance spreadsheet ingestion engine parsing 10,000+ bank transaction rows within 5 minutes",
        "Automated First Information Report (FIR) generation pre-mapped to IPC and IT Act cybercrime sections",
        "Section 91 CrPC notice dispatch system connecting police, financial intermediaries, and courts",
        "Seamless integration with Crime and Criminal Tracking Network & Systems (CCTNS) databases",
        "Multi-tier Role-Based Access Control (RBAC) with detailed audit logs compliant with Karnataka Police IT standards",
        "Secure hosting architecture on dedicated police infrastructure with AES-256 encryption",
        "Victim self-service tracking portal providing transparent, real-time case progression updates"
      ]} 
    />
  </DashboardLayout>
);

// 14. RNA Software (Resilient Network Architecture)
const RNASoftware = () => (
  <DashboardLayout 
    currentId="rna-software"
    title="RNA software (Resilient Network Architecture)" 
    tag="OT NETWORK DEFENSE" 
    image={homeItInfraImg}
    rightTitle="Network Resilience Monitoring Across Electrical Substations"
    rightSubtitle="State-wide network resilience monitoring and automated configuration software actively securing and hardening Operational Technology (OT) networks across electrical substations of KPTCL."
    specs={[
      { label: 'Substation Scale', value: 'Electrical Substations Across Karnataka' },
      { label: 'Primary Client', value: 'KPTCL (Karnataka Power Transmission Corp. Ltd.)' },
      { label: 'Ring Redundancy', value: 'Sub-Second Ethernet Ring Failover Protocols (MRP/RSTP)' },
      { label: 'OT Defense', value: 'Port-Level 802.1X MAC Lockdown & Industrial VLANs' }
    ]}
  >
    <div style={{ background: 'var(--bg-primary)', padding: '40px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '40px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>CRITICAL OT INFRASTRUCTURE HARDENING</div>
      <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>Mission-Critical OT Network Resilience for Karnataka Power Grid</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0, lineHeight: 1.8, fontWeight: 400 }}>
        Awarded by KPTCL, this state-wide project deploys Resilient Network Architecture across electrical substations. The RNA Software monitors communication rings, switch health, and SCADA telemetry corridors. It prevents single-point network collapses, enforces strict industrial VLAN segmentation, and locks down switch ports against rogue intrusions—ensuring uninterrupted high-voltage grid transmission across the state.
      </p>
    </div>

    <SpecGrid 
      title="RNA Software Core Functions" 
      items={[
        "Centralized topological visualizer mapping all substation communication rings in real-time",
        "Sub-second link redundancy failover monitoring preventing communication dropouts during physical line cuts",
        "Automated switch configuration backup and golden-configuration rollback triggers",
        "Port-security management alerting on unauthorized device connections or anomalous IP spoofing",
        "Industrial VLAN isolation separating SCADA telemetry, protection relays, and surveillance traffic",
        "Live optical telemetry monitoring measuring signal attenuation, frame jitter, and packet loss"
      ]} 
    />
  </DashboardLayout>
);

const ServiceDetail = () => {
  const { serviceId } = useParams();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [serviceId]);

  switch (serviceId) {
    // 9 Primary Ordered Services
    case 'soc-noc': return <SOCNOC />;
    case 'zero-trust': return <ZeroTrust />;
    case 'ai-ml-software': return <AIMLSoftware />;
    case 'drone': return <Drone />;
    case 'digital-library': return <DigitalLibrary />;
    case 'meter-installation': return <MeterInstallation />;
    case 'wfms': return <WFMS />;
    case 'ccps': return <CCPS />;
    case 'rna-software': return <RNASoftware />;

    // Backward-Compatible Aliases
    case 'it-infra': return <RNASoftware />;
    case 'smart-poles': return <AIMLSoftware />;
    case 'metering-billing': return <MeterInstallation />;
    case 'vms': return <WFMS />;
    case 'ami': return <MeterInstallation />;
    case 'amr': return <MeterInstallation />;

    default:
      return (
        <DashboardLayout title="Coming Soon" tag="TBD" image={datacenterImg}>
          <p style={{ color: 'var(--text-secondary)' }}>The detailed page for this service is currently being updated.</p>
        </DashboardLayout>
      );
  }
};

export default ServiceDetail;
