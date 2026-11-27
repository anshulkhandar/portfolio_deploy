"use client";

import React, { useEffect, useState, useCallback } from "react";
import styles from "./ScrollHUD.module.css";

interface SectionNode {
  id: string;
  num: string;
  label: string;
}

const SECTIONS: SectionNode[] = [
  { id: "hero", num: "01", label: "HERO // CORE" },
  { id: "expertise", num: "02", label: "TECH // SKILLS" },
  { id: "education", num: "03", label: "ACADEMICS // ARCH" },
  { id: "experience", num: "04", label: "PRODUCTION // EXP" },
  { id: "projects", num: "05", label: "CIRCUITS // PROJ" },
  { id: "contact", num: "06", label: "TERMINAL // COMM" },
];

export function ScrollHUD() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [showWarpTop, setShowWarpTop] = useState(false);

  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;

    const currentScroll = window.scrollY;
    const progress = Math.min(100, Math.max(0, Math.round((currentScroll / totalHeight) * 100)));
    setScrollProgress(progress);
    setShowWarpTop(currentScroll > 320);

    // Identify active section based on scroll offset
    const scrollMid = currentScroll + window.innerHeight * 0.35;
    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      const el = document.getElementById(SECTIONS[i].id);
      if (el && el.offsetTop <= scrollMid) {
        setActiveSection(SECTIONS[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className={styles.hudContainer} aria-label="Page Telemetry Navigation HUD">
      <div className={styles.railCard} data-string="tilt" data-string-tilt-max="4">
        {/* Telemetry Header */}
        <div className={styles.telemetryHeader}>
          <span className={styles.liveLed} title="System Live" />
          <span className={styles.percentText}>
            {String(scrollProgress).padStart(3, "0")}%
          </span>
        </div>

        {/* Vertical Laser Fill Line */}
        <div className={styles.conduitTrack} aria-hidden="true">
          <div
            className={styles.laserFill}
            style={{ height: `${scrollProgress}%` }}
          />
        </div>

        {/* Section Navigation Nodes */}
        <ul className={styles.nodesList}>
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <li
                key={section.id}
                className={`${styles.nodeItem} ${isActive ? styles.nodeActive : ""}`}
              >
                <button
                  type="button"
                  className={styles.nodeButton}
                  onClick={() => scrollToSection(section.id)}
                  aria-label={`Jump to ${section.label}`}
                  data-string="magnetic"
                  data-string-strength="0.3"
                  data-string-radius="35"
                >
                  <span className={styles.nodeDot} />
                  <span className={styles.nodeTooltip}>
                    <span className={styles.nodeTooltipAccent}>[{section.num}]</span>
                    <span>{section.label}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Warp to Top Interactive Button */}
      <button
        type="button"
        className={`${styles.warpTopBtn} ${showWarpTop ? styles.warpTopVisible : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Warp to Top"
        aria-label="Warp back to the top of the page"
        data-string="magnetic"
        data-string-strength="0.35"
        data-string-radius="50"
      >
        ▲
      </button>
    </aside>
  );
}

