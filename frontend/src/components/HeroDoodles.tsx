"use client";
import React from 'react';
import styles from './HeroDoodles.module.css';

export function HeroDoodles() {
  return (
    <div className={styles.doodlesContainer} aria-hidden="true">
      {/* 1. Upper Left: Note pointing to Anshul */}
      <div className={styles.noteAuthor}>
        <svg className={styles.sketchArrow} viewBox="0 0 70 40" fill="none">
          <path 
            d="M60 5 C45 20, 25 25, 10 32" 
            stroke="var(--color-accent)" 
            strokeWidth="1.5" 
            strokeDasharray="4 3" 
            strokeLinecap="round" 
          />
          <path d="M10 32 L18 28 M10 32 L15 37" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className={styles.badgeText}>✦ Obsessed with clean architecture</span>
      </div>

      {/* 2. Top Center: Secret Terminal Thought */}
      <div className={styles.noteTerminal}>
        <div className={styles.terminalBox}>
          <span className={styles.termPrompt}>anshul@brain:~$</span>
          <span className={styles.termCmd}> git log --stat -1</span>
          <div className={styles.termOutput}>"Refactored universe, all tests pass ✨"</div>
        </div>
      </div>

      {/* 3. Upper Right: Steaming Coffee Cup */}
      <div className={styles.noteCoffee}>
        <svg className={styles.coffeeSvg} viewBox="0 0 50 50" fill="none">
          {/* Steam */}
          <path d="M16 10 Q14 4 16 0 M22 9 Q20 3 22 -1 M28 10 Q26 4 28 0" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          {/* Cup */}
          <path d="M10 14 h24 v16 a8 8 0 0 1 -8 8 h-8 a8 8 0 0 1 -8 -8 v-16 z" stroke="var(--color-text)" strokeWidth="1.5" />
          {/* Handle */}
          <path d="M34 18 h4 a4 4 0 0 1 4 4 v4 a4 4 0 0 1 -4 4 h-4" stroke="var(--color-text)" strokeWidth="1.5" />
          {/* Saucer */}
          <path d="M6 42 h32" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className={styles.coffeeText}>
          <span className={styles.highlight}>Fuel:</span> 2 AM black coffee &amp; curiosity
        </div>
      </div>

      {/* 4. Center-Right: Neural Network Doodle */}
      <div className={styles.noteNeural}>
        <svg className={styles.neuralSvg} viewBox="0 0 100 60" fill="none">
          {/* Nodes */}
          <circle cx="15" cy="15" r="4" fill="var(--color-accent)" />
          <circle cx="15" cy="45" r="4" fill="var(--color-accent)" />
          <circle cx="50" cy="10" r="4" fill="var(--color-text)" />
          <circle cx="50" cy="30" r="5" fill="var(--color-accent)" />
          <circle cx="50" cy="50" r="4" fill="var(--color-text)" />
          <circle cx="85" cy="30" r="5" fill="#ff3366" />
          {/* Connections */}
          <line x1="15" y1="15" x2="50" y2="10" stroke="rgba(242, 175, 41, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="15" y1="15" x2="50" y2="30" stroke="rgba(242, 175, 41, 0.6)" strokeWidth="1.2" />
          <line x1="15" y1="45" x2="50" y2="30" stroke="rgba(242, 175, 41, 0.6)" strokeWidth="1.2" />
          <line x1="15" y1="45" x2="50" y2="50" stroke="rgba(242, 175, 41, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="50" y1="10" x2="85" y2="30" stroke="rgba(255, 51, 102, 0.5)" strokeWidth="1" />
          <line x1="50" y1="30" x2="85" y2="30" stroke="rgba(255, 51, 102, 0.8)" strokeWidth="1.5" />
          <line x1="50" y1="50" x2="85" y2="30" stroke="rgba(255, 51, 102, 0.5)" strokeWidth="1" />
        </svg>
        <span className={styles.neuralLabel}>f(input) = AI Agentic Flow</span>
      </div>

      {/* 5. Mid-Left: Secret Quote */}
      <div className={styles.noteSecret}>
        <span className={styles.secretTag}>// CONFIDENTIAL</span>
        <p className={styles.secretQuote}>"If it compiles on the first try, something is definitely wrong."</p>
      </div>

      {/* 6. Lower Left (near buttons): Tech Blueprint Badge */}
      <div className={styles.noteBlueprint}>
        <div className={styles.blueprintCard}>
          <span className={styles.bpIcon}>⚙</span>
          <div>
            <div className={styles.bpTitle}>SYSTEM STATS</div>
            <div className={styles.bpDesc}>Scale: 100k+ req/sec • Low Latency • Zero Fear</div>
          </div>
        </div>
      </div>

      {/* 7. Lower Right: Rocket Launch Doodle */}
      <div className={styles.noteRocket}>
        <svg className={styles.rocketSvg} viewBox="0 0 60 60" fill="none">
          {/* Flight trajectory */}
          <path d="M10 50 Q 25 35 45 15" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Rocket Body */}
          <path d="M42 12 L48 18 L38 28 L32 22 Z" fill="var(--color-text)" />
          <path d="M48 18 Q 54 12 56 6 Q 50 8 42 12 Z" fill="#ff3366" />
          {/* Flame */}
          <path d="M32 22 L26 24 L28 18 Z" fill="var(--color-accent)" />
        </svg>
        <div className={styles.rocketText}>
          <span>Deploying side-projects</span>
          <span className={styles.rocketSub}>into orbit 🚀</span>
        </div>
      </div>

      {/* 8. Floating decorative sparkles & binary easter eggs */}
      <span className={styles.sparkle1}>✦</span>
      <span className={styles.sparkle2}>01100001</span>
      <span className={styles.sparkle3}>&lt;/&gt;</span>
      <span className={styles.sparkle4}>✧</span>
    </div>
  );
}
