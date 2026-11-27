"use client";
import React, { useEffect } from 'react';
import { Navigation } from "@/components/Navigation";
import { ScrollHUD } from "@/components/ScrollHUD";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Divider } from "@/components/Divider";

export default function Home() {
  // Guaranteed Reset to Top (Hero Section) on Every Refresh / Load
  useEffect(() => {
    // 1. Tell browser not to restore previous scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // 2. Remove lingering URL hash (#experience, #projects) on full reload
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }

    // 3. Immediately reset scroll position to 0, 0
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // 4. Enforce tick reset to override any browser frame buffer
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 15);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <ScrollHUD />
      <Navigation />
      <Hero />
      <Divider />
      <Skills />
      <Education />
      <Divider />
      <Experience />
      <Divider />
      <Projects />
      <Divider />
      <Contact />
    </main>
  );
}
