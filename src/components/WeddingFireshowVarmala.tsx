import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, HeartHandshake, RotateCcw } from 'lucide-react';
import dulhaVarmalaImg from '../assets/custom/dulha-varmala.webp';
import dulhanVarmalaImg from '../assets/custom/dulhan-varmala.webp';
import floralCornerImg from '../assets/custom/floral-corner.webp';
import marwadiMahelImg from '../assets/custom/marwadi-mahel.webp';
import royalGhodaImg from '../assets/custom/royal-ghoda.webp';
import royalHathiImg from '../assets/custom/royal-hathi.webp';
import type { Language } from '../context/LanguageContext';
import { AgniHavanKundSymbol, SathiyaSymbol } from './HinduWeddingSymbols';
import { GoldDiamondDivider, ToranGarland } from './OrnamentSVGs';

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: string[];
  pattern: 'chrysanthemum' | 'willow' | 'doubleRing' | 'strobe';
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  flicker: boolean;
  trail: boolean;
}

// Vivid jewel & antique gold palette engineered to pop crisp & glowing against a Light Ivory backdrop
const FIRE_PALETTES = [
  ['#7A2E3A', '#B8862D', '#D97706'], // Deep Heritage Rose, Burnished Gold & Marigold
  ['#9E1B32', '#C9A76A', '#7A2E3A'], // Royal Crimson & Champagne Gold
  ['#157347', '#C9A76A', '#9E1B32'], // Emerald, Gold & Ruby
  ['#B45309', '#7A2E3A', '#D97706'], // Amber Gold & Burgundy
];

