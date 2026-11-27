"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchExperience } from '@/lib/api';
import styles from './Experience.module.css';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ExperienceItem {
  _id?: string;
  company: string;
  position: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  technologies?: string[];
}

const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    _id: 'exp-1',
    company: 'Review For You',
    position: 'Lead Web Developer (Freelancer)',
    location: 'Remote / Hybrid (Pune)',
    startDate: 'March 2024',
    endDate: 'Present',
    description: 'Spearheaded end-to-end full-stack architecture for high-traffic customer review ecosystems. Engineered zero-latency caching tiers, dynamic dashboard analytics, and automated multi-tenant microservices with high availability.',
    technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Docker', 'REST API']
  },
  {
    _id: 'exp-2',
    company: 'Rent Edge',
    position: 'Full Stack Development (Freelancer)',
    location: 'Remote / Hybrid (Pune)',
    startDate: 'June 13',
    endDate: 'Present',
    description: 'Took full product ownership from wireframes to production launch for the Yuge Yuge Vasundhara organic honey brand. Built custom D2C checkout workflows, localized content catalogs, and achieved 99+ PageSpeed performance benchmarks.',
    technologies: ['React', 'Node.js', 'Supabase', 'Firebase Auth', 'Digio KYC', 'Twilio', 'Automated Calling']
  },
  {
    _id: 'exp-3',
    company: 'IIIT Department FIR',
    position: 'Student Council - IT Department Technical Team Member',
    location: 'IsquareIT, Pune',
    startDate: 'Aug 2023',
    endDate: 'Currently Working',
    description: 'Co-leading a multidisciplinary developer team delivering mission-technical initiatives, repository platforms, and student innovation workshops while maintaining uniform UI system standards and performance.',
    technologies: ['Python', 'Mern Stack', 'AWS', 'Unit Management', 'Firebase']
  },
  {
    _id: 'exp-4',
    company: 'Campus Innovations',
    position: 'Student Council - Technical Team Member',
    location: 'IsquareIT, Pune',
    startDate: 'Aug 2023',
    endDate: 'Currently Working',
    description: 'Supported the IT department in deploying, optimizing, and maintaining campus web tools benefiting 500+ students. Built high-utility administrative tools using JavaScript, React, and Node.js with responsive UI systems.',
    technologies: ['Node.js', 'MERN Stack', 'JavaScript', 'Campus Solutions', 'Event Infrastructure']
  }
];

// High-Velocity Golden Spark Particle
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  decay: number;
}

