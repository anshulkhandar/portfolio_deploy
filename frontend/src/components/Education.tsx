"use client";
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchEducation } from '@/lib/api';
import styles from './Education.module.css';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface EducationItem {
  _id?: string;
  degree?: string;
  title?: string;
  institution?: string;
  school?: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  date?: string;
  status?: string;
  description?: string;
  highlights?: string[];
  coursework?: string[];
}

const DEFAULT_EDUCATION: EducationItem[] = [
  {
    _id: 'edu-1',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    field: 'Artificial Intelligence & Distributed Systems',
    institution: 'Parul University / Faculty of Engineering',
    startDate: '2021',
    endDate: '2025',
    status: 'IN PROGRESS // FINAL YEAR',
    description: 'Comprehensive specialization in backend distributed architectures, high-concurrency systems design, scalable API microservices, and deep learning models.',
    highlights: [
      'Core focus on High-Throughput Architectures, Algorithms, and Cloud Infrastructure.',
      'Designed and deployed production-grade full-stack architectures & machine learning pipelines.',
      'Active developer and technical contributor to software engineering symposiums.'
    ],
    coursework: [
      'Distributed Systems',
      'Data Structures & Algorithms',
      'Artificial Intelligence',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks'
    ]
  },
  {
    _id: 'edu-2',
    degree: 'Higher Secondary School Certificate (Science & Mathematics)',
    field: 'Physics, Chemistry, Advanced Mathematics',
    institution: 'Senior Secondary Board of Education',
    startDate: '2019',
    endDate: '2021',
    status: 'CONFERRED // DISTINCTION',
    description: 'Rigorous analytical foundation in advanced calculus, computational logic, physical systems, and algorithmic reasoning.',
    highlights: [
      'Graduated with distinction in Advanced Mathematics and Computational Logic.',
      'Early foundation in Object-Oriented Programming (C++ & Java).'
    ],
    coursework: [
      'Advanced Mathematics & Calculus',
      'Physics Mechanics & Electromagnetism',
      'Computer Science Fundamentals',
      'Analytical Logic'
    ]
  }
];

