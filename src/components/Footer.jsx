import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { fetchGlobal } from '../lib/cms';

export default function Footer() {
  const [footerText, setFooterText] = useState(
    '© 2026 Sharmile S. All rights reserved. Software Engineer — C++, Linux & Wireless Connectivity.'
  );

  useEffect(() => {
    fetchGlobal('site-settings').then((data) => {
      if (data?.footerText) setFooterText(data.footerText);
    });
  }, []);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--bg-dark)', color: '#FFFFFF', padding: '60px 0 30px', borderTop: '1px solid var(--border-dark)' }}>
      <div className="container">
        {/* <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', paddingBottom: '40px', borderBottom: '1px solid var(--border-dark)' }}>
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>
              Sharmile S
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>
              Software Engineer • Velachery, Chennai, India
            </p>
          </div>

          <ul style={{ display: 'flex', alignItems: 'center', gap: '24px', listStyle: 'none', flexWrap: 'wrap' }}>
            <li><a href="#works" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>Architecture & Projects</a></li>
            <li><a href="#expertise" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>Expertise</a></li>
            <li><a href="#tools" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>Tech Stack</a></li>
            <li><a href="#about" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>Experience</a></li>
            <li><a href="mailto:ssharmile24@gmail.com" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>Email</a></li>
            <li><a href="tel:+918248569350" style={{ fontSize: '13px', color: 'var(--text-light-muted)' }}>+91 8248569350</a></li>
          </ul>
        </div> */}

        <div style={{ paddingTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', fontSize: '12px', color: '#777' }}>
          <span>
            {footerText}
          </span>
          <button
            onClick={scrollToTop}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--text-light-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
