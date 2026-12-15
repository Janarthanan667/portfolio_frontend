import React, { useState, useEffect } from 'react';
import { fetchGlobal } from '../lib/cms';

export default function Navbar() {
  const [settings, setSettings] = useState({
    brandName: 'Sharmile S',
    navActionLabel: 'About',
    navActionHref: '#about',
  });

  useEffect(() => {
    fetchGlobal('site-settings').then((data) => {
      if (data?.brandName) {
        setSettings({
          brandName: data.brandName,
          navActionLabel: data.navActionLabel || 'About',
          navActionHref: data.navActionHref || '#about',
        });
      }
    });
  }, []);
  return (
    <header
      style={{
        width: '100%',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-primary)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          maxWidth: '100%',
          margin: '0 auto'
        }}
      >
        {/* Brand Cell */}
        <a
          href="#top"
          style={{
            padding: '16px 36px',
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '22px',
              fontWeight: 500,
              color: 'var(--text-heading)',
              letterSpacing: '-0.01em'
            }}
          >
            {settings.brandName}
          </span>
        </a>

        {/* Right About Button */}
        <a
          href={settings.navActionHref}
          style={{
            padding: '16px 42px',
            borderLeft: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            color: 'var(--text-heading)',
            textDecoration: 'none',
            transition: 'background 0.2s ease'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          {settings.navActionLabel}
        </a>
      </div>
    </header>
  );
}