export function Education() {
  const [educationList, setEducationList] = useState<EducationItem[]>(DEFAULT_EDUCATION);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    fetchEducation()
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          // Merge API data with rich fallback metadata if fields are sparse
          const merged = data.map((item: any, i: number) => {
            const fallback = DEFAULT_EDUCATION[i] || DEFAULT_EDUCATION[0];
            return {
              ...fallback,
              ...item,
              degree: item.degree || item.title || fallback.degree,
              institution: item.institution || item.school || fallback.institution,
              startDate: item.startDate || fallback.startDate,
              endDate: item.endDate || fallback.endDate || item.duration || 'Present',
              description: item.description || fallback.description,
              field: item.field || fallback.field,
              highlights: item.highlights || fallback.highlights,
              coursework: item.coursework || fallback.coursework
            };
          });

          // If the DB only has 1 record so far, append secondary education so the timeline has a complete sequence
          if (merged.length < DEFAULT_EDUCATION.length) {
            merged.push(...DEFAULT_EDUCATION.slice(merged.length));
          }
          setEducationList(merged);
        }
      })
      .catch((err) => {
        console.warn('Using default education data:', err);
      });
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // A. Pin the Skills section so it stays on screen while Education climbs up over it
      const skillsEl = document.getElementById('expertise');
      if (skillsEl) {
        ScrollTrigger.create({
          trigger: skillsEl,
          start: "top 80px",
          endTrigger: sectionRef.current,
          end: "top 80px",
          pin: true,
          pinSpacing: false,
          anticipatePin: 1
        });
      }

      // B. Accelerated Slide-Over & 3D Cover-Up Timeline:
      // The Education card starts detached as a smaller floating card (scale: 0.74, width: 80vw, y: 240).
      // Because y starts at 240 and translates to 0 over the scroll, it moves FASTER than normal scroll speed,
      // physically climbing OVER the stationary Skills section and completely covering it up on top of the screen!
      const scaleTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          end: "top 80px",
          scrub: 0.5
        }
      });

      scaleTl.fromTo(".edu-elevated-sheet",
        {
          scale: 0.74,
          width: "80vw",
          maxWidth: "1100px",
          borderRadius: 42,
          y: 240, // Strong upward acceleration relative to scroll
          rotateX: 7,
          opacity: 0.88,
          boxShadow: "0 50px 140px rgba(0, 0, 0, 0.98), 0 -10px 45px rgba(242, 175, 41, 0.45)",
          border: "1.5px solid rgba(242, 175, 41, 0.6)"
        },
        {
          scale: 1,
          width: "100%",
          maxWidth: "100%",
          borderRadius: "32px 32px 0 0",
          y: 0,
          rotateX: 0,
          opacity: 1,
          boxShadow: "0 -35px 90px rgba(0, 0, 0, 0.98), 0 -6px 35px rgba(242, 175, 41, 0.25)",
          border: "1px solid rgba(242, 175, 41, 0.25)",
          ease: "none"
        }
      );

      // Ensure skills element filter and opacity are clean and unblurred
      if (skillsEl) {
        skillsEl.style.filter = '';
        skillsEl.style.opacity = '';
      }

      // 2. Section Header Reveal
      gsap.from(".edu-header-anim", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });

      // 3. Vertical Power Rail Fill Scrub (Energy beam draws down as you scroll)
      gsap.fromTo(".edu-power-rail-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".edu-timeline-wrapper",
            start: "top 70%",
            end: "bottom 75%",
            scrub: true
          }
        }
      );

      // 4. Milestone Cards Cascading Ingress & Node Activation
      const cards = gsap.utils.toArray<HTMLElement>('.edu-card-item');
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 50,
            scale: 0.97
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Terminal Node Pulse
        const node = card.querySelector('.edu-node-point');
        if (node) {
          gsap.fromTo(node,
            { scale: 0.6, borderColor: "rgba(255, 255, 255, 0.2)" },
            {
              scale: 1,
              borderColor: "var(--color-accent)",
              boxShadow: "0 0 15px var(--color-accent)",
              duration: 0.6,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: card,
                start: "top 78%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });

      // 5. Background Watermark Parallax Drift
      gsap.to(".edu-watermark", {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [educationList]);

  return (
    <section 
      id="education" 
      className={styles.educationSection} 
      ref={sectionRef}
      aria-label="Education and Academic Background"
    >
      {/* Physical Elevated Architectural Sheet sliding over screen */}
      <div className={`edu-elevated-sheet ${styles.elevatedCardSheet}`}>
        
        {/* Elevated Card Top Border Glow Bevel with Traveling Light Glint */}
        <div className={styles.cardTopBevel}>
          <div className={styles.bevelGlint} />
        </div>

        {/* Atmospheric Radial Backlighting */}
        <div className={styles.ambientLightAura} />
        <div className={styles.blueprintGridOverlay} />

        {/* Kinetic Background Watermark */}
        <div className={`edu-watermark ${styles.backgroundWatermark}`} aria-hidden="true">
          ACADEMIA // 03
        </div>

        {/* Live HUD Telemetry Widget */}
        <div className={styles.hudWidget} aria-hidden="true">
          <div className={styles.hudIcon}>
            <span className={styles.reticleRing} />
            <span className={styles.reticleCross} />
          </div>
          <div className={styles.hudData}>
            <span className={styles.hudLine}>ARCH // EDU_NODE</span>
            <span className={styles.hudLineMuted}>POWER // 240V_STABLE</span>
          </div>
        </div>

        <div className={`container ${styles.educationContainer}`}>
        
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className="edu-header-anim">
            <div className={styles.taglineBadge}>
              <span className={styles.taglineDot} />
              <span>ACADEMIC FOUNDATION // KNOWLEDGE BASE</span>
            </div>
          </div>
          
          <h2 className={`edu-header-anim ${styles.sectionTitle}`}>
            Education <span className="text-accent">&amp;</span> Honors
          </h2>
          
          <p className={`edu-header-anim ${styles.sectionSubtitle}`}>
            Formal engineering foundations spanning algorithms, distributed computing, and computational logic.
          </p>
        </div>

        {/* Timeline Architecture with Vertical Power Conduit */}
        <div className={`edu-timeline-wrapper ${styles.timelineWrapper}`}>
          
          {/* Vertical Power Rail (Energy Conduit Line) */}
          <div className={styles.powerRailTrack}>
            <div className={`edu-power-rail-fill ${styles.powerRailFill}`} />
          </div>

          {/* Cards List */}
          <div className={styles.cardsStack}>
            {educationList.map((edu, idx) => {
              const start = edu.startDate || '';
              const end = edu.endDate || 'Present';
              const durationLabel = `${start} — ${end}`;
              const indexStr = String(idx + 1).padStart(2, '0');

              return (
                <div 
                  key={edu._id || `edu-${idx}`}
                  className={`edu-card-item ${styles.milestoneCard}`}
                  ref={(el) => { cardRefs.current[idx] = el; }}
                >
                  {/* Energy Terminal Node Point on the Conduit */}
                  <div className={`edu-node-point ${styles.nodePoint}`}>
                    <div className={styles.nodeCore} />
                    <div className={styles.nodePulseRing} />
                  </div>

                  {/* Card Content Shell */}
                  <div 
                    className={styles.cardShell}
                    data-string="tilt | spotlight"
                    data-string-tilt-max="5"
                  >
                    
                    {/* Top Metadata Strip */}
                    <div className={styles.cardMetaBar}>
                      <div className={styles.metaLeft}>
                        <span className={styles.nodeTag}>SYS.NODE // {indexStr}</span>
                        <span className={styles.academicYear}>{durationLabel}</span>
                      </div>
                      <div className={styles.metaRight}>
                        <span className={styles.statusPill}>
                          <span className={styles.statusDot} />
                          {edu.status || 'CONFERRED'}
                        </span>
                      </div>
                    </div>

                    {/* Degree & Institution */}
                    <div className={styles.degreeBlock}>
                      <h3 className={styles.degreeTitle}>{edu.degree}</h3>
                      <div className={styles.institutionRow}>
                        <span className={styles.institutionName}>{edu.institution}</span>
                        {edu.field && (
                          <>
                            <span className={styles.metaDivider}>•</span>
                            <span className={styles.fieldSpecialization}>{edu.field}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Description Paragraph */}
                    {edu.description && (
                      <p className={styles.descriptionText}>{edu.description}</p>
                    )}

                    {/* Key Highlights Bullet Points */}
                    {edu.highlights && edu.highlights.length > 0 && (
                      <ul className={styles.highlightsList}>
                        {edu.highlights.map((highlight, hIdx) => (
                          <li key={`highlight-${hIdx}`} className={styles.highlightItem}>
                            <span className={styles.bulletChevron}>›</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Core Modules & Coursework Chips */}
                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className={styles.courseworkWrapper}>
                        <span className={styles.courseworkLabel}>CORE DISCIPLINES:</span>
                        <div className={styles.chipsCloud}>
                          {edu.coursework.map((course, cIdx) => (
                            <span 
                              key={`course-${cIdx}`} 
                              className={styles.courseChip}
                              data-string="magnetic"
                              data-string-strength="0.18"
                              data-string-radius="30"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottom Technical Corner Gussets */}
                    <div className={styles.cardCornerGussetTopRight} />
                    <div className={styles.cardCornerGussetBottomLeft} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  </section>
);
}
