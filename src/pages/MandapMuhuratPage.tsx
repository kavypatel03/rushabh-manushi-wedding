import React from 'react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import bloomMarigoldImg from '../assets/custom/bloom-marigold.webp';
import bloomRoseImg from '../assets/custom/bloom-rose.webp';
import ganeshaImg from '../assets/custom/ganesha-ivory.webp';
import mandapImg from '../assets/custom/mandap-muhurat.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import { DiyaLampSymbol, MangalKalashSymbol, SathiyaSymbol } from '../components/HinduWeddingSymbols';
import {
  FloralCardCorners,
  GoldDiamondDivider,
  MandalaWatermark,
  ToranGarland,
} from '../components/OrnamentSVGs';
import { useLanguage } from '../context/LanguageContext';
import { t, WEDDING_DATA } from '../data/weddingData';

export const MandapMuhuratPage: React.FC = () => {
  const { lang } = useLanguage();
  const ceremony = WEDDING_DATA.ceremonies.find((c) => c.id === 'mandap')!;

  return (
    <div>
      <section className="relative overflow-hidden bg-festive pb-20 text-center text-[#F8F5EC]">
        <ToranGarland />
        <MandalaWatermark dark className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 opacity-50" />

        <div className="relative z-10 mx-auto max-w-3xl px-5 pt-6 sm:px-6 sm:pt-10">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <SathiyaSymbol dark className="h-7 w-7 sm:h-8 sm:w-8" />
            <p className="eyebrow text-[#EFE0BE]">
              {lang === 'gu' ? 'પ્રસંગ ૧ · મંગલ પ્રારંભ' : 'Celebration 1 of 4'}
            </p>
            <SathiyaSymbol dark className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>

          <div className="mx-auto my-6 flex items-center justify-center gap-4 sm:my-8">
            <img
              src={bloomMarigoldImg}
              alt=""
              aria-hidden="true"
              className="float-soft hidden h-16 w-16 object-contain sm:block"
            />
            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-4 border-[#C9A76A] bg-[#F8F5EC] p-5 shadow-[0_0_0_10px_rgba(201,167,106,0.22)] sm:h-72 sm:w-72 sm:p-8">
              <img
                src={mandapImg}
                alt="Mandap Muhurat brass kalash and canopy"
                className="h-full w-full object-contain"
              />
            </div>
            <img
              src={bloomRoseImg}
              alt=""
              aria-hidden="true"
              className="float-soft hidden h-16 w-16 object-contain sm:block"
              style={{ animationDelay: '0.7s' }}
            />
          </div>

          <h1 className="font-display text-5xl font-light sm:text-7xl">
            {t(ceremony.title, lang)}
          </h1>
          <p className="mt-2 font-display text-2xl italic text-[#EFE0BE] sm:text-3xl">
            {t(ceremony.subtitle, lang)}
          </p>
          <GoldDiamondDivider dark className="my-6" />
          <p className="eyebrow text-[#F8F5EC]/85">
            {t(ceremony.date, lang)} · {t(ceremony.time, lang)}
          </p>
        </div>
      </section>

      <section className="bg-aurora-light mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="festive-card px-6 py-10 text-center">
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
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
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
              <Clock className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#8A6B36]">{lang === 'gu' ? 'સમય' : 'Time'}</p>
            <p className="mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(ceremony.time, lang)}
            </p>
            <p className="mt-1 text-xs font-light text-[#695054]">Indian Standard Time</p>
          </div>

          <div className="festive-card px-6 py-10 text-center">
            <FloralCardCorners sizeClass="w-16 sm:w-20" />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#7A2E3A] text-[#EFE0BE]">
              <MapPin className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#8A6B36]">{lang === 'gu' ? 'સ્થળ' : 'Venue'}</p>
            <p className="mt-1.5 font-display text-2xl font-light text-[#2D181C]">
              {t(ceremony.venueName, lang)}
            </p>
            <p className="mt-1 text-xs font-light text-[#695054]">{t(ceremony.venueAddress, lang)}</p>
          </div>
        </div>
      </section>

      <section className="bg-champagne px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center gap-6">
            <img src={ganeshaImg} alt="Lord Ganesha" className="float-soft w-44 sm:w-52" />
            <img src={royalHathiImg} alt="Royal Elephant" className="w-52 opacity-90 sm:w-64" />
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <MangalKalashSymbol className="h-9 w-9" />
              <p className="eyebrow text-[#8A6B36]">
                {lang === 'gu' ? 'વિધિ ક્રમ' : 'The Programme'}
              </p>
              <DiyaLampSymbol className="h-8 w-8" />
            </div>
            {ceremony.rituals.map((step) => (
              <div key={step.title.en} className="festive-card px-6 py-5">
                <span className="inline-block rounded-full bg-[#7A2E3A] px-3.5 py-1 text-xs text-[#F8F5EC]">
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
                {lang === 'gu' ? 'ગૂગલ મેપ્સમાં ખોલો' : 'Open location in Maps'}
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
