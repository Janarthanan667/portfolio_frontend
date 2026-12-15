import React, { useState, useEffect } from 'react';
import { fetchGlobal } from '../lib/cms';

export default function Marquee() {
  const [items, setItems] = useState([
    "C++ & STL",
    "Linux System Programming",
    "Wi-Fi & AP Config",
    "Cellular Connectivity",
    "Bluetooth & DBus",
    "IPC & Multithreading",
    "Docker & RabbitMQ",
    "libnm & libmm"
  ]);

  useEffect(() => {
    fetchGlobal('marquee').then((data) => {
      if (Array.isArray(data?.items) && data.items.length > 0) {
        setItems(data.items.map((item) => item.text).filter(Boolean));
      }
    });
  }, []);

  return (
    <div
      style={{
        width: '100%',
        overflow: 'hidden',
        background: 'var(--bg-secondary)',
        color: 'var(--text-main)',
        padding: '18px 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10
      }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '42px',
          animation: 'marqueeScroll 24s linear infinite',
          willChange: 'transform'
        }}
      >
        {/* Render twice for continuous loop */}
        {[...items, ...items].map((text, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: 'var(--font-serif)',
              fontSize: '18px',
              color: 'var(--text-heading)',
              fontWeight: 500,
              letterSpacing: '-0.01em'
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#E32E25',
                display: 'inline-block'
              }}
            />
            {text}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
