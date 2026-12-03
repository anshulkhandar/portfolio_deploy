"use client";
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import styles from './Navigation.module.css';

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // 1. Navigation header drops down smoothly
      tl.fromTo(navRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
      )
      // 2. Logo mark and text reveal
      .fromTo(".nav-logo-item",
        { opacity: 0, x: -15 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
        "-=0.6"
      )
      // 3. Nav links stagger in
      .fromTo(".nav-link-item",
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" },
        "-=0.4"
      );

    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <header className={styles.header} ref={navRef}>
      <div className="container">
        <nav className={styles.nav}>
          <div className={`nav-logo-item ${styles.logo}`} data-string="magnetic" data-string-strength="0.25" data-string-radius="50">
            <Link href="/">
              <span className={styles.logoMark}>A</span>
              <span className={styles.logoText}>ANSHUL KHANDAR</span>
            </Link>
          </div>
          
          <ul className={styles.navLinks}>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.2" data-string-radius="45">
              <Link href="/#expertise">Expertise</Link>
            </li>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.2" data-string-radius="45">
              <Link href="/#education">Education</Link>
            </li>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.2" data-string-radius="45">
              <Link href="/#experience">Experience</Link>
            </li>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.2" data-string-radius="45">
              <Link href="/#projects">Projects</Link>
            </li>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.2" data-string-radius="45">
              <Link href="/gallery">Gallery</Link>
            </li>
            <li className="nav-link-item" data-string="magnetic" data-string-strength="0.3" data-string-radius="60">
              <Link href="/#contact" className={styles.contactBtn}>Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
