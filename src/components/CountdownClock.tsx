import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WEDDING_DATA } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const CountdownClock: React.FC = () => {
  const { lang } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_DATA.brand.countdownTargetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_DATA.brand.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.isPast) {
    return (
      <p className="font-display text-2xl font-light italic text-[#EFE0BE]">
        {lang === 'gu' ? 'શુભ વિવાહ મહોત્સવનો પ્રારંભ!' : 'The Wedding Celebrations Have Begun'}
      </p>
    );
  }

  const units = [
    { label: lang === 'gu' ? 'દિવસ' : 'Days', value: timeLeft.days },
    { label: lang === 'gu' ? 'કલાક' : 'Hours', value: timeLeft.hours },
    { label: lang === 'gu' ? 'મિનિટ' : 'Minutes', value: timeLeft.minutes },
    { label: lang === 'gu' ? 'સેકન્ડ' : 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div
      className="mx-auto grid max-w-2xl grid-cols-4 gap-2 sm:gap-6"
      aria-label="Countdown to Hast Melap"
    >
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-xl border border-[#C9A76A]/45 bg-[#551E27]/55 px-1.5 py-3 text-center shadow-[0_10px_28px_-14px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl sm:px-2 sm:py-5"
        >
          <p className="font-display text-2xl font-light tabular-nums text-[#EFE0BE] sm:text-5xl">
            {String(u.value).padStart(2, '0')}
          </p>
          <p className="eyebrow mt-1.5 text-[0.55rem] tracking-[0.08em] text-[#F8F5EC]/80 sm:mt-2 sm:text-[0.65rem] sm:tracking-[0.22em]">
            {u.label}
          </p>
        </div>
      ))}
    </div>
  );
};
