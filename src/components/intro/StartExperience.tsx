import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { MagneticButton } from '../ui/MagneticButton';
import { UiIcon } from '../ui/UiIcon';

interface StartExperienceProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  onComplete: (autoPlay: boolean) => void;
  gridRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}

/** Standalone transparent geometric brand monogram SVG (zero tile/box container) */
const BrandMonogramSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 44 44"
    width="38"
    height="38"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
    className={className}
  >
    <polygon points="10,4 34,4 40,10 40,34 34,40 10,40 4,34 4,10" strokeOpacity="0.35" />
    <path d="M19 15h-6.5v6h6.5v7h-6.5" />
    <path d="M23.5 28V15l4.5 6.5 4.5-6.5v13" stroke="#C96A5C" />
  </svg>
);

export const StartExperience: React.FC<StartExperienceProps> = ({
  locale,
  onToggleLocale,
  onComplete,
  gridRef,
  reducedMotion,
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const primaryPlaneRef = useRef<HTMLDivElement | null>(null);
  const accentPlaneRef = useRef<HTMLDivElement | null>(null);
  const metaBarRef = useRef<HTMLDivElement | null>(null);

  const copy = PORTFOLIO_DATA.introScreen;
  const profile = PORTFOLIO_DATA.profile;

  const triggerSkip = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    if (reducedMotion || !containerRef.current) {
      onComplete(false);
      return;
    }

    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: () => onComplete(false),
    });
  }, [isTransitioning, onComplete, reducedMotion]);

  const triggerStart = useCallback(
    (autoPlay: boolean) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setPulseActive(true);

      if (reducedMotion || !containerRef.current) {
        onComplete(autoPlay);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => onComplete(autoPlay),
      });

      // 1. Tactile response & slight optical push on grid
      if (gridRef.current) {
        tl.fromTo(
          gridRef.current,
          { scale: 1 },
          { scale: 1.045, duration: 0.28, ease: 'power2.out' },
          0
        ).to(
          gridRef.current,
          { scale: 1, duration: 0.56, ease: 'power3.inOut' },
          0.28
        );
      }

      // 2. Part the two overlapping Liquid Glass planes diagonally
      tl.to(
        primaryPlaneRef.current,
        {
          x: -54,
          y: -26,
          scale: 1.035,
          opacity: 0,
          duration: 0.62,
          ease: 'power3.inOut',
        },
        0.12
      )
        .to(
          accentPlaneRef.current,
          {
            x: 68,
            y: 34,
            scale: 0.94,
            opacity: 0,
            duration: 0.56,
            ease: 'power3.inOut',
          },
          0.1
        )
        .to(
          metaBarRef.current,
          {
            y: -18,
            opacity: 0,
            duration: 0.36,
            ease: 'power2.in',
          },
          0.08
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          0.58
        );
    },
    [gridRef, isTransitioning, onComplete, reducedMotion]
  );

  // Keyboard shortcuts: Esc to skip, Enter (when not on another button) to start Play Tour
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerSkip();
      } else if (e.key === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON' && tag !== 'A') {
          e.preventDefault();
          triggerStart(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSkip, triggerStart]);

  const headlineWords = copy.headline[locale].split(' ');

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={copy.eyebrow[locale]}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-5 py-6 sm:px-10 sm:py-8"
    >
      {/* Top coordinate & utility bar directly on the open grid */}
      <div
        ref={metaBarRef}
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <BrandMonogramSvg className="text-[#282725]" />
          <div className="hidden sm:block">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#57534C]">
              {copy.coordinate}
            </p>
            <p className="font-display text-xs font-semibold tracking-wider text-[#282725]">
              {profile.name.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Locale Switcher */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center border border-[#282725]/15 bg-[#F8F8F4]/70 backdrop-blur-sm"
          >
            {(['id', 'en'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onToggleLocale(lang)}
                className={`min-h-[36px] cursor-pointer px-3 font-mono-tech text-xs font-medium uppercase transition-colors ${
                  locale === lang
                    ? 'bg-[#282725] text-[#F8F8F4]'
                    : 'text-[#57534C] hover:text-[#282725]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={triggerSkip}
            disabled={isTransitioning}
            className="min-h-[40px] cursor-pointer border-b border-transparent px-2 font-mono-tech text-xs tracking-wider text-[#57534C] uppercase transition-colors hover:border-[#D97E70] hover:text-[#282725]"
          >
            {copy.skipCta[locale]}
          </button>
        </div>
      </div>

      {/* Central Layered Liquid Glass Stage */}
      <div className="relative mx-auto my-auto w-full max-w-4xl py-6">
        <div className="relative">
          {/* Primary Asymmetric Liquid Glass Monolith */}
          <div ref={primaryPlaneRef} className="relative z-10 w-full max-w-2xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <LiquidGlassSurface
                shape="asymmetric"
                depth="primary"
                sheen={!reducedMotion}
                innerClassName="p-7 sm:p-11 md:p-12"
              >
                {/* Eyebrow coordinate tag */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12, duration: 0.5 }}
                  className="mb-5 flex items-center gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 bg-[#F1A397]"
                  />
                  <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
                    {copy.eyebrow[locale]}
                  </span>
                </motion.div>

                {/* Animated word-by-word headline */}
                <h1 className="font-display text-3xl font-bold leading-[1.08] text-[#282725] sm:text-5xl md:text-[3.4rem]">
                  {headlineWords.map((word, idx) => (
                    <span key={`${word}-${idx}`} className="mr-[0.28em] inline-block overflow-hidden align-top">
                      <motion.span
                        className="inline-block"
                        initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay: 0.18 + idx * 0.08,
                          duration: 0.62,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <motion.p
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.44, duration: 0.55 }}
                  className="mt-5 max-w-xl text-sm leading-relaxed text-[#4C4843] sm:text-base"
                >
                  {copy.subtext[locale]}
                </motion.p>

                {/* Interactive CTA Row: Play Auto-Tour vs Explore Manually */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.56, duration: 0.5 }}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <div className="relative">
                    {pulseActive && !reducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.92, opacity: 0.85 }}
                        animate={{ scale: 1.35, opacity: 0 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="pointer-events-none absolute -inset-2 border-2 border-[#F1A397]"
                      />
                    )}
                    <MagneticButton
                      onClick={() => triggerStart(true)}
                      disabled={isTransitioning}
                      variant="primary"
                      shape="chamfer-sm"
                      reducedMotion={reducedMotion}
                      className="min-h-[52px] px-6 text-sm tracking-[0.12em]"
                    >
                      <UiIcon name="play" size={15} className="text-[#F1A397]" />
                      <span>{locale === 'id' ? 'PLAY TOUR' : 'PLAY TOUR'}</span>
                    </MagneticButton>
                  </div>

                  <MagneticButton
                    onClick={() => triggerStart(false)}
                    disabled={isTransitioning}
                    variant="ghost"
                    shape="trapezoid"
                    reducedMotion={reducedMotion}
                    className="min-h-[52px] px-5 text-xs tracking-[0.08em]"
                  >
                    <span>{locale === 'id' ? 'Jelajahi Bebas' : 'Explore Manually'}</span>
                    <UiIcon
                      name="arrow-right"
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={triggerSkip}
                    disabled={isTransitioning}
                    className="min-h-[44px] cursor-pointer px-2 font-mono-tech text-xs tracking-wider text-[#57534C] underline decoration-[#C5BFB1] underline-offset-4 transition-colors hover:text-[#1E1D1B] hover:decoration-[#F1A397]"
                  >
                    {copy.skipCta[locale]}
                  </button>
                </motion.div>
              </LiquidGlassSurface>
            </motion.div>
          </div>

          {/* Overlapping Elevated Depth Plane — makes layered Liquid Glass immediately unmistakable */}
          <div
            ref={accentPlaneRef}
            className="relative z-20 mt-4 ml-auto w-full max-w-xs sm:absolute sm:-right-4 sm:-bottom-10 sm:mt-0 md:right-4 md:-bottom-12"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 24, y: 18 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.32, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <LiquidGlassSurface
                shape="chamfer"
                depth="elevated"
                tint="coral"
                innerClassName="p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#282725]/10 pb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#57534C] uppercase">
                    OPTICAL LAYER // 02
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#4C624C]">
                    <span className="h-2 w-2 bg-[#B8CBB8]" />
                    READY
                  </span>
                </div>

                <div className="mt-3.5 space-y-1">
                  <p className="font-display text-base font-semibold text-[#282725]">
                    {profile.name}
                  </p>
                  <p className="text-xs leading-snug text-[#5A5650]">
                    {profile.role[locale]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between font-mono-tech text-[10px] text-[#57534C]">
                  <span>9 TECH NODES</span>
                  <span>06 SECTIONS</span>
                </div>
              </LiquidGlassSurface>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom subtle keyboard/gesture hint */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono-tech text-[11px] text-[#57534C]">
        <span>{copy.hint[locale]}</span>
        <span className="hidden sm:inline">TRUE LIQUID GLASS // OPEN GRID</span>
      </div>
    </div>
  );
};
