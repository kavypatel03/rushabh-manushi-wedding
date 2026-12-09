import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Flame, Music2, Sparkles, Volume2 } from 'lucide-react';
import westernCoupleImg from '../assets/custom/western-couple-dance.webp';
import type { Language } from '../context/LanguageContext';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
}

interface SkyRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const PARTY_COLORS = ['#EFE0BE', '#C9A76A', '#38BDF8', '#F43F5E', '#A855F7'];

export const SangeetStageShow: React.FC<{ lang: Language }> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rocketsRef = useRef<SkyRocket[]>([]);
  const [pyroActive, setPyroActive] = useState(true);
  const [tempo, setTempo] = useState<'party' | 'waltz'>('party');
  const [coupleLoaded, setCoupleLoaded] = useState(true);

  const launchSkyshot = useCallback((width: number, height: number, xRatio?: number) => {
    const x = width * (xRatio ?? 0.14 + Math.random() * 0.72);
    const color = PARTY_COLORS[Math.floor(Math.random() * PARTY_COLORS.length)];
    rocketsRef.current.push({
      x,
      y: height * 0.9,
      vy: -(6.2 + Math.random() * 2.2),
      targetY: height * (0.1 + Math.random() * 0.22),
      color,
    });
  }, []);

  const triggerPyroSalvo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    [0.16, 0.34, 0.5, 0.66, 0.84].forEach((ratio, idx) => {
      window.setTimeout(() => launchSkyshot(canvas.width, canvas.height, ratio), idx * 130);
    });
  }, [launchSkyshot]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let frameId = 0;
    let tick = 0;
    let lastTickMs = 0;
    let isVisible = true;

    const animate = (now: number) => {
      if (!isVisible) return;
      frameId = window.requestAnimationFrame(animate);
      // Lock particle integration step around 60Hz so 90Hz/120Hz scrolling stays silky with consistent speed
      if (now - lastTickMs < 15) return;
      lastTickMs = now;
      tick += 1;
      const w = canvas.width;
      const h = canvas.height;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // Western Stage Wing Cold Pyro Fountains
      if (pyroActive && sparksRef.current.length < 130) {
        [w * 0.11, w * 0.21, w * 0.79, w * 0.89].forEach((ex, idx) => {
          const angle = -Math.PI / 2 + (idx < 2 ? 0.16 : -0.16) + (Math.random() - 0.5) * 0.24;
          const speed = 3.4 + Math.random() * 3.8;
          sparksRef.current.push({
            x: ex,
            y: h * 0.91,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.022 + Math.random() * 0.014,
            color: Math.random() > 0.25 ? '#FDE047' : '#EFE0BE',
            size: 1.5 + Math.random() * 1.5,
            gravity: 0.08,
          });
        });
      }

      if (tick % 78 === 0 && rocketsRef.current.length < 4) {
        launchSkyshot(w, h);
      }

      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.y += r.vy;
        r.vy *= 0.99;

        if (sparksRef.current.length < 150) {
          sparksRef.current.push({
            x: r.x + (Math.random() - 0.5) * 2,
            y: r.y + 4,
            vx: (Math.random() - 0.5) * 0.4,
            vy: 1.1,
            alpha: 0.85,
            decay: 0.055,
            color: '#EFE0BE',
            size: 1.8,
            gravity: 0.03,
          });
        }

        if (r.y <= r.targetY || r.vy > -1.4) {
          const count = 34;
          for (let k = 0; k < count; k++) {
            const angle = (Math.PI * 2 * k) / count + Math.random() * 0.1;
            const spd = 1.6 + Math.random() * 3.6;
            sparksRef.current.push({
              x: r.x,
              y: r.y,
              vx: Math.cos(angle) * spd,
              vy: Math.sin(angle) * spd,
              alpha: 1,
              decay: 0.017 + Math.random() * 0.01,
              color: k % 2 === 0 ? r.color : '#EFE0BE',
              size: 1.7 + Math.random() * 1.6,
              gravity: 0.045,
            });
          }
          rocketsRef.current.splice(i, 1);
        }
      }

      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.gravity;
        s.vx *= 0.985;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && sectionRef.current
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              if (visible && !isVisible) {
                isVisible = true;
                frameId = window.requestAnimationFrame(animate);
              } else if (!visible) {
                isVisible = false;
                window.cancelAnimationFrame(frameId);
              }
            },
            { threshold: 0.02 }
          )
        : null;

    if (observer && sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    frameId = window.requestAnimationFrame(animate);
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [launchSkyshot, pyroActive]);

  const beatSec = tempo === 'party' ? 0.65 : 1.15;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#040610] via-[#0A1024] to-[#160B1E] pb-14 pt-12 text-[#F8F5EC]"
    >
      {/* Overhead Concert Steel Lighting Truss + Moving Head Fixtures */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-6 items-center justify-around border-b border-[#C9A76A]/45 bg-[#0F172A]">
        {Array.from({ length: 14 }).map((_, i) => {
          const col = PARTY_COLORS[i % PARTY_COLORS.length];
          return (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full shadow-[0_0_14px_currentColor]"
              style={{ backgroundColor: col, color: col }}
            />
          );
        })}
      </div>

      {/* Hanging Spinning Disco Mirror Ball */}
      <div className="pointer-events-none absolute left-1/2 top-6 z-10 -translate-x-1/2" aria-hidden="true">
        <div className="mx-auto h-5 w-px bg-[#C9A76A]/60" />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#EFE0BE]/70 bg-gradient-to-br from-[#F8F5EC] via-[#C9A76A] to-[#475569] shadow-[0_0_32px_rgba(239,224,190,0.55)]">
          <Disc3 className="h-9 w-9 animate-spin text-[#0F172A]/45" style={{ animationDuration: '6s' }} />
        </div>
      </div>

      {/* Concert Laser & Spotlight Cones (radial/feathered linear gradients — zero CSS blur filters) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ rotate: [-24, 18, -24] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformOrigin: '16% 0%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.16) 50%, transparent 100%)',
          }}
          className="absolute left-[14%] top-0 h-[120%] w-48 [mask-image:linear-gradient(to_bottom,black_15%,transparent_95%)]"
        />
        <motion.div
          animate={{ rotate: [22, -18, 22] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformOrigin: '84% 0%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(244,63,94,0.16) 50%, transparent 100%)',
          }}
          className="absolute right-[14%] top-0 h-[120%] w-48 [mask-image:linear-gradient(to_bottom,black_15%,transparent_95%)]"
        />
        <motion.div
          animate={{ rotate: [-14, 14, -14] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformOrigin: '50% 0%',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(239,224,190,0.16) 50%, transparent 100%)',
          }}
          className="absolute left-1/2 top-0 h-[120%] w-56 -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_15%,transparent_95%)]"
        />
      </div>

      {/* Cold Pyro & Skyshots Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto max-w-5xl px-4 pt-16 sm:px-5 sm:pt-18">
        <div className="text-center">
          <p className="eyebrow text-[#EFE0BE]">
            {lang === 'gu'
              ? 'વેસ્ટર્ન પાર્ટી નાઈટ · લાઈટ એન્ડ સાઉન્ડ સ્ટેજ · પાયરો અને સ્કાયશોટ્સ'
              : 'Celebration 3 of 4 · Western Party Night · Light & Sound Stage'}
          </p>
          <h1 className="mt-2.5 font-display text-4xl font-light text-[#F8F5EC] sm:mt-3 sm:text-7xl">
            {lang === 'gu' ? 'સંગીત સંધ્યા' : 'Sangeet Party Night'}
          </h1>
          <p className="mt-2 font-display text-lg italic text-[#EFE0BE] sm:text-2xl">
            {lang === 'gu'
              ? 'બ્લેક ટક્સીડો અને ગોલ્ડ-આઈવરી આઉટફિટમાં વર-વધૂ ડાન્સ, પાયરો અને ડીજે નાઈટ'
              : 'Cocktail Beats, Cold Pyro, Skyshots & Western Dance Night'}
          </p>
        </div>

        {/* Center Western Concert Stage: Line-Array Sound Towers + Animated Couple (Tuxedo & Gold-Ivory Gown) */}
        <div className="mt-8 grid items-end gap-4 sm:grid-cols-12">
          {/* Left Line-Array Speaker & Subwoofer Stack */}
          <div className="hidden flex-col items-center rounded-2xl border border-[#C9A76A]/35 bg-[#080D1D]/85 p-3 sm:col-span-2 sm:flex">
            <Volume2 className="mb-2 h-4 w-4 text-[#38BDF8]" />
            <div className="flex h-28 items-end gap-1.5">
              {[0.55, 0.95, 0.7, 1, 0.65].map((r, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.3, r, 0.35] }}
                  transition={{
                    duration: beatSec * (0.78 + i * 0.12),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ originY: 1 }}
                  className="h-full w-1.5 rounded-t bg-gradient-to-t from-[#A855F7] via-[#38BDF8] to-[#EFE0BE]"
                />
              ))}
            </div>
            <span className="eyebrow mt-2 text-[0.55rem] text-[#EFE0BE]/80">Subwoofer</span>
          </div>

          {/* Center Illuminated Dance Floor + Animated Tuxedo & Gold-Ivory Couple */}
          <div className="relative flex flex-col items-center sm:col-span-8">
            <div className="pointer-events-none flex w-56 justify-between opacity-90">
              <motion.span
                animate={{ y: [0, -14, 0], opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Music2 className="h-5 w-5 text-[#38BDF8]" />
              </motion.span>
              <motion.span
                animate={{ y: [-4, -18, -4], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.8, delay: 0.4, repeat: Infinity }}
              >
                <Music2 className="h-6 w-6 text-[#F43F5E]" />
              </motion.span>
              <motion.span
                animate={{ y: [0, -14, 0], opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.2, delay: 0.8, repeat: Infinity }}
              >
                <Music2 className="h-5 w-5 text-[#EFE0BE]" />
              </motion.span>
            </div>

            <div className="relative flex h-64 items-end justify-center pt-1 sm:h-80">
              {coupleLoaded ? (
                <motion.img
                  src={westernCoupleImg}
                  alt="Rushabh in black tuxedo and Manushi in gold-based ivory gown dancing on stage"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  width={860}
                  height={853}
                  onError={() => setCoupleLoaded(false)}
                  animate={{
                    y: [0, -10, 0, -8, 0],
                    rotate: [-1.8, 1.8, -1.8],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ duration: beatSec * 2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ willChange: 'transform' }}
                  className="relative z-20 h-64 w-auto object-contain sm:h-80"
                />
              ) : (
                <div className="relative z-20 flex h-64 items-center justify-center sm:h-80">
                  <p className="font-calligraphy text-5xl text-[#EFE0BE] sm:text-6xl">
                    Rushabh &amp; Manushi
                  </p>
                </div>
              )}

              {/* LED Mirror Dance Floor Glow Ring */}
              <motion.div
                animate={{ opacity: [0.55, 0.95, 0.55] }}
                transition={{ duration: beatSec * 1.5, repeat: Infinity }}
                className="pointer-events-none absolute -bottom-2 h-9 w-[95%] rounded-full border border-[#EFE0BE]/80 bg-gradient-to-r from-[#38BDF8]/30 via-[#C9A76A]/40 to-[#F43F5E]/30 shadow-[0_0_32px_rgba(239,224,190,0.45)]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right Stage Light & Sound Tower */}
          <div className="hidden flex-col items-center rounded-2xl border border-[#C9A76A]/35 bg-[#080D1D]/85 p-3 sm:col-span-2 sm:flex">
            <Volume2 className="mb-2 h-4 w-4 text-[#F43F5E]" />
            <div className="flex h-28 items-end gap-1.5">
              {[0.7, 1, 0.55, 0.92, 0.65].map((r, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.3, r, 0.35] }}
                  transition={{
                    duration: beatSec * (0.74 + i * 0.14),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ originY: 1 }}
                  className="h-full w-1.5 rounded-t bg-gradient-to-t from-[#F43F5E] via-[#C9A76A] to-[#EFE0BE]"
                />
              ))}
            </div>
            <span className="eyebrow mt-2 text-[0.55rem] text-[#EFE0BE]/80">Stage FX</span>
          </div>
        </div>

        {/* Compact Mobile Light & Sound Equalizer Strip (fixed h-7 container + GPU scaleY prevents page bounce) */}
        <div className="mt-5 flex h-7 items-center justify-center gap-1.5 sm:hidden" aria-hidden="true">
          {[0.45, 0.85, 0.6, 1, 0.72, 0.9, 0.5, 0.8].map((r, i) => (
            <motion.span
              key={`mob-eq-${i}`}
              animate={{ scaleY: [0.35 * r, r, 0.35 * r] }}
              transition={{
                duration: beatSec * (0.75 + i * 0.08),
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-6 w-1.5 rounded-full bg-gradient-to-t from-[#A855F7] via-[#38BDF8] to-[#EFE0BE]"
            />
          ))}
        </div>

        {/* Stage Controls */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
          <button
            type="button"
            onClick={triggerPyroSalvo}
            className="inline-flex w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full border border-[#EFE0BE] bg-[#7A2E3A] px-5 py-2.5 text-xs tracking-wider text-[#F8F5EC] shadow-[0_0_24px_rgba(201,167,106,0.35)] transition hover:bg-[#551E27] sm:w-auto sm:max-w-none"
          >
            <Flame className="h-4 w-4 text-[#EFE0BE]" />
            {lang === 'gu' ? 'પાયરો અને સ્કાયશોટ્સ ચલાવો' : 'Launch Pyro & Skyshots'}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setTempo((p) => (p === 'party' ? 'waltz' : 'party'))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C9A76A]/60 bg-[#0D152B]/85 px-3.5 py-2 text-[11px] tracking-wider text-[#EFE0BE] transition hover:bg-[#C9A76A]/20 sm:px-4 sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
              {tempo === 'party'
                ? lang === 'gu'
                  ? 'તાલ: પાર્ટી ડાન્સ'
                  : 'Tempo: Party Beat'
                : lang === 'gu'
                  ? 'તાલ: સ્લો વોલ્ટ્ઝ'
                  : 'Tempo: Slow Dance'}
            </button>

            <button
              type="button"
              onClick={() => setPyroActive((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38BDF8]/45 bg-[#0D152B]/85 px-3.5 py-2 text-[11px] tracking-wider text-[#BAE6FD] sm:px-4 sm:text-xs"
            >
              {pyroActive
                ? lang === 'gu'
                  ? 'કોલ્ડ પાયરો: ચાલુ'
                  : 'Cold Pyro: ON'
                : lang === 'gu'
                  ? 'કોલ્ડ પાયરો: બંધ'
                  : 'Cold Pyro: OFF'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
