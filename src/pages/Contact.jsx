import { useState } from 'react';
import { MapPin, Mail, Phone, Globe, Check } from 'lucide-react';
import mapImg from '../assets/map.png';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import '../components/motion/motion.css';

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
    width: '100%', padding: '10px 14px',
    background: 'var(--bg-primary)',
    border: focused === field ? '1px solid var(--accent-cyan)' : '1px solid var(--border-light)',
    borderRadius: '10px', color: 'var(--text-main)',
    fontSize: '14px', fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    boxShadow: focused === field ? '0 0 0 3px var(--accent-cyan-dim)' : 'none',
  });

  const labelStyle = {
    fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em',
    color: 'var(--text-muted)', fontWeight: 600,
  };

  const infoCards = [
    { icon: <MapPin size={18} />, label: 'Head Office', content: 'No. 3359, 2nd Floor, Above More Supermarket, Hosakerehalli Cross, BSK 3rd Stage, Bengaluru – 560 085', href: null },
    { icon: <Mail size={18} />,   label: 'Email',       content: 'support@vishvin.com', href: 'mailto:support@vishvin.com' },
    { icon: <Phone size={18} />,  label: 'Telephone',   content: '080-35711232', href: 'tel:08035711232' },
    { icon: <Globe size={18} />,  label: 'LinkedIn',    content: 'Connect on LinkedIn', href: 'https://www.linkedin.com/company/vishvin-technologies-private-limited/about/' },
  ];

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: 'calc(100vh - 82px)', display: 'flex', flexDirection: 'column' }}>

      {/* ════ UNIFIED CONTACT VIEW ════ */}
      <section style={{ padding: '24px 0 32px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box' }}>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h1 className="page-hero-title" style={{ marginBottom: '8px' }}>
              Let's Start a <span style={{ color: 'var(--accent-blue)' }}>Conversation.</span>
            </h1>
            <p className="page-hero-desc" style={{ fontSize: '14px', maxWidth: '600px', margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word', textAlignLast: 'center' }}>
              Have a project, institutional partnership, or technical inquiry? Reach out to our systems engineering and technical consulting office.
            </p>
          </div>

          <div className="contact-split-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '24px', maxWidth: '1080px', margin: '0 auto', alignItems: 'stretch' }}>

            {/* ── FORM ── */}
            <SpotlightCard variant="light" className="reveal corp-card" style={{ padding: '26px 28px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontWeight: 800, marginBottom: '4px', color: 'var(--text-main)' }}>Send Us a Message</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4, textAlign: 'justify', textJustify: 'inter-word' }}>Our technical team will respond within one business day.</p>
              </div>

              {submitted ? (
                <div style={{ padding: '36px', textAlign: 'center', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '12px' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', border: '1px solid var(--accent-blue)' }}>
                    <Check size={24} strokeWidth={2} />
                  </div>
                  <h4 style={{ fontWeight: 800, color: 'var(--text-main)', marginBottom: '6px' }}>Message Sent!</h4>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>An engineer will follow up with you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))', gap: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <label style={labelStyle}>Name</label>
                      <input required type="text" name="name" value={formData.name} onChange={handleChange} onFocus={() => setFocused('name')} onBlur={() => setFocused('')} placeholder="Your full name" style={inputStyle('name')} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <label style={labelStyle}>Email</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleChange} onFocus={() => setFocused('email')} onBlur={() => setFocused('')} placeholder="your@email.com" style={inputStyle('email')} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))', gap: '14px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <label style={labelStyle}>Company / Utility</label>
                      <input type="text" name="company" value={formData.company} onChange={handleChange} onFocus={() => setFocused('company')} onBlur={() => setFocused('')} placeholder="Organization (optional)" style={inputStyle('company')} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <label style={labelStyle}>Subject</label>
                      <input type="text" name="subject" value={formData.subject} onChange={handleChange} onFocus={() => setFocused('subject')} onBlur={() => setFocused('')} placeholder="e.g. Smart Grid / SOC" style={inputStyle('subject')} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={labelStyle}>Message</label>
                    <textarea required name="message" value={formData.message} onChange={handleChange} onFocus={() => setFocused('message')} onBlur={() => setFocused('')} placeholder="Tell us about your project, network scope, or requirements..." rows="3" style={{ ...inputStyle('message'), resize: 'vertical' }} />
                  </div>

                  <MagneticButton style={{ alignSelf: 'flex-start' }}>
                    <button type="submit" className="btn-corp-primary" style={{ padding: '10px 24px', minHeight: '42px', fontSize: '13px', opacity: submitting ? 0.7 : 1, cursor: submitting ? 'wait' : 'pointer' }} disabled={submitting}>
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </MagneticButton>
                </form>
              )}
            </SpotlightCard>

            {/* ── INFO CARDS PANEL ── */}
            <SpotlightCard variant="light" className="reveal-stagger corp-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <a href="https://maps.google.com/?q=Vishvin+Technologies+Pvt" target="_blank" rel="noopener noreferrer" style={{ display: 'block', height: '140px', position: 'relative', flexShrink: 0 }}>
                <img src={mapImg} alt="Vishvin Technologies Map Location" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </a>
              <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '14px' }}>
                {infoCards.map((card, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ color: 'var(--accent-blue)', marginTop: '2px', flexShrink: 0 }}>
                      {card.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '10.5px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px', letterSpacing: '0.1em' }}>{card.label}</div>
                      {card.href ? (
                        <a href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ fontSize: '13.5px', color: 'var(--text-main)', fontWeight: 500, transition: 'color 0.2s', textDecoration: 'none', textAlign: 'left', display: 'inline-block' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-main)'}>
                          {card.content}
                        </a>
                      ) : (
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0, fontWeight: 400, textAlign: 'left', textJustify: 'none', hyphens: 'none' }}>{card.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

          </div>
        </div>
      </section>

    </div>
  );
}