export const WeddingFireshowVarmala: React.FC<{ lang: Language }> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<FireworkRocket[]>([]);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const flashAlphaRef = useRef(0);
  const [varmalaCycle, setVarmalaCycle] = useState(0);

  const launchRocket = useCallback(
    (
      w: number,
      h: number,
      xRatio?: number,
      forcedPattern?: FireworkRocket['pattern']
    ) => {
      const patterns: FireworkRocket['pattern'][] = [
        'chrysanthemum',
        'willow',
        'doubleRing',
        'strobe',
      ];
      rocketsRef.current.push({
        x: w * (xRatio ?? 0.12 + Math.random() * 0.76),
        y: h * 0.92,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(7.2 + Math.random() * 2.5),
        targetY: h * (0.08 + Math.random() * 0.25),
        palette: FIRE_PALETTES[Math.floor(Math.random() * FIRE_PALETTES.length)],
        pattern: forcedPattern ?? patterns[Math.floor(Math.random() * patterns.length)],
      });
    },
    []
  );

  const launchGrandFinale = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const sequence: { r: number; p: FireworkRocket['pattern']; delay: number }[] = [
      { r: 0.15, p: 'chrysanthemum', delay: 0 },
      { r: 0.85, p: 'chrysanthemum', delay: 110 },
      { r: 0.32, p: 'doubleRing', delay: 240 },
      { r: 0.68, p: 'doubleRing', delay: 360 },
      { r: 0.5, p: 'willow', delay: 500 },
      { r: 0.24, p: 'strobe', delay: 680 },
      { r: 0.76, p: 'strobe', delay: 800 },
    ];
    sequence.forEach(({ r, p, delay }) => {
      window.setTimeout(() => launchRocket(canvas.width, canvas.height, r, p), delay);
    });
  }, [launchRocket]);

  const replayVarmala = () => {
    setVarmalaCycle((c) => c + 1);
    launchGrandFinale();
  };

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

    launchRocket(canvas.width, canvas.height, 0.24, 'chrysanthemum');
    window.setTimeout(
      () => launchRocket(canvas.width, canvas.height, 0.76, 'willow'),
      320
    );

    let frameId = 0;
    let tick = 0;
    let lastTickMs = 0;
    let isVisible = true;

    const animate = (now: number) => {
      if (!isVisible) return;
      frameId = window.requestAnimationFrame(animate);
      if (now - lastTickMs < 15) return;
      lastTickMs = now;
      tick += 1;
      const w = canvas.width;
      const h = canvas.height;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';

      // Subtle golden daylight glow behind detonation
      if (flashAlphaRef.current > 0.01) {
        ctx.fillStyle = `rgba(201, 167, 106, ${flashAlphaRef.current})`;
        ctx.fillRect(0, 0, w, h * 0.55);
        flashAlphaRef.current *= 0.85;
      }

      // Ground palace rampart warm gold & crimson sparks
      if (tick % 3 === 0 && particlesRef.current.length < 150) {
        [w * 0.1, w * 0.9].forEach((gx, idx) => {
          particlesRef.current.push({
            x: gx,
            y: h * 0.93,
            vx: (idx === 0 ? 0.5 : -0.5) + (Math.random() - 0.5) * 0.8,
            vy: -(2.8 + Math.random() * 2.2),
            alpha: 0.9,
            decay: 0.025,
            color: Math.random() > 0.45 ? '#B8862D' : '#7A2E3A',
            size: 1.8,
            gravity: 0.07,
            flicker: true,
            trail: false,
          });
        });
      }

      if (tick % 56 === 0 && rocketsRef.current.length < 4) {
        launchRocket(w, h);
      }

      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.055;

        if (particlesRef.current.length < 155) {
          particlesRef.current.push({
            x: r.x,
            y: r.y,
            vx: (Math.random() - 0.5) * 0.4,
            vy: 1.0,
            alpha: 0.9,
            decay: 0.055,
            color: '#B8862D',
            size: 2.2,
            gravity: 0.02,
            flicker: false,
            trail: false,
          });
        }

        if (r.y <= r.targetY || r.vy >= -0.8) {
          flashAlphaRef.current = 0.07;
          const count =
            r.pattern === 'willow'
              ? 44
              : r.pattern === 'doubleRing'
                ? 48
                : r.pattern === 'strobe'
                  ? 38
                  : 46;

          for (let k = 0; k < count; k++) {
            const angle = (Math.PI * 2 * k) / count + (Math.random() - 0.5) * 0.1;
            let speed = 2.0 + Math.random() * 3.8;
            if (r.pattern === 'doubleRing') {
              speed = k % 2 === 0 ? 4.4 : 2.3;
            } else if (r.pattern === 'willow') {
              speed = 1.6 + Math.random() * 2.7;
            }

            particlesRef.current.push({
              x: r.x,
              y: r.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              alpha: 1,
              decay:
                r.pattern === 'willow'
                  ? 0.011
                  : r.pattern === 'strobe'
                    ? 0.013
                    : 0.016 + Math.random() * 0.009,
              color: r.palette[k % r.palette.length],
              size: r.pattern === 'willow' ? 2.2 : 1.8 + Math.random() * 1.4,
              gravity: r.pattern === 'willow' ? 0.065 : 0.044,
              flicker: r.pattern === 'strobe' || r.pattern === 'willow' || k % 3 === 0,
              trail: r.pattern === 'chrysanthemum' || r.pattern === 'willow',
            });
          }
          rocketsRef.current.splice(i, 1);
        }
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        const prevX = p.x;
        const prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.982;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        const flickerFactor = p.flicker && Math.random() > 0.62 ? 0.35 : 1;
        ctx.globalAlpha = p.alpha * flickerFactor;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.trail && p.alpha > 0.25) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.8;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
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
  }, [launchRocket]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#C9A76A] bg-gradient-to-b from-[#FDFBF6] via-[#F4ECDC] to-[#E6DCC8] pb-14 text-[#2D181C]"
    >
      {/* Heavy Royal Double Filigree Inner Border */}
      <div className="pointer-events-none absolute inset-2.5 z-20 rounded-2xl border border-[#C9A76A]/60 sm:inset-5 sm:rounded-3xl" />
      <div
        className="pointer-events-none absolute left-2.5 top-12 z-20 w-14 opacity-70 sm:left-5 sm:top-16 sm:w-36 sm:opacity-90"
        aria-hidden="true"
      >
        <img src={floralCornerImg} alt="" className="petal-sway block h-auto w-full" />
      </div>
      <div
        className="pointer-events-none absolute right-2.5 top-12 z-20 w-14 origin-center -scale-x-100 opacity-70 sm:right-5 sm:top-16 sm:w-36 sm:opacity-90"
        aria-hidden="true"
      >
        <img src={floralCornerImg} alt="" className="petal-sway block h-auto w-full" />
      </div>

      <ToranGarland />

      {/* Professional Aerial Fireshow Canvas tuned for Light Ivory Sky */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 pt-5 sm:px-5 sm:pt-6">
        <div className="text-center">
          <div className="mb-3 flex items-center justify-center gap-2.5 sm:gap-4">
            <SathiyaSymbol className="h-7 w-7 shrink-0 sm:h-11 sm:w-11" />
            <p className="eyebrow text-[#8A6B36]">
              {lang === 'gu'
                ? 'પ્રસંગ ૪ · શાહી લગ્ન દરબાર · શુભ વરમાળા'
                : 'Celebration 4 of 4 · Shahi Darbar & Sacred Varmala'}
            </p>
            <SathiyaSymbol className="h-7 w-7 shrink-0 sm:h-11 sm:w-11" />
          </div>

          <h1 className="font-display text-4xl font-light text-[#7A2E3A] sm:text-7xl">
            {lang === 'gu' ? 'માંગલ પરિણય · શુભ લગ્ન' : 'Royal Wedding Day'}
          </h1>
          <p
            className={`mt-2 font-light text-[#8A6B36] ${
              lang === 'en' ? 'font-calligraphy text-3xl leading-snug sm:text-5xl' : 'font-display text-xl italic sm:text-2xl'
            }`}
          >
            {lang === 'gu'
              ? 'શાહી બારાત, વરમાળા અને પવિત્ર હસ્ત મેળાપ'
              : 'Rushabh & Manushi — Royal Baraat, Varmala & Hast Melap'}
          </p>
          <GoldDiamondDivider className="my-5" />
          <p className="eyebrow text-[#695054]">
            {lang === 'gu'
              ? 'ગુરૂવાર, ૨૮ જાન્યુઆરી ૨૦૨૭ · જાન ૪:૩૦ · હસ્ત મેળાપ ૭:૦૦'
              : 'Thursday, 28 January 2027 · Jaan 4:30 PM · Hast Melap 7:00 PM'}
          </p>
        </div>

        {/* Light Illuminated Palace Focal Scene + Animated Varmala Couple + Sacred Havan + Ghoda & Hathi */}
        <div
          key={varmalaCycle}
          className="relative mx-auto mt-8 flex max-w-5xl flex-col items-center justify-end pt-4"
        >
          {/* Full crisp visibility of the Ivory-Gold Marwadi Mahel (pure radial halo — zero Gaussian blur) */}
          <div className="relative flex w-full justify-center">
            <div className="pointer-events-none absolute inset-x-12 bottom-6 top-8 rounded-full bg-radial from-[#FDFBF6]/90 via-[#EFE0BE]/45 to-transparent" />
            <img
              src={marwadiMahelImg}
              alt="Marwadi Palace"
              decoding="async"
              className="relative z-10 w-full max-w-2xl"
            />
          </div>

          <div className="relative z-20 -mt-12 flex w-full items-end justify-center sm:-mt-40 md:-mt-52">
            <img
              src={royalGhodaImg}
              alt="Ceremonial Baraat Horse"
              decoding="async"
              className="float-soft relative z-20 hidden w-36 -scale-x-100 md:block lg:w-48"
            />

            {/* Animated Dulha & Dulhan Varmala Exchange over Havan */}
            <div className="relative z-30 mx-1 flex items-end justify-center sm:mx-6">
              <motion.div
                animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.4, 0.75, 0.4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-1/3 h-32 w-32 -translate-x-1/2 rounded-full bg-radial from-[#FDFBF6]/85 via-[#EFE0BE]/45 to-transparent sm:h-44 sm:w-44"
              />

              <motion.img
                src={dulhaVarmalaImg}
                alt="Rushabh holding Varmala garland"
                decoding="async"
                animate={{
                  x: [0, 12, 12, 0],
                  y: [0, -5, -2, 0],
                  rotate: [0, 2.4, 2.4, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  times: [0, 0.4, 0.78, 1],
                  ease: 'easeInOut',
                }}
                style={{ willChange: 'transform' }}
                className="relative z-10 h-40 w-auto sm:h-64 md:h-84"
              />

              {/* Sacred Agni Havan Kund Between Couple */}
              <div className="relative z-20 -mx-3 mb-2 flex flex-col items-center sm:-mx-6">
                <AgniHavanKundSymbol className="h-10 w-10 sm:h-16 sm:w-16" />
              </div>

              <motion.img
                src={dulhanVarmalaImg}
                alt="Manushi holding Varmala garland"
                decoding="async"
                animate={{
                  x: [0, -12, -12, 0],
                  y: [0, -5, -2, 0],
                  rotate: [0, -2.4, -2.4, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  times: [0, 0.4, 0.78, 1],
                  ease: 'easeInOut',
                }}
                style={{ willChange: 'transform' }}
                className="relative z-10 h-40 w-auto sm:h-64 md:h-84"
              />
            </div>

            <img
              src={royalHathiImg}
              alt="Royal Hathi"
              decoding="async"
              className="float-soft relative z-20 hidden w-40 -scale-x-100 md:block lg:w-52"
              style={{ animationDelay: '0.8s' }}
            />
          </div>

          <p className="mt-4 px-2 text-center font-display text-lg italic text-[#7A2E3A] sm:text-xl">
            {lang === 'gu'
              ? '“શુભ વરમાળા અને પવિત્ર અગ્નિની સાક્ષીએ બે હૃદયોનું મિલન”'
              : '“Beneath sacred garlands and the Vedic Agni, two souls unite forever.”'}
          </p>

          <div className="mt-5 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={launchGrandFinale}
              className="btn-festive cursor-pointer shadow-md"
            >
              <Flame className="h-4 w-4 text-[#EFE0BE]" />
              {lang === 'gu' ? 'શુભ વધામણાં' : 'Celebrate Royal Vivah'}
            </button>
            <button
              type="button"
              onClick={replayVarmala}
              className="btn-outline-festive cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <HeartHandshake className="h-3.5 w-3.5" />
              {lang === 'gu' ? 'વરમાળા ફરી જુઓ' : 'Replay Varmala'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
