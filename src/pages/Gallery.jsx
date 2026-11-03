import { useState, useEffect } from 'react';
import { Calendar, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import fallbackImg from '../assets/datacenter-server.jpg';

const DEFAULT_GALLERY = [
  {
    id: 'g-ztna',
    title: 'Zero Trust Network Architecture Inauguration (KPTCL)',
    category: 'Project',
    date: 'Aug 2024',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    desc: 'Implementation of Zero Trust Network Architecture for KPTCL internet users, officially inaugurated by the Hon\'ble Minister of Energy, Government of Karnataka.',
    images: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'g-substations',
    title: 'Resilient Network Architecture Across 1,474 Substations',
    category: 'Project',
    date: 'Jul 2026',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    desc: 'Contract awarded for the implementation of Resilient Network Architecture across 1,474 substations of KPTCL to secure the entire OT infrastructure.',
    images: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'g1',
    title: 'ISO 27001 Certification Achieved',
    category: 'Achievement',
    date: 'Jan 2026',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    desc: 'Audit successfully concluded under cybersecurity and data integrity framework standards.',
    images: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'g2',
    title: 'Smart Grid AMI Launch Event',
    category: 'Event',
    date: 'Mar 2026',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    desc: 'Officiated deployment of automated telemetry modules across regional hubs.',
    images: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'g3',
    title: 'Best Tech Partner Award',
    category: 'Achievement',
    date: 'May 2026',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    desc: 'Recognized for excellent service performance in scaling infrastructure assets.',
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('company_gallery');
    if (stored) {
      setGallery(JSON.parse(stored));
    } else {
      localStorage.setItem('company_gallery', JSON.stringify(DEFAULT_GALLERY));
      setGallery(DEFAULT_GALLERY);
    }
  }, []);

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: 'calc(100vh - 82px)', padding: '50px 0 80px', boxSizing: 'border-box' }}>
      <div className="wrap">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
            VISUAL HIGHLIGHTS & MILESTONES
          </div>
          <h1 className="page-hero-title" style={{ marginBottom: '16px' }}>
            Gallery & <span style={{ color: 'var(--accent-blue)' }}>Events.</span>
          </h1>
          <p className="page-hero-desc" style={{ maxWidth: '640px', margin: '0 auto' }}>
            Visual records of our state utility projects, ministerial inaugurations, certification milestones, and corporate achievements.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {gallery.map((item, i) => (
            <div 
              key={item.id} 
              onClick={() => { setSelectedEvent(item); setActiveImgIdx(0); }}
              className="reveal-stagger corp-card"
              style={{ cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ position: 'relative', height: '230px' }}>
                <img 
                  src={item.img} 
                  alt={item.title} 
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                {item.images && item.images.length > 1 && (
                  <div style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontFamily: "'JetBrains Mono', monospace" }}>
                    <Camera size={13} strokeWidth={1.5} /> {item.images.length} photos
                  </div>
                )}
              </div>
              <div style={{ padding: '28px 28px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '10px', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{item.category}</div>
                <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-main)', letterSpacing: '-0.01em', lineHeight: 1.35 }}>{item.title}</h3>
                {item.desc && (
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>{item.desc}</p>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '12px', fontWeight: 500, fontFamily: "'JetBrains Mono', monospace", borderTop: '1px solid var(--border-light)', paddingTop: '14px', marginTop: 'auto' }}>
                  <Calendar size={13} strokeWidth={1.5} /> {item.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MODAL ── */}
      {selectedEvent && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }} onClick={() => setSelectedEvent(null)}>
          
          <button onClick={() => setSelectedEvent(null)} className="btn btn-ghost" style={{ position: 'absolute', top: '24px', right: '24px', padding: '12px', borderRadius: '50%' }}>
            <X size={24} />
          </button>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '1000px', height: '75vh' }} onClick={e => e.stopPropagation()}>
            <img 
              src={selectedEvent.images && selectedEvent.images.length > 0 ? selectedEvent.images[activeImgIdx] : selectedEvent.img}
              alt={selectedEvent.title || 'Event photo'}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg; }}
              style={{ maxWidth: '90vw', maxHeight: '75vh', objectFit: 'contain', borderRadius: '12px', boxShadow: 'var(--shadow-xl)' }} 
            />

            {selectedEvent.images && selectedEvent.images.length > 1 && (
              <>
                <button onClick={() => setActiveImgIdx(prev => (prev === 0 ? selectedEvent.images.length - 1 : prev - 1))}
                  className="btn"
                  style={{ position: 'absolute', left: '20px', background: 'var(--bg-primary)', padding: '16px', borderRadius: '50%', boxShadow: 'var(--shadow-lg)' }}
                >
                  <ChevronLeft size={24} />
                </button>
                <button onClick={() => setActiveImgIdx(prev => (prev === selectedEvent.images.length - 1 ? 0 : prev + 1))}
                  className="btn"
                  style={{ position: 'absolute', right: '20px', background: 'var(--bg-primary)', padding: '16px', borderRadius: '50%', boxShadow: 'var(--shadow-lg)' }}
                >
                  <ChevronRight size={24} />
                </button>
                <div style={{ position: 'absolute', bottom: '-48px', background: 'var(--bg-secondary)', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, boxShadow: 'var(--shadow-sm)' }}>
                  {activeImgIdx + 1} / {selectedEvent.images.length}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
