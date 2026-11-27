"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchProjects } from '@/lib/api';
import styles from './Projects.module.css';
import { ArrowUpRight, GitBranch, Layers } from 'lucide-react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [viewModes, setViewModes] = useState<Record<string, 'preview' | 'schematic'>>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const toggleViewMode = (id: string) => {
    setViewModes(prev => ({
      ...prev,
      [id]: prev[id] === 'schematic' ? 'preview' : 'schematic'
    }));
  };

  useEffect(() => {
    fetchProjects().then((data) => {
      if (data && Array.isArray(data)) {
        setProjects(data);
      }
    });
  }, []);

  useEffect(() => {
    if (!projects.length || !sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      // 1. Header parallax and text reveals on scroll
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });

      headerTl.fromTo(".proj-header-badge",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
      )
      .fromTo(".proj-header-title",
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(".proj-header-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, transformOrigin: "left center", ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(".proj-header-sub",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.5"
      );

      // 2. Granular, buttery-smooth reveal for every element inside every project card
      const cards = gsap.utils.toArray<HTMLElement>('.project-card-item');
      cards.forEach((card) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            toggleActions: "play none none reverse"
          }
        });

        // A. Card body elevation
        tl.fromTo(card,
          { y: 55, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }
        )
        // B. Left Column: Meta badges
        .fromTo(card.querySelectorAll('.proj-anim-meta'),
          { x: -25, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
          "-=0.5"
        )
        // C. Left Column: Project title
        .fromTo(card.querySelector('.proj-anim-title'),
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        // D. Left Column: Description paragraph
        .fromTo(card.querySelector('.proj-anim-desc'),
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        // E. Left Column: Tech stack badges stagger
        .fromTo(card.querySelectorAll('.proj-anim-tag'),
          { scale: 0.8, opacity: 0, y: 10 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "back.out(2)" },
          "-=0.4"
        )
        // F. Left Column: Action buttons pop
        .fromTo(card.querySelectorAll('.proj-anim-btn'),
          { scale: 0.85, opacity: 0, y: 12 },
          { scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" },
          "-=0.3"
        )
        // G. Right Column: Hardware Image Plate unmask and perspective zoom
        .fromTo(card.querySelector('.proj-anim-plate'),
          { scale: 0.92, opacity: 0, rotateY: 8 },
          { scale: 1, opacity: 1, rotateY: 0, duration: 0.85, ease: "power3.out" },
          "-=0.6"
        );
      });
      
    }, sectionRef);
    
    return () => ctx.revert();
  }, [projects]);

  if (!projects.length) return null;

  return (
    <section id="projects" className={styles.projectsSection} ref={sectionRef}>
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className="container">
        
        {/* Section Header: Changed "Selected Works" to "Projects" */}
        <div className={`proj-header ${styles.header}`}>
          <div className={`proj-header-badge ${styles.statusBadge}`} data-string="parallax" data-string-parallax="-0.08">
            <span className={styles.statusDot} />
            <span>Circuit Archive // Production Systems</span>
          </div>

          <div className={styles.headerTop}>
            <h2 className={`proj-header-title ${styles.sectionTitle}`}>
              Projects <span className={styles.titleAccent}>&amp; Systems</span>
            </h2>
            <div className={`proj-header-line ${styles.line}`}></div>
          </div>

          <p className={`proj-header-sub ${styles.sectionSubtitle}`}>
            Engineered microservices, autonomous full-stack architectures, and high-performance production applications.
          </p>
        </div>
        
        {/* Structured 2-Column Project Cards */}
        <ul className={styles.projectList} ref={listRef}>
          {projects.map((project, i) => {
            const pId = project._id || `proj-${i}`;
            const indexStr = String(i + 1).padStart(2, '0');
            const primaryImage = project.images && project.images.length > 0 ? project.images[0].url : null;
            const liveUrl = project.liveLink || null;
            const gitUrl = project.githubLink || project.githubUrl || null;
            const currentMode = viewModes[pId] || (primaryImage ? 'preview' : 'schematic');
            
            // Clean up description line breaks for crisp readability
            const cleanDescription = project.description 
              ? project.description.replace(/(\r\n|\n|\r)/gm, " ").trim()
              : "High-performance production system designed and built with modern engineering best practices.";

            return (
              <li 
                key={pId} 
                className={`project-card-item ${styles.projectCard}`}
                data-string="tilt | spotlight"
                data-string-tilt-max="6"
              >
                
                {/* ── LEFT COLUMN: Structured Specifications & Narrative ── */}
                <div className={styles.leftCol}>
                  <div className={styles.metaRow}>
                    <span className={`proj-anim-meta ${styles.indexBadge}`}>// {indexStr}</span>
                    <span className={`proj-anim-meta ${styles.categoryPill}`}>{project.category || 'Engineering'}</span>
                    <span className={`proj-anim-meta ${styles.statusPill}`}>
                      <span className={styles.liveLed} />
                      <span>Production</span>
                    </span>
                  </div>

                  <h3 className={`proj-anim-title ${styles.projectTitle}`}>{project.title}</h3>

                  <p className={`proj-anim-desc ${styles.projectDesc}`}>
                    {cleanDescription}
                  </p>

                  {/* Tech Stack Pills */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className={styles.techTags}>
                      {project.technologies.slice(0, 6).map((t: string) => (
                        <span 
                          key={t} 
                          className={`proj-anim-tag ${styles.techTag}`}
                          data-string="magnetic"
                          data-string-strength="0.2"
                          data-string-radius="35"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Link Buttons */}
                  <div className={styles.actionsRow}>
                    {liveUrl && (
                      <a 
                        href={liveUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className={`proj-anim-btn ${styles.primaryLink}`}
                        data-string="magnetic"
                        data-string-strength="0.32"
                        data-string-radius="60"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}

                    {gitUrl && (
                      <a 
                        href={gitUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className={`proj-anim-btn ${styles.secondaryLink}`}
                        data-string="magnetic"
                        data-string-strength="0.32"
                        data-string-radius="60"
                      >
                        <GitBranch size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* ── RIGHT COLUMN: Hardware Image Plate Holder ── */}
                <div className={styles.rightCol}>
                  <div 
                    className={`proj-anim-plate ${styles.imagePlateHolder}`}
                    data-string="tilt"
                    data-string-tilt-max="10"
                  >
                    {/* Industrial Corner Brackets */}
                    <span className={styles.bracketTL} aria-hidden="true">┌</span>
                    <span className={styles.bracketTR} aria-hidden="true">┐</span>
                    <span className={styles.bracketBL} aria-hidden="true">└</span>
                    <span className={styles.bracketBR} aria-hidden="true">┘</span>

                    {currentMode === 'preview' && primaryImage ? (
                      <>
                        <img 
                          src={primaryImage} 
                          alt={`${project.title} Preview`}
                          className={styles.projectImg}
                          loading="lazy"
                        />
                        <div className={styles.imagePlateGlint} aria-hidden="true" />
                      </>
                    ) : (
                      <div className={styles.schematicPlaceholder}>
                        <div className={styles.cadGrid} aria-hidden="true" />
                        <div className={styles.schematicIcon}>
                          <Layers size={22} />
                        </div>
                        <span className={styles.schematicTitle}>Hardware Schematic</span>
                        <span className={styles.schematicSubtitle}>System Architecture &amp; Protocol Topology</span>
                        <div className={styles.imagePlateGlint} aria-hidden="true" />
                      </div>
                    )}

                    {/* Interactive View Controller Bar */}
                    <div className={styles.imageMetaBar}>
                      {primaryImage ? (
                        <button
                          type="button"
                          className={styles.modeToggleBtn}
                          onClick={() => toggleViewMode(pId)}
                          title="Click to toggle between UI preview and System CAD schematic"
                          data-string="magnetic"
                          data-string-strength="0.25"
                          data-string-radius="40"
                        >
                          <Layers size={13} />
                          <span>{currentMode === 'preview' ? 'VIEW: LIVE UI' : 'VIEW: CAD SCHEMATIC'}</span>
                        </button>
                      ) : (
                        <span className={styles.previewBadge}>
                          <Layers size={12} />
                          <span>SCHEMATIC</span>
                        </span>
                      )}
                      <span className={styles.countBadge}>
                        01 / {String(project.images?.length || 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>

              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
