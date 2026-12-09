import React, { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import { useLanguage } from '../context/LanguageContext';
import { t, WEDDING_DATA } from '../data/weddingData';
import { MandalaWatermark, ToranGarland } from './OrnamentSVGs';

interface RoyalEntranceProps {
  isOpen: boolean;
  onUnveil: (withSound: boolean) => void;
}

export const RoyalEntrance: React.FC<RoyalEntranceProps> = ({ isOpen, onUnveil }) => {
  const { lang, setLang } = useLanguage();
  const [animatingOpen, setAnimatingOpen] = useState(false);
  const [unmounted, setUnmounted] = useState(isOpen);

  useEffect(() => {
    if (!isOpen && !unmounted) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
  }, [isOpen, unmounted]);

  if (unmounted) return null;

  const handleOpen = (withSound: boolean) => {
    if (animatingOpen) return;
    setAnimatingOpen(true);
    window.setTimeout(() => {
      onUnveil(withSound);
    }, 150);
    window.setTimeout(() => {
      setUnmounted(true);
    }, 1350);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Invitation cover"
    >
      {/* Left Gatefold Door (Deep Heritage Burgundy #7A2E3A -> #551E27) */}
      <div
        className={`relative h-full w-1/2 overflow-hidden border-r border-[#C9A76A]/60 bg-festive transition-transform duration-[1300ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
          animatingOpen ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <img
          src={royalHathiImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 w-24 opacity-70 sm:bottom-8 sm:left-10 sm:w-56 sm:opacity-85"
        />
      </div>

      {/* Right Gatefold Door */}
      <div
        className={`relative h-full w-1/2 overflow-hidden border-l border-[#C9A76A]/60 bg-festive transition-transform duration-[1300ms] ease-[cubic-bezier(0.7,0,0.2,1)] ${
          animatingOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <img
          src={royalHathiImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 w-24 -scale-x-100 opacity-70 sm:bottom-8 sm:right-10 sm:w-56 sm:opacity-85"
        />
      </div>

      {/* Top Swinging Toran */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 transition-opacity duration-500 ${
          animatingOpen ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <ToranGarland />
      </div>

      {/* Giant Faint Gold Mandala */}
      <MandalaWatermark
        dark
        className={`absolute left-1/2 top-1/2 z-10 h-[min(120vw,44rem)] w-[min(120vw,44rem)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
          animatingOpen ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Centered Invitation Title & Seal */}
      <div
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          animatingOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="mb-6 inline-flex items-center gap-1 rounded-full border border-[#C9A76A]/55 bg-[#461820]/80 p-1 text-xs backdrop-blur-sm">
          <Languages className="ml-2 h-3.5 w-3.5 text-[#EFE0BE]" />
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              lang === 'en' ? 'bg-[#EFE0BE] font-medium text-[#551E27]' : 'text-[#F8F5EC]/80'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('gu')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              lang === 'gu' ? 'bg-[#EFE0BE] font-medium text-[#551E27]' : 'text-[#F8F5EC]/80'
            }`}
          >
            ગુજરાતી
          </button>
        </div>

        <p className="eyebrow text-[#EFE0BE]">{t(WEDDING_DATA.invocations.primary, lang)}</p>

        <h1
          className={`mt-4 font-light tracking-wide text-[#F8F5EC] ${
            lang === 'en'
              ? 'font-calligraphy text-[3rem] leading-[1.15] sm:text-8xl'
              : 'font-display text-4xl sm:text-7xl'
          }`}
        >
          {t(WEDDING_DATA.couple.groom.name, lang)}{' '}
          <span className="gold-text">&amp;</span>{' '}
          {t(WEDDING_DATA.couple.bride.name, lang)}
        </h1>

        <p className="eyebrow mt-3 max-w-xs text-[#EFE0BE]/85 sm:mt-4 sm:max-w-none">
          {t(WEDDING_DATA.brand.weddingDateDisplay, lang)} · {t(WEDDING_DATA.brand.city, lang)}
        </p>

        <button
          type="button"
          onClick={() => handleOpen(true)}
          className="seal-pulse mt-7 flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#C9A76A] bg-[#551E27] px-2 text-center text-[#EFE0BE] shadow-2xl transition-transform duration-300 hover:scale-105 sm:mt-10 sm:h-28 sm:w-28"
        >
          <span className="eyebrow text-[0.58rem] leading-relaxed tracking-[0.22em]">
            {lang === 'gu' ? 'પત્રિકા' : 'OPEN'}
          </span>
          <span className="eyebrow text-[0.58rem] leading-relaxed tracking-[0.22em]">
            {lang === 'gu' ? 'ખોલો' : 'INVITATION'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleOpen(false)}
          className="mt-5 cursor-pointer text-xs tracking-widest text-[#EFE0BE]/70 underline-offset-4 transition hover:text-[#EFE0BE] hover:underline"
        >
          {lang === 'gu' ? 'સંગીત વગર પ્રવેશ કરો' : 'Enter quietly'}
        </button>
      </div>
    </div>
  );
};
