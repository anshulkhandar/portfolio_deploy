"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Lion.module.css";

const BENTO_CARDS = [
  {
    id: "01 // SOVEREIGN CORE",
    title: "Autonomous Compute",
    desc: "Sub-millisecond edge orchestration engineered for zero-latency luxury digital experiences and real-time telemetry.",
    span: styles.span7,
  },
  {
    id: "02 // KINETIC OPTICS",
    title: "60fps Vector Physics",
    desc: "Hardware-accelerated SVG & WebGL motion pipelines calibrated for silky-smooth tactile responsiveness.",
    span: styles.span5,
  },
  {
    id: "03 // OBSIDIAN VAULT",
    title: "Cryptographic Security",
    desc: "Zero-trust JWT & OAuth2 enclaves protecting mission-critical infrastructure.",
    span: styles.span4,
  },
  {
    id: "04 // NEURAL MESH",
    title: "Predictive Intelligence",
    desc: "Adaptive AI workflows that anticipate user intent and synthesize live data streams.",
    span: styles.span4,
  },
  {
    id: "05 // BESPOKE CRAFT",
    title: "Editorial Precision",
    desc: "Swiss-grid discipline fused with molten-gold luxury typography.",
    span: styles.span4,
  },
  {
    id: "06 // GLOBAL SCALE",
    title: "Multi-Region Edge",
    desc: "Distributed cloud architecture deployed across global edge nodes with 99.99% uptime SLA and instant failover.",
    span: styles.span12 || styles.span8,
  },
];

