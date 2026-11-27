"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import styles from './DeveloperOrbit.module.css';

interface OrbitItem {
  category: string;
  text: string;
  punchline?: string;
}

const ITEMS: OrbitItem[] = [
  {
    category: "DEV JOKE",
    text: "There are 10 types of people:",
    punchline: "Those who get binary, and those who don't."
  },
  {
    category: "CORE TAGLINE",
    text: "Frontend is art,",
    punchline: "Backend is magic."
  },
  {
    category: "DEV JOKE",
    text: "It works on my machine...",
    punchline: "So we're shipping your machine."
  },
  {
    category: "DEV REALITY",
    text: "Weeks of coding can save you",
    punchline: "Hours of planning."
  },
  {
    category: "DEV JOKE",
    text: "Why do programmers love dark mode?",
    punchline: "Because light attracts bugs."
  },
  {
    category: "CORE TAGLINE",
    text: "Turning caffeine & complex specs",
    punchline: "Into scalable microservices."
  },
  {
    category: "DEV JOKE",
    text: "A SQL query walks into a bar...",
    punchline: "Walks up to 2 tables: 'Can I JOIN you?'"
  },
  {
    category: "DEV JOKE",
    text: "!false",
    punchline: "It's funny because it's true."
  },
  {
    category: "CORE TAGLINE",
    text: "First make it work,",
    punchline: "Then make it right, then make it fast."
  },
  {
    category: "DEV JOKE",
    text: "My code doesn't have bugs.",
    punchline: "It develops random surprise features."
  },
  {
    category: "DEV JOKE",
    text: "To understand recursion...",
    punchline: "You must first understand recursion."
  },
  {
    category: "CORE TAGLINE",
    text: "Architecture over abstractions.",
    punchline: "High concurrency by design."
  }
];

export function DeveloperOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => setMounted(true), []);

  const nextItem = useCallback(() => {
    gsap.to('.orbit-thought-box', {
      autoAlpha: 0,
      y: -10,
      scale: 0.95,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setCurrentIndex((prev) => (prev + 1) % ITEMS.length);
        gsap.fromTo('.orbit-thought-box',
          { autoAlpha: 0, y: 10, scale: 0.95 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" }
        );
      }
    });
  }, []);

  // Auto-cycle through jokes & taglines (pauses on hover)
  useEffect(() => {
    if (!mounted || isHovered) return;

    timerRef.current = setInterval(() => {
      nextItem();
    }, 4200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [mounted, isHovered, nextItem]);

  // Subtle interactive 3D perspective tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to('.tilt-target', {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
      transformOrigin: "center center"
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    gsap.to('.tilt-target', {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: "power2.out"
    });
  };

  if (!mounted) return <div className={styles.placeholder} />;

  const current = ITEMS[currentIndex];

  return (
    <div 
      className={styles.container} 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={nextItem}
      role="button"
      tabIndex={0}
      title="Click for next developer joke / tagline"
      aria-label="Developer jokes and taglines kinetic orbit"
    >
      <div className={`tilt-target ${styles.tiltWrapper}`}>
        
        {/* Architectural Kinetic Rings & Circular Typographic Path */}
        <svg viewBox="0 0 460 460" className={styles.orbitSvg} aria-hidden="true">
          <defs>
            <path
              id="typographicCirclePath"
              d="M 0, 0 m -185, 0 a 185,185 0 1,1 370,0 a 185,185 0 1,1 -370,0"
              fill="none"
            />
            <radialGradient id="softCoreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.16" />
              <stop offset="70%" stopColor="var(--color-accent-dark)" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Master Centered Pivot Group at (230, 230) */}
          <g transform="translate(230, 230)">
            <circle cx="0" cy="0" r="215" fill="none" stroke="rgba(242, 175, 41, 0.12)" strokeWidth="1" />
            <circle cx="0" cy="0" r="160" fill="url(#softCoreGrad)" opacity="0.15" />

            {/* Kinetic Typographic 360° Ring */}
            <g className={styles.kineticTypeRing}>
              <text className={styles.kineticText} textLength="1150" lengthAdjust="spacing">
                <textPath 
                  href="#typographicCirclePath" 
                  startOffset="0%"
                >
                  ✦ BACKEND ARCHITECTURE ✦ AGENTIC AI ✦ DISTRIBUTED SYSTEMS ✦ HIGH CONCURRENCY ✦ SCALABLE APIS ✦ CLEAN CODE 
                </textPath>
              </text>
            </g>

            {/* Concentric Technical Guideline Ring */}
            <g className={styles.innerGeomRing}>
              <circle cx="0" cy="0" r="155" fill="none" stroke="rgba(242, 175, 41, 0.25)" strokeWidth="1" strokeDasharray="3 10" />
              <circle cx="0" cy="0" r="148" fill="none" stroke="rgba(242, 175, 41, 0.14)" strokeWidth="0.75" />
              
              {/* 4 Cardinal Ticks */}
              <line x1="0" y1="-162" x2="0" y2="-148" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="0" y1="148" x2="0" y2="162" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-162" y1="0" x2="-148" y2="0" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="148" y1="0" x2="162" y2="0" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />

              <circle cx="0" cy="-170" r="2" fill="var(--color-accent)" />
              <circle cx="0" cy="170" r="2" fill="var(--color-accent)" />
              <circle cx="-170" cy="0" r="2" fill="var(--color-accent)" />
              <circle cx="170" cy="0" r="2" fill="var(--color-accent)" />
            </g>

            {/* Symmetrical Corner Crosshairs */}
            <path d="M -175 -175 L -185 -175 L -185 -165" stroke="rgba(242, 175, 41, 0.3)" strokeWidth="1" fill="none" />
            <path d="M 175 -175 L 185 -175 L 185 -165" stroke="rgba(242, 175, 41, 0.3)" strokeWidth="1" fill="none" />
            <path d="M -175 175 L -185 175 L -185 165" stroke="rgba(242, 175, 41, 0.3)" strokeWidth="1" fill="none" />
            <path d="M 175 175 L 185 175 L 185 165" stroke="rgba(242, 175, 41, 0.3)" strokeWidth="1" fill="none" />
          </g>
        </svg>

        {/* Center Focus Card */}
        <div 
          className={styles.centerCard}
          data-string="tilt | spotlight"
          data-string-tilt-max="12"
        >
          {/* Top Dynamic Category Badge */}
          <div className={styles.centerBadge}>
            <span className={styles.badgeLine} />
            <span className={styles.badgeText}>{current.category}</span>
            <span className={styles.badgeLine} />
          </div>

          {/* Middle Joke & Tagline Display */}
          <div className={`orbit-thought-box ${styles.thoughtBox}`}>
            <p className={styles.thoughtText}>{current.text}</p>
            {current.punchline && (
              <p className={styles.punchlineText}>{current.punchline}</p>
            )}
          </div>

          {/* Bottom Interactive Tap Indicator */}
          <div className={styles.centerFooter}>
            <span className={styles.footerMarker}>✦</span>
            <span className={styles.footerText}>TAP FOR NEXT</span>
            <span className={styles.footerMarker}>✦</span>
          </div>
        </div>

      </div>
    </div>
  );
}
