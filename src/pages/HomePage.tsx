import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import bloomMarigoldImg from '../assets/custom/bloom-marigold.webp';
import bloomRoseImg from '../assets/custom/bloom-rose.webp';
import dulhaVarmalaImg from '../assets/custom/dulha-varmala.webp';
import dulhanVarmalaImg from '../assets/custom/dulhan-varmala.webp';
import floralCornerImg from '../assets/custom/floral-corner.webp';
import ganeshaImg from '../assets/custom/ganesha-ivory.webp';
import haldiImg from '../assets/custom/haldi-urli.webp';
import mandapImg from '../assets/custom/mandap-muhurat.webp';
import marwadiMahelImg from '../assets/custom/marwadi-mahel.webp';
import royalGhodaImg from '../assets/custom/royal-ghoda.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import westernCoupleImg from '../assets/custom/western-couple-dance.webp';
import { CountdownClock } from '../components/CountdownClock';
import {
  AgniHavanKundSymbol,
  MangalKalashSymbol,
  OmLotusCrest,
  SaptapadiSymbol,
  SathiyaSymbol,
} from '../components/HinduWeddingSymbols';
import {
  FloralCardCorners,
  GoldDiamondDivider,
  MandalaWatermark,
  ToranGarland,
} from '../components/OrnamentSVGs';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, t, VENUES, WEDDING_DATA } from '../data/weddingData';

