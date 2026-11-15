"use client";
import React, { useMemo } from 'react';
import styles from './SkillMarquee.module.css';

interface Skill {
  _id?: string;
  name: string;
  category?: string;
  level?: string;
}

interface SkillMarqueeProps {
  skills?: Skill[];
}

// Fallback curated skills list in case API is loading or empty
const DEFAULT_SKILLS: Skill[] = [
  { name: 'MERN Stack', category: 'Architecture' },
  { name: 'Tailwind CSS', category: 'Design Systems' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'AI / ML', category: 'Intelligence' },
  { name: 'Python', category: 'Engineering' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'C++', category: 'Systems' },
  { name: 'DevOps & Cloud', category: 'Infrastructure' },
  { name: 'JavaScript', category: 'Frontend' }
];

export function SkillMarquee({ skills = [] }: SkillMarqueeProps) {
  const displaySkills = useMemo(() => {
    const list = skills.length > 0 ? skills : DEFAULT_SKILLS;
    // Duplicate 3 times to ensure infinite smooth seamless loop without gaps on wide screens
    return [...list, ...list, ...list];
  }, [skills]);

  // Render bespoke logo treatment based on skill name
  const renderLogo = (skill: Skill, idx: number) => {
    const n = skill.name.toLowerCase();

    // 1. BLIZZARD STYLE (Gothic metal fantasy)
    if (n.includes('mern') || n.includes('full-stack') || n.includes('architecture')) {
      return (
        <div className={styles.logoBlizzard}>
          <span className={styles.blizzardText}>MERN</span>
          <span className={styles.blizzardSub}>STACK ARCHITECTURE</span>
        </div>
      );
    }

    // 2. WILD LIFE STYLE (Slanted dynamic racing)
    if (n.includes('tailwind') || n.includes('css')) {
      return (
        <div className={styles.logoWildLife}>
          <svg className={styles.wildLifeIcon} viewBox="0 0 24 24">
            <path d="M12 2L2 22h20L12 2zm0 5l6 12H6l6-12z" />
          </svg>
          <div>
            <div className={styles.wildLifeText}>TAILWIND</div>
            <span className={styles.wildLifeSub}>ENGINE</span>
          </div>
        </div>
      );
    }

    // 3. ENVAR STYLE (Angular geometric origami)
    if (n.includes('typescript') || n.includes('type')) {
      return (
        <div className={styles.logoEnvar}>
          <svg className={styles.envarIcon} viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 3h9l-4 9 7 9H5L2 3zm11 0h9l-5 18h-4l5-18z" />
          </svg>
          <span className={styles.envarText}>TYPESCRIPT</span>
        </div>
      );
    }

    // 4. EA STYLE (Circular badge seal)
    if (n.includes('node') || n.includes('express')) {
      return (
        <div className={styles.logoEA}>
          <div className={styles.eaCircle}>NODE</div>
        </div>
      );
    }

    // 5. MOJANG STUDIOS STYLE (Authentic 8-bit pixel block)
    if (n.includes('ai') || n.includes('ml') || n.includes('intelligence')) {
      return (
        <div className={styles.logoMojang}>
          <div className={styles.mojangMain}>AI/ML</div>
          <span className={styles.mojangSub}>NEURAL LABS</span>
        </div>
      );
    }

    // 6. RIOT GAMES STYLE (Heavy slab serif with athletic fist mark)
    if (n.includes('python')) {
      return (
        <div className={styles.logoRiot}>
          <svg className={styles.riotIcon} viewBox="0 0 24 24">
            <path d="M6 3h12v4H6V3zm0 6h12v4H6V9zm0 6h12v6H6v-6z" />
          </svg>
          <div>
            <div className={styles.riotText}>PYTHON</div>
            <span className={styles.riotSub}>SYSTEMS</span>
          </div>
        </div>
      );
    }

    // 7. MEDIATONIC STYLE (Geometric monogram square badge)
    if (n.includes('react')) {
      return (
        <div className={styles.logoMediatonic}>
          <div className={styles.mediatonicIcon}>⚛</div>
          <span className={styles.mediatonicText}>REACT.JS</span>
        </div>
      );
    }

    // 8. FORWARD STYLE (Ultra-wide minimalist brutalist)
    if (n.includes('next')) {
      return (
        <div className={styles.logoForward}>
          <span>NEXT</span>
          <span className={styles.forwardSlash}>/</span>
          <span>JS</span>
        </div>
      );
    }

    // 9. AMAZON GAMES STYLE (Curved smile sweep underneath)
    if (n.includes('cloud') || n.includes('devops') || n.includes('render') || n.includes('docker')) {
      return (
        <div className={styles.logoAmazon}>
          <span className={styles.amazonText}>devops</span>
          <svg className={styles.amazonSmile} viewBox="0 0 100 20" fill="none">
            <path d="M5 5 Q50 25 95 5" stroke="#f2af29" strokeWidth="3" strokeLinecap="round" />
            <path d="M90 2 L96 6 L91 10" fill="#f2af29" />
          </svg>
        </div>
      );
    }

    // 10. MONGODB (Leaf crest badge)
    if (n.includes('mongo') || n.includes('database') || n.includes('sql')) {
      return (
        <div className={styles.logoMongo}>
          <svg className={styles.mongoLeaf} viewBox="0 0 24 24">
            <path d="M12 2C12 2 7 9 7 14c0 3.5 2.5 6 5 8 2.5-2 5-4.5 5-8 0-5-5-12-5-12z" />
          </svg>
          <span className={styles.mongoText}>MONGODB</span>
        </div>
      );
    }

    // 11. C++ RETRO ARCADE PIXEL STENCIL
    if (n.includes('c++') || n.includes('c ') || n.includes('java')) {
      return (
        <div className={styles.logoCpp}>
          <span>{skill.name.toUpperCase()}</span>
        </div>
      );
    }

    // Dynamic Fallback Archetypes for any other dynamic skill from DB
    const variant = idx % 3;
    if (variant === 0) {
      return (
        <div className={styles.logoForward}>
          <span>{skill.name.toUpperCase()}</span>
        </div>
      );
    } else if (variant === 1) {
      return (
        <div className={styles.logoGeneric}>
          <span className={styles.genericDiamond}>◈</span>
          <span>{skill.name.toUpperCase()}</span>
        </div>
      );
    } else {
      return (
        <div className={styles.logoMojang}>
          <div className={styles.mojangMain}>{skill.name.toUpperCase()}</div>
        </div>
      );
    }
  };

  return (
    <div className={styles.marqueeSection} aria-label="Skills & Technologies Marquee">
      {/* Scanline CRT and Pixelation Dot Matrix Overlays */}
      <div className={styles.pixelOverlay} aria-hidden="true" />
      <div className={styles.crtVignette} aria-hidden="true" />

      {/* Top Header Label directly modeled after the user's reference */}
      <div className={styles.headerBar}>
        <div className={styles.kickerWrapper}>
          <span className={styles.asterisk}>✱</span>
          <span className={styles.kickerText}>WORKED WITH & MASTERED TECHNOLOGIES</span>
        </div>
        <div className={styles.pixelBadge}>
          <span className={styles.pixelDot} />
          <span>CRT-RASTER 60FPS</span>
        </div>
      </div>

      {/* Infinite Horizontal Loop Marquee */}
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrack}>
          {displaySkills.map((skill, i) => (
            <div 
              key={`${skill.name}-${i}`} 
              className={styles.logoItem}
              title={`${skill.name}${skill.category ? ` • ${skill.category}` : ''}`}
            >
              {renderLogo(skill, i)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
