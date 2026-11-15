"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './SkillGridModal.module.css';

export interface SkillItem {
  _id?: string;
  name: string;
  category?: string;
}

interface SkillGridModalProps {
  skills: SkillItem[];
  onClose: () => void;
}

export function SkillGridModal({ skills, onClose }: SkillGridModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Extract unique categories dynamically from database skills
  const categories = useMemo(() => {
    const catSet = new Set<string>();
    skills.forEach((s) => {
      if (s.category && s.category.trim()) {
        catSet.add(s.category.trim());
      }
    });
    return ['All', ...Array.from(catSet)];
  }, [skills]);

  // Filter skills based on active category and optional search query
  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory =
        activeCategory === 'All' || skill.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        skill.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    });
  }, [skills, activeCategory, searchQuery]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={styles.modalBackdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="All Technical Skills and Arsenal"
    >
      <div
        className={styles.modalWindow}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Blueprint Grid */}
        <div className={styles.blueprintBg} />

        {/* Modal Header */}
        <div className={styles.modalHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.headerBadge}>
              <span className={styles.badgeDot} />
              <span>ARSENAL // 02</span>
            </div>
            <h3 className={styles.modalTitle}>Technical Expertise</h3>
          </div>

          <div className={styles.headerRight}>
            <button
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close skills dialog"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Category Tabs & Quick Search Filter */}
        <div className={styles.filterBar}>
          <div className={styles.categoryTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.categoryTab} ${
                  activeCategory === cat ? styles.categoryTabActive : ''
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
              aria-label="Filter skills by keyword"
            />
          </div>
        </div>

        {/* Scrollable Typographic Grid Viewport */}
        <div className={styles.gridScrollArea}>
          {filteredSkills.length > 0 ? (
            <div className={styles.skillsGrid}>
              {filteredSkills.map((skill, idx) => (
                <div
                  key={skill._id || `${skill.name}-${idx}`}
                  className={styles.skillCard}
                >
                  {/* Amber Floodlight Aura on Hover */}
                  <div className={styles.cardGlowAura} />

                  {/* High-Impact Fancy Skill Name - Pure, bold, zero numeric clutter */}
                  <h4 className={styles.skillName}>{skill.name}</h4>

                  {/* Circuit Terminal Indicator */}
                  <div className={styles.circuitNode}>
                    <div className={styles.nodeRing} />
                    <div className={styles.nodeDot} />
                  </div>

                  {/* Neon Electrical Conduit Line along Bottom Edge */}
                  <div className={styles.conduitLine} />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p>No technologies found matching &ldquo;{searchQuery}&rdquo;.</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className={styles.modalFooter}>
          <div>
            SHOWING <span className={styles.footerCount}>{filteredSkills.length}</span> OF{' '}
            <span className={styles.footerCount}>{skills.length}</span> SKILLS
          </div>
          <button type="button" className={styles.doneBtn} onClick={onClose}>
            Done ✕
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
