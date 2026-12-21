import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { fetchGlobal, resolveMediaUrl } from '../lib/cms';
import HighlightTitle from './HighlightTitle';
import GridDistortion from './GridDistortion';

export default function About() {
  const trackRef = useRef(null);
  const isInView = useInView(trackRef, { once: true, amount: 0.15 });
  const [aboutData, setAboutData] = useState({
    sectionLabel: 'Background',
    sectionTitle: 'Hello! This is Sharmile S.',
    highlightText: 'Sharmile S.',
    profileImageUrl: '/assets/images/sharmile_profile.png',
    experiences: [
      {
        role: "Software Engineer",
        period: "Feb 2025 – Present",
        company: "Natrinai Technologies Pvt. Ltd., Chennai",
        desc: "Designed and implemented Wi-Fi access point triggering logic in C++, improving connectivity reliability and reducing connection setup delays. Developed protocol-handling modules to enhance cellular connectivity and integrated baseband operations for improved system performance. Built Bluetooth pairing and communication modules using DBus, worked with libnm/libmm for network configuration, containerized modules with Docker, and integrated RabbitMQ for asynchronous IPC."
      },
      {
        role: "B.E., Electronics & Communication Engineering",
        period: "2020 – 2024",
        company: "Kingston Engineering College, Vellore",
        desc: "Graduated with 8.3 CGPA. Specialized in embedded communication, signal processing, wireless hardware interfacing, and digital systems architecture."
      },
      {
        role: "Unified Wireless Connectivity Framework",
        period: "Architecture & Implementation",
        company: "Natrinai Technologies Pvt. Ltd.",
        desc: "Designed and developed unified connectivity supporting dual-band Wi-Fi (client + AP), Cellular, and Bluetooth. Built with hostapd, KEA-DHCP, libnm, libmm, ModemManager, DBus, RabbitMQ, and Docker in modern C++."
      }
    ]
  });
  const experiences = aboutData.experiences;

  useEffect(() => {
    fetchGlobal('about').then((data) => {
      if (data?.sectionTitle) {
        setAboutData((prev) => ({
          ...prev,
          ...data,
          experiences: data.experiences?.length ? data.experiences : prev.experiences,
          profileImageUrl: resolveMediaUrl(data.profileImage?.url) || data.profileImageUrl || prev.profileImageUrl,
        }));
      }
    });
  }, []);

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{aboutData.sectionLabel}</span>
          <h2 className="section-title">
            <HighlightTitle text={aboutData.sectionTitle} highlight={aboutData.highlightText} />
          </h2>
        </div>

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 420px) 1fr', gap: '48px', alignItems: 'flex-start' }}>
          {/* Profile Card Column - No Shadow */}
          <motion.div
            className="about-profile-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: '#141414',
              border: '1px solid #222222',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: 'none',
              position: 'sticky',
              top: '100px'
            }}
          >
            <div style={{ width: '100%', aspectRatio: '4/5', overflow: 'hidden' }}>
              <GridDistortion
                imageSrc={aboutData.profileImageUrl}
                grid={15}
                radius={0.18}
                strength={0.15}
                relaxation={0.96}
                mode="hover"
                softness={0}
                chroma={0}
                idle={0.3}
                clickRipple={true}
                intro={true}
              />
            </div>
          </motion.div>

          {/* Timeline Column with Animated Line - No Shadows */}
          <div className="timeline-track-wrap" ref={trackRef}>
            {/* Experiences Cards: Starts directly with Dot 0, then line connects to subsequent dots */}
            {experiences.map((exp, idx) => {
              const pointDelay = idx === 0 ? 0.3 : 0.3 + idx * 1.8;
              const cardDelay = pointDelay + 0.25; // Card shows strictly after point activates
              const lineDelay = pointDelay + 0.7; // Line draws down slowly to next point

              return (
                <div key={idx} className="timeline-item-row">
                  {/* Clean Dot on the Line - First card starts directly with dot */}
                  <motion.div
                    className="timeline-dot-container"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: pointDelay,
                      ease: [0.175, 0.885, 0.32, 1.275]
                    }}
                  >
                    <div className="timeline-core-dot" />
                  </motion.div>

                  {/* Connecting Line Track & Beam to Next Point (STOPS AT LAST POINT) */}
                  {idx < experiences.length - 1 && (
                    <>
                      <div className="timeline-segment-track" />
                      <motion.div
                        className="timeline-segment-beam"
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                        transition={{
                          duration: 1.1,
                          delay: lineDelay,
                          ease: [0.25, 1, 0.5, 1]
                        }}
                      />
                    </>
                  )}

                  {/* Flat Timeline Card - Visible ONLY after line meets point */}
                  <motion.div
                    className="timeline-card"
                    initial={{ opacity: 0, x: 28 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                    transition={{
                      duration: 0.95,
                      delay: cardDelay,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                  >
                    <div className="timeline-card-header">
                      <span className="timeline-role-title">
                        {exp.role}
                      </span>
                      <span className="timeline-period-badge">
                        {exp.period}
                      </span>
                    </div>

                    <div className="timeline-company-title">
                      {exp.company}
                    </div>

                    <p className="timeline-desc-text">
                      {exp.desc}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        /* Timeline Container */
        .timeline-track-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 22px;
          padding-left: 42px;
          width: 100%;
          box-sizing: border-box;
        }


        /* Segment Track & Beam Connecting From Dot to Next Dot (None after last point) */
        .timeline-segment-track,
        .timeline-segment-beam {
          position: absolute;
          left: -31px;
          top: 36px;
          height: calc(100% + 22px);
          width: 2px;
          pointer-events: none;
        }

        .timeline-segment-track {
          background: #262626;
        }

        .timeline-segment-beam {
          transform-origin: top;
          background: #0EA5E9;
          z-index: 1;
        }

        /* Timeline Item Row */
        .timeline-item-row {
          position: relative;
          display: flex;
          align-items: flex-start;
          width: 100%;
          box-sizing: border-box;
        }

        /* Clean Node on the Line */
        .timeline-dot-container {
          position: absolute;
          left: -42px;
          top: 24px;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 2;
        }

        .timeline-core-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #0EA5E9;
          border: none;
          position: relative;
          z-index: 3;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        /* Flat Timeline Card - STRICTLY ZERO SHADOWS */
        .timeline-card {
          width: 100%;
          background: #141414;
          border: 1px solid #222222;
          border-radius: 14px;
          padding: 24px 26px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: none !important;
          transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
        }

        .timeline-item-row:hover .timeline-card {
          background: #181818;
          border-color: #383838;
          transform: translateX(4px);
          box-shadow: none !important;
        }

        .timeline-item-row:hover .timeline-core-dot {
          transform: scale(1.25);
          background: #38BDF8;
        }

        .timeline-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }

        .timeline-role-title {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 700;
          color: #FFFFFF;
        }

        .timeline-period-badge {
          font-family: var(--font-mono);
          font-size: 12px;
          color: #0EA5E9;
          background: rgba(14, 165, 233, 0.1);
          border: 1px solid rgba(14, 165, 233, 0.25);
          padding: 3px 10px;
          border-radius: 999px;
        }

        .timeline-company-title {
          font-size: 14px;
          font-weight: 600;
          color: #EDEDEA;
        }

        .timeline-desc-text {
          font-size: 13.5px;
          color: #A3A39E;
          line-height: 1.6;
          margin: 0;
        }

        /* Profile Card - ZERO SHADOWS */
        .about-profile-card {
          box-shadow: none !important;
        }

        /* Responsive Breakpoints */
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }

          .timeline-track-wrap {
            padding-left: 32px;
          }


          .timeline-dot-container {
            left: -32px;
          }

          .timeline-segment-track,
          .timeline-segment-beam {
            left: -23px;
            top: 34px;
          }
        }
      `}</style>
    </section>
  );
}
