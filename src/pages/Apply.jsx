import { Check } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import '../components/motion/motion.css';

export default function Apply() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'graduate';
  const jobTitle = searchParams.get('jobTitle') || '';

  const [syncedParamType, setSyncedParamType] = useState(initialType);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roleType: initialType,
    qualification: '',
    experience: '',
    resumeFile: null,
    coverLetter: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  if (initialType !== syncedParamType) {
    setSyncedParamType(initialType);
    setFormData((prev) => ({ ...prev, roleType: initialType }));
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resumeFile') {
      const file = files[0] || null;
      setFormData((prev) => ({ ...prev, resumeFile: file }));
      if (file) {
        setFormErrors(prev => ({ ...prev, resumeFile: null }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (value.trim()) {
        setFormErrors(prev => ({ ...prev, [name]: null }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required.';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required.';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.qualification.trim()) {
      newErrors.qualification = 'Qualification is required.';
    }

    if (formData.roleType === 'professional' && !formData.experience.trim()) {
      newErrors.experience = 'Years of experience is required.';
    }

    if (!formData.resumeFile) {
      newErrors.resumeFile = 'Please upload your resume in PDF format.';
    }

    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = 'Cover Letter content is required.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errorsList = validateForm();
    if (Object.keys(errorsList).length > 0) {
      setFormErrors(errorsList);
      return;
    }
    setFormErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    background: 'var(--bg-primary)',
    border: '1px solid var(--border-medium)',
    borderRadius: '12px',
    color: 'var(--text-main)',
    fontSize: '16px',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  const labelStyle = {
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--text-secondary)',
    fontWeight: 600,
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: 'calc(100vh - 82px)', padding: '50px 0 80px', boxSizing: 'border-box' }}>
      <div className="wrap">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h1 className="page-hero-title" style={{ marginBottom: '16px' }}>
            Start Your <span style={{ color: 'var(--accent-blue)' }}>Journey Here.</span>
          </h1>
          <p className="page-hero-desc" style={{ maxWidth: '640px', margin: '0 auto', textAlign: 'justify', textJustify: 'inter-word' }}>
            Please complete the application form below. Submitting your details directly connects you with our operations and systems engineering leads.
          </p>
        </div>

        <SpotlightCard variant="light" className="reveal corp-card" style={{ padding: '44px 40px', maxWidth: '860px', margin: '0 auto' }}>

            <div style={{ marginBottom: '36px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-blue)', marginBottom: '10px', fontWeight: 600 }}>{formData.roleType.toUpperCase()} PATHWAY</div>
              <h2 style={{ fontWeight: 800, marginBottom: '8px', color: 'var(--text-main)' }}>
                {jobTitle ? `Apply for ${jobTitle}` : 'Career Application Form'}
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6, textAlign: 'justify', textJustify: 'inter-word' }}>
                {jobTitle ? `You are applying for: ${jobTitle}.` : 'Complete the form below to register your profile in our technical recruitment talent pool.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Full Name</label>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange}
                    className="precision-input"
                    placeholder="e.g. Rahul Sharma" 
                    style={{ ...inputStyle, borderColor: formErrors.name ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.name && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.name}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    className="precision-input"
                    placeholder="+91 9876543210" 
                    style={{ ...inputStyle, borderColor: formErrors.phone ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.phone && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.phone}</span>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange}
                    className="precision-input"
                    placeholder="rahul@example.com" 
                    style={{ ...inputStyle, borderColor: formErrors.email ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.email && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.email}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Application Pathway</label>
                  <select name="roleType" value={formData.roleType} onChange={handleChange} className="precision-input" style={{ ...inputStyle, WebkitAppearance: 'none', background: 'var(--bg-secondary)' }}>
                    <option value="internship">Students / Internships</option>
                    <option value="graduate">Graduates</option>
                    <option value="professional">Experienced Professionals</option>
                  </select>
                </div>
              </div>

              {formData.roleType === 'internship' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>College & Year of Study</label>
                  <input required type="text" name="qualification" value={formData.qualification} onChange={handleChange}
                    className="precision-input"
                    placeholder="e.g. RV College of Engineering, 3rd Year" 
                    style={{ ...inputStyle, borderColor: formErrors.qualification ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.qualification && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.qualification}</span>}
                </div>
              ) : formData.roleType === 'graduate' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Degree & Graduation Year</label>
                  <input required type="text" name="qualification" value={formData.qualification} onChange={handleChange}
                    className="precision-input"
                    placeholder="e.g. B.E. Computer Science, Class of 2025" 
                    style={{ ...inputStyle, borderColor: formErrors.qualification ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.qualification && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.qualification}</span>}
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={labelStyle}>Current / Last Job Title</label>
                    <input required type="text" name="qualification" value={formData.qualification} onChange={handleChange}
                      className="precision-input"
                      placeholder="e.g. Senior Network Engineer" 
                      style={{ ...inputStyle, borderColor: formErrors.qualification ? 'var(--status-error)' : 'var(--border-light)' }} />
                  {formErrors.qualification && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.qualification}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={labelStyle}>Years of Experience</label>
                  <input required type="number" name="experience" value={formData.experience} onChange={handleChange}
                    className="precision-input"
                    placeholder="e.g. 5" min="0" 
                    style={{ ...inputStyle, borderColor: formErrors.experience ? 'var(--status-error)' : 'var(--border-light)' }} />
                    {formErrors.experience && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.experience}</span>}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={labelStyle}>Upload Resume (PDF format)</label>
                <input required type="file" name="resumeFile" onChange={handleChange} accept=".pdf"
                  className="precision-input"
                  style={{ ...inputStyle, borderColor: formErrors.resumeFile ? 'var(--status-error)' : 'var(--border-light)', background: 'var(--bg-secondary)', padding: '12px' }} />
                {formErrors.resumeFile && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.resumeFile}</span>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={labelStyle}>Write your CV / Cover Letter</label>
                <textarea required name="coverLetter" value={formData.coverLetter} onChange={handleChange}
                  className="precision-input"
                  placeholder="Paste your complete CV details or write your cover letter statement here..."
                  rows="6" 
                  style={{ ...inputStyle, resize: 'vertical', borderColor: formErrors.coverLetter ? 'var(--status-error)' : 'var(--border-light)' }} />
                {formErrors.coverLetter && <span style={{ color: 'var(--status-error)', fontSize: '12px' }}>{formErrors.coverLetter}</span>}
              </div>

              <MagneticButton style={{ alignSelf: 'flex-start', marginTop: '16px' }}>
                <button type="submit" className="btn-corp-primary" style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? 'wait' : 'pointer' }} disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </MagneticButton>
            </form>

          </SpotlightCard>
        </div>

      {/* Success Modal */}
      {submitted && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div className="corp-card" style={{ maxWidth: '440px', width: '100%', padding: '44px 36px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-blue)' }}>
              <Check size={28} strokeWidth={2} />
            </div>
            <div>
              <h3 style={{ fontWeight: 800, marginBottom: '10px', color: 'var(--text-main)' }}>Application Submitted</h3>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>Your details have been successfully registered in our recruitment system. Our talent team will evaluate your profile and reach out shortly.</p>
            </div>
            <button onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', phone: '', roleType: initialType, qualification: '', experience: '', resumeFile: null, coverLetter: '' });
            }} className="btn-corp-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Acknowledge & Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
