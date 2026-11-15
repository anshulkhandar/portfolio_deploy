"use client";
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Lamp.module.css';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface LampProps {
  onSurgeStateChange?: (isSurging: boolean) => void;
}

export function Lamp({ onSurgeStateChange }: LampProps) {
  const lampRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roomFlashRef = useRef<HTMLDivElement>(null);
  const bulbGlowRef = useRef<SVGCircleElement>(null);
  const filamentRef = useRef<SVGPathElement>(null);
  const [powerStatus, setPowerStatus] = useState<'NORMAL' | 'SURGE' | 'BROWNOUT'>('NORMAL');

  // Sparks array managed via ref for 60fps canvas performance
  const sparksRef = useRef<Spark[]>([]);
  const isLoopingRef = useRef(false);
  const loopTriggerRef = useRef<(() => void) | null>(null);

  // Function to emit sparks from the loose wire joint at (170, 225) on canvas
  const triggerSparkShower = (count = 14) => {
    // Emitter origin corresponds to socket/loose wire joint
    const originX = 170;
    const originY = 225;
    
    const colors = ['#ffffff', '#fff3b0', '#ffcc00', '#ff7700', '#ff3300'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI) + (Math.PI * 0.1); // Directed mostly downwards/outwards
      const speed = Math.random() * 5.5 + 2.5;

      sparksRef.current.push({
        x: originX + (Math.random() - 0.5) * 8,
        y: originY + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.035 + 0.018,
        size: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    loopTriggerRef.current?.();
  };

  useEffect(() => {
    // 1. Initial swing and gentle ambient pendulum idle
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo('.lamp-wrapper', 
        { 
          rotation: -45, 
          transformOrigin: "top center", 
          y: -150 
        },
        { 
          rotation: 0, 
          y: 0, 
          duration: 2.8, 
          ease: "elastic.out(1, 0.4)",
          delay: 0.5
        }
      );

      // Continuous gentle idle sway
      tl.to('.lamp-wrapper', {
        rotation: 2.5,
        transformOrigin: "top center",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, lampRef);

    // 2. On-Demand Spark Particle Physics Loop (Zero CPU when idle)
    let animId: number;
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = 340;
      canvas.height = 450;
      const ctx2d = canvas.getContext('2d');

      const renderSparks = () => {
        if (!ctx2d) return;
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);

        const sparks = sparksRef.current;
        if (sparks.length === 0) {
          isLoopingRef.current = false;
          return;
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.18; // Gravity
          s.vx *= 0.98; // Air drag
          s.alpha -= s.decay;

          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          // Draw spark particle with glowing trail
          ctx2d.save();
          ctx2d.globalAlpha = Math.max(0, s.alpha);
          ctx2d.fillStyle = s.color;
          ctx2d.beginPath();
          ctx2d.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.restore();
        }

        animId = requestAnimationFrame(renderSparks);
      };

      loopTriggerRef.current = () => {
        if (!isLoopingRef.current) {
          isLoopingRef.current = true;
          animId = requestAnimationFrame(renderSparks);
        }
      };
    }

    // 3. Electrical Brownout & Spark Surge Scheduler (Random intervals)
    let flickerTimeout: NodeJS.Timeout;

    const executeElectricalSurge = () => {
      setPowerStatus('SURGE');
      onSurgeStateChange?.(true);
      triggerSparkShower(Math.floor(Math.random() * 8 + 10));

      // Smooth, atmospheric electrical surge sequence (readable and cinematic)
      const surgeTl = gsap.timeline({
        onComplete: () => {
          setPowerStatus('NORMAL');
          onSurgeStateChange?.(false);
          scheduleNextSurge();
        }
      });

      // 1. Gentle voltage dip (0.2s): Bulb dims to glowing filament, sparks erupt
      surgeTl
        .to(roomFlashRef.current, { opacity: 0.12, duration: 0.2, ease: "power1.inOut" })
        .to(bulbGlowRef.current, { opacity: 0.25, duration: 0.2 }, 0)
        .to(filamentRef.current, { stroke: '#ff5500', strokeWidth: 1.5, duration: 0.2 }, 0)
        // 2. Voltage arc surge (0.25s): Warm light bloom & sparks cascade
        .add(() => triggerSparkShower(8))
        .to(roomFlashRef.current, { opacity: 0.85, duration: 0.25, ease: "power2.out" })
        .to(bulbGlowRef.current, { opacity: 1, duration: 0.25 }, "<")
        .to(filamentRef.current, { stroke: '#ffffff', strokeWidth: 3.2, duration: 0.25 }, "<")
        // 3. Secondary micro-flutter (0.18s)
        .to(roomFlashRef.current, { opacity: 0.35, duration: 0.18 })
        .to(bulbGlowRef.current, { opacity: 0.55, duration: 0.18 }, "<")
        .to(filamentRef.current, { stroke: '#ffcc00', strokeWidth: 2.2, duration: 0.18 }, "<")
        // 4. Smooth recovery back to warm incandescent steady state (0.5s)
        .to(roomFlashRef.current, { opacity: 0.4, duration: 0.5, ease: "power2.out" })
        .to(bulbGlowRef.current, { opacity: 0.75, duration: 0.5, ease: "power2.out" }, "<")
        .to(filamentRef.current, { stroke: 'var(--color-accent)', strokeWidth: 2, duration: 0.5 }, "<");
    };

    const scheduleNextSurge = () => {
      const delay = Math.random() * 4500 + 4000; // 4 to 8.5 seconds
      flickerTimeout = setTimeout(executeElectricalSurge, delay);
    };

    scheduleNextSurge();

    return () => {
      ctx.revert();
      cancelAnimationFrame(animId);
      clearTimeout(flickerTimeout);
    };
  }, [onSurgeStateChange]);

  // Manual interactive spark trigger (Click to jolt loose wire)
  const handleJoltWire = () => {
    triggerSparkShower(20);
    onSurgeStateChange?.(true);
    gsap.fromTo('.lamp-wrapper', 
      { rotation: (Math.random() - 0.5) * 8 },
      { rotation: 0, duration: 1.2, ease: "elastic.out(1, 0.3)" }
    );
    if (roomFlashRef.current && bulbGlowRef.current && filamentRef.current) {
      gsap.timeline({
        onComplete: () => {
          onSurgeStateChange?.(false);
        }
      })
        .to(roomFlashRef.current, { opacity: 0.95, duration: 0.2, ease: "power2.out" })
        .to(bulbGlowRef.current, { opacity: 1, duration: 0.2 }, 0)
        .to(filamentRef.current, { stroke: '#ffffff', strokeWidth: 3.5, duration: 0.2 }, 0)
        .to(roomFlashRef.current, { opacity: 0.4, duration: 0.6, ease: "power2.out" })
        .to(bulbGlowRef.current, { opacity: 0.75, duration: 0.6 }, "<")
        .to(filamentRef.current, { stroke: 'var(--color-accent)', strokeWidth: 2, duration: 0.6 }, "<");
    }
  };

  return (
    <div className={styles.lampContainer} ref={lampRef} aria-label="Industrial swinging lamp with electrical sparks">
      
      {/* Interactive Click Target to jolt the loose wire and trigger sparks */}
      <div 
        className={styles.clickableArea} 
        onClick={handleJoltWire}
        title="⚡ Loose wire connection — click to jolt circuit"
      />

      {/* Sparks Particle Canvas (Emits real glowing electrical sparks) */}
      <canvas ref={canvasRef} className={styles.sparkCanvas} />

      {/* Ambient Room Light Flash (Illuminates grid/room during power surges) */}
      <div ref={roomFlashRef} className={styles.roomFlashLight} />

      {/* Power Grid Status Badge */}
      <div className={styles.powerStatusTag}>
        <span>{powerStatus === 'SURGE' ? '⚡ VOLTAGE SPIKE' : '230V // INTERMITTENT'}</span>
      </div>

      <div className={`lamp-wrapper ${styles.lampWrapper}`}>
        <svg 
          viewBox="0 0 150 350" 
          className={styles.lampSvg}
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Blazing Bulb Inner Glow */}
            <radialGradient id="bulbCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff8e7" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#F2AF29" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#ff5500" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#AD343E" stopOpacity="0" />
            </radialGradient>

            {/* Industrial Socket Metal Gradient */}
            <linearGradient id="socketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a2a2a" />
              <stop offset="50%" stopColor="#1a1a1a" />
              <stop offset="100%" stopColor="#0d0d0d" />
            </linearGradient>
          </defs>

          {/* 1. Hanging Braided Electrical Cord */}
          <line x1="75" y1="0" x2="75" y2="215" stroke="#333333" strokeWidth="4" />
          <line x1="75" y1="0" x2="75" y2="215" stroke="#555555" strokeWidth="1.5" strokeDasharray="3 4" />

          {/* 2. Loose Exposed Copper Wire (The source of sparks!) */}
          <path 
            d="M 75 208 Q 84 212 80 220 Q 86 224 82 230" 
            stroke="#ff9900" 
            strokeWidth="1.5" 
            fill="none"
            strokeLinecap="round"
          />

          {/* 3. Industrial Socket & Metal Fixture */}
          <path d="M60 215 L90 215 L95 245 L55 245 Z" fill="url(#socketGrad)" stroke="#444" strokeWidth="1.5" />
          <rect x="52" y="245" width="46" height="12" rx="2" fill="#181818" stroke="#444" strokeWidth="1.2" />
          {/* Socket Screws */}
          <circle cx="58" cy="251" r="1.5" fill="#888" />
          <circle cx="92" cy="251" r="1.5" fill="#888" />

          {/* 4. Bulb Glass Envelope (Edison Teardrop Bulb) */}
          <path 
            d="M 64 257 C 64 257 50 270 50 285 C 50 302 61 315 75 315 C 89 315 100 302 100 285 C 100 270 86 257 86 257 Z" 
            fill="rgba(255, 255, 255, 0.03)" 
            stroke="rgba(224, 224, 206, 0.3)" 
            strokeWidth="1.5" 
          />

          {/* Glass Specular Reflection Highlight */}
          <path d="M 56 276 Q 54 286 60 298" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" strokeLinecap="round" fill="none" />

          {/* 5. Glowing Tungsten Filament (Loops & Coils) */}
          {/* Support Rods */}
          <line x1="70" y1="257" x2="70" y2="274" stroke="#888" strokeWidth="1" />
          <line x1="80" y1="257" x2="80" y2="274" stroke="#888" strokeWidth="1" />
          
          {/* Double Loop Filament (Glows dynamically) */}
          <path 
            ref={filamentRef}
            className="tungstenFilament"
            d="M 70 274 Q 65 284 72 292 Q 75 280 78 292 Q 85 284 80 274" 
            stroke="var(--color-accent)" 
            strokeWidth="2" 
            strokeLinecap="round"
            fill="none" 
            style={{ transition: 'stroke 0.1s ease, stroke-width 0.1s ease' }}
          />

          {/* 6. Bulb Radial Glow Aura */}
          <circle 
            ref={bulbGlowRef}
            className="lamp-glow" 
            cx="75" 
            cy="285" 
            r="70" 
            fill="url(#bulbCoreGlow)" 
            opacity="0.75"
          />
        </svg>
      </div>
    </div>
  );
}