export const HomePage: React.FC = () => {
  const { lang } = useLanguage();

  const celebrationIllustrations: Record<string, React.ReactNode> = {
    mandap: (
      <img
        src={mandapImg}
        alt="Mandap Muhurat"
        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
      />
    ),
    haldi: (
      <img
        src={haldiImg}
        alt="Fun With Haldi"
        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
      />
    ),
    sangeet: (
      <img
        src={westernCoupleImg}
        alt="Western Party Night Sangeet Couple"
        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
      />
    ),
    wedding: (
      <div className="flex h-full w-full items-end justify-center transition-transform duration-700 group-hover:scale-110">
        <img src={dulhaVarmalaImg} alt="Rushabh" className="h-full w-auto object-contain" />
        <img src={dulhanVarmalaImg} alt="Manushi" className="-ml-5 h-full w-auto object-contain" />
      </div>
    ),
  };

  return (
    <div>
      {/* 1. HERO SECTION — GANESHA & SATHIYA INVOCATION + PALACE SCENE */}
      <section className="relative overflow-hidden bg-hero pt-1">
        <ToranGarland />

        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-between px-4 pt-6 text-center sm:min-h-[760px] sm:px-6 sm:pt-14">
          <MandalaWatermark className="absolute left-1/2 top-1/2 h-[min(145vw,52rem)] w-[min(145vw,52rem)] -translate-x-1/2 -translate-y-[56%]" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Lord Ganesha + Twin Auspicious Sathiya Symbols */}
            <div className="mb-3 flex items-center justify-center gap-3 sm:mb-4 sm:gap-6">
              <SathiyaSymbol className="h-7 w-7 sm:h-10 sm:w-10" />
              <img
                src={ganeshaImg}
                alt="Lord Ganesha"
                decoding="async"
                className="float-soft h-20 w-auto sm:h-28"
              />
              <SathiyaSymbol className="h-7 w-7 sm:h-10 sm:w-10" />
            </div>

            <p className="eyebrow text-[#7A2E3A]">{t(WEDDING_DATA.invocations.primary, lang)}</p>
            <p className="mt-3 max-w-xs text-sm font-light text-[#695054] sm:mt-4 sm:max-w-none sm:text-base">
              {lang === 'gu'
                ? 'નવાપરા પરિવાર આપને સહર્ષ આમંત્રિત કરે છે શુભ વિવાહમાં'
                : 'Navapara Parivar joyfully invites you to the wedding of'}
            </p>

            <h1
              className={`mt-3 font-light text-[#7A2E3A] sm:mt-4 ${
                lang === 'en'
                  ? 'font-calligraphy text-[3.1rem] leading-[1.1] sm:text-8xl lg:text-9xl'
                  : 'font-display text-5xl leading-[1.05] sm:text-8xl'
              }`}
            >
              {t(WEDDING_DATA.couple.groom.name, lang)}{' '}
              <span className="gold-text">&amp;</span>{' '}
              {t(WEDDING_DATA.couple.bride.name, lang)}
            </h1>

            <div className="my-5 flex items-center justify-center gap-4">
              <img src={bloomMarigoldImg} alt="" aria-hidden="true" className="h-7 w-7 object-contain" />
              <GoldDiamondDivider />
              <img src={bloomRoseImg} alt="" aria-hidden="true" className="h-7 w-7 object-contain" />
            </div>

            <p className="eyebrow text-[#2D181C]">{t(WEDDING_DATA.brand.weddingDateDisplay, lang)}</p>
            <p className="mt-1.5 font-display text-xl italic text-[#695054] sm:text-2xl">
              {t(WEDDING_DATA.brand.city, lang)}
            </p>
          </motion.div>

          {/* Bottom Palace + Properly Layered Flanking Hathi & Ghoda (z-20 in front of z-10 Mahel) */}
          <div className="relative z-10 mt-6 flex w-full max-w-5xl items-end justify-center sm:mt-8">
            <img
              src={royalHathiImg}
              alt="Ceremonial Royal Elephant"
              decoding="async"
              className="float-soft relative z-20 -mr-5 w-[24%] max-w-[100px] sm:-mr-14 sm:max-w-[195px]"
            />
            <img
              src={marwadiMahelImg}
              alt="Marwadi Palace"
              decoding="async"
              className="relative z-10 w-[56%] max-w-xl sm:w-[54%]"
            />
            <img
              src={royalGhodaImg}
              alt="Ceremonial Wedding Horse"
              decoding="async"
              className="float-soft relative z-20 -ml-5 w-[24%] max-w-[100px] sm:-ml-14 sm:max-w-[195px]"
              style={{ animationDelay: '0.8s' }}
            />
          </div>
        </div>
      </section>

      {/* 2. MANGAL PARINAY — HINDU MARRIAGE SYMBOLS + COUPLE & PARENTS */}
      <section className="bg-aurora-light relative overflow-hidden px-5 py-14 sm:px-6 sm:py-24">
        <img
          src={floralCornerImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 -top-4 w-20 opacity-75 sm:w-48 sm:opacity-90"
        />
        <img
          src={floralCornerImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-4 w-20 -scale-x-100 opacity-75 sm:w-48 sm:opacity-90"
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <OmLotusCrest className="mx-auto mb-2 h-9 w-24" />
          <p className="eyebrow text-[#8A6B36]">
            {lang === 'gu' ? 'મંગલ પરિણય' : 'Mangal Parinay'}
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light leading-relaxed text-[#695054] sm:text-base">
            {t(WEDDING_DATA.invocations.graceStatement, lang)}
          </p>

          <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
            <div>
              <p className="eyebrow text-[#8A6B36]">{t(WEDDING_DATA.couple.groom.honorific, lang)}</p>
              <h2
                className={`mt-1 font-light text-[#7A2E3A] ${
                  lang === 'en' ? 'font-calligraphy text-6xl sm:text-7xl' : 'font-display text-5xl'
                }`}
              >
                {t(WEDDING_DATA.couple.groom.name, lang)}
              </h2>
              <p className="mt-3 text-sm font-light text-[#695054]">
                {lang === 'gu' ? 'સુપુત્ર' : 'Son of'}
              </p>
              <p className="mt-1 font-display text-xl font-normal text-[#2D181C]">
                {t(WEDDING_DATA.couple.groom.parentsLine, lang)}
              </p>
            </div>

            <div className="float-soft mx-auto flex items-end justify-center">
              <img src={dulhaVarmalaImg} alt="Chi. Rushabh" className="h-44 w-auto sm:h-64" />
              <img src={dulhanVarmalaImg} alt="Chi. Manushi" className="-ml-5 h-44 w-auto sm:-ml-9 sm:h-64" />
            </div>

            <div>
              <p className="eyebrow text-[#8A6B36]">{t(WEDDING_DATA.couple.bride.honorific, lang)}</p>
              <h2
                className={`mt-1 font-light text-[#7A2E3A] ${
                  lang === 'en' ? 'font-calligraphy text-6xl sm:text-7xl' : 'font-display text-5xl'
                }`}
              >
                {t(WEDDING_DATA.couple.bride.name, lang)}
              </h2>
              <p className="mt-3 text-sm font-light text-[#695054]">
                {lang === 'gu' ? 'સુપુત્રી' : 'Daughter of'}
              </p>
              <p className="mt-1 font-display text-xl font-normal text-[#2D181C]">
                {t(WEDDING_DATA.couple.bride.parentsLine, lang)}
              </p>
              <p className="mt-0.5 text-xs text-[#695054]">
                {t(WEDDING_DATA.couple.bride.hometown, lang)}
              </p>
            </div>
          </div>

          {/* Sacred Hindu Marriage Symbol Strip */}
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-4 sm:mt-10 sm:gap-6">
            <MangalKalashSymbol className="h-10 w-10" />
            <SathiyaSymbol className="h-9 w-9" />
            <AgniHavanKundSymbol className="h-10 w-10" />
            <SaptapadiSymbol className="h-10 w-10" />
          </div>

          <GoldDiamondDivider className="my-6" />
          <p className="eyebrow text-[#695054]">{t(WEDDING_DATA.brand.hinduCalendar, lang)}</p>
        </div>
      </section>

      {/* 3. COUNTDOWN BAND */}
      <section className="relative overflow-hidden bg-festive px-6 py-16 text-center text-[#F8F5EC] sm:py-20">
        <MandalaWatermark dark className="absolute -left-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2" />
        <MandalaWatermark dark className="absolute -right-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="eyebrow mb-8 text-[#EFE0BE]">
            {lang === 'gu' ? 'હસ્ત મેળાપ શુભ મુહુર્ત' : 'Counting Down to the Hast Melap'}
          </p>
          <CountdownClock />
        </div>
      </section>

      {/* 4. THE CELEBRATIONS — 4 ARCHED JHAROKHA CARDS */}
      <section className="bg-aurora-light mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="text-center">
          <div className="mb-1 flex items-center justify-center gap-3">
            <img src={bloomMarigoldImg} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
            <p className="eyebrow text-[#8A6B36]">
              {lang === 'gu' ? 'માંગલિક પ્રસંગો' : 'Manglik Prasango'}
            </p>
            <img src={bloomRoseImg} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
          </div>
          <h2 className="mt-2 font-display text-5xl font-light text-[#7A2E3A] sm:text-6xl">
            {lang === 'gu' ? 'શુભ પ્રસંગો' : 'The Celebrations'}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {WEDDING_DATA.ceremonies.map((ceremony, index) => (
            <motion.div
              key={ceremony.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="mx-auto w-full max-w-sm sm:max-w-none"
            >
              <Link
                to={ceremony.route}
                className="arch-card group flex h-full flex-col items-center px-5 pb-8 pt-10 text-center"
              >
                <div className="mb-5 flex h-44 w-44 shrink-0 items-center justify-center overflow-hidden">
                  {celebrationIllustrations[ceremony.id]}
                </div>

                <h3 className="font-display text-3xl font-light text-[#7A2E3A]">
                  {t(ceremony.title, lang)}
                </h3>
                <p className="mt-1 font-display text-base italic text-[#8A6B36]">
                  {t(ceremony.subtitle, lang)}
                </p>

                <span className="mt-5 inline-block rounded-full bg-[#7A2E3A] px-4 py-1.5 text-xs font-normal text-[#F8F5EC]">
                  {t(ceremony.dayLabel, lang)}
                </span>

                <p className="mt-3 text-sm font-light text-[#695054]">{t(ceremony.venueName, lang)}</p>

                <span className="eyebrow mt-auto pt-6 text-[0.65rem] text-[#7A2E3A]">
                  {lang === 'gu' ? 'વિગત જુઓ →' : 'View Details →'}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. WEDDING VENUE BAND */}
      <section className="bg-champagne px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center">
            <img
              src={royalGhodaImg}
              alt="Ceremonial Wedding Horse"
              className="float-soft w-56 -scale-x-100 sm:w-80"
            />
          </div>

          <div className="festive-card px-5 py-10 text-center sm:px-8 sm:py-14">
            <FloralCardCorners sizeClass="w-14 sm:w-24" />
            <p className="eyebrow text-[#8A6B36]">
              {lang === 'gu' ? 'લગ્ન સ્થળ' : 'Wedding Venue'}
            </p>
            <h2 className="mt-2 font-display text-4xl font-light text-[#7A2E3A] sm:text-5xl">
              {t(VENUES.rudraksh.name, lang)}
            </h2>
            <p className="mx-auto mt-4 max-w-xs text-sm font-light leading-relaxed text-[#695054]">
              {t(VENUES.rudraksh.address, lang)}, {t(VENUES.rudraksh.city, lang)}
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={VENUES.rudraksh.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'લગ્ન સ્થળ નકશો' : 'Venue map'}
              </a>
              <a
                href={VENUES.residence.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'નિવાસ સ્થાન નકશો' : 'Residence map'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WARM REGARDS & WHATSAPP CONFIRMATION */}
      <section className="bg-aurora-light mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="festive-card flex flex-col justify-center px-5 py-10 text-center sm:px-8 sm:py-12">
            <FloralCardCorners sizeClass="w-14 sm:w-24" />
            <p className="eyebrow text-[#8A6B36]">
              {t(WEDDING_DATA.family.eldersHeading, lang)}
            </p>
            <div className="mt-5 space-y-1.5 font-display text-lg font-light text-[#2D181C] sm:text-xl">
              {WEDDING_DATA.family.elders.map((pair) => (
                <React.Fragment key={pair.left.en}>
                  <p>{t(pair.left, lang)}</p>
                  <p>{t(pair.right, lang)}</p>
                </React.Fragment>
              ))}
            </div>
            <p className="mt-5 text-xs font-light text-[#695054]">
              {t(WEDDING_DATA.family.residenceAddress, lang)}
            </p>
          </div>

          <div className="festive-card flex flex-col justify-center px-5 py-10 text-center sm:px-8 sm:py-12">
            <FloralCardCorners sizeClass="w-14 sm:w-24" />
            <p className="eyebrow text-[#8A6B36]">
              {t(WEDDING_DATA.digitalInviteNote.title, lang)}
            </p>
            <div className="mt-4 space-y-1 font-display text-lg font-light text-[#2D181C] sm:text-xl">
              {WEDDING_DATA.family.sangeetHosts.map((host) => (
                <p key={host.en}>{t(host, lang)}</p>
              ))}
            </div>

            <GoldDiamondDivider className="my-5" />

            <p className="mx-auto max-w-sm text-sm font-light leading-relaxed text-[#695054]">
              {t(WEDDING_DATA.digitalInviteNote.quote, lang)}
            </p>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  WEDDING_DATA.family.phones[0].raw,
                  lang === 'gu'
                    ? 'OK! નમસ્તે, ચિ. રૂષભ અને ચિ. માનુષીના શુભ લગ્નમાં અમારી હાજરીની પુષ્ટિ.'
                    : 'OK! Confirming our joyful attendance for Rushabh & Manushi’s wedding.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === 'gu' ? 'WhatsApp પર OK મોકલો' : 'Confirm "OK" on WhatsApp'}
              </a>
              <a
                href={buildWhatsAppUrl(
                  WEDDING_DATA.family.phones[1].raw,
                  'OK! Confirming our attendance for Rushabh & Manushi’s wedding.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-festive"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === 'gu' ? 'બીજા નંબર પર OK મોકલો' : 'WhatsApp Alternate Contact'}
              </a>
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-[#695054]">
              {WEDDING_DATA.family.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:+${p.raw}`}
                  className="inline-flex items-center gap-1 hover:text-[#7A2E3A]"
                >
                  <Phone className="h-3 w-3 text-[#8A6B36]" />
                  {lang === 'gu' ? p.guDisplay : p.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
