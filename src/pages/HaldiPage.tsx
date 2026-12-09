import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Flower2, MapPin } from 'lucide-react';
import bloomMarigoldImg from '../assets/custom/bloom-marigold.webp';
import bloomRoseImg from '../assets/custom/bloom-rose.webp';
import haldiImg from '../assets/custom/haldi-urli.webp';
import petalMarigoldImg from '../assets/custom/petal-marigold.webp';
import petalRoseImg from '../assets/custom/petal-rose.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import {
  FloralCardCorners,
  GoldDiamondDivider,
  MandalaWatermark,
  ToranGarland,
} from '../components/OrnamentSVGs';
import { useLanguage } from '../context/LanguageContext';
import { t, VENUES, WEDDING_DATA } from '../data/weddingData';

/**
 * Fun With Haldi — Warm Golden Champagne & Heritage Rose Ivory Elegance Theme
 */
export const HaldiPage: React.FC = () => {
  const { lang } = useLanguage();
  const ceremony = WEDDING_DATA.ceremonies.find((c) => c.id === 'haldi')!;
  const [petalBurstKey, setPetalBurstKey] = useState(0);

  return (
    <div className="relative">
      {petalBurstKey > 0 && (
        <div
          key={petalBurstKey}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.img
              key={i}
              src={i % 3 === 0 ? petalRoseImg : petalMarigoldImg}
              alt=""
              style={{ left: `${(i * 41 + 6) % 94}%` }}
              initial={{ y: -30, x: 0, opacity: 1 }}
              animate={{
                y: '110vh',
                rotate: i % 2 === 0 ? 360 : -360,
                x: [0, i % 2 === 0 ? 22 : -22, i % 2 === 0 ? -12 : 12, 0],
                opacity: [1, 1, 0],
              }}
              transition={{ duration: 2.5 + (i % 4) * 0.45, ease: 'easeIn' }}
              className="absolute top-0 h-7 w-7 object-contain drop-shadow-sm"
            />
          ))}
        </div>
      )}

      {/* 1. Warm Champagne-Gold Hero (#F8F5EC -> #E6DCC8 -> #DFCFAF) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F5EC] via-[#F2E9D6] to-[#E6DCC8] pb-20 text-center text-[#2D181C]">
        <ToranGarland />
        <MandalaWatermark className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 opacity-45" />

        <div className="relative z-10 mx-auto max-w-3xl px-5 pt-6 sm:px-6 sm:pt-10">
          <p className="eyebrow text-[#8A6B36]">
            {lang === 'gu' ? 'પ્રસંગ ૨ · હળદર અને ભોજન' : 'Celebration 2 of 4 · Golden Haldi'}
          </p>

          <div className="mx-auto my-6 flex items-center justify-center gap-4 sm:my-8">
            <img
              src={bloomMarigoldImg}
              alt=""
              aria-hidden="true"
              className="float-soft hidden h-16 w-16 object-contain sm:block"
            />
            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-4 border-[#C9A76A] bg-[#F8F5EC] p-5 shadow-[0_0_0_10px_rgba(201,167,106,0.25)] sm:h-72 sm:w-72 sm:p-8">
              <img
                src={haldiImg}
                alt="Fun With Haldi brass urli and floral garlands"
                className="h-full w-full object-contain"
              />
            </div>
            <img
              src={bloomRoseImg}
              alt=""
              aria-hidden="true"
              className="float-soft hidden h-16 w-16 object-contain sm:block"
              style={{ animationDelay: '0.8s' }}
            />
          </div>

          <h1 className="font-display text-5xl font-light text-[#7A2E3A] sm:text-7xl">
            {t(ceremony.title, lang)}
          </h1>
          <p className="mt-2 font-display text-2xl italic text-[#8A6B36] sm:text-3xl">
            {t(ceremony.subtitle, lang)}
          </p>
          <GoldDiamondDivider className="my-6" />
          <p className="eyebrow text-[#695054]">
            {t(ceremony.date, lang)} · {t(ceremony.time, lang)}
          </p>

          <button
            type="button"
            onClick={() => setPetalBurstKey((k) => k + 1)}
            className="btn-festive mt-6 cursor-pointer"
          >
            <Flower2 className="h-4 w-4 text-[#EFE0BE]" />
            {lang === 'gu' ? 'ફૂલોનો વરસાદ કરો' : 'Shower Haldi & Rose Petals'}
          </button>
        </div>
      </section>

      {/* 2. Three Key Info Cards */}
      <section className="bg-aurora-light mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="festive-card px-6 py-10 text-center">
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A76A] text-[#2D181C]">
              <CalendarDays className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#8A6B36]">{lang === 'gu' ? 'તારીખ' : 'Date'}</p>
            <p className="mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(ceremony.date, lang)}
            </p>
            <p className="mt-1 text-xs font-light text-[#695054]">{t(ceremony.hinduTithi, lang)}</p>
          </div>

          <div className="festive-card px-6 py-10 text-center">
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A76A] text-[#2D181C]">
              <Clock className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#8A6B36]">{lang === 'gu' ? 'સમય' : 'Time'}</p>
            <p className="mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(ceremony.time, lang)}
            </p>
            <p className="mt-1 text-xs font-light text-[#695054]">
              {lang === 'gu' ? 'બપોરે ૧૨:૦૦ ભોજન' : 'Lunch at 12:00 PM'}
            </p>
          </div>

          <div className="festive-card px-6 py-10 text-center">
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A76A] text-[#2D181C]">
              <MapPin className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#8A6B36]">{lang === 'gu' ? 'સ્થળ' : 'Venue'}</p>
            <p className="mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(VENUES.rudraksh.name, lang)}
            </p>
            <p className="mt-1 text-xs font-light text-[#695054]">
              {t(VENUES.rudraksh.address, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Champagne Programme Band */}
      <section className="bg-champagne px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center">
            <img src={royalHathiImg} alt="Royal Elephant" className="float-soft w-60 sm:w-80" />
          </div>

          <div className="space-y-5">
            <p className="eyebrow text-center text-[#7A2E3A] md:text-left">
              {lang === 'gu' ? 'વિધિ ક્રમ' : 'The Programme'}
            </p>
            {ceremony.rituals.map((step) => (
              <div key={step.title.en} className="festive-card px-6 py-5">
                <span className="inline-block rounded-full bg-[#C9A76A] px-3.5 py-1 text-xs font-medium text-[#2D181C]">
                  {t(step.timeOrOrder, lang)}
                </span>
                <h3 className="mt-2 font-display text-2xl font-light text-[#2D181C]">
                  {t(step.title, lang)}
                </h3>
                <p className="mt-1 text-sm font-light text-[#695054]">{t(step.description, lang)}</p>
              </div>
            ))}

            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={ceremony.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'ભોજન સ્થળ નકશો' : 'Open location in Maps'}
              </a>
              <a
                href={ceremony.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-festive"
              >
                {lang === 'gu' ? 'કેલેન્ડરમાં ઉમેરો' : 'Add to Calendar'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
