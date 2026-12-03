"use client";
import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchSkills } from '@/lib/api';
import { SkillMarquee } from './SkillMarquee';
import { SkillGridModal } from './SkillGridModal';
import styles from './Skills.module.css';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SkillItem {
  _id?: string;
  name: string;
  category: string;
}

export function Skills() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchSkills().then((data) => {
      if (data && data.length > 0) {
        setSkills(data);
      }
    });
  }, []);

  // GSAP Scroll Animation for Skills strip and button
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(".skills-marquee-anim",
        { y: 40, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }
      )
      .fromTo(".skills-btn-anim",
        { y: 25, opacity: 0, scale: 0.85 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(2)" },
        "-=0.5"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Keyboard accessibility: ESC closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <section id="expertise" className={styles.skillsSection} ref={sectionRef}>
      <div className={styles.backgroundGlow}></div>

      {/* Dynamic studio-grade infinite logo marquee */}
      <div className={`skills-marquee-anim ${styles.marqueeContainer}`}>
        <SkillMarquee skills={skills} />
      </div>

      {/* Button placed neatly below the experience strip */}
      <div className={`skills-btn-anim ${styles.actionWrapper}`}>
        <button 
          className={styles.viewAllBtn}
          onClick={() => setIsModalOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isModalOpen}
          data-string="magnetic"
          data-string-strength="0.32"
          data-string-radius="70"
        >
          <span>View All Skills</span>
          <span className={styles.btnArrow}>↗</span>
        </button>
      </div>

      {/* High-Impact Typographic Skills Grid Modal */}
      {isModalOpen && (
        <SkillGridModal 
          skills={skills} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </section>
  );
}
