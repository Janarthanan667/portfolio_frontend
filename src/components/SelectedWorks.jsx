import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, Layers, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { fetchCollection, fetchGlobal, resolveMediaUrl } from '../lib/cms';
import HighlightTitle from './HighlightTitle';

const projectsData = {
  wifi_access_point: {
    id: "wifi_access_point",
    title: "Wi-Fi Access Point Triggering & Dual-Band Logic",
    client: "Natrinai Technologies Pvt. Ltd.",
    companyTag: "Wi-Fi / AP",
    categoryTag: "C++ • hostapd • KEA-DHCP",
    duration: "Feb 2025 – Present",
    award: "Zero Latency Setup",
    category: "wifi",
    excerpt: "Designed and implemented Wi-Fi access point triggering logic in C++, improving connectivity reliability and reducing connection setup delays across dual-band configurations.",
    metricHighlight: "Eliminated AP triggering race conditions & improved reconnect reliability",
    overview: "Designed and implemented an embedded Wi-Fi access point triggering subsystem in C++. Configured hostapd and KEA-DHCP to manage secure WPA2/WPA3 access points, and integrated libnm/libmm for client dual-band management.",
    problem: "Concurrent multi-radio operations in embedded Linux caused race conditions and significant connection setup delays during client-to-AP role transitions. The access point required deterministic triggering logic, isolated radio channel management, and instant DHCP lease resolution.",
    approach: "1. Designed deterministic state machine in C++ for access point triggering and client handoff.<br>2. Configured hostapd for secure WPA2/WPA3 AP provisioning and KEA-DHCP for sub-second IP leasing.<br>3. Handled dual-band 2.4GHz & 5GHz switching with native libnm and libmm API calls.<br>4. Integrated Marvell and Sierra Wireless hardware drivers directly with Linux network stack.",
    stats: [
      { val: "Dual-Band", desc: "2.4GHz & 5GHz concurrent radio management" },
      { val: "KEA-DHCP", desc: "Fast lease resolution with hostapd integration" },
      { val: "libnm & libmm", desc: "Direct C++ network control integration" }
    ],
    impact: "Dramatically reduced connection setup latency, delivered stable dual-band client-AP switching, and eliminated AP startup crashes.",
    ribbon: {
      bg: 'linear-gradient(90deg, #FAD674 0%, #FEE59A 50%, #FAD674 100%)',
      border: '1.5px solid rgba(185, 130, 15, 0.45)',
      textColor: '#3D2802',
      glyphColor: '#7A5205',
      track1: ['Wi-Fi & AP', 'hostapd', 'Dual-Band 5GHz', 'C++ Engine', 'Zero Latency', 'KEA-DHCP'],
      track2: ['Access Point', '802.11ax', 'WPA3 Secure', 'Linux Driver', 'Radio Management', 'Sub-Second Lease']
    }
  },
  cellular_baseband: {
    id: "cellular_baseband",
    title: "Cellular Protocol Handling & Baseband Operations",
    client: "Natrinai Technologies Pvt. Ltd.",
    companyTag: "Cellular LTE",
    categoryTag: "C++ • ModemManager • libmm",
    duration: "Feb 2025 – Present",
    award: "High-Throughput Baseband",
    category: "cellular",
    excerpt: "Developed protocol-handling modules to enhance cellular connectivity and integrated baseband operations for improved system performance and automatic carrier failover.",
    metricHighlight: "Seamless cellular failover & baseband command handling",
    overview: "Engineered cellular modem management, AT command orchestration, and network interface activation using ModemManager and libmm in modern C++.",
    problem: "Cellular modems experienced frequent connection drops during cell tower handovers and high-throughput traffic bursts. Baseband operations lacked efficient asynchronous command queues, causing thread blocking.",
    approach: "1. Built asynchronous protocol-handling modules interfacing directly with ModemManager and libmm.<br>2. Integrated Sierra Wireless baseband operations with optimized AT command parsing.<br>3. Implemented automated APN provisioning, signal quality polling, and data session recovery.<br>4. Handled multi-SIM / carrier routing rules seamlessly.",
    stats: [
      { val: "ModemManager", desc: "Direct libmm D-Bus interface integration" },
      { val: "4G / LTE", desc: "Cellular modem lifecycle management" },
      { val: "Zero-Drop", desc: "Automated session recovery & failover" }
    ],
    impact: "Delivered highly reliable cellular connectivity across mission-critical devices with automated reconnection and optimized baseband throughput.",
    ribbon: {
      bg: 'linear-gradient(90deg, #A7F3B5 0%, #C4FACF 50%, #A7F3B5 100%)',
      border: '1.5px solid rgba(22, 145, 55, 0.45)',
      textColor: '#0A3E15',
      glyphColor: '#156828',
      track1: ['Cellular LTE', 'ModemManager', 'Baseband Ops', 'libmm C++', 'Zero-Drop', '4G Carrier'],
      track2: ['Telecom Baseband', 'High-Throughput', 'Sierra Wireless', 'SIM Failover', 'Protocol Stack', 'Network Daemon']
    }
  },
  bluetooth_dbus: {
    id: "bluetooth_dbus",
    title: "Bluetooth Pairing & D-Bus Communication Daemon",
    client: "Natrinai Technologies Pvt. Ltd.",
    companyTag: "Bluetooth DBus",
    categoryTag: "C++ • DBus • HCI • BlueZ",
    duration: "Feb 2025 – Present",
    award: "Multi-Peripheral Discovery",
    category: "system",
    excerpt: "Developed Bluetooth pairing and communication modules using DBus, enabling reliable device discovery and high-speed data transfer across multiple peripherals.",
    metricHighlight: "Low-latency multi-device discovery & D-Bus IPC",
    overview: "Architected a C++ Bluetooth service utilizing Host Controller Interface (HCI) and system D-Bus to manage pairing, authentication, and structured data exchange.",
    problem: "Peripherals encountered dropped pairing requests and discovery timeouts when communicating concurrently across crowded RF spectrums.",
    approach: "1. Built C++ Bluetooth communication daemons leveraging Linux BlueZ over D-Bus.<br>2. Implemented custom HCI commands for discovery and pairing handshakes.<br>3. Designed thread-safe D-Bus IPC methods, signals, and properties.<br>4. Structured packet serialization using JSON-based formats for peripheral APIs.",
    stats: [
      { val: "HCI / BlueZ", desc: "Direct hardware controller abstraction" },
      { val: "D-Bus IPC", desc: "Asynchronous system bus integration" },
      { val: "Multi-Device", desc: "Simultaneous peripheral pairing" }
    ],
    impact: "Achieved seamless peripheral discovery and resilient data streaming across Bluetooth Low Energy and Classic devices.",
    ribbon: {
      bg: 'linear-gradient(90deg, #BFDBFE 0%, #DBEAFE 50%, #BFDBFE 100%)',
      border: '1.5px solid rgba(59, 130, 246, 0.45)',
      textColor: '#1E3A8A',
      glyphColor: '#2563EB',
      track1: ['Bluetooth DBus', 'BlueZ Daemon', 'HCI Layer', 'C++ IPC', 'Multi-Device', 'RF Discovery'],
      track2: ['Pairing Handshake', 'Low Latency', 'Thread-Safe', 'System Bus', 'BLE Peripheral', 'JSON Protocol']
    }
  },
  rabbitmq_docker_framework: {
    id: "rabbitmq_docker_framework",
    title: "Asynchronous IPC & Containerized Microservices",
    client: "Natrinai Technologies Pvt. Ltd.",
    companyTag: "RabbitMQ IPC",
    categoryTag: "RabbitMQ • Docker • Valgrind • Git",
    duration: "Feb 2025 – Present",
    award: "Modular Microservice Deployment",
    category: "system",
    excerpt: "Integrated RabbitMQ-based messaging framework and Docker containers for asynchronous communication between network services, monitored with Valgrind.",
    metricHighlight: "Decoupled IPC architecture with zero memory leaks",
    overview: "Developed an asynchronous messaging bus connecting network daemons, telemetry loggers, and hardware drivers with Docker containerization.",
    problem: "Synchronous inter-process communication caused cascading delays when one network daemon blocked on I/O. Services needed decoupled event publishing.",
    approach: "1. Integrated RabbitMQ AMQP message broker for publish/subscribe event routing across daemons.<br>2. Containerized individual networking modules in lightweight Docker environments.<br>3. Performed strict memory leak and concurrency profiling using Valgrind.<br>4. Maintained CI/CD version control workflows using Git and Azure DevOps.",
    stats: [
      { val: "RabbitMQ", desc: "Asynchronous pub/sub message queues" },
      { val: "Docker", desc: "Isolated, portable container deployment" },
      { val: "Valgrind Clean", desc: "Zero memory leaks & thread safety" }
    ],
    impact: "Provided a scalable, modular architecture that allows independent updates to network services without downtime.",
    ribbon: {
      bg: 'linear-gradient(90deg, #FED7AA 0%, #FFEDD5 50%, #FED7AA 100%)',
      border: '1.5px solid rgba(234, 88, 12, 0.45)',
      textColor: '#431407',
      glyphColor: '#C2410C',
      track1: ['RabbitMQ IPC', 'Docker Containers', 'Valgrind Clean', 'Microservices', 'AMQP Broker', 'Zero Leaks'],
      track2: ['Asynchronous Queues', 'Decoupled Events', 'Linux Daemons', 'Git CI/CD', 'High Concurrency', 'Event Routing']
    }
  }
};

