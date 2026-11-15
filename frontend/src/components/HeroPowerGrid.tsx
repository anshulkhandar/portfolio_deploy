"use client";
import React from 'react';
import styles from './HeroPowerGrid.module.css';

interface HeroPowerGridProps {
  isSurging?: boolean;
}

export function HeroPowerGrid({ isSurging = false }: HeroPowerGridProps) {
  return (
    <div 
      className={`${styles.powerGridContainer} ${isSurging ? styles.gridSurging : ''}`} 
      aria-hidden="true"
    >
      {/* Glowing Architectural Borders Framing the Hero */}
      <div className={styles.glowingBorderFrame}>
        {/* Top Glowing Hairline Conduit */}
        <div className={styles.borderLineTop}>
          <span className={styles.pulseLightNode} />
        </div>

        {/* Bottom Glowing Hairline Conduit */}
        <div className={styles.borderLineBottom}>
          <span className={styles.pulseLightNode} />
        </div>

        {/* Left Glowing Hairline Conduit */}
        <div className={styles.borderLineLeft} />

        {/* Right Glowing Hairline Conduit */}
        <div className={styles.borderLineRight} />

        {/* Technical Corner Brackets */}
        <div className={`${styles.cornerBracket} ${styles.cornerTopLeft}`}>
          <span>┌</span>
          <span className={styles.cornerLabel}>SYS // 01</span>
        </div>

        <div className={`${styles.cornerBracket} ${styles.cornerTopRight}`}>
          <span className={styles.cornerLabel}>FEED // AUX</span>
          <span>┐</span>
        </div>

        <div className={`${styles.cornerBracket} ${styles.cornerBottomLeft}`}>
          <span>└</span>
          <span className={styles.cornerLabel}>GRID // AUXILIARY</span>
        </div>

        <div className={`${styles.cornerBracket} ${styles.cornerBottomRight}`}>
          <span className={styles.cornerLabel}>STANDBY 240V</span>
          <span>┘</span>
        </div>
      </div>
    </div>
  );
}
