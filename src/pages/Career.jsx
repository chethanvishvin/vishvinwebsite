import { cloneElement, useState, useEffect, useMemo } from 'react';
import { ArrowRight, Folder, MapPin, Zap, Briefcase, Users, GraduationCap, Rocket, Globe, TrendingUp, Handshake, ShieldCheck, Trophy, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import TelemetryGridCanvas from '../components/motion/TelemetryGridCanvas';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import '../components/motion/motion.css';

const PATHWAY_LABEL = { internship: 'Internship', graduate: 'Graduate', professional: 'Professional' };

const DEFAULT_JOBS = [
  { id: '1', title: 'Associate Cybersecurity Analyst', department: 'Cybersecurity', location: 'Bengaluru', pathway: 'graduate', description: 'Monitor network systems, analyze firewall logs, and perform threat-vulnerability testing across utility grid environments.', requirements: 'B.E./B.Tech in Computer Science or Information Security; familiarity with TCP/IP, Wireshark, and Linux environment.' },
  { id: '2', title: 'Senior IoT Systems Architect',    department: 'IoT Systems',    location: 'Hybrid',     pathway: 'professional', description: 'Design and deploy end-to-end telemetry solutions for smart streetlights, power grids, and utilities.', requirements: '5+ years experience in IoT protocol architecture (MQTT, CoAP); deep knowledge of RTOS and cloud gateway interfaces.' },
  { id: '3', title: 'Drone Software Engineer Intern',  department: 'Drone Systems & AI', location: 'Bengaluru', pathway: 'internship', description: 'Assist in programming autonomous flight controllers and integrating AI object-detection vision pipelines.', requirements: 'Currently pursuing Bachelor or Master degree in Robotics/Aviation/CS; solid Python/C++ skills and OpenCV experience.' },
];

const pathwayTracks = [
  { tag: 'INTERNSHIPS', title: 'Students', type: 'internship', icon: <GraduationCap size={28} />, bg: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1000&q=80', desc: 'Gain hands-on experience in cloud environments, network engineering, and autonomous drone systems.' },
  { tag: 'GRADUATES',   title: 'Graduates', type: 'graduate', icon: <Briefcase size={28} />,   bg: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80', desc: 'Launch structured engineering careers within specialized utility infrastructure divisions.' },
  { tag: 'PROFESSIONALS', title: 'Experienced', type: 'professional', icon: <Users size={28} />, bg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80', desc: 'Lead engineering and operations for state-wide smart grids and telemetry infrastructure.' },
];

export default function Career() {
  const [jobs] = useState(() => {
    const stored = localStorage.getItem('posted_jobs');
    return stored ? JSON.parse(stored) : DEFAULT_JOBS;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedPathway, setSelectedPathway] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 2;

  useEffect(() => {
    if (!localStorage.getItem('posted_jobs')) {
      localStorage.setItem('posted_jobs', JSON.stringify(DEFAULT_JOBS));
    }
  }, []);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)));
    return ['All', ...unique.sort()];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesDept = selectedDepartment === 'All' || job.department === selectedDepartment;
      const matchesPathway = selectedPathway === 'all' || job.pathway === selectedPathway;
      const matchesQuery =
        !q ||
        job.title?.toLowerCase().includes(q) ||
        job.department?.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q) ||
        job.description?.toLowerCase().includes(q) ||
        job.requirements?.toLowerCase().includes(q);
      return matchesDept && matchesPathway && matchesQuery;
    });
  }, [jobs, searchQuery, selectedDepartment, selectedPathway]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedDepartment !== 'All' || selectedPathway !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('All');
    setSelectedPathway('all');
    setCurrentPage(1);
  };

  return (
    <div style={{ background: 'var(--bg-primary)' }}>

      {/* ════ HERO ════ */}
      <section className="dark-cinema-hero">
        {/* Full-Bleed Atmospheric Backdrop Image */}
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="Vishvin Engineering Workplace"
          className="dark-cinema-backdrop"
        />

        {/* Cinematic Vignette Overlay */}
        <div className="dark-cinema-overlay" aria-hidden="true" />
        <div className="dark-cinema-grid" aria-hidden="true" />
        <TelemetryGridCanvas opacity={0.5} style={{ zIndex: 2 }} />
        <div className="dark-cinema-glow-blue" aria-hidden="true" />
        <div className="dark-cinema-glow-cyan" aria-hidden="true" />

        {/* Central Commanding Content */}
        <div className="dark-cinema-container">
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="dark-cinema-title">
              Build The Future of <br />
              Critical Infrastructure.
            </h1>

            <p className="dark-cinema-desc">
              Join multidisciplinary teams solving real-world challenges across power grid automation, SLDC cybersecurity, smart telemetry, and autonomous aerial inspection platforms.
            </p>

            {/* 4-Pillar Glass Highlights Strip */}
            <div className="dark-cinema-caps-strip">
              <div className="dark-cinema-cap-item">
                <Zap size={18} />
                <span>State-Scale Grid Projects</span>
              </div>
              <div className="dark-cinema-cap-item">
                <Rocket size={18} />
                <span>Rapid Engineering Growth</span>
              </div>
              <div className="dark-cinema-cap-item">
                <Users size={18} />
                <span>Bengaluru Innovation Hub</span>
              </div>
              <div className="dark-cinema-cap-item">
                <ShieldCheck size={18} />
                <span>Mission-Critical Impact</span>
              </div>
            </div>

            {/* Actions */}
            <div className="dark-cinema-actions">
              <MagneticButton>
                <a href="#vacancies" className="btn-corp-primary">
                  View Open Roles <ArrowRight size={15} />
                </a>
              </MagneticButton>
              <Link to="/apply" className="btn-corp-outline-light">
                Submit General Application
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════ PATHWAY CARDS ════ */}
      <section style={{ 
        minHeight: 'calc(100vh - 82px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 0', 
        background: 'var(--bg-secondary)',
        boxSizing: 'border-box'
      }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              CAREER TRACKS
            </div>
            <h2 className="sec-title">
              Choose Your Track
            </h2>
            <p className="sec-desc" style={{ margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
              Select a specialized pathway tailored to your expertise and professional aspirations.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {pathwayTracks.map((p, i) => (
              <SpotlightCard key={i} variant="light" className="reveal-stagger corp-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img src={p.bg} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '12px', fontWeight: 600 }}>{p.tag}</div>
                  <div style={{ color: 'var(--accent-blue)', marginBottom: '12px' }}>{cloneElement(p.icon, { strokeWidth: 1.5, size: 30 })}</div>
                  <h4 style={{ fontWeight: 700, marginBottom: '10px', color: 'var(--text-main)' }}>{p.title}</h4>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px', flex: 1, textAlign: 'justify', textJustify: 'inter-word' }}>{p.desc}</p>
                  <div>
                    <Link to={`/apply?type=${p.type}`} className="btn-corp-outline" style={{ display: 'inline-flex' }}>
                      Explore Roles <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════ VACANCIES ════ */}
      <section id="vacancies" style={{ padding: '48px 0', background: 'var(--bg-primary)' }}>
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              ACTIVE VACANCIES
            </div>
            <h2 className="sec-title">
              Current Opportunities
            </h2>
            <p className="sec-desc" style={{ margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
              Join our active technical squads advancing state-wide infrastructure in Bengaluru.
            </p>
          </div>

          {/* Search, Department & Pathway Filters */}
          <div className="career-filter-bar" role="region" aria-label="Filter active vacancies">
            <div className="career-filter-controls">
              <div className="career-search-wrap">
                <Search size={16} className="career-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by role, skill, department, or location..."
                  aria-label="Search job vacancies"
                  className="precision-input career-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCurrentPage(1);
                    }}
                    className="career-search-clear"
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by department"
                className="precision-input career-dept-select"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === 'All' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="career-filter-bottom">
              <div className="career-pathway-tabs" role="tablist" aria-label="Filter by career pathway">
                {[
                  { key: 'all', label: 'All Pathways' },
                  { key: 'internship', label: 'Internship' },
                  { key: 'graduate', label: 'Graduate' },
                  { key: 'professional', label: 'Experienced' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={selectedPathway === tab.key}
                    onClick={() => {
                      setSelectedPathway(tab.key);
                      setCurrentPage(1);
                    }}
                    className={`career-pathway-tab${selectedPathway === tab.key ? ' is-active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="career-filter-meta">
                <span>
                  Showing {filteredJobs.length} of {jobs.length} {jobs.length === 1 ? 'role' : 'roles'}
                </span>
                {hasActiveFilters && (
                  <button type="button" onClick={resetFilters} className="career-filter-reset">
                    Reset filters
                  </button>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {filteredJobs.length === 0 ? (
              <div className="corp-card" style={{ padding: '56px 32px', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 18px 0', fontSize: '16px' }}>
                  {jobs.length === 0
                    ? 'No current vacancies. Submit a pathway application above for future openings.'
                    : 'No matching vacancies found for your current search or filters.'}
                </p>
                {hasActiveFilters && (
                  <button type="button" onClick={resetFilters} className="btn-corp-outline">
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              (() => {
                const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
                const safePage = Math.min(currentPage, totalPages);
                const currentJobs = filteredJobs.slice((safePage - 1) * jobsPerPage, safePage * jobsPerPage);
                return (
                  <>
                    {currentJobs.map((job) => (
                      <SpotlightCard key={job.id} variant="light" className="corp-card" style={{ padding: '36px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '32px' }}>
                        <div style={{ flex: 1, minWidth: 'min(300px, 100%)' }}>
                          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '18px' }}>
                            <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <Folder size={12} /> {job.department}
                            </span>
                            <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <MapPin size={12} /> {job.location}
                            </span>
                            <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                              <Zap size={12} /> {PATHWAY_LABEL[job.pathway]}
                            </span>
                          </div>
                          <h3 style={{ fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)' }}>{job.title}</h3>
                          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.7, textAlign: 'justify', textJustify: 'inter-word' }}>{job.description}</p>
                          <div style={{ fontSize: '14px', paddingTop: '16px', borderTop: '1px solid var(--border-light)', lineHeight: 1.6, textAlign: 'justify', textJustify: 'inter-word' }}>
                            <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Requirements: </strong><span style={{ color: 'var(--text-secondary)' }}>{job.requirements}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignSelf: 'center' }}>
                          <MagneticButton>
                            <Link to={`/apply?type=${job.pathway}&jobTitle=${encodeURIComponent(job.title)}`} className="btn-corp-primary" style={{ display: 'inline-flex' }}>
                              Apply Now <ArrowRight size={14} />
                            </Link>
                          </MagneticButton>
                        </div>
                      </SpotlightCard>
                    ))}
                    {totalPages > 1 && (
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '40px', width: '100%' }}>
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={safePage === 1}
                          className="btn-corp-outline"
                          style={{ opacity: safePage === 1 ? 0.4 : 1, pointerEvents: safePage === 1 ? 'none' : 'auto', cursor: 'pointer' }}
                        >
                          Previous
                        </button>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                          Page {safePage} of {totalPages}
                        </div>
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={safePage === totalPages}
                          className="btn-corp-outline"
                          style={{ opacity: safePage === totalPages ? 0.4 : 1, pointerEvents: safePage === totalPages ? 'none' : 'auto', cursor: 'pointer' }}
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                );
              })()
            )}
          </div>
        </div>
      </section>

      {/* ════ WHY JOIN US ════ */}
      <section style={{ padding: '48px 0', background: 'var(--bg-dark)', color: 'var(--text-inverse)' }}>
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="kicker kicker-dark" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              WHY JOIN US
            </div>
            <h2 style={{ fontWeight: 800, color: 'var(--text-inverse)', marginBottom: '12px' }}>
              Perks & Benefits
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted-dark)', fontWeight: 400, maxWidth: '640px', margin: '0 auto', lineHeight: 1.7, textAlign: 'justify', textJustify: 'inter-word' }}>
              Engineering excellence backed by stable enterprise contracts and industry recognition.
            </p>
          </div>

          <div className="career-perks-single-line">
            {[
              { icon: <Rocket size={20} />, title: 'Cutting-Edge Projects', desc: 'Work on state-wide smart grid deployments, autonomous drone systems, and Azure IoT platforms.' },
              { icon: <Globe size={20} />, title: 'Real Impact', desc: 'Your work directly modernizes Karnataka\'s critical utility infrastructure for millions of citizens.' },
              { icon: <TrendingUp size={20} />, title: 'Career Growth', desc: 'Structured pathways from graduate engineer to systems architect with certified technical training.' },
              { icon: <Handshake size={20} />, title: 'Collaborative Culture', desc: '500+ professionals working across IoT, cloud, cybersecurity, and drone divisions.' },
              { icon: <ShieldCheck size={20} />, title: 'Job Security', desc: 'Government and enterprise long-term contracts providing stable, mission-critical engagements.' },
              { icon: <Trophy size={20} />, title: 'Institutional Recognition', desc: 'CMMI Level 3 and ISO-certified environment with industry-recognized engineering practices.' },
            ].map((b, i) => (
              <SpotlightCard
                key={i}
                variant="dark"
                className="reveal-stagger career-perk-card"
                style={{
                  padding: '24px 20px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box',
                  height: '100%',
                }}
                onMouseOver={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                  e.currentTarget.style.borderColor = 'var(--accent-blue)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ color: 'var(--accent-blue)', marginBottom: '16px', display: 'inline-flex' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'var(--accent-blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(37, 99, 235, 0.25)' }}>
                    {cloneElement(b.icon, { strokeWidth: 1.5, size: 20 })}
                  </div>
                </div>
                <h6 style={{ fontWeight: 700, marginBottom: '8px', color: '#fff' }}>{b.title}</h6>
                <p style={{ fontSize: '13px', color: 'var(--text-muted-dark)', lineHeight: 1.6, margin: 0, fontWeight: 400, textAlign: 'justify', textJustify: 'inter-word' }}>{b.desc}</p>
              </SpotlightCard>
            ))}
          </div>

          <div style={{ textAlign: 'center', padding: '48px 36px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', background: '#0a0a0a', maxWidth: '640px', margin: '0 auto' }} className="reveal">
            <div className="kicker kicker-dark" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              OPEN APPLICATION
            </div>
            <h3 style={{ fontWeight: 800, marginBottom: '12px', color: '#fff' }}>
              Don't See the Right Fit?
            </h3>
            <p style={{ fontSize: '15px', color: '#aaa', marginBottom: '28px', fontWeight: 400, maxWidth: '480px', margin: '0 auto 28px', lineHeight: 1.7 }}>
              We're always looking for ambitious engineers, cloud developers, and drone systems specialists.
            </p>
            <MagneticButton>
              <Link to="/apply" className="btn-corp-primary" style={{ display: 'inline-flex', padding: '13px 32px' }}>
                Submit Open Application <ArrowRight size={14} />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

    </div>
  );
}