export default function SelectedWorks({ onSelectProject }) {
  const [projects, setProjects] = useState(() => Object.values(projectsData));
  const [sectionTitle, setSectionTitle] = useState('Featured Works');
  const [highlightText, setHighlightText] = useState('Works');

  useEffect(() => {
    const mapProject = (p) => ({
      ...p,
      id: p.slug || p.id,
      previewImageUrl: resolveMediaUrl(p.previewImage?.url) || p.previewImageUrl || null,
      ribbon: p.ribbon
        ? {
            ...p.ribbon,
            track1: (p.ribbon.track1 || []).map((t) => (typeof t === 'string' ? t : t.text)),
            track2: (p.ribbon.track2 || []).map((t) => (typeof t === 'string' ? t : t.text)),
          }
        : undefined,
    });

    fetchGlobal('featured-works').then((data) => {
      if (data?.title) setSectionTitle(data.title);
      if (data?.highlightText !== undefined) setHighlightText(data.highlightText);
      if (Array.isArray(data?.projects) && data.projects.length > 0 && typeof data.projects[0] === 'object') {
        setProjects(data.projects.map(mapProject));
        return;
      }
      fetchCollection('projects').then((docs) => {
        if (docs?.length) {
          setProjects(docs.map(mapProject));
        }
      });
    });
  }, []);
  const [activeCardIndex, setActiveCardIndex] = React.useState(0);
  const cardRefs = React.useRef([]);

  React.useEffect(() => {
    const handleScroll = () => {
      let current = 0;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const stickyTop = 100 + idx * 24;
        // When a card reaches near its sticky position, it becomes the active card
        if (rect.top <= stickyTop + 80) {
          current = idx;
        }
      });
      setActiveCardIndex(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projects.length]);

  return (
    <section
      className="section"
      id="works"
      style={{
        paddingTop: '80px',
        paddingBottom: '80px',
        position: 'relative',
        background: 'var(--bg-primary)'
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* =========================================================================
            SECTION HEADER (Exact Framer Centered Header)
            ========================================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '8px', marginBottom: '48px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '48px',
              fontWeight: 400,
              lineHeight: 1.15,
              color: 'var(--text-heading)',
              letterSpacing: '-0.02em'
            }}
          >
            <HighlightTitle text={sectionTitle} highlight={highlightText} />
          </h2>
        </div>

        {/* =========================================================================
            STACKING CARD MODEL (Cards stack one upon another while scrolling)
            ========================================================================= */}
        <div
          className="stacking-cards-container"
          style={{
            position: 'relative',
            maxWidth: '1200px',
            width: '100%',
            margin: '0 auto',
            paddingBottom: '10vh'
          }}
        >
          {projects.map((p, index) => {
            // Staggered top offset so cards layer progressively into a physical deck
            const stickyTop = 100 + index * 24;

            return (
              <div
                key={p.id}
                ref={(el) => (cardRefs.current[index] = el)}
                style={{
                  position: 'sticky',
                  top: `${stickyTop}px`,
                  zIndex: index + 2,
                  marginBottom: '0vh',
                  width: '100%'
                }}
                className="stack-card-slot"
              >
                {/* Background running ribbons - strictly a SINGLE set of running ribbons behind the cards that transitions color with scroll */}
                {index === 0 && (
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '100vw',
                      height: '440px',
                      overflow: 'hidden',
                      pointerEvents: 'none',
                      zIndex: 0
                    }}
                  >
                    {/* Ribbon Stripe 1: Tilted -8deg (Crossing Left-to-Right) */}
                    <div
                      className="ribbon-stripe ribbon-stripe-1"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%) rotate(-8deg)',
                        width: '110vw',
                        height: '66px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden'
                      }}
                    >
                      {projects.map((proj, pIdx) => (
                        <div
                          key={`stripe1-${proj.id}`}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: proj.ribbon.bg,
                            borderTop: proj.ribbon.border,
                            borderBottom: proj.ribbon.border,
                            display: 'flex',
                            alignItems: 'center',
                            opacity: activeCardIndex === pIdx ? 1 : 0,
                            transition: 'opacity 0.6s ease-in-out',
                            pointerEvents: 'none'
                          }}
                        >
                          <div
                            className="ribbon-track ribbon-scroll-left"
                            style={{ animationDuration: `${proj.ribbon?.speed || 6}s` }}
                          >
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '32px',
                                paddingRight: '32px',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '28px',
                                fontWeight: 700,
                                color: proj.ribbon.textColor,
                                letterSpacing: '-0.02em'
                              }}
                            >
                              {proj.ribbon.track1.map((item, itemIdx) => (
                                <React.Fragment key={itemIdx}>
                                  <span>{item}</span>
                                  <span style={{ fontSize: '18px', color: proj.ribbon.glyphColor, opacity: 0.9 }}>❖</span>
                                </React.Fragment>
                              ))}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Ribbon Stripe 2: Tilted +8deg (Crossing Right-to-Left) */}
                    <div
                      className="ribbon-stripe ribbon-stripe-2"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%) rotate(8deg)',
                        width: '110vw',
                        height: '66px',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden'
                      }}
                    >
                      {projects.map((proj, pIdx) => (
                        <div
                          key={`stripe2-${proj.id}`}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: proj.ribbon.bg,
                            borderTop: proj.ribbon.border,
                            borderBottom: proj.ribbon.border,
                            display: 'flex',
                            alignItems: 'center',
                            opacity: activeCardIndex === pIdx ? 1 : 0,
                            transition: 'opacity 0.6s ease-in-out',
                            pointerEvents: 'none'
                          }}
                        >
                          <div
                            className="ribbon-track ribbon-scroll-right"
                            style={{ animationDuration: `${proj.ribbon?.speed || 6}s` }}
                          >
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '32px',
                                paddingRight: '32px',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '28px',
                                fontWeight: 700,
                                color: proj.ribbon.textColor,
                                letterSpacing: '-0.02em'
                              }}
                            >
                              {proj.ribbon.track2.map((item, itemIdx) => (
                                <React.Fragment key={itemIdx}>
                                  <span>{item}</span>
                                  <span style={{ fontSize: '18px', color: proj.ribbon.glyphColor, opacity: 0.9 }}>❖</span>
                                </React.Fragment>
                              ))}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <article
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '16px',
                    overflow: 'hidden', 
                    display: 'grid',
                    gridTemplateColumns: '1.05fr 1fr',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    position: 'relative',
                    zIndex: 2
                  }}
                  className="framer-stack-card"
                >
                  {/* -------------------------------------------------------------
                      LEFT COLUMN: DUAL OVERLAPPING UI MOCKUP PREVIEW (Exact match to screenshot)
                      ------------------------------------------------------------- */}
                  <div
                    onClick={() => onSelectProject(p)}
                    style={{
                      background: 'var(--bg-secondary)',
                      borderRight: '1px solid var(--border-subtle)',
                      padding: p.previewImageUrl ? '0' : '36px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      minHeight: '400px'
                    }}
                  >
                    {p.previewImageUrl ? (
                      <img
                        src={p.previewImageUrl}
                        alt={p.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block'
                        }}
                      />
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}>
                        <ImageIcon size={36} />
                        <span style={{ fontSize: '13px', fontFamily: 'var(--font-mono)' }}>Upload Preview Image in CMS</span>
                      </div>
                    )}
                  </div>

                  {/* -------------------------------------------------------------
                      RIGHT COLUMN: CONTENT & CIRCULAR ACTION BUTTON (Exact match to screenshot)
                      ------------------------------------------------------------- */}
                  <div
                    style={{
                      padding: '48px 44px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    {/* Title */}
                    <h3
                      onClick={() => onSelectProject(p)}
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(26px, 2.5vw, 34px)',
                        fontWeight: 400,
                        lineHeight: 1.25,
                        color: 'var(--text-heading)',
                        marginBottom: '18px',
                        cursor: 'pointer',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {p.title}
                    </h3>

                    {/* Excerpt */}
                    <p
                      style={{
                        fontSize: '20px',
                        color: 'var(--text-muted)',
                        lineHeight: 1.65,
                        marginBottom: '28px',
                        maxWidth: '460px'
                      }}
                    >
                      {p.excerpt}
                    </p>

                    {/* Tags Pill Row */}
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
                      <span
                        style={{
                          padding: '7px 18px',
                          borderRadius: '999px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-main)',
                          fontSize: '20px',
                          fontWeight: 500
                        }}
                      >
                        {p.categoryTag}
                      </span>
                      <span
                        style={{
                          padding: '7px 18px',
                          borderRadius: '999px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-main)',
                          fontSize: '20px',
                          fontWeight: 500
                        }}
                      >
                        {p.duration}
                      </span>
                    </div>

                    {/* Circular Action Button */}
                    <div>
                      <button
                        onClick={() => onSelectProject(p)}
                        aria-label={`View ${p.title} Case Study`}
                        style={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '50%',
                          border: '1px solid var(--border-subtle)',
                          background: 'var(--bg-secondary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease',
                          color: 'var(--text-heading)',
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'var(--text-heading)';
                          e.currentTarget.style.color = 'var(--bg-primary)';
                          e.currentTarget.style.borderColor = 'var(--text-heading)';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'var(--bg-secondary)';
                          e.currentTarget.style.color = 'var(--text-heading)';
                          e.currentTarget.style.borderColor = 'var(--border-subtle)';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <ArrowUpRight size={22} />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          KEYFRAME STYLES FOR RUNNING RIBBONS & CARD STACK
          ========================================================================= */}
      <style>{`
        @keyframes ribbonScrollLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes ribbonScrollRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .ribbon-track {
          display: flex;
          align-items: center;
          width: max-content;
        }

        .ribbon-scroll-left {
          animation: ribbonScrollLeft 32s linear infinite;
        }

        .ribbon-scroll-right {
          animation: ribbonScrollRight 32s linear infinite;
        }

        .framer-stack-card:hover .mockup-back-card {
          transform: translateY(-6px) rotate(-1deg);
        }

        .framer-stack-card:hover .mockup-front-card {
          transform: translateY(-10px) rotate(1deg);
        }

        @media (max-width: 900px) {
          .framer-stack-card {
            grid-template-columns: 1fr !important;
          }
          .ribbon-stripe {
            height: 48px !important;
          }
          .ribbon-track span {
            font-size: 22px !important;
          }
        }
      `}</style>
    </section>
  );
}
