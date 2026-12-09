import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Languages, MessageCircle, Music, VolumeX } from 'lucide-react';
import marwadiMahelImg from '../assets/custom/marwadi-mahel.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, t, WEDDING_DATA } from '../data/weddingData';
import type { CeremonyRoute } from '../data/weddingData';
import { AmbientParticles } from './AmbientParticles';
import type { ParticleTheme } from './AmbientParticles';
import { GoldDiamondDivider, ToranGarland } from './OrnamentSVGs';

interface PalaceLayoutProps {
  children: React.ReactNode;
  soundOn: boolean;
  onToggleSound: () => void;
  onReplayVeil: () => void;
}

export const PalaceLayout: React.FC<PalaceLayoutProps> = ({
  children,
  soundOn,
  onToggleSound,
  onReplayVeil,
}) => {
  const location = useLocation();
  const { lang, toggleLang } = useLanguage();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const mobileMenuOpen = menuPath === location.pathname;

  const currentPath = location.pathname as CeremonyRoute;
  const isSangeet = currentPath === '/sangeet';
  const isDarkStage = isSangeet;
  const particleTheme: ParticleTheme = isSangeet
    ? 'sangeet'
    : currentPath === '/haldi'
      ? 'haldi'
      : 'royal';

  const navLinks: { to: CeremonyRoute; label: string }[] = [
    { to: '/mandap-muhurat', label: t(WEDDING_DATA.nav.mandap, lang) },
    { to: '/haldi', label: t(WEDDING_DATA.nav.haldi, lang) },
    { to: '/sangeet', label: t(WEDDING_DATA.nav.sangeet, lang) },
    { to: '/wedding', label: t(WEDDING_DATA.nav.wedding, lang) },
  ];

  const whatsAppConfirmUrl = buildWhatsAppUrl(
    WEDDING_DATA.family.phones[0].raw,
    lang === 'gu'
      ? 'નમસ્તે! ચિ. રૂષભ અને ચિ. માનુષીના શુભ લગ્નમાં અમારી ઉપસ્થિતિની પુષ્ટિ — OK'
      : 'OK! Confirming our warm attendance for Rushabh & Manushi’s wedding.'
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const journeyRoutes: { to: CeremonyRoute; label: string }[] = [
    { to: '/', label: lang === 'gu' ? 'આમંત્રણ' : 'Invitation' },
    { to: '/mandap-muhurat', label: t(WEDDING_DATA.nav.mandap, lang) },
    { to: '/haldi', label: t(WEDDING_DATA.nav.haldi, lang) },
    { to: '/sangeet', label: t(WEDDING_DATA.nav.sangeet, lang) },
    { to: '/wedding', label: t(WEDDING_DATA.nav.wedding, lang) },
  ];
  const idx = journeyRoutes.findIndex((r) => r.to === currentPath);
  const prevRoute = idx > 0 ? journeyRoutes[idx - 1] : null;
  const nextRoute = idx > 0 ? (idx < journeyRoutes.length - 1 ? journeyRoutes[idx + 1] : journeyRoutes[0]) : null;

  return (
    <div
      className={`relative min-h-screen transition-colors duration-500 ${
        isSangeet
          ? 'bg-gradient-to-b from-[#060916] via-[#0B1228] to-[#130C20] text-[#F8F5EC]'
          : 'bg-[#F8F5EC] text-[#2D181C]'
      }`}
    >
      <AmbientParticles theme={particleTheme} />

      {/* Clean Minimal Sticky Top Header (solid translucent surface avoids heavy backdrop-filter scroll lag) */}
      <header
        className={`fixed inset-x-0 top-0 z-40 h-16 border-b transition-colors duration-300 ${
          isDarkStage
            ? 'border-[#C9A76A]/35 bg-[#1B090F]/97 text-[#F8F5EC]'
            : 'border-[#C9A76A]/45 bg-[#F8F5EC]/98 text-[#2D181C]'
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="font-calligraphy whitespace-nowrap text-3xl tracking-wide sm:text-4xl"
          >
            <span className={isDarkStage ? 'text-[#EFE0BE]' : 'text-[#7A2E3A]'}>
              <span className="lg:hidden">R &amp; M</span>
              <span className="hidden lg:inline">
                {WEDDING_DATA.couple.groom.name.en}{' '}
                <span className="gold-text">&amp;</span>{' '}
                {WEDDING_DATA.couple.bride.name.en}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Primary Navigation">
            {navLinks.map((item) => {
              const active = currentPath === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`eyebrow relative py-1 transition after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[#C9A76A] after:transition-transform after:duration-500 ${
                    active
                      ? isDarkStage
                        ? 'text-[#EFE0BE] after:scale-x-100'
                        : 'text-[#7A2E3A] after:scale-x-100'
                      : isDarkStage
                        ? 'text-[#F8F5EC]/75 hover:text-[#EFE0BE] after:scale-x-0 hover:after:scale-x-100'
                        : 'text-[#695054] hover:text-[#7A2E3A] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={whatsAppConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] tracking-wider transition sm:inline-flex ${
                isDarkStage
                  ? 'border-[#EFE0BE]/60 bg-[#7A2E3A] text-[#F8F5EC] hover:bg-[#551E27]'
                  : 'border-[#7A2E3A] bg-[#7A2E3A] text-[#F8F5EC] hover:bg-[#551E27]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t(WEDDING_DATA.nav.whatsapp, lang)}</span>
            </a>

            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Gujarati"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] tracking-wider transition ${
                isDarkStage
                  ? 'border-[#C9A76A]/50 text-[#EFE0BE] hover:bg-[#C9A76A]/15'
                  : 'border-[#C9A76A]/70 text-[#7A2E3A] hover:bg-[#E6DCC8]/60'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'ગુજરાતી' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuPath((p) => (p === location.pathname ? null : location.pathname))}
              aria-label="Toggle navigation menu"
              className="cursor-pointer p-1.5 md:hidden"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                {mobileMenuOpen ? (
                  <path d="M5 5 L19 19 M19 5 L5 19" strokeLinecap="round" />
                ) : (
                  <path d="M4 9 H20 M4 15 H20" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`border-t px-5 py-6 md:hidden ${
              isDarkStage
                ? 'border-[#C9A76A]/35 bg-[#1B090F] text-[#F8F5EC]'
                : 'border-[#C9A76A]/45 bg-[#F8F5EC] text-[#2D181C]'
            }`}
          >
            <div className="flex flex-col items-center gap-3">
              <NavLink to="/" className="eyebrow py-1">
                {lang === 'gu' ? 'આમંત્રણ' : 'Invitation'}
              </NavLink>
              {navLinks.map((item) => (
                <NavLink key={item.to} to={item.to} className="eyebrow py-1">
                  {item.label}
                </NavLink>
              ))}
              <a
                href={whatsAppConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive mt-1 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t(WEDDING_DATA.nav.whatsapp, lang)}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-20 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>

        {/* Clean 2-Column Editorial Previous / Next Footer Bar */}
        {prevRoute && nextRoute && (
          <div
            className={`grid grid-cols-2 divide-x border-t ${
              isDarkStage
                ? 'divide-[#C9A76A]/30 border-[#C9A76A]/30 bg-[#1B090F]/80'
                : 'divide-[#C9A76A]/50 border-[#C9A76A]/50 bg-[#FDFBF6]'
            }`}
          >
            <Link
              to={prevRoute.to}
              className={`px-4 py-6 text-left transition sm:px-12 sm:py-10 ${
                isDarkStage ? 'hover:bg-white/5' : 'hover:bg-[#E6DCC8]/55'
              }`}
            >
              <p className="eyebrow text-[#C9A76A]">← {lang === 'gu' ? 'અગાઉ' : 'Previous'}</p>
              <p className="mt-1 font-display text-lg font-light leading-tight sm:text-3xl">
                {prevRoute.label}
              </p>
            </Link>

            <Link
              to={nextRoute.to}
              className={`px-4 py-6 text-right transition sm:px-12 sm:py-10 ${
                isDarkStage ? 'hover:bg-white/5' : 'hover:bg-[#E6DCC8]/55'
              }`}
            >
              <p className="eyebrow text-[#C9A76A]">{lang === 'gu' ? 'આગળ' : 'Next'} →</p>
              <p className="mt-1 font-display text-lg font-light leading-tight sm:text-3xl">
                {nextRoute.label}
              </p>
            </Link>
          </div>
        )}
      </main>

      {/* Heritage Burgundy Footer Grounded by Ivory-Burgundy Palace & Elephants */}
      <footer className="relative z-20 overflow-hidden bg-festive pt-2 text-center text-[#F8F5EC]">
        <ToranGarland />

        <div className="mx-auto max-w-4xl px-6 pb-8 pt-10">
          <p className="eyebrow text-[#EFE0BE]">
            {lang === 'gu'
              ? 'નવાપરા પરિવાર આપના આગમનની પ્રતિક્ષામાં'
              : 'Navapara Parivar Awaits Your Arrival'}
          </p>

          <p
            className={`mt-4 font-light text-[#F8F5EC] ${
              lang === 'en'
                ? 'font-calligraphy text-[2.85rem] leading-[1.15] sm:text-7xl'
                : 'font-display text-4xl sm:text-5xl'
            }`}
          >
            {t(WEDDING_DATA.couple.groom.name, lang)}{' '}
            <span className="gold-text">&amp;</span>{' '}
            {t(WEDDING_DATA.couple.bride.name, lang)}
          </p>

          <GoldDiamondDivider dark className="my-6" />

          <p className="eyebrow text-[#EFE0BE]/85">
            {t(WEDDING_DATA.brand.weddingDateDisplay, lang)} · {t(WEDDING_DATA.brand.city, lang)}
          </p>

          <p className="mt-3 text-sm font-light text-[#F8F5EC]/75">
            {WEDDING_DATA.family.firms.map((f) => t(f, lang)).join(' · ')},{' '}
            {t(WEDDING_DATA.brand.city, lang)}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-[#EFE0BE]/85">
            <a
              href={whatsAppConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE0BE]/55 bg-[#551E27]/80 px-4 py-1.5 text-[#EFE0BE] transition hover:bg-[#EFE0BE] hover:text-[#551E27]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {lang === 'gu' ? 'WhatsApp પર "OK" મોકલો' : 'Confirm on WhatsApp ("OK")'}
            </a>
            <button
              type="button"
              onClick={onReplayVeil}
              className="cursor-pointer underline-offset-4 hover:text-[#EFE0BE] hover:underline"
            >
              {lang === 'gu' ? 'પ્રારંભિક કાર્ડ જુઓ' : 'Replay Cover'}
            </button>
          </div>
        </div>

        {/* Symmetrical Layered Palace & Flanking Royal Elephants (Hathis on z-20 in front of Mahel z-10) */}
        <div className="relative mx-auto mt-4 flex max-w-4xl items-end justify-center px-2 sm:px-4">
          <img
            src={royalHathiImg}
            alt="Left Ceremonial Royal Hathi"
            decoding="async"
            className="relative z-20 -mr-5 w-[24%] max-w-[96px] sm:-mr-14 sm:max-w-[176px]"
          />
          <img
            src={marwadiMahelImg}
            alt="Marwadi Palace"
            decoding="async"
            className="relative z-10 w-[56%] max-w-md sm:w-[50%]"
          />
          <img
            src={royalHathiImg}
            alt="Right Ceremonial Royal Hathi"
            decoding="async"
            className="relative z-20 -ml-5 w-[24%] max-w-[96px] -scale-x-100 sm:-ml-14 sm:max-w-[176px]"
          />
        </div>
      </footer>

      {/* Bottom-Right Circular Background Music Toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={soundOn ? 'Pause wedding background music' : 'Play wedding background music'}
        title={soundOn ? 'Pause Music' : 'Play Music'}
        className="fixed bottom-4 right-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9A76A] bg-[#7A2E3A] text-[#EFE0BE] shadow-lg transition hover:scale-105 hover:bg-[#551E27] sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
      >
        {soundOn ? (
          <Music className="h-5 w-5 animate-pulse" />
        ) : (
          <VolumeX className="h-5 w-5 opacity-80" />
        )}
      </button>
    </div>
  );
};
