"use client";
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './SkillSpiderMesh.module.css';

interface SkillItem {
  _id?: string;
  name: string;
  category?: string;
}

interface SkillSpiderMeshProps {
  skills: SkillItem[];
  onClose: () => void;
}

interface WebNode {
  skill: SkillItem;
  x: number;
  y: number;
  ring: number;
  angle: number;
  textAnchor: 'start' | 'end' | 'middle';
  textDx: number;
  textDy: number;
}

interface WebLine {
  id: string;
  sourceIdx: number;
  targetIdx: number;
  d: string;
}

export function SkillSpiderMesh({ skills, onClose }: SkillSpiderMeshProps) {
  const [mounted, setMounted] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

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

  // Subtle interactive 3D mouse parallax over the mesh
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 12, // subtle X-axis tilt
      ry: nx * 12   // subtle Y-axis tilt
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setHoveredIdx(null);
  };

  // Dynamic layout calculations for any number of skills N
  const { nodes, lines, ringRadii } = useMemo(() => {
    const total = skills.length;
    if (total === 0) return { nodes: [], lines: [], ringRadii: [] };

    const cx = 500;
    const cy = 500;

    // Determine ring distribution based on dataset size
    let ringConfigs: { count: number; radius: number; offset: number }[] = [];

    if (total <= 10) {
      ringConfigs = [
        { count: total, radius: 340, offset: -Math.PI / 2 }
      ];
    } else if (total <= 18) {
      const r1Count = Math.floor(total * 0.42);
      const r2Count = total - r1Count;
      ringConfigs = [
        { count: r1Count, radius: 230, offset: -Math.PI / 2 },
        { count: r2Count, radius: 380, offset: -Math.PI / 2 + Math.PI / r2Count }
      ];
    } else {
      const r1Count = Math.max(5, Math.round(total * 0.24));
      const r2Count = Math.max(7, Math.round(total * 0.38));
      const r3Count = total - r1Count - r2Count;
      ringConfigs = [
        { count: r1Count, radius: 180, offset: -Math.PI / 2 },
        { count: r2Count, radius: 300, offset: -Math.PI / 2 + Math.PI / r2Count },
        { count: r3Count, radius: 420, offset: -Math.PI / 2 + Math.PI / (r3Count * 2) }
      ];
    }

    const calculatedNodes: WebNode[] = [];
    const radii: number[] = ringConfigs.map(c => c.radius);
    let skillCursor = 0;

    // Calculate node coordinates on concentric rings
    ringConfigs.forEach((config, ringIdx) => {
      for (let i = 0; i < config.count && skillCursor < total; i++) {
        const angle = config.offset + (i * 2 * Math.PI) / config.count;
        const x = cx + config.radius * Math.cos(angle);
        const y = cy + config.radius * Math.sin(angle);

        // Determine text anchor and offset based on radial position
        let textAnchor: 'start' | 'end' | 'middle' = 'middle';
        let textDx = 0;
        let textDy = 0;

        const cosVal = Math.cos(angle);
        const sinVal = Math.sin(angle);

        if (cosVal > 0.3) {
          textAnchor = 'start';
          textDx = 14;
          textDy = 5;
        } else if (cosVal < -0.3) {
          textAnchor = 'end';
          textDx = -14;
          textDy = 5;
        } else {
          textAnchor = 'middle';
          textDx = 0;
          textDy = sinVal > 0 ? 20 : -14;
        }

        calculatedNodes.push({
          skill: skills[skillCursor],
          x,
          y,
          ring: ringIdx,
          angle,
          textAnchor,
          textDx,
          textDy
        });

        skillCursor++;
      }
    });

    // Generate spider web lines:
    // 1. Ring perimeter chords (connecting nodes on the same ring)
    // 2. Radial spokes connecting center to inner ring, and between adjacent rings
    // 3. Smooth curved filaments toward center for authentic spider-web tension
    const calculatedLines: WebLine[] = [];

    // Connect nodes along the same concentric ring
    let ringStartIdx = 0;
    ringConfigs.forEach((config) => {
      const ringEndIdx = ringStartIdx + config.count;
      for (let i = ringStartIdx; i < ringEndIdx; i++) {
        const nextIdx = i === ringEndIdx - 1 ? ringStartIdx : i + 1;
        if (calculatedNodes[i] && calculatedNodes[nextIdx]) {
          const n1 = calculatedNodes[i];
          const n2 = calculatedNodes[nextIdx];
          
          // Slight curve toward center like a spider web filament
          const midX = (n1.x + n2.x) / 2;
          const midY = (n1.y + n2.y) / 2;
          const bendFactor = 0.88;
          const cpX = cx + (midX - cx) * bendFactor;
          const cpY = cy + (midY - cy) * bendFactor;

          calculatedLines.push({
            id: `ring-${i}-${nextIdx}`,
            sourceIdx: i,
            targetIdx: nextIdx,
            d: `M ${n1.x.toFixed(1)} ${n1.y.toFixed(1)} Q ${cpX.toFixed(1)} ${cpY.toFixed(1)} ${n2.x.toFixed(1)} ${n2.y.toFixed(1)}`
          });
        }
      }
      ringStartIdx = ringEndIdx;
    });

    // Connect radial spokes between inner and outer rings
    if (ringConfigs.length > 1) {
      const r1Count = ringConfigs[0].count;
      for (let i = 0; i < r1Count; i++) {
        const innerNode = calculatedNodes[i];
        if (!innerNode) continue;

        // Find nearest node in next ring
        let nearestIdx = r1Count;
        let minDist = Infinity;
        for (let j = r1Count; j < calculatedNodes.length; j++) {
          const outerNode = calculatedNodes[j];
          if (outerNode.ring === innerNode.ring + 1) {
            const dist = Math.hypot(outerNode.x - innerNode.x, outerNode.y - innerNode.y);
            if (dist < minDist) {
              minDist = dist;
              nearestIdx = j;
            }
          }
        }

        if (calculatedNodes[nearestIdx]) {
          const target = calculatedNodes[nearestIdx];
          calculatedLines.push({
            id: `spoke-${i}-${nearestIdx}`,
            sourceIdx: i,
            targetIdx: nearestIdx,
            d: `M ${innerNode.x.toFixed(1)} ${innerNode.y.toFixed(1)} L ${target.x.toFixed(1)} ${target.y.toFixed(1)}`
          });
        }
      }
    }

    return { nodes: calculatedNodes, lines: calculatedLines, ringRadii: radii };
  }, [skills]);

  // Active skill info
  const activeSkill = hoveredIdx !== null && nodes[hoveredIdx] ? nodes[hoveredIdx].skill : null;

  if (!mounted) return null;

  return createPortal(
    <div 
      className={styles.modalBackdrop} 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Technical Skill Spider Web"
    >
      <div 
        className={styles.modalWindow}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Blueprint Grid & Glow */}
        <div className={styles.blueprintBg} />
        <div className={styles.centerGlow} />

        {/* Modal Header */}
        <div className={styles.modalHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.headerBadge}>
              <span className={styles.badgeDot} />
              <span>SKILL MATRIX // 02</span>
            </div>
            <h3 className={styles.modalTitle}>Technical Arsenal</h3>
            <span className={styles.headerSubtitle}>Interactive Circuit Constellation</span>
          </div>

          <div className={styles.headerRight}>
            <div className={styles.nodeCountTag}>
              NODES: <span className={styles.nodeCountValue}>{skills.length}</span>
            </div>
            <button 
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close skills dialog"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Interactive Spider Mesh Viewport */}
        <div 
          ref={viewportRef}
          className={styles.meshViewport}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <svg 
            className={styles.svgMesh} 
            viewBox="0 0 1000 1000"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            }}
          >
            <defs>
              <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <radialGradient id="hubGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#221e14" />
                <stop offset="100%" stopColor="#0b0d11" />
              </radialGradient>
            </defs>

            {/* Concentric Spider Web Polygon / Circle Guideways */}
            {ringRadii.map((r, rIdx) => (
              <circle
                key={`ring-${rIdx}`}
                cx="500"
                cy="500"
                r={r}
                className={styles.meshRing}
              />
            ))}

            {/* Radial Spokes from Center to Outer Rings */}
            {nodes.map((node, nIdx) => (
              <line
                key={`center-spoke-${nIdx}`}
                x1="500"
                y1="500"
                x2={node.x}
                y2={node.y}
                className={styles.meshSpoke}
              />
            ))}

            {/* Spider Web Curved Filaments */}
            {lines.map((line) => {
              const isConnectedToHovered = hoveredIdx !== null && 
                (line.sourceIdx === hoveredIdx || line.targetIdx === hoveredIdx);

              return (
                <path
                  key={line.id}
                  d={line.d}
                  className={`${styles.meshCurve} ${isConnectedToHovered ? styles.meshCurveActive : ''}`}
                />
              );
            })}

            {/* Central Energy Hub with Radar Ring & Active Focus HUD */}
            <g className={styles.centerHubGroup}>
              {/* Outer Rotating Reticle */}
              <circle 
                cx="500" 
                cy="500" 
                r="95" 
                className={styles.centerHubRingOuter} 
              />
              
              {/* Core Terminal Disk */}
              <circle 
                cx="500" 
                cy="500" 
                r="82" 
                className={styles.centerHubRingInner} 
              />
              
              {/* Center Dot */}
              <circle 
                cx="500" 
                cy="500" 
                r="4" 
                className={styles.centerHubCore} 
              />

              {/* Dynamic Center HUD Typography */}
              {activeSkill ? (
                <>
                  <text 
                    x="500" 
                    y="492" 
                    className={styles.centerSkillTitle}
                  >
                    {activeSkill.name}
                  </text>
                  <text 
                    x="500" 
                    y="516" 
                    className={styles.centerSkillMeta}
                  >
                    CIRCUIT // ACTIVE NODE
                  </text>
                </>
              ) : (
                <>
                  <text 
                    x="500" 
                    y="492" 
                    className={styles.centerSkillTitle}
                    style={{ fontSize: '15px' }}
                  >
                    CIRCUIT MATRIX
                  </text>
                  <text 
                    x="500" 
                    y="514" 
                    className={styles.centerSkillMeta}
                  >
                    HOVER TO TRACE WEB
                  </text>
                </>
              )}
            </g>

            {/* Skill Nodes on the Spider Web */}
            {nodes.map((node, idx) => {
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isHovered;

              return (
                <g
                  key={`node-${idx}-${node.skill.name}`}
                  className={`${styles.nodeGroup} ${isHovered ? styles.nodeActive : ''} ${isDimmed ? styles.nodeDimmed : ''}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseOver={() => setHoveredIdx(idx)}
                  onPointerOver={() => setHoveredIdx(idx)}
                  onTouchStart={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                >
                  {/* Invisible generous hit target for effortless interaction */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="24" 
                    className={styles.nodeHitArea} 
                  />

                  {/* Concentric Pulse Ring on Hover */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="10" 
                    className={styles.nodePulseRing} 
                  />

                  {/* Node Base Circle */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="6.5" 
                    className={styles.nodeDotBase} 
                  />

                  {/* Node Center Dot */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r="2.5" 
                    className={styles.nodeDotCenter} 
                  />

                  {/* Fancy Skill Typography - NO Numbers, ONLY the Skill Highlighted */}
                  <text
                    x={node.x + node.textDx}
                    y={node.y + node.textDy}
                    textAnchor={node.textAnchor}
                    className={styles.nodeText}
                  >
                    {node.skill.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Modal Footer */}
        <div className={styles.modalFooter}>
          <div className={styles.footerLeft}>
            <span className={styles.footerHint}>[HOVER]</span>
            <span>TRACE NEURAL FILAMENTS &amp; HIGHLIGHT SKILL NODES</span>
          </div>
          <button className={styles.doneBtn} onClick={onClose}>
            Close Matrix ✕
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
