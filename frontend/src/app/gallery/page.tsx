"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '@/components/Navigation';
import { fetchGallery } from '@/lib/api';
import styles from './Gallery.module.css';

if (typeof window !== "undefined") { gsap.registerPlugin(ScrollTrigger); }

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchGallery().then(setImages);
  }, []);

  useEffect(() => {
    if (!images.length) return;
    
    let ctx = gsap.context(() => {
      // Intro animation
      gsap.from('.gallery-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });

      // Staggered image reveal
      const items = gsap.utils.toArray('.gallery-item');
      items.forEach((item: any, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: "power2.out"
        });
      });
    }, galleryRef);

    return () => ctx.revert();
  }, [images]);

  return (
    <main ref={galleryRef}>
      <Navigation />
      
      <section className={styles.galleryHero}>
        <div className="container">
          <h1 className={`gallery-title ${styles.title}`}>Professional Gallery</h1>
          <p className={`gallery-title ${styles.subtitle}`}>A collection of moments, events, and behind-the-scenes.</p>
        </div>
      </section>

      <section className={styles.galleryGrid}>
        <div className={`container ${styles.gridContainer}`}>
          {images.map((img) => (
            <div key={img._id} className={`gallery-item ${styles.imageWrapper}`}>
              {/* Using a standard img tag with object-fit for simplicity without next/image domains config */}
              <img src={img.imageUrl} alt={img.title || 'Gallery image'} className={styles.image} />
              
              <div className={styles.overlay}>
                <h3 className={styles.imageTitle}>{img.title}</h3>
                {img.description && <p className={styles.imageDesc}>{img.description}</p>}
              </div>
            </div>
          ))}
          
          {!images.length && (
            <div className={styles.emptyState}>Loading gallery...</div>
          )}
        </div>
      </section>
    </main>
  );
}
