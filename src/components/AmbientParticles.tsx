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
    const count = 18;
    return Array.from({ length: count }).map((_, i) => {
      const useMarigold = theme === 'haldi' ? i % 3 !== 0 : i % 2 === 1;
      const duration = 10 + (i % 5) * 1.8;
      return {
        id: i,
        left: (i * 37 + 4) % 95,
        size: 18 + (i % 4) * 4,
        duration,
        // Negative delay pre-seeds petals immediately across mobile & desktop screens on first load
        delay: -((i * 1.15) % duration),
        sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
        imgSrc: useMarigold ? petalMarigoldImg : petalRoseImg,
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
        duration: 4.5 + (i % 4) * 1.2,
        delay: -(i * 0.65),
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {/* Golden shimmer fireflies rendered cleanly over page backdrops */}
      {orbs.map((o) => (
        <span
          key={`orb-${o.id}`}
          style={{
            left: `${o.left}%`,
            top: `${o.top}%`,
            width: o.size,
            height: o.size,
            animationDuration: `${o.duration}s`,
            animationDelay: `${o.delay}s`,
          }}
          className="ambient-bokeh absolute rounded-full bg-[#C9A76A]/45 blur-[1px]"
        />
      ))}

      {/* Real painted falling rose & marigold petals (GPU CSS keyframe works reliably on all mobile browsers) */}
      {petals.map((p) => (
        <img
          key={p.id}
          src={p.imgSrc}
          alt=""
          loading="eager"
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
          className="ambient-petal-fall absolute -top-12 object-contain drop-shadow-sm"
        />
      ))}
    </div>
  );
};
