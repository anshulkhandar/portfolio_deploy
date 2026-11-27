"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LottieScroll } from './LottieScroll';
import { DeveloperOrbit } from './DeveloperOrbit';
import { Lamp } from './Lamp';
import { HeroPowerGrid } from './HeroPowerGrid';
import { HeroDoodles } from './HeroDoodles';
import styles from './Hero.module.css';

if (typeof window !== "undefined") { gsap.registerPlugin(ScrollTrigger); }

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSurging, setIsSurging] = useState(false);

  // Smooth pointer tracking for cursor spotlight in Hero section
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
    containerRef.current.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty('--spotlight-opacity', '0');
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Initial Load Master Timeline
      const tl = gsap.timeline();
      
      tl.to(".overlay-panel", {
        scaleY: 0,
        duration: 1.05,
        stagger: 0.08,
        ease: "power4.inOut"
      })
      .set(`.${styles.loaderOverlay}`, { display: "none" })
      // Name label & electrical line draw
      .fromTo(".hero-name-label",
        { opacity: 0, x: -25 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(".hero-name-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.out", transformOrigin: "left center" },
        "-=0.6"
      )
      // Title line reveals
      .from(".line-wrapper span", {
        yPercent: 120,
        skewY: 10,
        rotationZ: 5,
        opacity: 0,
        duration: 1.3,
        ease: "power4.out",
        stagger: 0.12,
      }, "-=0.6")
      // Subtitle quote
      .fromTo(".hero-subtitle-text", {
        opacity: 0,
        y: 20
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      // Interactive CTA buttons pop with tactile spring
      .fromTo(".hero-cta-btn", {
        scale: 0.85,
        opacity: 0,
        y: 20
      }, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "back.out(2)"
      }, "-=0.7")
      // Right-side Developer Orbit reveals
      .fromTo(".hero-visual", {
        scale: 0.78,
        opacity: 0,
        rotateY: 15
      }, {
        scale: 1,
        opacity: 1,
        rotateY: 0,
        duration: 1.4,
        ease: "power3.out"
      }, "-=1.1")
      // Bottom scroll indicator fades in
      .fromTo(".hero-scroll-cue", {
        opacity: 0,
        y: -15
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.5");

      // 2. Parallax effect on scroll
      gsap.to(".hero-visual", {
        yPercent: 35,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
      
      gsap.to(".hero-text-block", {
        yPercent: -25,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero"
      className={`${styles.hero} ${isSurging ? styles.heroPowerSurge : ''}`} 
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Loading Overlay */}
      <div className={styles.loaderOverlay}>
        <div className="overlay-panel"></div>
        <div className="overlay-panel"></div>
        <div className="overlay-panel"></div>
      </div>

      <div className={styles.gridBg}></div>

      {/* Interactive Cursor Spotlight Glow (Follows mouse strictly in Hero) */}
      <div className={styles.spotlightGlow} aria-hidden="true" />

      {/* Hidden Secret Doodles & Quirky Developer Notes (Revealed under the Spotlight) */}
      <div className={styles.secretRevealLayer} aria-hidden="true">
        <HeroDoodles />
      </div>

      {/* Full-Hero Electrical Power Grid: Glowing borders, corner conduits & power surge reactions */}
      <HeroPowerGrid isSurging={isSurging} />

      {/* Industrial Hanging Edison Lamp with loose sparking wire */}
      <Lamp onSurgeStateChange={setIsSurging} />
        
      <div className={`container ${styles.heroContainer}`}>
        <div className={`hero-text-block ${styles.textContent}`}>
          <div className={styles.label} data-string="parallax" data-string-parallax="-0.06">
            <span className={`hero-name-label ${styles.nameHighlight}`}>Anshul Khandar</span>
            <span className={`hero-name-line ${styles.line}`}></span>
          </div>

          <h1 className={styles.title}>
            <span className="line-wrapper">
              <span style={{ display: 'inline-block' }}>Backend</span>
            </span>
            <br />
            <span className="line-wrapper">
              <span style={{ display: 'inline-block' }}>&amp; AI</span>
            </span>
            <br />
            <span className="line-wrapper">
              <span className={`text-accent ${styles.neonFlickerText}`} style={{ display: 'inline-block' }}>Developer.</span>
            </span>
          </h1>
          
          <p className={`hero-subtitle-text ${styles.subtitle}`}>
            "Frontend is art, backend is magic. I do both, but I prefer casting spells."
          </p>

          <div className={styles.buttonGroup}>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`hero-cta-btn ${styles.primaryButton}`}
              data-string="magnetic"
              data-string-strength="0.35"
              data-string-radius="80"
            >
              See Resume ↗
            </a>
            <a 
              href="#contact" 
              className={`hero-cta-btn ${styles.secondaryButton}`}
              data-string="magnetic"
              data-string-strength="0.35"
              data-string-radius="80"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className={`hero-visual ${styles.visualContent}`}>
          <div 
            className={styles.geometricArt}
            data-string="tilt"
            data-string-tilt-max="10"
          >
            <DeveloperOrbit />
          </div>
        </div>
      </div>
      
      <div className={`hero-scroll-cue ${styles.scrollIndicator}`}>
        <LottieScroll />
      </div>
    </section>
  );
}
