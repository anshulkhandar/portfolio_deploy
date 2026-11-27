"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Contact.module.css';
import { API_URL } from '@/lib/api';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      });

      // 1. Telemetry badge & title reveal
      tl.fromTo(".contact-badge",
        { opacity: 0, x: -25 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
      )
      .fromTo(".contact-title",
        { y: 45, opacity: 0, skewY: 4 },
        { y: 0, opacity: 1, skewY: 0, duration: 0.85, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(".contact-sub",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(".contact-email",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      // 2. Form panel elevation
      .fromTo(".contact-form-panel",
        { y: 45, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      // 3. Form fields stagger in
      .fromTo(".form-group",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" },
        "-=0.4"
      )
      // 4. Submit button spring pop
      .fromTo(".submit-btn",
        { scale: 0.85, opacity: 0, y: 15 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(2)" },
        "-=0.2"
      );
      
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) throw new Error('Failed to send message');
      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    gsap.to(e.target.previousElementSibling, { y: -3, color: "var(--color-accent)", duration: 0.25 });
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!e.target.value) {
      gsap.to(e.target.previousElementSibling, { y: 0, color: "var(--color-text-muted)", duration: 0.25 });
    }
  };

  return (
    <section id="contact" className={styles.contactSection} ref={sectionRef}>
      <div className={styles.ambientGlow} />
      <div className="container">
        <div className={styles.grid}>
          <div className="contact-info">
            <div className={`contact-badge ${styles.statusBadge}`} data-string="parallax" data-string-parallax="-0.08">
              <span className={styles.statusDot} />
              <span>Telegraph Terminal // Live Channel</span>
            </div>
            <h2 className={`contact-title ${styles.title}`}>
              Let's <span className={styles.titleAccent}>Talk.</span>
            </h2>
            <p className={`contact-sub ${styles.subtitle}`}>
              Open for full-stack engineering opportunities, ambitious startup architectures, and high-impact collaborations.
            </p>
            <div 
              className={`contact-email ${styles.contactDetails}`}
              data-string="tilt | spotlight"
              data-string-tilt-max="5"
            >
              <p>anshulkhandar@gmail.com</p>
            </div>
          </div>
          
          <div className="contact-form">
            <form 
              onSubmit={handleSubmit} 
              className={`contact-form-panel ${styles.form}`}
              data-string="tilt | spotlight"
              data-string-tilt-max="4"
            >
              <div className={`form-group ${styles.inputGroup}`}>
                <label htmlFor="name" style={{ display: 'block' }}>Name</label>
                <input type="text" id="name" name="name" required onFocus={handleFocus} onBlur={handleBlur} />
              </div>
              <div className={`form-group ${styles.inputGroup}`}>
                <label htmlFor="email" style={{ display: 'block' }}>Email</label>
                <input type="email" id="email" name="email" required onFocus={handleFocus} onBlur={handleBlur} />
              </div>
              <div className={`form-group ${styles.inputGroup}`}>
                <label htmlFor="subject" style={{ display: 'block' }}>Subject</label>
                <input type="text" id="subject" name="subject" required onFocus={handleFocus} onBlur={handleBlur} />
              </div>
              <div className={`form-group ${styles.inputGroup}`}>
                <label htmlFor="message" style={{ display: 'block' }}>Message</label>
                <textarea id="message" name="message" rows={5} required onFocus={handleFocus} onBlur={handleBlur}></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`submit-btn ${styles.submitBtn}`} 
                disabled={status === 'loading'}
                data-string="magnetic"
                data-string-strength="0.35"
                data-string-radius="75"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
              
              {status === 'success' && <p className={styles.successMsg}>Message sent successfully!</p>}
              {status === 'error' && <p className={styles.errorMsg}>Failed to send. Please try again.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
