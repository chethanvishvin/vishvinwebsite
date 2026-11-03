import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Calendar, MapPin, Mail, Phone, ChevronRight, ArrowLeft } from 'lucide-react';

const sections = [
  { id: 'general', title: '1. General' },
  { id: 'collection', title: '2. How We Collect Information' },
  { id: 'info-collected', title: '3. Information We Collect' },
  { id: 'how-we-use', title: '4. How We Use Information' },
  { id: 'data-transfer', title: '5. Data Transfer' },
  { id: 'data-security', title: '6. Data Security' },
  { id: 'third-party', title: '7. Links to Third Party Sites/Apps' },
  { id: 'sharing', title: '8. Sharing of Personal Information' },
  { id: 'children', title: '9. Children' },
  { id: 'choices', title: '10. Information Choices & Changes' },
  { id: 'policy-changes', title: '11. Changes to This Policy' },
  { id: 'contact', title: 'Contact & Grievances' },
];

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('general');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', minHeight: 'calc(100vh - 82px)' }}>
      {/* ════ HERO HEADER ════ */}
      <section style={{ 
        background: 'var(--bg-primary)', 
        borderBottom: '1px solid var(--border-light)', 
        padding: '60px 0 40px' 
      }}>
        <div className="wrap">
          <div style={{ marginBottom: '16px' }}>
            <Link 
              to="/" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                fontSize: '13px', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}
              onMouseOver={e => e.currentTarget.style.color = 'var(--accent-blue)'}
              onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </div>

          <div className="reveal">
            <div className="kicker" style={{ marginBottom: '12px' }}>
              LEGAL & REGULATORY
            </div>
            <h1 className="page-hero-title" style={{ marginBottom: '16px' }}>
              Privacy <span style={{ color: 'var(--accent-blue)' }}>Policy.</span>
            </h1>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '24px', 
              flexWrap: 'wrap', 
              color: 'var(--text-secondary)',
              fontSize: '14px',
              fontWeight: 500
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={16} color="var(--accent-blue)" />
                Effective Date: September 1, 2020
              </span>
              <span style={{ color: 'var(--border-medium)' }}>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="var(--status-success)" />
                Last Updated: September 26, 2020
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ════ MAIN CONTENT VIEW ════ */}
      <section style={{ padding: '60px 0 100px' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '48px', alignItems: 'start' }}>
            
            {/* ── STICKY TABLE OF CONTENTS (Desktop) ── */}
            <aside style={{ 
              position: 'sticky', 
              top: '100px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px' 
            }}>
              <div className="corp-card" style={{ padding: '24px' }}>
                <div style={{ 
                  fontSize: '12px', 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontWeight: 700, 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase', 
                  color: 'var(--text-muted)', 
                  marginBottom: '16px' 
                }}>
                  Table of Contents
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {sections.map(s => {
                    const isActive = activeSection === s.id;
                    return (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        onClick={(e) => scrollToSection(e, s.id)}
                        style={{
                          fontSize: '13.5px',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
                          background: isActive ? 'var(--accent-blue-light)' : 'transparent',
                          fontWeight: isActive ? 700 : 500,
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'all 0.2s ease',
                          lineHeight: 1.4
                        }}
                        onMouseOver={e => {
                          if (!isActive) {
                            e.currentTarget.style.color = 'var(--text-main)';
                            e.currentTarget.style.background = 'var(--bg-secondary)';
                          }
                        }}
                        onMouseOut={e => {
                          if (!isActive) {
                            e.currentTarget.style.color = 'var(--text-secondary)';
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        <span>{s.title}</span>
                        {isActive && <ChevronRight size={14} />}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* ── LEGAL DOCUMENT BODY ── */}
            <article style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              
              {/* 1. GENERAL */}
              <div id="general" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 01</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  1. General
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> This Website with the URL of <strong>vishvin.com</strong> ("Website/Site") is operated by <strong>Vishvin Technologies Pvt. Ltd.</strong> ("We/Our/Us"). We are committed to protecting and respecting your privacy. We process your personal data in accordance with the <strong>IT Act, 2000 (21 of 2000)</strong> and other national and state laws which relate to the processing of personal data. Please read the following carefully to understand our views and practices regarding your personal data.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> We collect your personal information in order to provide and continually improve our products and services.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>c.</strong> Our privacy policy is subject to change at any time without notice. To make sure you are aware of any changes, please review this policy periodically.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>d.</strong> All partner firms and any third-party working with or for Us, and who have access to personal information, will be expected to read and comply with this policy.
                  </p>
                </div>
              </div>

              {/* 2. HOW WE COLLECT INFORMATION */}
              <div id="collection" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 02</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  2. How We Collect the Information
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a. From you directly and through this Site:</strong> We may collect information through the Website when you visit. The data we collect depends on the context of your interactions with our Website.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b. Through business interaction:</strong> We may collect information through business interaction with you or your employees.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>c. From other sources:</strong> We may receive information from other sources, such as public databases; joint marketing partners; social media platforms; or other third parties such as:
                  </p>
                  <div style={{ paddingLeft: '24px', borderLeft: '2px solid var(--accent-blue-light)' }}>
                    <p style={{ margin: 0 }}>
                      <strong>I.</strong> Information about your interactions with the products and services offered by our subsidiaries.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. INFORMATION WE COLLECT */}
              <div id="info-collected" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 03</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  3. Information We Collect
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> We collect information primarily to provide better services to all of our customers.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> When you visit our Site, some information is automatically collected. This may include information such as the Operating Systems (OS) running on your device, Internet Protocol (IP) address, access times, browser type, and language, and the website you visited before our Site. We also collect information about how you use Our products or services.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>c.</strong> The full Uniform Resource Locators (URL) clickstream to, through and from our website (including date and time); cookie number; products and/or content you viewed or searched for; page response times; download errors; length of visits to certain pages; page interaction information (such as scrolling, clicks, and mouse-overs).
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>d.</strong> We will retain your information as long as we require this to provide you with the goods and services and for such period as mandated by the concerned laws.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>e.</strong> If you opt to receive marketing correspondence from us, subscribe to our mailing list or newsletters, enter into any of our competitions or provide us with your details at networking events, we may use your personal data for our legitimate interests in order to provide you with details about our goods, services, business updates and events.
                  </p>
                </div>
              </div>

              {/* 4. HOW WE USE INFORMATION */}
              <div id="how-we-use" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 04</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  4. How We Use Information
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> We use the information we collect primarily to provide, maintain, protect and improve our current products and services.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> We use the information collected through this website as described in this policy and we may use your information to:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '24px', borderLeft: '2px solid var(--accent-blue-light)' }}>
                    <p style={{ margin: 0 }}><strong>I.</strong> Improve our services, Site and how we operate our businesses;</p>
                    <p style={{ margin: 0 }}><strong>II.</strong> Understand and enhance your experience using our Site, products and services;</p>
                    <p style={{ margin: 0 }}><strong>III.</strong> Personalize our products or services and make recommendations;</p>
                    <p style={{ margin: 0 }}><strong>IV.</strong> Provide and deliver products and services you request;</p>
                    <p style={{ margin: 0 }}><strong>V.</strong> Process, manage, complete, and account for transactions;</p>
                    <p style={{ margin: 0 }}><strong>VI.</strong> Provide customer support and respond to your requests, comments, and inquiries;</p>
                    <p style={{ margin: 0 }}><strong>VII.</strong> Send you related information, including confirmations, invoices, technical notices, updates, security alerts and support and administrative messages;</p>
                    <p style={{ margin: 0 }}><strong>VIII.</strong> Communicate with you about promotions, upcoming events and news about products and services;</p>
                    <p style={{ margin: 0 }}><strong>IX.</strong> We may process your personal information without your knowledge or consent where required by applicable law or regulation for the purposes of verification of identity or for prevention, detection or investigation, including of cyber incidents, prosecution and punishment of offences;</p>
                    <p style={{ margin: 0 }}><strong>X.</strong> Protect, investigate and deter against fraudulent, unauthorized or illegal activity.</p>
                  </div>
                </div>
              </div>

              {/* 5. DATA TRANSFER */}
              <div id="data-transfer" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 05</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  5. Data Transfer
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> Information about our users is an important part of our business and we take due care to protect the same.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> We share your data with your consent or to complete any transaction or provide any product or service you have requested or authorized. We also share data with our affiliates and subsidiaries, with vendors working on our behalf.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>c.</strong> We may employ other companies and individuals to perform functions on our behalf. The functions include fulfilling orders for products or services, delivering packages, sending postal mail and e-mail, removing repetitive information from customer lists, providing marketing assistance, providing search results and links (including paid listings and links), processing payments, transmitting content, scoring credit risk, and providing customer service.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>d.</strong> These third-party service providers have access to personal information needed to perform their functions but may not use it for other purposes. Further, they must process the personal information in accordance with this Privacy Policy and as permitted by applicable data protection laws.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>e.</strong> We release account and other personal information when we believe is appropriate to comply with the law, enforce or apply our conditions of use, and other agreements, protect the rights, property or safety of Us, our users or others. This includes exchanging information with other companies and organizations for fraud protection and credit risk reduction.
                  </p>
                </div>
              </div>

              {/* 6. DATA SECURITY */}
              <div id="data-security" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 06</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  6. Data Security
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> We take due care to protect customer data. Technical measures are in place to prevent unauthorized or unlawful access to data and against accidental loss or destruction of, or damage to, data. The employees who are dealing with the data have been trained to protect the data from any illegal or unauthorized usage.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> We maintain physical, electronic, and procedural safeguards in connection with the collection, storage, and disclosure of personal customer information.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>c.</strong> We take reasonable steps to help protect your personal information in an effort to prevent the loss, misuse, and unauthorized access, disclosure, alteration and destruction. It is your responsibility to protect your user names and passwords to help prevent anyone from accessing or abusing your accounts and services. You should not use or reuse the same passwords you use with other accounts as your password for our services.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>d.</strong> It is important for you to protect against unauthorized access to your password and your computers, devices, and applications. Be sure to sign off when you finish using a shared computer.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>e.</strong> Information you provide to us is stored on our secure servers. We have implemented appropriate physical, technical and organizational measures designed to secure your information against accidental loss and unauthorized access, use, alteration or disclosure. In addition, we limit access to personal data to those employees, agents, contractors, and other third parties that have a legitimate business need for such access.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>f.</strong> Information collected from you will be stored for such period as required to complete the transaction entered into with you or such period as mandated under the applicable laws.
                  </p>
                </div>
              </div>

              {/* 7. LINKS TO THIRD PARTY SITES */}
              <div id="third-party" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 07</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  7. Links to Third Party Sites/Apps
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    Our Site may, from time to time, contain links to and from other websites of third parties. Please note that if you follow a link to any of these websites, such websites will apply different terms to the collection and privacy of your personal data and we do not accept any responsibility or liability for these policies. When you leave our Site, we encourage you to read the privacy policy of every website you visit.
                  </p>
                </div>
              </div>

              {/* 8. SHARING OF PERSONAL INFORMATION */}
              <div id="sharing" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 08</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  8. Sharing of Personal Information
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> We do not share your personal data with third parties without your prior consent other than:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '24px', borderLeft: '2px solid var(--accent-blue-light)' }}>
                    <p style={{ margin: 0 }}>
                      <strong>I.</strong> With third parties who work on our behalf provided such third parties adhere to the data protection principles set out in the IT Act, 2000 (21 of 2000) and other applicable legislation, or enter into a written agreement with Us requiring that the third party provide at least the same level of privacy protection as is required by such principles;
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>II.</strong> To comply with laws or to respond to lawful requests and legal process;
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>III.</strong> To protect the rights and property of Us, our agents, customers, and others including to enforce our agreements, policies and terms of use;
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>IV.</strong> In an emergency, including to protect the personal safety of any person; and
                    </p>
                    <p style={{ margin: 0 }}>
                      <strong>V.</strong> For the purpose of a business deal (or negotiation of a business deal) involving the sale or transfer of all or a part of our business or assets (business deals may include, for example, any merger, financing, acquisition, divestiture or bankruptcy transaction or proceeding).
                    </p>
                  </div>
                </div>
              </div>

              {/* 9. CHILDREN */}
              <div id="children" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 09</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  9. Children
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    If you are under 18, or the age of majority in the jurisdiction in which you reside, you may only use Our Website with the consent of your parent or legal guardian. In any case, We will not be liable for any cause of action that arose due to non-compliance with this section.
                  </p>
                </div>
              </div>

              {/* 10. YOUR CHOICES */}
              <div id="choices" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 10</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  10. Your Information Choices and Changes
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    <strong>a.</strong> You can also make choices about the collection and processing of your data by Us. You can access your personal data and opt-out of certain services provided by Us. In some cases, your ability to control and access your data will be subject to applicable laws.
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>b.</strong> You may opt-out of receiving promotional emails from Us by following the instructions in those emails. If you opt-out, we may still send you non-promotional emails, such as emails about our ongoing business relationship. You may also send requests about preferences, changes, and deletions to your information including requests to opt-out of sharing your personal information with third parties by sending an email to the contact address below.
                  </p>
                </div>
              </div>

              {/* 11. POLICY CHANGES */}
              <div id="policy-changes" className="corp-card" style={{ padding: '40px' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>SECTION 11</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '20px', letterSpacing: '-0.02em' }}>
                  11. Changes to This Policy
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p style={{ margin: 0 }}>
                    We may change this policy from time to time. If we make any changes to this policy, we will change the "Last Updated" date above. You agree that your continued use of our services after such changes have been published to our services will constitute your acceptance of such revised policy.
                  </p>
                  <p style={{ margin: 0 }}>
                    If you have any concerns about privacy or grievances with Us, please contact us with a thorough description and we will try to resolve the issue for you.
                  </p>
                </div>
              </div>

              {/* 12. OFFICIAL CONTACT DETAILS */}
              <div id="contact" className="corp-card" style={{ padding: '40px', borderLeft: '4px solid var(--accent-blue)', background: 'var(--bg-primary)' }}>
                <div className="kicker" style={{ marginBottom: '12px' }}>GRIEVANCE OFFICER & CONTACT</div>
                <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-main)', marginBottom: '16px', letterSpacing: '-0.02em' }}>
                  Vishvin Technologies Pvt. Ltd.
                </h2>
                <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
                  For any privacy inquiries, legal notices, or data preferences, our corporate office can be reached at:
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0 }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '4px', fontFamily: "'JetBrains Mono', monospace" }}>
                        Corporate Address
                      </div>
                      <div style={{ fontSize: '14px', color: 'var(--text-main)', lineHeight: 1.6, fontWeight: 500 }}>
                        #3359, 2nd Floor, Hosakerehalli Cross Rd,<br />
                        Above More Super Market, 4th Phase Girinagar,<br />
                        Bengaluru, Karnataka 560085, India
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0 }}>
                        <Mail size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px', fontFamily: "'JetBrains Mono', monospace" }}>
                          Email Support
                        </div>
                        <a href="mailto:support@vishvin.com" style={{ fontSize: '14px', color: 'var(--accent-blue)', fontWeight: 600, textDecoration: 'none' }}>
                          support@vishvin.com
                        </a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0 }}>
                        <Phone size={20} />
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '2px', fontFamily: "'JetBrains Mono', monospace" }}>
                          Telephone
                        </div>
                        <a href="tel:08035711232" style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: 600, textDecoration: 'none' }}>
                          080-35711232
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
                  <Link to="/contact" className="btn-corp-primary" style={{ display: 'inline-flex' }}>
                    Contact Support Team <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