export function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sparkCanvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);

  const mouseStartXRef = useRef(0);
  const isMouseDownRef = useRef(false);
  const touchStartXRef = useRef(0);

  // Fetch experiences directly from MongoDB API
  useEffect(() => {
    fetchExperience()
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item: any, i: number) => {
            const fallback = DEFAULT_EXPERIENCES[i] || DEFAULT_EXPERIENCES[0];
            return {
              _id: item._id || fallback._id,
              company: item.company || fallback.company,
              position: item.position || item.role || item.title || fallback.position,
              location: item.location || fallback.location,
              startDate: item.startDate || fallback.startDate,
              endDate: item.endDate || fallback.endDate || 'Present',
              description: fallback.description,
              technologies: Array.isArray(item.technologies) && item.technologies.length > 0
                ? item.technologies
                : fallback.technologies
            };
          });
          setExperiences(formatted);
        }
      })
      .catch((err) => {
        console.warn('Using default experiences:', err);
      });
  }, []);

  const isLoopingRef = useRef(false);
  const loopTriggerRef = useRef<(() => void) | null>(null);

  // Emit High-Velocity Golden Sparks
  const emitSparks = useCallback((count = 20) => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;

    const colors = ['#ffffff', '#fff3b0', '#ffaa00', '#ffd700', '#ff8800'];
    const centerX = canvas.width / 2;
    const centerY = 50;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI + Math.PI / 4;
      const speed = Math.random() * 8 + 3;
      sparksRef.current.push({
        x: centerX + (Math.random() - 0.5) * 30,
        y: centerY + (Math.random() - 0.5) * 15,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        vy: Math.sin(angle) * speed * 0.9,
        size: Math.random() * 3 + 1.2,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        decay: Math.random() * 0.025 + 0.015
      });
    }

    loopTriggerRef.current?.();
  }, []);

  // On-Demand Spark Particle Physics Loop (Zero CPU when idle)
  useEffect(() => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;

    canvas.width = 1000;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    let animId: number;

    const render = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const sparks = sparksRef.current;
      if (sparks.length === 0) {
        isLoopingRef.current = false;
        return;
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.22; // Gravity
        s.vx *= 0.98; // Air drag
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    loopTriggerRef.current = () => {
      if (!isLoopingRef.current) {
        isLoopingRef.current = true;
        animId = requestAnimationFrame(render);
      }
    };

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % experiences.length);
    emitSparks(14);
  }, [experiences.length, emitSparks]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + experiences.length) % experiences.length);
    emitSparks(14);
  }, [experiences.length, emitSparks]);

  // Flash scroll: Rhythmic auto-progression stepping one-by-one into focus
  // Pauses automatically when user hovers over the cards
  useEffect(() => {
    if (isHovered || experiences.length <= 1) return;

    const timer = setInterval(() => {
      handleNext();
    }, 3600);

    return () => clearInterval(timer);
  }, [isHovered, experiences.length, handleNext]);

  // High-Voltage Electrical Power Surge On-Scroll Ingress
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          toggleActions: "play none none reverse",
          onEnter: () => {
            emitSparks(75);
          }
        }
      });

      // 1. High-voltage power conduit shoots down at lightning speed
      tl.fromTo(".exp-conduit", 
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.35, ease: "power4.in" }
      )
      // 2. Terminal node strikes with violent electric impact
      .fromTo(".exp-terminal-node",
        { scale: 0, opacity: 0 },
        { scale: 2.2, opacity: 1, duration: 0.2, ease: "back.out(3)" },
        "-=0.05"
      )
      .to(".exp-terminal-node", { scale: 1, duration: 0.35, ease: "power2.out" })
      // 3. Lightning arc branches crackle across the section
      .fromTo(".exp-lightning-arc",
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.12, 
          repeat: 2, 
          yoyo: true, 
          ease: "rough({strength: 2, points: 20})" 
        },
        "-=0.4"
      )
      .to(".exp-lightning-arc", { opacity: 0, duration: 0.25 })
      // 4. Strobe flare flashes the entire section like a 240V arc ignition
      .fromTo(".exp-strobe-flash",
        { opacity: 0, scale: 0.7 },
        { opacity: 0.95, scale: 1.15, duration: 0.1, ease: "power4.out" },
        "-=0.3"
      )
      .to(".exp-strobe-flash", { opacity: 0, scale: 1.3, duration: 0.7, ease: "power2.out" })
      // 5. Header elements flicker on like vintage incandescent tubes
      .fromTo(".exp-header-text",
        { opacity: 0, y: 35 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.7, 
          stagger: 0.08, 
          ease: "power3.out" 
        },
        "-=0.5"
      )
      // 6. The 3D Cards power up with authentic cathode vacuum tube flicker
      .fromTo(".exp-card-anchor",
        { scale: 0.78, y: 80, opacity: 0, filter: "brightness(0.3) blur(10px)" },
        { 
          scale: 1, 
          y: 0, 
          opacity: 1, 
          filter: "brightness(1.6) blur(0px)",
          duration: 0.45, 
          stagger: 0.1, 
          ease: "power3.out" 
        },
        "-=0.4"
      )
      // Settle from ignition surge to steady warm tungsten glow
      .to(".exp-card-anchor", {
        filter: "brightness(1) blur(0px)",
        duration: 0.4,
        ease: "power2.out"
      })
      // Stagger inner card typography & pills smoothly
      .fromTo(".exp-inner-anim",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" },
        "-=0.3"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [emitSparks]);

  // Horizontal Drag & Touch Swipe (Does NOT intercept vertical page scroll!)
  const handleMouseDown = (e: React.MouseEvent) => {
    isMouseDownRef.current = true;
    mouseStartXRef.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current) return;
    isMouseDownRef.current = false;
    const diff = e.clientX - mouseStartXRef.current;
    if (diff < -45) {
      handleNext();
    } else if (diff > 45) {
      handlePrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    if (diff < -45) {
      handleNext();
    } else if (diff > 45) {
      handlePrev();
    }
  };

  return (
    <section 
      id="experience" 
      className={styles.experienceSection} 
      ref={sectionRef}
      aria-label="Experience & Career Journey"
    >
      {/* Overhead High-Voltage Power Conduit Line surging down */}
      <div className={`exp-conduit ${styles.conduitDropLine}`} aria-hidden="true">
        <div className={styles.plasmaSpark} />
      </div>
      <div className={`exp-terminal-node ${styles.terminalNodePulse}`} aria-hidden="true" />

      {/* Branching Electric Lightning Arc SVG */}
      <svg className={`exp-lightning-arc ${styles.lightningSvg}`} viewBox="0 0 800 240" aria-hidden="true">
        <path 
          className={styles.lightningBolt} 
          d="M 400,20 L 390,65 L 420,110 L 385,155 L 415,195 L 375,235" 
        />
        <path 
          className={styles.lightningBranch} 
          d="M 390,65 L 340,95 L 310,130 M 420,110 L 470,140 L 510,175" 
        />
      </svg>

      {/* Sparks Particle Canvas (Emits real glowing electrical sparks) */}
      <canvas ref={sparkCanvasRef} className={styles.sparkCanvas} aria-hidden="true" />

      {/* Incandescent Strobe Ignition Flare */}
      <div className={`exp-strobe-flash ${styles.strobeFlash}`} aria-hidden="true" />

      {/* Ambient Warm Tungsten Glow */}
      <div className={styles.ambientTungstenAura} aria-hidden="true" />

      {/* Wide Editorial Section Header */}
      <div className={styles.headerContainer}>
        <div className={styles.headerTextGroup}>
          <div className={`exp-header-text ${styles.telemetryRow}`}>
            <div className={styles.circuitStatusBadge}>
              <span className={styles.liveArcDot} />
              <span>CIRCUIT ENERGIZED // 240V TUNGSTEN</span>
            </div>

            <div className={styles.oscilloscopeWrap}>
              <svg className={styles.oscilloscopeSvg} viewBox="0 0 40 14">
                <path 
                  className={styles.oscilloscopeLine} 
                  d="M 0,7 Q 10,0 20,7 T 40,7" 
                />
              </svg>
              <span>60Hz STABLE</span>
            </div>
          </div>

          <h2 className={`exp-header-text ${styles.sectionTitle}`}>
            Experience <em>&amp;</em> Impact
          </h2>

          <p className={`exp-header-text ${styles.sectionSubtitle}`}>
            Production architecture, full-stack microservices, and autonomous operational pipelines.
          </p>
        </div>

        {/* Tactile Stepper Controls & Timeline Conduit */}
        <div className={`exp-header-text ${styles.controlsWrapper}`}>
          <div className={styles.timelineConduitPill}>
            <span className={styles.activeNodeNum}>0{activeIndex + 1}</span>
            <span>/</span>
            <span>0{experiences.length}</span>
            <div className={styles.conduitDots}>
              {experiences.map((_, i) => (
                <span 
                  key={`dot-${i}`}
                  className={`${styles.dot} ${i === activeIndex ? styles.activeDot : ''}`}
                />
              ))}
            </div>
          </div>

          <div className={styles.stepperGroup}>
            <button 
              className={styles.circuitButton} 
              onClick={handlePrev}
              title="Previous Experience"
              aria-label="Previous Experience Card"
              data-string="magnetic"
              data-string-strength="0.35"
              data-string-radius="60"
            >
              ←
            </button>
            <button 
              className={styles.circuitButton} 
              onClick={handleNext}
              title="Next Experience"
              aria-label="Next Experience Card"
              data-string="magnetic"
              data-string-strength="0.35"
              data-string-radius="60"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Wide 3D Perspective Stage: Center card in front, left & right cards behind in blur */}
      <div 
        ref={stageRef}
        className={styles.carouselStage}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          isMouseDownRef.current = false;
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {experiences.map((item, idx) => {
          const total = experiences.length;
          let diff = ((idx - activeIndex) % total + total) % total;
          if (diff > total / 2) diff -= total;

          const isCenter = diff === 0;
          const isLeft = diff === -1;
          const isRight = diff === 1;

          let transform = '';
          let filter = 'blur(12px)';
          let opacity = 0;
          let zIndex = 1;

          if (isCenter) {
            transform = 'translate3d(0, 0, 50px) scale(1.04) rotateY(0deg)';
            filter = 'blur(0px)';
            opacity = 1;
            zIndex = 10;
          } else if (isLeft) {
            transform = 'translate3d(calc(-100% - 36px), 0, -80px) scale(0.86) rotateY(10deg)';
            filter = 'blur(6px)';
            opacity = 0.42;
            zIndex = 4;
          } else if (isRight) {
            transform = 'translate3d(calc(100% + 36px), 0, -80px) scale(0.86) rotateY(-10deg)';
            filter = 'blur(6px)';
            opacity = 0.42;
            zIndex = 4;
          } else {
            transform = `translate3d(${diff > 0 ? '160%' : '-160%'}, 0, -160px) scale(0.72)`;
            filter = 'blur(12px)';
            opacity = 0;
            zIndex = 1;
          }

          const nodeNum = String(idx + 1).padStart(2, '0');
          const durationLabel = item.startDate ? `${item.startDate} — ${item.endDate || 'Present'}` : 'Present';

          return (
            <div
              key={item._id || `exp-card-${idx}`}
              className={`exp-card-anchor ${styles.cardAnchor} ${isCenter ? styles.cardActive : ''}`}
              style={{
                transform,
                filter,
                opacity,
                zIndex
              }}
              onClick={() => {
                if (!isCenter) {
                  setActiveIndex(idx);
                  emitSparks(14);
                }
              }}
            >
              <article className={styles.cardBody} data-string={isCenter ? "spotlight" : undefined}>
                {/* Glowing Filament Wire Rim on Active Card */}
                {isCenter && <div className={styles.filamentRim} aria-hidden="true" />}

                {/* Tactile Industrial Corner Brackets */}
                <span className={styles.bracketTL} aria-hidden="true">┌</span>
                <span className={styles.bracketTR} aria-hidden="true">┐</span>
                <span className={styles.bracketBL} aria-hidden="true">└</span>
                <span className={styles.bracketBR} aria-hidden="true">┘</span>

                {/* Card Header Telemetry */}
                <div className={styles.cardHeaderMeta}>
                  <div className={styles.circuitTag}>
                    <span>CIRCUIT // {nodeNum}</span>
                  </div>
                  <div className={styles.datePill}>
                    <span className={styles.liveLed} />
                    <span>{durationLabel}</span>
                  </div>
                </div>

                {/* Position and Company */}
                <h3 className={`exp-inner-anim ${styles.positionTitle}`}>{item.position}</h3>
                <div className={`exp-inner-anim ${styles.companyLocation}`}>
                  <span className={styles.companyName}>{item.company}</span>
                  {item.location && (
                    <>
                      <span className={styles.locationDot}>•</span>
                      <span className={styles.locationText}>{item.location}</span>
                    </>
                  )}
                </div>

                {/* Concise 1-Paragraph Story (0 Scrollbars) */}
                <p className={`exp-inner-anim ${styles.cardSummaryText}`}>
                  {item.description}
                </p>

                {/* Tech Pills */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className={`exp-inner-anim ${styles.techPillsGroup}`}>
                    {item.technologies.map((tech, techIdx) => (
                      <span key={`t-${techIdx}`} className={styles.techPill}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
