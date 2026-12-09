import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import dholakShehnaiImg from '../assets/custom/dholak-shehnai.webp';
import ganeshaImg from '../assets/custom/ganesha-ivory.webp';
import royalGhodaImg from '../assets/custom/royal-ghoda.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import {
  AgniHavanKundSymbol,
  DiyaLampSymbol,
  MangalKalashSymbol,
  SaptapadiSymbol,
  SathiyaSymbol,
} from '../components/HinduWeddingSymbols';
import { FloralCardCorners } from '../components/OrnamentSVGs';
import { WeddingFireshowVarmala } from '../components/WeddingFireshowVarmala';
import { useLanguage } from '../context/LanguageContext';
import { t, VENUES, WEDDING_DATA } from '../data/weddingData';

/**
 * Wedding Day — Light Ivory Elegance Royal Darbar Theme
 * Spotlights Dulha, Dulhan & Marwadi Mahel with aerial fireshow, Varmala, & Hindu wedding symbols.
 */
export const WeddingDayPage: React.FC = () => {
  const { lang } = useLanguage();
  const ceremony = WEDDING_DATA.ceremonies.find((c) => c.id === 'wedding')!;

  return (
    <div className="text-[#2D181C]">
      {/* 1. Light Ivory Fireshow + Marwadi Mahel + Animated Varmala Cutouts */}
      <WeddingFireshowVarmala lang={lang} />

      {/* 2. Illuminated Light Darbar Sacred Hindu Trio Cards */}
      <section className="bg-aurora-light mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3.5 sm:mb-9 sm:gap-6">
          <SathiyaSymbol className="h-8 w-8 sm:h-10 sm:w-10" />
          <MangalKalashSymbol className="h-9 w-9 sm:h-11 sm:w-11" />
          <img src={ganeshaImg} alt="Lord Ganesha" decoding="async" className="float-soft h-14 w-auto sm:h-16" />
          <AgniHavanKundSymbol className="h-9 w-9 sm:h-11 sm:w-11" />
          <SaptapadiSymbol className="h-8 w-8 sm:h-10 sm:w-10" />
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="festive-card px-6 py-10 text-center"
          >
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
              <CalendarDays className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow relative z-10 mt-4 text-[#8A6B36]">
              {lang === 'gu' ? 'શુભ તારીખ' : 'Date'}
            </p>
            <p className="relative z-10 mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(ceremony.date, lang)}
            </p>
            <p className="relative z-10 mt-1 text-xs font-light text-[#695054]">
              {t(ceremony.hinduTithi, lang)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="festive-card px-6 py-10 text-center"
          >
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
              <Clock className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow relative z-10 mt-4 text-[#8A6B36]">
              {lang === 'gu' ? 'મુહુર્ત સમય' : 'Muhurat'}
            </p>
            <p className="relative z-10 mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {lang === 'gu' ? 'જાન ૪:૩૦ · હસ્ત મેળાપ ૭:૦૦' : 'Jaan 4:30 PM · 7:00 PM'}
            </p>
            <p className="relative z-10 mt-1 text-xs font-light text-[#695054]">Indian Standard Time</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="festive-card px-6 py-10 text-center"
          >
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
              <MapPin className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow relative z-10 mt-4 text-[#8A6B36]">
              {lang === 'gu' ? 'લગ્ન સ્થળ' : 'Venue'}
            </p>
            <p className="relative z-10 mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(VENUES.rudraksh.name, lang)}
            </p>
            <p className="relative z-10 mt-1 text-xs font-light text-[#695054]">
              {t(VENUES.rudraksh.address, lang)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Champagne Royal Baraat & Hast Melap Programme Band */}
      <section className="bg-champagne px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center gap-5">
            <img
              src={royalGhodaImg}
              alt="Ceremonial Baraat Horse"
              decoding="async"
              className="float-soft w-56 -scale-x-100 sm:w-72"
            />
            <div className="flex w-full items-center justify-center gap-3 sm:gap-4">
              <img
                src={dholakShehnaiImg}
                alt="Baraat Dholak & Shehnai"
                decoding="async"
                className="w-[42%] max-w-[165px] sm:w-44 sm:max-w-none"
              />
              <img
                src={royalHathiImg}
                alt="Royal Hathi"
                decoding="async"
                className="float-soft w-[42%] max-w-[165px] opacity-95 sm:w-44 sm:max-w-none"
                style={{ animationDelay: '0.9s' }}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <DiyaLampSymbol className="h-8 w-8" />
              <p className="eyebrow text-[#7A2E3A]">
                {lang === 'gu' ? 'શાહી લગ્ન કાર્યક્રમ' : 'The Programme'}
              </p>
              <SathiyaSymbol className="h-8 w-8" />
            </div>

            {ceremony.rituals.map((step, i) => (
              <motion.div
                key={step.title.en}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="festive-card px-6 py-5"
              >
                <span className="inline-block rounded-full bg-[#7A2E3A] px-3.5 py-1 text-xs text-[#F8F5EC]">
                  {t(step.timeOrOrder, lang)}
                </span>
                <h3 className="mt-2 font-display text-2xl font-light text-[#2D181C]">
                  {t(step.title, lang)}
                </h3>
                <p className="mt-1 text-sm font-light text-[#695054]">
                  {t(step.description, lang)}
                </p>
              </motion.div>
            ))}

            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={VENUES.jasoliya.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'જાન પ્રસ્થાન સ્થળ' : 'Jaan Departure Map'}
              </a>
              <a
                href={VENUES.rudraksh.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'રૂદ્રાક્ષ ફાર્મ નકશો' : 'Hast Melap Venue Map'}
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
