import React from 'react';
import { motion } from 'framer-motion';

interface SymbolProps {
  className?: string;
  dark?: boolean;
}

/**
 * Auspicious Gujarati Sathiya (Traditional Hindu Wedding Swastik with 4 Bindis & Lotus Corners)
 */
export const SathiyaSymbol: React.FC<SymbolProps> = ({ className = 'h-10 w-10', dark = false }) => {
  const primary = dark ? '#EFE0BE' : '#7A2E3A';
  const gold = '#C9A76A';

  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      {/* Outer scalloped ornamental frame */}
      <circle cx="40" cy="40" r="36" stroke={gold} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="40" cy="40" r="31" stroke={primary} strokeWidth="1" strokeOpacity="0.45" />

      {/* Traditional Curved Gujarati Sathiya Arms */}
      <path
        d="M40 16 V64 M16 40 H64 M40 16 Q54 14 58 24 M64 40 Q66 54 56 58 M40 64 Q26 66 22 56 M16 40 Q14 26 24 22"
        stroke={primary}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Four Auspicious Kumkum Bindis */}
      <circle cx="29" cy="29" r="2.6" fill={gold} />
      <circle cx="51" cy="29" r="2.6" fill={gold} />
      <circle cx="51" cy="51" r="2.6" fill={gold} />
      <circle cx="29" cy="51" r="2.6" fill={gold} />
      <circle cx="40" cy="40" r="2.4" fill={gold} />
    </svg>
  );
};

/**
 * Sacred Mangal Kalash with Mango Leaves & Coconut
 */
export const MangalKalashSymbol: React.FC<SymbolProps> = ({
  className = 'h-12 w-12',
  dark = false,
}) => {
  const burgundy = dark ? '#EFE0BE' : '#7A2E3A';
  const gold = '#C9A76A';

  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      {/* Five auspicious mango leaves */}
      <path d="M40 30 C30 16, 18 18, 26 32 Z" fill="#8A7E57" stroke={gold} strokeWidth="0.8" />
      <path d="M40 30 C50 16, 62 18, 54 32 Z" fill="#8A7E57" stroke={gold} strokeWidth="0.8" />
      <path d="M40 28 C34 10, 46 10, 40 28 Z" fill="#9E9064" stroke={gold} strokeWidth="0.8" />
      {/* Sacred Coconut */}
      <ellipse cx="40" cy="24" rx="8.5" ry="11" fill="#7D4E38" stroke={gold} strokeWidth="1" />
      <circle cx="40" cy="22" r="2.2" fill="#A63446" />
      {/* Brass & Gold Kalash Pot */}
      <path
        d="M27 33 H53 C59 42, 57 58, 46 65 H34 C23 58, 21 42, 27 33 Z"
        fill={gold}
        stroke={burgundy}
        strokeWidth="1.5"
      />
      {/* Sacred Kumkum Bands & Swastik mark */}
      <path d="M25 43 H55" stroke={burgundy} strokeWidth="2.8" />
      <path d="M26 49 H54" stroke="#F8F5EC" strokeWidth="1.4" />
      <ellipse cx="40" cy="66.5" rx="11" ry="2.5" fill={burgundy} />
    </svg>
  );
};

/**
 * Sacred Vedic Agni Havan Kund (For Wedding Day & Mangal Pheras)
 */
export const AgniHavanKundSymbol: React.FC<SymbolProps> = ({
  className = 'h-12 w-12',
  dark = false,
}) => {
  const baseStroke = dark ? '#EFE0BE' : '#7A2E3A';

  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      {/* Animated Sacred Flames */}
      <motion.path
        d="M40 12 C48 22, 50 32, 40 42 C30 32, 32 22, 40 12 Z"
        fill="#C9A76A"
        animate={{ scaleY: [1, 1.1, 0.96, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '40px 42px' }}
      />
      <motion.path
        d="M40 20 C45 27, 45 34, 40 41 C35 34, 35 27, 40 20 Z"
        fill="#EFE0BE"
        animate={{ scaleY: [1, 1.14, 1] }}
        transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '40px 41px' }}
      />
      {/* Sacred Samidha Wood */}
      <path d="M25 43 L55 47 M25 47 L55 43" stroke="#7D4E38" strokeWidth="3" strokeLinecap="round" />
      {/* Stepped Brick/Brass Havan Kund */}
      <rect x="20" y="45" width="40" height="7" rx="1.5" fill="#C9A76A" stroke={baseStroke} strokeWidth="1.2" />
      <rect x="25" y="52" width="30" height="7" rx="1.5" fill={baseStroke} stroke="#C9A76A" strokeWidth="1.2" />
      <rect x="16" y="59" width="48" height="7" rx="2" fill="#C9A76A" stroke={baseStroke} strokeWidth="1.2" />
    </svg>
  );
};

/**
 * Saptapadi Sacred Lotus & Seven Steps Medallion
 */
export const SaptapadiSymbol: React.FC<SymbolProps> = ({
  className = 'h-12 w-12',
  dark = false,
}) => {
  const stroke = dark ? '#EFE0BE' : '#7A2E3A';
  const gold = '#C9A76A';

  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="35" stroke={gold} strokeWidth="1.2" />
      {/* Seven Sacred Steps Arc */}
      {[0, 1, 2, 3, 4, 5, 6].map((step) => {
        const angle = (-60 + step * 20) * (Math.PI / 180);
        const cx = 40 + Math.sin(angle) * 24;
        const cy = 44 - Math.cos(angle) * 24;
        return <circle key={step} cx={cx} cy={cy} r="2.3" fill={gold} />;
      })}
      {/* Auspicious Paduka / Lotus Center */}
      <path
        d="M40 30 C46 36, 48 44, 40 53 C32 44, 34 36, 40 30 Z"
        fill={stroke}
        fillOpacity="0.2"
        stroke={stroke}
        strokeWidth="1.4"
      />
      <circle cx="40" cy="44" r="3.2" fill={gold} />
    </svg>
  );
};

/**
 * Animated Glowing Deepak / Brass Oil Diya
 */
export const DiyaLampSymbol: React.FC<SymbolProps> = ({
  className = 'h-10 w-10',
  dark = false,
}) => {
  const bowl = dark ? '#EFE0BE' : '#7A2E3A';
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M32 10 C37 18, 37 26, 32 32 C27 26, 27 18, 32 10 Z"
        fill="#E6B25E"
        animate={{ scaleY: [1, 1.12, 0.95, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 32px' }}
      />
      <path d="M32 17 C34.5 22, 34.5 27, 32 31 C29.5 27, 29.5 22, 32 17 Z" fill="#FFF7D6" />
      <path
        d="M14 34 H50 C48 45, 41 51, 32 51 C23 51, 16 45, 14 34 Z"
        fill="#C9A76A"
        stroke={bowl}
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="52" rx="10" ry="2" fill={bowl} />
    </svg>
  );
};

/**
 * Auspicious Om & Lotus Crest
 */
export const OmLotusCrest: React.FC<SymbolProps> = ({ className = 'h-10 w-24', dark = false }) => {
  const color = dark ? '#EFE0BE' : '#7A2E3A';
  const gold = '#C9A76A';
  return (
    <svg viewBox="0 0 120 48" className={className} fill="none" aria-hidden="true">
      <path d="M8 24 H38 M82 24 H112" stroke={gold} strokeWidth="1" />
      <circle cx="60" cy="24" r="17" stroke={gold} strokeWidth="1.2" />
      <text
        x="60"
        y="30"
        textAnchor="middle"
        fontSize="19"
        fill={color}
        fontFamily="serif"
      >
        ॐ
      </text>
    </svg>
  );
};
