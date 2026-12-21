import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { fetchGlobal } from '../lib/cms';
import HighlightTitle from './HighlightTitle';
import {
  Code,
  Settings,
  ShieldCheck,
  Terminal,
  Share2,
  Activity,
  Wifi,
  Radio,
  Bluetooth,
  Network,
  Boxes,
  GitBranch,
  Zap
} from 'lucide-react';

// Authentic SVG Brand Icons
const CppIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
    <path d="M12.5 10.5C9.5 10.5 7 13 7 16s2.5 5.5 5.5 5.5c2.3 0 4.3-1.4 5.1-3.4h-3.2c-.5.8-1.2 1.3-2 1.3-1.7 0-3-1.5-3-3.4s1.3-3.4 3-3.4c.8 0 1.5.5 2 1.3h3.2c-.8-2-2.8-3.4-5.1-3.4z" fill="#0086D6" />
    <path d="M21 13h1.5v2h2v1.5h-2v2H21v-2h-2V15h2v-2zm6 0h1.5v2h2v1.5h-2v2H27v-2h-2V15h2v-2z" fill="#00A3FF" />
  </svg>
);

const DockerIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
    <path d="M8 17h2v-2H8v2zm3 0h2v-2h-2v2zm3 0h2v-2h-2v2zm3 0h2v-2h-2v2zm-6-3h2v-2h-2v2zm3 0h2v-2h-2v2zm3 0h2v-2h-2v2zm-3-3h2V9h-2v2zm13 4.8c-.4-.3-1.1-.4-1.8-.3-.2-.7-.6-1.3-1.2-1.7l-.6-.4-.4.6c-.4.6-.5 1.3-.4 2-.7.4-1.8.4-2.5.4H6.8c-.5 0-.9.4-.9.9 0 2.2.7 4.1 2.2 5.5 1.5 1.4 3.7 2.2 6.4 2.2 6.2 0 10.7-3.6 11.2-8.5.5.1 1.2 0 1.5-.2l.8-.5-.8-.5z" fill="#2496ED" />
  </svg>
);

const LinuxTuxIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
    <path d="M16 6c-3 0-5 2.2-5 5.5 0 1.2.3 2.5.8 3.5-.8 1.2-1.8 3.2-1.8 5.5 0 2.8 1.8 4.5 4 4.5h4c2.2 0 4-1.7 4-4.5 0-2.3-1-4.3-1.8-5.5.5-1 .8-2.3.8-3.5 0-3.3-2-5.5-5-5.5z" fill="#FCC624" />
    <circle cx="14" cy="11" r="1.2" fill="#1C1C1C" />
    <circle cx="18" cy="11" r="1.2" fill="#1C1C1C" />
    <path d="M14.5 13.5c.8.6 2.2.6 3 0l-.5 1.5h-2l-.5-1.5z" fill="#0EA5E9" />
  </svg>
);

const RabbitMQIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
    <path d="M22.5 14.5c-.4-2.5-2.2-4.5-4.8-5.1-.3-1.8-1.5-3.4-3.2-3.4-.6 0-1.1.2-1.5.6-.4.4-.6 1-.5 1.6.2 1.3.8 2.5 1.8 3.4-2.8.5-5 3-5 5.9 0 3.3 2.7 6 6 6h6.5c1.7 0 3-1.3 3-3 0-1.2-.7-2.3-1.8-2.7.3-1 .1-2.2-.5-3.3z" fill="#FF6600" />
    <circle cx="19" cy="13" r="1" fill="#FFFFFF" />
  </svg>
);

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'LANGUAGES',
    subtitle: '4 skills — C++ is the primary language',
    breadcrumb: 'Languages — C++ is the primary language',
    tools: [
      {
        id: 'cpp',
        name: 'C++',
        badge: 'PRIMARY',
        badgeColor: '#0EA5E9',
        iconComp: CppIcon,
        accent: '#0086D6',
        desc: 'C++17/20, OOP patterns, STL containers, deterministic RAII memory management, and low-latency IPC.'
      },
      {
        id: 'c',
        name: 'C (Systems)',
        badge: 'LOW-LEVEL',
        badgeColor: '#64748B',
        iconComp: Code,
        accent: '#94A3B8',
        desc: 'Hardware register manipulation, memory-mapped I/O, POSIX system calls, and device driver interfaces.'
      },
      {
        id: 'cmake',
        name: 'CMake',
        badge: 'BUILD',
        badgeColor: '#0284C7',
        iconComp: Settings,
        accent: '#38BDF8',
        desc: 'Cross-compilation toolchains, modular target dependencies, static/shared linking, and automated builds.'
      },
      {
        id: 'gdb',
        name: 'GDB',
        badge: 'DEBUGGER',
        badgeColor: '#E11D48',
        iconComp: ShieldCheck,
        accent: '#F43F5E',
        desc: 'Core dump analysis, stack-trace inspection, memory leak tracking, and thread concurrency race debugging.'
      }
    ]
  },
  {
    id: 'linux',
    title: 'LINUX & SYSTEMS',
    subtitle: '4 skills — Daemons, IPC & Multithreading',
    breadcrumb: 'Linux & Systems — Daemons & inter-service IPC architecture',
    tools: [
      {
        id: 'daemons',
        name: 'Linux Daemons',
        badge: 'SYSTEMD',
        badgeColor: '#D97706',
        iconComp: LinuxTuxIcon,
        accent: '#FCC624',
        desc: 'Background daemon lifecycle, systemd unit configuration, POSIX signals, and graceful shutdown handlers.'
      },
      {
        id: 'dbus',
        name: 'D-Bus IPC',
        badge: '< 2ms LATENCY',
        badgeColor: '#0EA5E9',
        iconComp: Share2,
        accent: '#0EA5E9',
        desc: 'System bus and session bus IPC method invocations, asynchronous signal emissions, and property listeners.'
      },
      {
        id: 'pthreads',
        name: 'POSIX Threads',
        badge: 'CONCURRENCY',
        badgeColor: '#9333EA',
        iconComp: Activity,
        accent: '#A855F7',
        desc: 'Multi-threaded worker pools, mutex locking primitives, condition variables, and thread-safe queues.'
      },
      {
        id: 'bash',
        name: 'Bash Scripting',
        badge: 'AUTOMATION',
        badgeColor: '#16A34A',
        iconComp: Terminal,
        accent: '#22C55E',
        desc: 'Automated daemon provisioning scripts, hardware diagnostics, log rotation, and regression test suites.'
      }
    ]
  },
  {
    id: 'networking',
    title: 'NETWORKING & WIRELESS',
    subtitle: '5 skills — Multi-Radio Wi-Fi, Cellular, BLE',
    breadcrumb: 'Networking & Wireless — Embedded wireless communication stacks',
    tools: [
      {
        id: 'wifi',
        name: 'Wi-Fi & hostapd',
        badge: 'DUAL-BAND',
        badgeColor: '#0284C7',
        iconComp: Wifi,
        accent: '#38BDF8',
        desc: 'Wi-Fi AP triggering logic in C++, Marvell driver control, hostapd daemon setup, and client routing.'
      },
      {
        id: 'cellular',
        name: 'Cellular 4G/LTE',
        badge: 'BASEBAND',
        badgeColor: '#E11D48',
        iconComp: Radio,
        accent: '#F43F5E',
        desc: 'ModemManager integration via libmm, Sierra Wireless baseband control, APN profiling, and AT commands.'
      },
      {
        id: 'bluetooth',
        name: 'Bluetooth & BlueZ',
        badge: 'HCI / BLE',
        badgeColor: '#4F46E5',
        iconComp: Bluetooth,
        accent: '#818CF8',
        desc: 'BlueZ D-Bus agent, BLE peripheral advertising, HCI command packets, and RFCOMM serial comms.'
      },
      {
        id: 'dhcp',
        name: 'KEA-DHCP',
        badge: 'DYNAMIC IP',
        badgeColor: '#059669',
        iconComp: Network,
        accent: '#10B981',
        desc: 'Dynamic lease allocation for AP clients, iptables NAT packet forwarding, and subnet isolation.'
      },
      {
        id: 'libnm',
        name: 'libnm / NM',
        badge: 'CLIENT LIB',
        badgeColor: '#6366F1',
        iconComp: Boxes,
        accent: '#818CF8',
        desc: 'C/C++ client integration with NetworkManager via libnm, dynamic profile activation, and carrier state.'
      }
    ]
  },
  {
    id: 'infra',
    title: 'INFRA & TOOLS',
    subtitle: '4 skills — Containers, Queues & Quality',
    breadcrumb: 'Infra & Tools — Shipping, message brokers & memory safety',
    tools: [
      {
        id: 'docker',
        name: 'Docker',
        badge: 'CONTAINER',
        badgeColor: '#0284C7',
        iconComp: DockerIcon,
        accent: '#2496ED',
        desc: 'Containerized network daemon modules, lightweight multi-stage Dockerfiles, and runtime isolation.'
      },
      {
        id: 'rabbitmq',
        name: 'RabbitMQ',
        badge: 'AMQP BROKER',
        badgeColor: '#0EA5E9',
        iconComp: RabbitMQIcon,
        accent: '#FF6600',
        desc: 'Asynchronous event bus connecting daemons, telemetry loggers, and hardware drivers with pub/sub.'
      },
      {
        id: 'valgrind',
        name: 'Valgrind',
        badge: 'ZERO LEAKS',
        badgeColor: '#DB2777',
        iconComp: ShieldCheck,
        accent: '#EC4899',
        desc: 'Strict heap allocation tracking, memory leak detection with Memcheck, and concurrency profiling.'
      },
      {
        id: 'git',
        name: 'Git & DevOps',
        badge: 'CI / CD',
        badgeColor: '#EA580C',
        iconComp: GitBranch,
        accent: '#F05032',
        desc: 'Branching strategy, automated build triggers, PR code reviews, and Git submodules for protocol libs.'
      }
    ]
  }
];

