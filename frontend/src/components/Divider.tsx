"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Divider.module.css';

if (typeof window !== "undefined") { gsap.registerPlugin(ScrollTrigger); }

export function Divider() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Draw lines outward
      gsap.fromTo('.divider-line', 
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 95%",
            toggleActions: "restart none none reverse"
          }
        }
      );

      // Rotate icon
      gsap.fromTo('.divider-icon',
        { rotation: -90, scale: 0, opacity: 0 },
        {
          rotation: 180,
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 95%",
            toggleActions: "restart none none reverse"
          }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.dividerContainer} ref={containerRef}>
      <div className={styles.conduitWrapper}>
        <div className={`divider-line ${styles.line} ${styles.left}`}></div>
        <div 
          className={`divider-icon ${styles.transformerNode}`}
          data-string="magnetic"
          data-string-strength="0.4"
          data-string-radius="60"
          title="Electrical Junction Node"
        >
          <div className={styles.nodeCore}></div>
          <div className={styles.nodePulse}></div>
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.8" fill="none">
            {/* High-voltage electrical diamond junction */}
            <path d="M12 2L20 12L12 22L4 12Z" stroke="var(--color-accent)" />
            <circle cx="12" cy="12" r="3" fill="var(--color-accent-amber)" />
          </svg>
        </div>
        <div className={`divider-line ${styles.line} ${styles.right}`}></div>
      </div>
    </div>
  );
}
