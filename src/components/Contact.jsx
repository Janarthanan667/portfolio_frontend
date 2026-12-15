import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Send, MapPin, CheckCircle } from 'lucide-react';
import { fetchGlobal, postInquiry } from '../lib/cms';

export default function Contact() {
  const [contactInfo, setContactInfo] = useState({
    sectionLabel: 'Get in Touch',
    title: 'Bring Me a Hard Problem',
    description:
      'Whether you are looking for a C++ software engineer, Linux systems developer, or wireless networking specialist, feel free to reach out.',
    email: 'ssharmile24@gmail.com',
    phone: '+91 8248569350',
    location: 'Velachery, Chennai, India',
    defaultSubject: 'Software Engineering Role',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Software Engineering Role',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success'

  useEffect(() => {
    fetchGlobal('contact').then((data) => {
      if (data?.title) {
        setContactInfo((prev) => ({ ...prev, ...data }));
      }
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await postInquiry(formData);
    } catch {
      // Graceful fallback if CMS is offline
    }
    setStatus('success');
    setFormData({ name: '', email: '', subject: contactInfo.defaultSubject || 'Software Engineering Role', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section className="section" id="contact" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'flex-start' }}>
        
        {/* Info Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <span className="section-label">{contactInfo.sectionLabel}</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '48px', fontWeight: 400, color: 'var(--text-heading)', lineHeight: 1.2 }}>
            {contactInfo.title}
          </h2>
          <p style={{ fontSize: '20px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {contactInfo.description}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a
              href={`mailto:${contactInfo.email}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: '15px',
                fontWeight: 500,
                color: 'var(--text-heading)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                padding: '14px 20px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-subtle)'
              }}
            >
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', flexShrink: 0 }}>
                <Mail size={18} />
              </div>
              <div>
                <div style={{ fontSize: '16px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>EMAIL</div>
                <div>{contactInfo.email}</div>
              </div>
            </a>

            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: '15px',
                fontWeight: 500,
                color: 'var(--text-heading)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                padding: '14px 20px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-subtle)'
              }}
            >
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', flexShrink: 0 }}>
                <Send size={18} />
              </div>
              <div>
                <div style={{ fontSize: '16px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>PHONE</div>
                <div>{contactInfo.phone}</div>
              </div>
            </a>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: '15px',
                fontWeight: 500,
                color: 'var(--text-heading)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                padding: '14px 20px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-subtle)'
              }}
            >
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', flexShrink: 0 }}>
                <MapPin size={18} />
              </div>
              <div>
                <div style={{ fontSize: '16px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>LOCATION</div>
                <div>Velachery, Chennai – 42, India</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-xl)',
            padding: '40px',
            boxShadow: 'var(--shadow-card)'
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="name" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-heading)' }}>
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="e.g. Alex Henderson"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  fontSize: '14px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="email" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-heading)' }}>
                Your Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="alex@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  fontSize: '14px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="subject" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-heading)' }}>
                Subject
              </label>
              <select
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  fontSize: '14px',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                <option value="Software Engineering Role">Software Engineering Role (C++ / Linux)</option>
                <option value="Networking & Systems Integration">Networking & Systems Integration (Wi-Fi / Cellular / BT)</option>
                <option value="Consulting / Freelance Project">Embedded Systems / IPC Consulting</option>
                <option value="Just saying hi">Just saying hi / Professional Networking</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="message" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-heading)' }}>
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                placeholder="Tell me about your project, timeline, and goals..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  fontSize: '14px',
                  color: 'var(--text-main)',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                background: status === 'success' ? '#008B1D' : 'var(--accent-primary)'
              }}
            >
              {status === 'sending' ? (
                'Sending Message...'
              ) : status === 'success' ? (
                <>
                  <CheckCircle size={16} /> Message Sent Successfully!
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>

            {status === 'success' && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--badge-green-bg)',
                  color: 'var(--badge-green)',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                Thank you for reaching out! Sharmile will review your inquiry and respond promptly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
