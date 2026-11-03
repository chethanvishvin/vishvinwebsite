import React, { useState } from 'react';
import { MapPin, Mail, Phone, Globe, Check } from 'lucide-react';
import mapImg from '../assets/map.png';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [focused, setFocused] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', company: '', subject: '', message: '' });
      }, 6000);
    }, 1200);
  };

  const inputStyle = (field) => ({
    width: '100%', padding: '14px 16px',
    background: 'var(--bg-primary)',
    border: focused === field ? '1px solid var(--accent-blue)' : '1px solid var(--border-medium)',
    borderRadius: '12px', color: 'var(--text-main)',
    fontSize: '16px', fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: focused === field ? '0 0 0 3px var(--accent-blue-light)' : 'none',
  });

  const labelStyle = {
    fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em',
    color: 'var(--text-secondary)', fontWeight: 600,
  };

  const infoCards = [
    { icon: <MapPin size={24} />, label: 'Head Office', content: 'No. 3359, 2nd Floor, Above More Supermarket, Hosakerehalli Cross, BSK 3rd Stage, Bengaluru – 560 085', href: null },
    { icon: <Mail size={24} />,   label: 'Email',       content: 'support@vishvin.com', href: 'mailto:support@vishvin.com' },
    { icon: <Phone size={24} />,  label: 'Telephone',   content: '080-35711232', href: 'tel:08035711232' },
    { icon: <Globe size={24} />,  label: 'LinkedIn',    content: 'Connect on LinkedIn', href: 'https://www.linkedin.com/company/vishvin-technologies-private-limited/about/' },
  ];

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: 'calc(100vh - 82px)', display: 'flex', flexDirection: 'column' }}>

      {/* ════ UNIFIED CONTACT VIEW ════ */}
      <section style={{ padding: '50px 0 70px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box' }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="kicker" style={{ justifyContent: 'center', marginBottom: '12px' }}>
              CONTACT US
            </div>
            <h1 className="page-hero-title" style={{ marginBottom: '16px' }}>
              Let's Start a <span style={{ color: 'var(--accent-blue)' }}>Conversation.</span>
            </h1>
            <p className="page-hero-desc" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'center', hyphens: 'none' }}>
              Have a project, institutional partnership, or technical inquiry? Reach out to our systems engineering and technical consulting office.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '36px', alignItems: 'stretch' }}>

            {/* ── FORM ── */}
            <div className="reveal corp-card" style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '6px', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Send Us a Message</h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5, textAlign: 'left' }}>Our technical team will respond within one business day.</p>
              </div>

              {submitted ? (
                <div style={{ padding: '48px', textAlign: 'center', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid var(--accent-blue)' }}>
                    <Check size={28} strokeWidth={2} />
                  </div>
                  <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px', letterSpacing: '-0.01em' }}>Message Sent!</h3>
                  <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: 0 }}>An engineer will follow up with you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Name</label>
                      <input required type="text" name="name" value={formData.name} onChange={handleChange} onFocus={() => setFocused('name')} onBlur={() => setFocused('')} placeholder="Your full name" style={inputStyle('name')} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Email</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleChange} onFocus={() => setFocused('email')} onBlur={() => setFocused('')} placeholder="your@email.com" style={inputStyle('email')} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Company / Utility</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange} onFocus={() => setFocused('company')} onBlur={() => setFocused('')} placeholder="Organization (optional)" style={inputStyle('company')} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Subject</label>
                      <input type="text" name="subject" value={formData.subject} onChange={handleChange} onFocus={() => setFocused('subject')} onBlur={() => setFocused('')} placeholder="e.g. Smart Grid / SOC" style={inputStyle('subject')} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={labelStyle}>Message</label>
                    <textarea required name="message" value={formData.message} onChange={handleChange} onFocus={() => setFocused('message')} onBlur={() => setFocused('')} placeholder="Tell us about your project, network scope, or requirements..." rows="5" style={{ ...inputStyle('message'), resize: 'vertical' }} />
                  </div>

                  <button type="submit" className="btn-corp-primary" style={{ alignSelf: 'flex-start', opacity: submitting ? 0.7 : 1, cursor: submitting ? 'wait' : 'pointer' }} disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>

            {/* ── INFO CARDS PANEL ── */}
            <div className="reveal-stagger corp-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <a href="https://maps.google.com/?q=Vishvin+Technologies+Pvt" target="_blank" rel="noopener noreferrer" style={{ display: 'block', height: '220px', position: 'relative', flexShrink: 0 }}>
                <img src={mapImg} alt="Vishvin Technologies Map Location" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </a>
              <div style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '24px' }}>
                {infoCards.map((card, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '18px' }}>
                    <div style={{ color: 'var(--accent-blue)', marginTop: '2px', flexShrink: 0 }}>
                      {React.cloneElement(card.icon, { strokeWidth: 1.5, size: 22 })}
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.12em', fontFamily: "'JetBrains Mono', monospace" }}>{card.label}</div>
                      {card.href ? (
                        <a href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ fontSize: '15px', color: 'var(--text-main)', fontWeight: 500, transition: 'color 0.2s', textDecoration: 'none', textAlign: 'left', display: 'inline-block' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-main)'}>
                          {card.content}
                        </a>
                      ) : (
                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontWeight: 400, textAlign: 'left', textJustify: 'none', hyphens: 'none' }}>{card.content}</p>
                      )}
                    </div>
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