export default function ToolsAndAI() {
  const [sectionHeader, setSectionHeader] = useState({
    label: 'TECHNICAL STACK',
    title: 'My Skill Universe',
    highlightText: 'Universe',
  });

  const [categories, setCategories] = useState(SKILL_CATEGORIES);

  useEffect(() => {
    fetchGlobal('skill-universe').then((data) => {
      if (data) {
        setSectionHeader((prev) => ({
          label: data.label || prev.label,
          title: data.title || prev.title,
          highlightText: data.highlightText !== undefined ? data.highlightText : prev.highlightText,
        }));
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          const mapped = data.categories.map((cat, idx) => ({
            ...cat,
            id: cat.slug || cat.id || `cat-${idx}`,
            tools: (cat.tools || []).map((t, tIdx) => ({
              ...t,
              id: t.id || `tool-${tIdx}`,
              iconComp: LucideIcons[t.icon] || LucideIcons.Code,
            })),
          }));
          setCategories(mapped);
          setActiveCategoryId(mapped[0].id);
        }
      }
    });
  }, []);
  const [activeCategoryId, setActiveCategoryId] = useState('languages');

  const activeCategory =
    categories.find((c) => c.id === activeCategoryId) || categories[0];

  return (
    <section
      className="section"
      id="tools"
      style={{
        background: 'var(--bg-primary)',
        position: 'relative',
        paddingTop: '80px',
        paddingBottom: '90px'
      }}
    >
      <div className="container" style={{ width: '100%', boxSizing: 'border-box' }}>
        
        {/* Outer Framer Card Envelope matching the reference screenshot */}
        <div className="skill-universe-card">
          
          {/* Header Bar */}
          <div className="skill-universe-header">
            <div className="skill-universe-label-row">
              <span className="skill-universe-dash" />
              <span className="skill-universe-genre-tag">{sectionHeader.label}</span>
            </div>
            <h2 className="skill-universe-title">
              <HighlightTitle text={sectionHeader.title} highlight={sectionHeader.highlightText} />
            </h2>
          </div>

          {/* Two-Column Split Layout */}
          <div className="skill-universe-grid">
            
            {/* -------------------------------------------------------------
                LEFT SIDE: VERTICAL CATEGORY SELECTORS (Exact match to image)
                ------------------------------------------------------------- */}
            <div className="skill-categories-col">
              {categories.map((cat) => {
                const isActive = activeCategoryId === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`skill-category-btn ${isActive ? 'active' : ''}`}
                  >
                    {/* Active Left Vertical Accent Line */}
                    {isActive && <span className="cat-active-line" />}

                    <div className="cat-btn-content">
                      <span className="cat-btn-title">{cat.title}</span>
                      <span className="cat-btn-subtitle">{cat.subtitle}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* -------------------------------------------------------------
                RIGHT SIDE: SKILLS PANEL FOR THE SELECTED CATEGORY
                ------------------------------------------------------------- */}
            <div className="skill-details-col">
              {/* Category Breadcrumb & Guidance Note */}
              <div className="skill-details-topbar">
                <span className="skill-details-breadcrumb">
                  {activeCategory.breadcrumb}
                </span>
              </div>

              {/* Skill Cards Row / Grid with AnimatePresence */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="skill-cards-grid"
                >
                  {activeCategory.tools.map((tool) => {
                    const IconComponent = tool.iconComp;

                    return (
                      <div
                        key={tool.id}
                        className="skill-card-item"
                        style={{ '--skill-accent': tool.accent }}
                      >
                        {/* Corner brackets on hover matching Core Competencies */}
                        <span className="card-bracket card-bracket-tl" />
                        <span className="card-bracket card-bracket-tr" />
                        <span className="card-bracket card-bracket-bl" />
                        <span className="card-bracket card-bracket-br" />

                        {/* Icon Slot Badge */}
                        <div
                          className="skill-card-icon-slot"
                          style={{
                            background: `radial-gradient(circle at center, ${tool.accent}24 0%, rgba(20,20,20,0.8) 80%)`,
                            borderColor: `${tool.accent}45`
                          }}
                        >
                          <IconComponent size={26} color={tool.accent} />
                        </div>

                        {/* Title and Badge Row */}
                        <div className="skill-card-name-row">
                          <span className="skill-card-name">{tool.name}</span>
                        </div>

                        {/* Tool Description */}
                        <p className="skill-card-desc">{tool.desc}</p>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>

      {/* Embedded Component CSS */}
      <style>{`
        .skill-universe-card {
          background: transparent;
          border: none;
          border-radius: 0;
          padding: 0;
          box-shadow: none;
          position: relative;
          width: 100%;
          box-sizing: border-box;
        }

        /* Top Header */
        .skill-universe-header {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 44px;
        }

        .skill-universe-label-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .skill-universe-dash {
          width: 24px;
          height: 3px;
          background: #0EA5E9;
          border-radius: 2px;
        }

        .skill-universe-genre-tag {
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #0EA5E9;
          text-transform: uppercase;
        }

        .skill-universe-title {
          font-family: var(--font-display);
          font-size: clamp(38px, 4.8vw, 56px);
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0;
          text-transform: uppercase;
          line-height: 1.15;
        }

        /* 2-Column Split Grid */
        .skill-universe-grid {
          display: grid;
          grid-template-columns: minmax(320px, 390px) 1fr;
          gap: 40px;
          align-items: flex-start;
          width: 100%;
          box-sizing: border-box;
        }

        /* Left Side: Category Buttons */
        .skill-categories-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .skill-category-btn {
          width: 100%;
          background: #141414;
          border: 1px solid #222222;
          border-radius: 14px;
          padding: 22px 26px;
          display: flex;
          align-items: center;
          position: relative;
          text-align: left;
          cursor: pointer;
          transition: all 0.22s ease;
          overflow: hidden;
        }

        .skill-category-btn:hover {
          background: #1B1B1B;
          border-color: #333333;
        }

        .skill-category-btn.active {
          background: #222222;
          border-color: #383838;
          box-shadow: 0 4px 22px rgba(0, 0, 0, 0.45);
        }

        .cat-active-line {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 5px;
          background: #0EA5E9;
          box-shadow: 0 0 12px rgba(14, 165, 233, 0.7);
        }

        .cat-btn-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
        }

        .cat-btn-title {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 700;
          color: #EDEDEA;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .skill-category-btn.active .cat-btn-title {
          color: #FFFFFF;
        }

        .cat-btn-subtitle {
          font-family: var(--font-sans);
          font-size: 13.5px;
          color: #8C8C87;
          line-height: 1.45;
        }

        .skill-category-btn.active .cat-btn-subtitle {
          color: #B5B5AF;
        }

        /* Right Side: Skill Cards */
        .skill-details-col {
          display: flex;
          flex-direction: column;
          gap: 22px;
          width: 100%;
          min-width: 0;
        }

        .skill-details-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding-bottom: 8px;
        }

        .skill-details-breadcrumb {
          font-family: var(--font-sans);
          font-size: 16px;
          font-weight: 600;
          color: #EDEDEA;
        }

        .skill-details-hint {
          font-family: var(--font-sans);
          font-size: 13px;
          color: #8C8C87;
        }

        /* Skills Cards Grid */
        .skill-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 18px;
          width: 100%;
          box-sizing: border-box;
        }

        /* Individual Skill Card */
        .skill-card-item {
          background: #141414;
          border: 1px solid #242424;
          border-radius: 14px;
          padding: 26px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
          position: relative;
        }

        .skill-card-item:hover {
          transform: translateY(-4px);
          background: #1A1A1A;
          border-color: #333333;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
        }

        /* Card outer corner brackets on hover (matching Core Competencies) */
        .card-bracket {
          position: absolute;
          width: 14px;
          height: 14px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
          z-index: 2;
        }

        .card-bracket-tl {
          top: 6px;
          left: 6px;
          border-top: 2px solid #0EA5E9;
          border-left: 2px solid #0EA5E9;
        }

        .card-bracket-tr {
          top: 6px;
          right: 6px;
          border-top: 2px solid #0EA5E9;
          border-right: 2px solid #0EA5E9;
        }

        .card-bracket-bl {
          bottom: 6px;
          left: 6px;
          border-bottom: 2px solid #0EA5E9;
          border-left: 2px solid #0EA5E9;
        }

        .card-bracket-br {
          bottom: 6px;
          right: 6px;
          border-bottom: 2px solid #0EA5E9;
          border-right: 2px solid #0EA5E9;
        }

        .skill-card-item:hover .card-bracket {
          opacity: 1;
          filter: drop-shadow(0 0 4px rgba(14, 165, 233, 0.5));
        }

        /* Icon Slot */
        .skill-card-icon-slot {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          border: 1px solid #2D2D2D;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.22s ease;
        }

        .skill-card-item:hover .skill-card-icon-slot {
          transform: scale(1.08);
        }

        /* Name + Badge */
        .skill-card-name-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skill-card-name {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 700;
          color: #FFFFFF;
        }

        .skill-card-badge {
          font-family: var(--font-mono);
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 3px 8px;
          border-radius: 5px;
          text-transform: uppercase;
          line-height: 1.3;
        }

        /* Description */
        .skill-card-desc {
          font-family: var(--font-sans);
          font-size: 13.5px;
          color: #9E9E98;
          line-height: 1.55;
          margin: 0;
        }

        /* Responsive Breakpoints */
        @media (max-width: 960px) {
          .skill-universe-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 600px) {
          .skill-cards-grid {
            grid-template-columns: 1fr;
          }

          .skill-universe-title {
            font-size: 30px;
          }
        }
      `}</style>
    </section>
  );
}
