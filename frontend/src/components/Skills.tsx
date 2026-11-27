"use client";
import React, { useEffect, useState, useMemo, useRef } from 'react';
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

const DEFAULT_SKILLS: SkillItem[] = [
  { _id: '1', name: "MERN Stack", category: "Full-Stack" },
  { _id: '2', name: "Full-Stack Development", category: "Full-Stack" },
  { _id: '3', name: "Web Development", category: "Full-Stack" },
  { _id: '4', name: "AI / ML", category: "Specialization" },
  { _id: '5', name: "Node.js", category: "Backend" },
  { _id: '6', name: "React.js", category: "Frontend" },
  { _id: '7', name: "Tailwind CSS & Vanilla CSS", category: "Frontend" },
  { _id: '8', name: "Render DevOps", category: "DevOps & Cloud" },
  { _id: '9', name: "MongoDB", category: "Databases" },
  { _id: '10', name: "Rapid Prototyping", category: "Engineering" },
  { _id: '11', name: "Problem Solving", category: "Engineering" },
  { _id: '12', name: "Python", category: "Languages" },
  { _id: '13', name: "Java", category: "Languages" },
  { _id: '14', name: "C++", category: "Languages" },
  { _id: '15', name: "C", category: "Languages" },
  { _id: '16', name: "JavaScript", category: "Languages" },
  { _id: '17', name: "HTML & CSS", category: "Frontend" },
  { _id: '18', name: "Teamwork", category: "Collaboration" },
  { _id: '19', name: "Event Management", category: "Leadership" }
];

export function Skills() {
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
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

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    skills.forEach(s => {
      if (s.category) set.add(s.category);
    });
    return ['All', ...Array.from(set)];
  }, [skills]);

  // Filter skills based on selected category
  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter(s => s.category === activeCategory);
  }, [skills, activeCategory]);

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
