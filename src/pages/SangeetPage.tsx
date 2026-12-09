import React, { useState } from 'react';
import { CalendarDays, Clock, MapPin, MessageCircle, Music2, Shirt } from 'lucide-react';
import dholakShehnaiImg from '../assets/custom/dholak-shehnai.webp';
import { SangeetStageShow } from '../components/SangeetStageShow';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, t, WEDDING_DATA } from '../data/weddingData';

/**
 * Sangeet Page — Western Party Night Theme
 * Concert lighting, cold pyro, skyshots, black tuxedo & gold-ivory gown animated dance + WhatsApp confirm.
 */
export const SangeetPage: React.FC = () => {
  const { lang } = useLanguage();
  const ceremony = WEDDING_DATA.ceremonies.find((c) => c.id === 'sangeet')!;
  const [songRequest, setSongRequest] = useState('');

  const handleSendSongToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const song = songRequest.trim();
    const message =
      lang === 'gu'
        ? `OK! સંગીત પાર્ટી નાઈટમાં અમારી ઉપસ્થિતિની પુષ્ટિ.${song ? ` અમારી ગીતની ફરમાઈશ: ${song}` : ''}`
        : `OK! Confirming our attendance for Sangeet Party Night.${song ? ` Party song request: ${song}` : ''}`;
    window.open(buildWhatsAppUrl(WEDDING_DATA.family.phones[0].raw, message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="text-[#F8F5EC]">
      {/* 1. Western Party Night Stage + Pyro + Skyshots + Black Tuxedo & Gold-Ivory Couple Dance */}
      <SangeetStageShow lang={lang} />

      {/* 2. Party Info Trio */}
      <section className="mx-auto max-w-5xl px-6 py-14 sm:py-18">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#C9A76A]/45 bg-[#0A1024]/90 px-6 py-9 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A76A]/55 bg-[#7A2E3A] text-[#EFE0BE]">
              <CalendarDays className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#EFE0BE]">{lang === 'gu' ? 'તારીખ' : 'Date'}</p>
            <p className="mt-1.5 font-display text-2xl font-light">{t(ceremony.date, lang)}</p>
            <p className="mt-1 text-xs font-light text-[#F8F5EC]/65">{t(ceremony.hinduTithi, lang)}</p>
          </div>

          <div className="rounded-2xl border border-[#C9A76A]/45 bg-[#0A1024]/90 px-6 py-9 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A76A]/55 bg-[#7A2E3A] text-[#EFE0BE]">
              <Clock className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#EFE0BE]">{lang === 'gu' ? 'સમય' : 'Time'}</p>
            <p className="mt-1.5 font-display text-2xl font-light">{t(ceremony.time, lang)}</p>
            <p className="mt-1 text-xs font-light text-[#F8F5EC]/65">
              {lang === 'gu' ? 'લાઈટ-સાઉન્ડ શો · પાયરો અને ડીજે નાઈટ' : 'Light & Sound Show · Pyro & DJ Night'}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C9A76A]/45 bg-[#0A1024]/90 px-6 py-9 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A76A]/55 bg-[#7A2E3A] text-[#EFE0BE]">
              <MapPin className="h-5 w-5" strokeWidth={1.4} />
            </div>
            <p className="eyebrow mt-4 text-[#EFE0BE]">{lang === 'gu' ? 'સ્થળ' : 'Venue'}</p>
            <p className="mt-1.5 font-display text-2xl font-light">{t(ceremony.venueName, lang)}</p>
            <p className="mt-1 text-xs font-light text-[#F8F5EC]/65">
              {t(ceremony.venueAddress, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Western Party Lineup & Black-Tie Dress Code */}
      <section className="border-t border-[#C9A76A]/25 bg-[#060916] px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center space-y-5">
            <img
              src={dholakShehnaiImg}
              alt="Dholak, Tabla & Shehnai"
              className="float-soft w-60 sm:w-72"
            />

            {/* Western Dress Code Box */}
            <div className="w-full rounded-2xl border border-[#C9A76A]/35 bg-[#0D142B] p-5 text-center">
              <div className="inline-flex items-center gap-2 text-[#EFE0BE]">
                <Shirt className="h-4 w-4" />
                <span className="eyebrow">{lang === 'gu' ? 'વેસ્ટર્ન પાર્ટી પહેરવેશ' : 'Western Dress Code'}</span>
              </div>
              <p className="mt-2 text-xs text-[#F8F5EC]/80">{t(ceremony.attire.forHer, lang)}</p>
              <p className="mt-1 text-xs text-[#F8F5EC]/80">{t(ceremony.attire.forHim, lang)}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {ceremony.attire.palette.map((sw) => (
                  <span
                    key={sw.hex}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-[10px]"
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: sw.hex }} />
                    {t(sw.name, lang)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="eyebrow text-[#EFE0BE]">
              {lang === 'gu' ? 'સંગીત પાર્ટી કાર્યક્રમ' : 'The Programme'}
            </p>
            {ceremony.rituals.map((step) => (
              <div
                key={step.title.en}
                className="rounded-2xl border border-[#C9A76A]/35 bg-[#0D142B]/90 px-6 py-5"
              >
                <span className="inline-block rounded-full bg-[#7A2E3A] px-3.5 py-1 text-xs text-[#EFE0BE]">
                  {t(step.timeOrOrder, lang)}
                </span>
                <h3 className="mt-2 font-display text-2xl font-light text-[#F8F5EC]">
                  {t(step.title, lang)}
                </h3>
                <p className="mt-1 text-sm font-light text-[#F8F5EC]/75">
                  {t(step.description, lang)}
                </p>
              </div>
            ))}

            <form
              onSubmit={handleSendSongToWhatsApp}
              className="flex flex-col gap-2.5 rounded-2xl border border-[#C9A76A]/35 bg-[#0D142B] p-4 sm:flex-row"
            >
              <div className="relative flex-1">
                <Music2 className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#EFE0BE]/70" />
                <input
                  id="sangeet-song-wish"
                  name="songWish"
                  type="text"
                  value={songRequest}
                  onChange={(e) => setSongRequest(e.target.value)}
                  placeholder={lang === 'gu' ? 'પાર્ટી ગીતની ફરમાઈશ...' : 'Suggest a DJ track (optional)...'}
                  className="w-full rounded-full border border-[#C9A76A]/40 bg-[#050814] py-2 pl-9 pr-4 text-xs text-white focus:border-[#EFE0BE] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#EFE0BE] px-5 py-2 text-xs font-medium text-[#111827] transition hover:bg-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {lang === 'gu' ? 'WhatsApp પર OK મોકલો' : 'Confirm "OK" on WhatsApp'}
              </button>
            </form>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={ceremony.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-festive"
              >
                <MapPin className="h-4 w-4" />
                {lang === 'gu' ? 'નકશામાં ખોલો' : 'Open location in Maps'}
              </a>
              <a
                href={ceremony.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#EFE0BE]/50 px-5 py-2.5 text-xs tracking-wider text-[#EFE0BE] transition hover:bg-white/10"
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
