import React, { useMemo } from 'react';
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
  imgSrc: string;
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
  const petals = useMemo<PetalSpec[]>(() => {
    const count = 12;
    return Array.from({ length: count }).map((_, i) => {
      const useMarigold = theme === 'haldi' ? i % 3 !== 0 : i % 2 === 1;
      const duration = 10 + (i % 5) * 1.8;
      return {
        id: i,
        left: (i * 37 + 4) % 95,
        size: 18 + (i % 4) * 4,
        duration,
        delay: -((i * 1.35) % duration),
        sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
        imgSrc: useMarigold ? petalMarigoldImg : petalRoseImg,
      };
    });
  }, [theme]);

  const orbs = useMemo<ShimmerOrb[]>(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        left: (i * 29 + 11) % 92,
        top: (i * 23 + 12) % 86,
        size: 10 + (i % 3) * 4,
        duration: 5 + (i % 3) * 1.4,
        delay: -(i * 0.8),
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden contain-strict"
      aria-hidden="true"
    >
      {/* Pure radial-gradient golden bokeh orbs (zero CSS blur pass for smooth 120Hz scroll) */}
      {orbs.map((o) => (
        <span
          key={`orb-${o.id}`}
          style={{
            left: `${o.left}%`,
            top: `${o.top}%`,
            width: o.size,
            height: o.size,
            background: 'radial-gradient(circle, rgba(201,167,106,0.55) 0%, rgba(201,167,106,0) 72%)',
            animationDuration: `${o.duration}s`,
            animationDelay: `${o.delay}s`,
          }}
          className="ambient-bokeh absolute rounded-full"
        />
      ))}

      {/* Real painted falling rose & marigold petals (GPU translate3d only, zero filter drop-shadow) */}
      {petals.map((p) => (
        <img
          key={p.id}
          src={p.imgSrc}
          alt=""
          loading="eager"
          decoding="async"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--petal-sway': `${p.sway}px`,
            } as React.CSSProperties
          }
          className="ambient-petal-fall absolute -top-12 object-contain"
        />
      ))}
    </div>
  );
};
