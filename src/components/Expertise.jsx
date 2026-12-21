import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { Cpu, Wifi, Radio, Bluetooth, Network, Box } from 'lucide-react';
import { fetchGlobal } from '../lib/cms';
import HighlightTitle from './HighlightTitle';

const ICON_MAP = { Cpu, Wifi, Radio, Bluetooth, Network, Box };

export default function Expertise() {
  const [pillars, setPillars] = useState([
    {
      num: "01",
      category: "ARCHITECTURE",
      title: "C++ & Object-Oriented Design",
      desc: "Deep mastery of C++, OOP, STL, and Data Structures to build low-latency, deterministic, and memory-efficient networking modules.",
      icon: Cpu
    },
    {
      num: "02",
      category: "WIRELESS",
      title: "Wi-Fi & Access Point Config",
      desc: "Designed AP triggering logic in C++, configured hostapd and KEA-DHCP, and handled dual-band operations to eliminate connection delays.",
      icon: Wifi
    },
    {
      num: "03",
      category: "TELECOM",
      title: "Cellular & Baseband Integration",
      desc: "Developed protocol-handling modules, integrated ModemManager and libmm, and streamlined baseband operations for reliable cell tower handovers.",
      icon: Radio
    },
    {
      num: "04",
      category: "CONNECTIVITY",
      title: "Bluetooth & D-Bus IPC",
      desc: "Built pairing and communication modules over D-Bus and HCI, enabling reliable multi-peripheral discovery and structured data transfer.",
      icon: Bluetooth
    },
    {
      num: "05",
      category: "ASYNC MESSAGING",
      title: "RabbitMQ & Inter-Process Comm",
      desc: "Implemented RabbitMQ messaging framework and multithreaded IPC for decoupled, asynchronous communication between system daemons.",
      icon: Network
    },
    {
      num: "06",
      category: "DEVOPS & TOOLS",
      title: "Docker, Valgrind & Git",
      desc: "Containerized networking modules for consistent deployment across environments, profiled memory with Valgrind, and managed CI/CD with Git.",
      icon: Box
    }
  ]);

  const [sectionHeader, setSectionHeader] = useState({
    label: 'Core Competencies',
    title: 'Engineering expertise built across C++, Linux & Wireless integration',
    highlightText: 'Wireless integration',
    desc: 'Core principles guiding my development from low-level driver configuration to asynchronous IPC and production deployment.',
    quoteText: '"Reliable networking is built on clean architecture, deterministic IPC, and rigorous system integration."',
    quoteAuthor: '— Sharmile S',
  });

  useEffect(() => {
    fetchGlobal('core-competencies').then((data) => {
      if (data) {
        setSectionHeader((prev) => ({
          label: data.label || prev.label,
          title: data.title || prev.title,
          highlightText: data.highlightText !== undefined ? data.highlightText : prev.highlightText,
          desc: data.description || prev.desc,
          quoteText: data.quoteText || prev.quoteText,
          quoteAuthor: data.quoteAuthor || prev.quoteAuthor,
        }));
        if (Array.isArray(data.items) && data.items.length > 0) {
          setPillars(
            data.items.map((item) => ({
              ...item,
              icon: LucideIcons[item.icon] || Cpu,
            }))
          );
        }
      }
    });
  }, []);

  return (
    <section className="section" id="expertise" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">{sectionHeader.label}</span>
          <h2 className="section-title">
            <HighlightTitle text={sectionHeader.title} highlight={sectionHeader.highlightText} />
          </h2>
          <p className="section-desc">
            {sectionHeader.desc}
          </p>
        </div>

        {/* Pillars Grid - Replicating image layout with inverted white hover */}
        <div className="competencies-grid">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="competency-cell">
                <span className="cell-bracket cell-bracket-tl" />
                <span className="cell-bracket cell-bracket-tr" />
                <span className="cell-bracket cell-bracket-bl" />
                <span className="cell-bracket cell-bracket-br" />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="competency-icon-wrap">
                    <Icon size={20} className="competency-icon" />
                  </div>
                </div>

                <h3 className="competency-title">
                  {pillar.title}
                </h3>

                <p className="competency-desc">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        <style>{`
          .competencies-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            background: var(--border-subtle);
            gap: 1px;
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-lg);
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
          }

          @media (max-width: 960px) {
            .competencies-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 640px) {
            .competencies-grid {
              grid-template-columns: 1fr;
            }
          }

          .competency-cell {
            background: var(--bg-card);
            padding: 38px 32px;
            display: flex;
            flex-direction: column;
            gap: 14px;
            transition: background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s ease, box-shadow 0.28s ease;
            position: relative;
            cursor: default;
          }

          /* Hover state: card stays dark and elevated */
          .competency-cell:hover {
            background: #1C1C1C !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            z-index: 2;
          }

          /* Card outer corner brackets on hover */
          .cell-bracket {
            position: absolute;
            width: 14px;
            height: 14px;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.25s ease;
          }

          .cell-bracket-tl {
            top: 6px;
            left: 6px;
            border-top: 2px solid #0EA5E9;
            border-left: 2px solid #0EA5E9;
          }

          .cell-bracket-tr {
            top: 6px;
            right: 6px;
            border-top: 2px solid #0EA5E9;
            border-right: 2px solid #0EA5E9;
          }

          .cell-bracket-bl {
            bottom: 6px;
            left: 6px;
            border-bottom: 2px solid #0EA5E9;
            border-left: 2px solid #0EA5E9;
          }

          .cell-bracket-br {
            bottom: 6px;
            right: 6px;
            border-bottom: 2px solid #0EA5E9;
            border-right: 2px solid #0EA5E9;
          }

          .competency-cell:hover .cell-bracket {
            opacity: 1;
            filter: drop-shadow(0 0 4px rgba(14, 165, 233, 0.5));
          }

          /* Clean icon wrapper without brackets or hover color change */
          .competency-icon-wrap {
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid var(--border-subtle);
          }

          .competency-icon {
            color: var(--text-heading);
          }

          .competency-title {
            font-family: var(--font-serif);
            font-size: 22px;
            font-weight: 500;
            line-height: 1.25;
            color: var(--text-heading);
            transition: color 0.28s ease;
            margin: 4px 0 0;
          }

          .competency-cell:hover .competency-title {
            color: #FFFFFF !important;
          }

          .competency-desc {
            font-family: var(--font-sans);
            font-size: 14.5px;
            line-height: 1.65;
            color: var(--text-muted);
            transition: color 0.28s ease;
            margin: 0;
          }

          .competency-cell:hover .competency-desc {
            color: #EDEDEA !important;
          }

          .competency-tag {
            font-family: var(--font-mono);
            font-size: 11px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--accent-primary);
            transition: color 0.28s ease;
          }

          .competency-cell:hover .competency-tag {
            color: #0EA5E9 !important;
          }
        `}</style>

        {/* Quote Callout Banner */}
        <div
          style={{
            marginTop: '54px',
            background: 'var(--bg-dark)',
            color: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: '48px 32px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(22px, 3.2vw, 36px)',
              fontWeight: 400,
              lineHeight: 1.35,
              color: '#FFFFFF',
              fontStyle: 'italic',
              maxWidth: '820px',
              margin: '0 auto 16px'
            }}
          >
            {sectionHeader.quoteText}
          </p>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-light)' }}>
            {sectionHeader.quoteAuthor}
          </span>
        </div>
      </div>
    </section>
  );
}
