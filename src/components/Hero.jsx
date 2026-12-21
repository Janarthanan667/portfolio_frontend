import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Eye } from 'lucide-react';
import { fetchGlobal, resolveMediaUrl } from '../lib/cms';
import GridDistortion from './GridDistortion';

function AnimatedCounter({ value, decimals = 0, duration = 1.8 }) {
  const [displayValue, setDisplayValue] = useState(decimals > 0 ? (0).toFixed(decimals) : "0");

  useEffect(() => {
    let startTime = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // Premium cubic ease-out for a smooth deceleration into the final value
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = easeOut * value;

      setDisplayValue(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(decimals > 0 ? value.toFixed(decimals) : value.toString());
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [value, decimals, duration]);

  return <span>{displayValue}</span>;
}

export default function Hero() {
  const [heroData, setHeroData] = useState({
    roleLabel: 'Software Engineer',
    headlineLine1: 'I build',
    headlineLine2: 'systems that',
    rotatingWords: [
      { text: "C++ Systems", color: "#3e3befff" },
      { text: "Linux Apps", color: "#FBBF24" },
      { text: "Wi-Fi & AP", color: "#22C55E" },
      { text: "Cellular", color: "#0EA5E9" },
      { text: "Bluetooth", color: "#A855F7" }
    ],
    bio: "Software Engineer with 1.8 years of experience in C++ software development, Linux-based application development, networking, and system integration. Experienced in developing and debugging software modules for Wi-Fi, Bluetooth, and Cellular connectivity with strong understanding of OOP, data structures, IPC, multithreading, and networking concepts.",
    resumeLabel: 'Get Resume',
    resumeUrl: '/assets/Sharmile_S_Resume.pdf',
    profileImageUrl: '/assets/images/sharmile_profile.png',
    stats: [
      { value: 1.8, decimals: 1, suffix: '+', label: 'YEARS EXP' },
      { value: 4, decimals: 0, suffix: '+', label: 'WIRELESS TECHS' },
      { value: 8.3, decimals: 1, suffix: '', label: 'B.E. CGPA' },
    ],
  });
  const words = heroData.rotatingWords;
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    fetchGlobal('hero').then((data) => {
      if (data?.roleLabel) {
        setHeroData((prev) => ({
          ...prev,
          ...data,
          rotatingWords: data.rotatingWords?.length ? data.rotatingWords : prev.rotatingWords,
          stats: data.stats?.length ? data.stats : prev.stats,
          resumeUrl: resolveMediaUrl(data.resumeFile?.url) || data.resumeUrl || prev.resumeUrl,
          profileImageUrl: resolveMediaUrl(data.profileImage?.url) || data.profileImageUrl || prev.profileImageUrl,
        }));
      }
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <section
      id="top"
      style={{
        width: '100%',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-primary)',
        position: 'relative'
      }}
    >
      <div
        className="hero-grid-layout"
        style={{
          display: 'grid',
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          position: 'relative'
        }}
      >
        {/* Left Column: Intro & Headline */}
        <div
          style={{
            padding: '64px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '24px',
            position: 'relative',
            zIndex: 2
          }}
        >
          {/* Label with smooth upward reveal */}
          <div style={{ overflow: 'hidden' }}>
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--text-muted)',
                fontWeight: 400
              }}
            >
              {heroData.roleLabel}
            </motion.div>
          </div>

          {/* Large Headline with Masked Line Reveal */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(44px, 5.2vw, 68px)',
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--text-heading)',
              margin: 0
            }}
          >
            {/* Line 1: I build */}
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              >
                {heroData.headlineLine1}
              </motion.span>
            </span>

            {/* Line 2: systems that */}
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'inline-block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              >
                {heroData.headlineLine2}
              </motion.span>
            </span>

            {/* Line 3: Dynamic rotating reveal from the LEFT side with unique color per word */}
            <span
              style={{
                display: 'block',
                overflow: 'hidden',
                height: '1.2em',
                fontWeight: 500,
                position: 'relative',
                whiteSpace: 'nowrap'
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIdx}
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{ x: '0%', opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    display: 'inline-block',
                    color: words[wordIdx].color
                  }}
                >
                  {words[wordIdx].text}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Narrative Bio with SLOW Word-By-Word Reveal */}
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.65,
              color: 'var(--text-muted)',
              maxWidth: '460px',
              fontWeight: 400,
              margin: 0
            }}
          >
            {heroData.bio
              .split(" ")
              .map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.35 + i * 0.095,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  style={{ display: 'inline-block', marginRight: '0.28em' }}
                >
                  {word}
                </motion.span>
              ))}
          </p>

          {/* View & Download Resume Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ paddingTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}
          >
            <a
              href={heroData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                background: 'transparent',
                color: 'var(--text-heading)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '4px',
                fontSize: '20px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-secondary)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              View Resume <Eye size={16} />
            </a>

            <a
              href={heroData.resumeUrl}
              download="Sharmile_S_Resume.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                background: 'var(--text-heading)',
                color: 'var(--bg-primary)',
                borderRadius: '4px',
                fontSize: '20px',
                fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              {heroData.resumeLabel || 'Download Resume'} <Download size={16} />
            </a>
          </motion.div>
        </div>

        {/* Center Column: Portrait Photo */}
        <div
          className="hero-image-col"
          style={{
            borderLeft: '1px solid var(--border-subtle)',
            borderRight: '1px solid var(--border-subtle)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'stretch',
            background: 'var(--bg-secondary)',
            width: '100%'
          }}
        >
          <div className="hero-portrait-img" style={{ width: '100%', height: '100%', minHeight: '520px', position: 'relative' }}>
            <GridDistortion
              imageSrc={heroData.profileImageUrl}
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

          {/* Bottom subtle dark gradient to blend into page theme */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '100px',
              background: 'linear-gradient(to top, rgba(13, 13, 13, 0.75) 0%, transparent 100%)',
              pointerEvents: 'none'
            }}
          />
        </div>

        {/* Right Column: Stacked 3 Stats Boxes */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'var(--bg-primary)'
          }}
        >
          {heroData.stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '36px 20px',
                borderBottom: idx < heroData.stats.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(44px, 4.5vw, 62px)',
                  fontWeight: 700,
                  color: 'var(--text-heading)',
                  lineHeight: 1
                }}
              >
                <AnimatedCounter value={Number(stat.value)} decimals={stat.decimals || 0} duration={1.8} />
                {stat.suffix ? <span style={{ color: '#0EA5E9', fontWeight: 500 }}>{stat.suffix}</span> : null}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginTop: '10px',
                  fontWeight: 600
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