export default function LionPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [cursorActive, setCursorActive] = useState(false);
  const [lionTilt, setLionTilt] = useState({ rx: 0, ry: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(BENTO_CARDS.length).fill(false));

  // Mouse tracking for custom cursor, grid spotlight, and lion parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (gridRef.current) {
        gridRef.current.style.setProperty("--mx", `${e.clientX}px`);
        gridRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setLionTilt({ rx: -ny * 12, ry: nx * 14 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll-driven lion dispersion
  useEffect(() => {
    const handleScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
      setScrollProgress(p);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Golden particle dispersion canvas synced to scrollProgress
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 600;
    canvas.height = 600;

    const particles = Array.from({ length: 65 }, (_, i) => {
      const angle = (i / 65) * Math.PI * 2;
      return {
        x: 300 + Math.cos(angle) * (40 + (i % 5) * 24),
        y: 300 + Math.sin(angle) * (40 + (i % 5) * 24),
        vx: Math.cos(angle) * (120 + (i % 4) * 55),
        vy: Math.sin(angle) * (120 + (i % 4) * 55),
        size: 1.5 + (i % 3),
      };
    });

    ctx.clearRect(0, 0, 600, 600);
    if (scrollProgress > 0.05) {
      particles.forEach((pt) => {
        const px = pt.x + pt.vx * scrollProgress;
        const py = pt.y + pt.vy * scrollProgress;
        const alpha = Math.max(0, (1 - scrollProgress) * 0.9);
        ctx.fillStyle = `rgba(212, 175, 55, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }, [scrollProgress]);

  // Staggered Bento card reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            BENTO_CARDS.forEach((_, idx) => {
              setTimeout(() => {
                setVisibleCards((prev) => {
                  const next = [...prev];
                  next[idx] = true;
                  return next;
                });
              }, idx * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    const gridEl = document.getElementById("bento-grid");
    if (gridEl) observer.observe(gridEl);
    return () => observer.disconnect();
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(0)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorActive(false);
    e.currentTarget.style.transform = "translateY(0)";
  };

  return (
    <div ref={pageRef} className={styles.page}>
      <div ref={cursorRef} className={`${styles.customCursor} ${cursorActive ? styles.customCursorActive : ""}`} />
      <div className={styles.gridOverlay} />
      <div ref={gridRef} className={styles.gridSpotlight} />

      {/* Floating Glassmorphic Pill Navbar */}
      <div className={styles.navWrapper}>
        <nav className={styles.navbar}>
          <span className={styles.brand}>AURELION</span>
          <ul className={styles.navLinks}>
            <li><a href="#hero" className={styles.navLink} onMouseEnter={() => setCursorActive(true)} onMouseLeave={() => setCursorActive(false)}>Core</a></li>
            <li><a href="#bento-grid" className={styles.navLink} onMouseEnter={() => setCursorActive(true)} onMouseLeave={() => setCursorActive(false)}>Architecture</a></li>
            <li><a href="#bento-grid" className={styles.navLink} onMouseEnter={() => setCursorActive(true)} onMouseLeave={() => setCursorActive(false)}>Systems</a></li>
          </ul>
          <button
            className={styles.ctaBtn}
            onMouseEnter={() => setCursorActive(true)}
            onMouseLeave={() => setCursorActive(false)}
          >
            Initialize
          </button>
        </nav>
      </div>

      {/* Hero Section */}
      <section id="hero" className={styles.hero}>
        <span className={styles.heroTag}>PROTOCOL // SOVEREIGN EDITION</span>
        <h1 className={styles.heroTitle}>APEX ARCHITECTURE</h1>
        <p className={styles.heroSub}>
          Ultra-dark cyber-kinetic engineering where molten gold precision meets autonomous digital craft.
        </p>

        <div
          className={styles.lionStage}
          style={{
            transform: `rotateX(${lionTilt.rx}deg) rotateY(${lionTilt.ry}deg)`,
          }}
        >
          <canvas ref={canvasRef} className={styles.particleCanvas} />
          <svg
            viewBox="0 0 400 400"
            className={styles.lionSvg}
            style={{
              opacity: Math.max(0, 1 - scrollProgress * 1.4),
              transform: `scale(${1 + scrollProgress * 0.35})`,
            }}
          >
            <g stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212, 175, 55, 0.03)" strokeLinejoin="round">
              {/* Outer Geometric Mane */}
              <polygon className={styles.lionFacet} style={{ animationDelay: "0s" }} points="200,24 140,60 200,90" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "0.2s" }} points="200,24 260,60 200,90" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "0.4s" }} points="140,60 75,115 130,145" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "0.6s" }} points="260,60 325,115 270,145" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "0.8s" }} points="75,115 55,195 110,195" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "1.0s" }} points="325,115 345,195 290,195" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "1.2s" }} points="55,195 85,280 130,255" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "1.4s" }} points="345,195 315,280 270,255" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "1.6s" }} points="85,280 145,345 165,295" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "1.8s" }} points="315,280 255,345 235,295" />
              <polygon className={styles.lionFacet} style={{ animationDelay: "2.0s" }} points="145,345 200,376 255,345" />

              {/* Inner Crown & Brow */}
              <polygon points="200,90 140,60 130,145" />
              <polygon points="200,90 260,60 270,145" />
              <polygon points="200,90 130,145 200,155" />
              <polygon points="200,90 270,145 200,155" />

              {/* Cheekbones & Nose Bridge */}
              <polygon points="130,145 110,195 160,185" />
              <polygon points="270,145 290,195 240,185" />
              <polygon points="200,155 160,185 200,235" />
              <polygon points="200,155 240,185 200,235" />

              {/* Muzzle & Jaw */}
              <polygon points="110,195 130,255 170,245" />
              <polygon points="290,195 270,255 230,245" />
              <polygon points="200,235 170,245 200,285" />
              <polygon points="200,235 230,245 200,285" />
              <polygon points="130,255 165,295 200,285" />
              <polygon points="270,255 235,295 200,285" />
              <polygon points="165,295 200,376 235,295" />
            </g>

            {/* Pulsing Electric Amber Eyes */}
            <polygon className={styles.lionEye} points="148,174 176,180 162,188" />
            <polygon className={styles.lionEye} points="252,174 224,180 238,188" />
          </svg>
        </div>
      </section>

      {/* Asymmetrical 6-Card Bento Grid */}
      <section id="bento-grid" className={styles.bentoSection}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>SYSTEMS // BENTO ARCHITECTURE</div>
          <h2 className={styles.sectionTitle}>ENGINEERED FOR DOMINANCE</h2>
        </div>

        <div className={styles.bentoGrid}>
          {BENTO_CARDS.map((card, idx) => (
            <div
              key={card.id}
              className={`${styles.bentoCard} ${card.span} ${visibleCards[idx] ? styles.bentoCardVisible : ""}`}
              onMouseEnter={() => setCursorActive(true)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className={styles.cardIndex}>{card.id}</div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

