import React from 'react';
import { motion } from 'framer-motion';
import floralCornerImg from '../assets/custom/floral-corner.webp';
import floralToranImg from '../assets/custom/floral-toran.webp';

export const MandalaWatermark: React.FC<{ className?: string; dark?: boolean }> = ({
  className = '',
  dark = false,
}) => {
  const stroke = dark ? 'rgba(239,224,190,0.22)' : 'rgba(122,46,58,0.12)';
  const inner = dark ? 'rgba(201,167,106,0.2)' : 'rgba(201,167,106,0.22)';

  return (
    <motion.svg
      viewBox="0 0 240 240"
      className={`pointer-events-none select-none ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke={stroke} strokeWidth="0.7" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="94" stroke={inner} strokeWidth="0.6" />
      <circle cx="120" cy="120" r="62" stroke={stroke} strokeWidth="0.6" />
      <circle cx="120" cy="120" r="28" stroke={inner} strokeWidth="0.6" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / 16} 120 120)`}>
          <path
            d="M120 10 C128 38, 128 54, 120 72 C112 54, 112 38, 120 10 Z"
            stroke={stroke}
            strokeWidth="0.65"
          />
          <circle cx="120" cy="82" r="1.6" fill={inner} />
        </g>
      ))}
    </motion.svg>
  );
};

export const GoldDiamondDivider: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => {
  const stroke = dark ? 'rgba(239,224,190,0.6)' : 'rgba(201,167,106,0.85)';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-20" style={{ backgroundColor: stroke }} />
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
        <path d="M8 1 L13 8 L8 15 L3 8 Z" stroke={stroke} strokeWidth="1" />
        <circle cx="8" cy="8" r="1.6" fill={dark ? '#EFE0BE' : '#7A2E3A'} />
      </svg>
      <span className="h-px w-14 sm:w-20" style={{ backgroundColor: stroke }} />
    </div>
  );
};

export const FloralCardCorners: React.FC<{ sizeClass?: string }> = ({
  sizeClass = 'w-16 sm:w-22',
}) => (
  <>
    <div
      className={`pointer-events-none absolute left-[4px] top-[4px] z-[1] select-none ${sizeClass}`}
      aria-hidden="true"
    >
      <img src={floralCornerImg} alt="" className="petal-sway block h-auto w-full" />
    </div>
    <div
      className={`pointer-events-none absolute bottom-[4px] right-[4px] z-[1] origin-center rotate-180 select-none ${sizeClass}`}
      aria-hidden="true"
    >
      <img src={floralCornerImg} alt="" className="petal-sway block h-auto w-full" />
    </div>
  </>
);

/** Realistic hand-painted botanical Indian Toran garland of mango leaves, roses, marigolds & mogra */
export const ToranGarland: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`toran-swing pointer-events-none h-14 w-full select-none bg-repeat-x bg-top sm:h-20 ${className}`}
    style={{
      backgroundImage: `url(${floralToranImg})`,
      backgroundSize: 'auto 100%',
    }}
    aria-hidden="true"
  />
);
