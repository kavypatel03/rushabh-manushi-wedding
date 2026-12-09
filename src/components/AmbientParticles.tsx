import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import petalMarigoldImg from '../assets/custom/petal-marigold.webp';
import petalRoseImg from '../assets/custom/petal-rose.webp';

export type ParticleTheme = 'royal' | 'haldi' | 'sangeet';

interface PetalSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  spin: number;
  imgSrc: string;
  hideMobile: boolean;
}

interface ShimmerOrb {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
}

export const AmbientParticles: React.FC<{ theme: ParticleTheme }> = ({ theme }) => {
  const prefersReduced = useReducedMotion();

  const petals = useMemo<PetalSpec[]>(() => {
    const count = 20;
    return Array.from({ length: count }).map((_, i) => {
      const useMarigold = theme === 'haldi' ? i % 3 !== 0 : i % 2 === 1;
      return {
        id: i,
        left: (i * 39 + 4) % 96,
        size: 18 + (i % 4) * 5,
        duration: 10 + (i % 5) * 2.1,
        delay: (i % 7) * 1.1,
        sway: (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 12),
        spin: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90),
        imgSrc: useMarigold ? petalMarigoldImg : petalRoseImg,
        hideMobile: i % 2 === 1,
      };
    });
  }, [theme]);

  const orbs = useMemo<ShimmerOrb[]>(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        left: (i * 23 + 9) % 92,
        top: (i * 19 + 12) % 86,
        size: 6 + (i % 3) * 4,
        duration: 4.5 + (i % 4) * 1.4,
        delay: i * 0.45,
      })),
    []
  );

  if (prefersReduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {/* Soft eye-catching golden shimmer fireflies so light cards feel alive */}
      {orbs.map((o) => (
        <motion.span
          key={`orb-${o.id}`}
          style={{ left: `${o.left}%`, top: `${o.top}%`, width: o.size, height: o.size }}
          className="absolute rounded-full bg-[#C9A76A]/45 blur-[1px]"
          animate={{
            y: [0, -24, 0],
            scale: [0.6, 1.3, 0.6],
            opacity: [0.15, 0.68, 0.15],
          }}
          transition={{
            duration: o.duration,
            delay: o.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Real painted falling rose & marigold petals */}
      {petals.map((p) => (
        <motion.img
          key={p.id}
          src={p.imgSrc}
          alt=""
          style={{ left: `${p.left}%`, width: p.size, height: p.size }}
          className={`absolute -top-10 object-contain opacity-0 drop-shadow-sm ${
            p.hideMobile ? 'max-sm:hidden' : ''
          }`}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.sway, -p.sway * 0.55, 0],
            rotate: [0, p.spin],
            opacity: [0, 0.85, 0.78, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
