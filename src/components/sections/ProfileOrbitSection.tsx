import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { PORTFOLIO_DATA, type Locale, type OrbitTechItem, type TechId } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { MagneticButton } from '../ui/MagneticButton';
import { TechLogoSvg } from '../ui/TechLogoSvg';
import { UiIcon } from '../ui/UiIcon';

interface ProfileOrbitSectionProps {
  locale: Locale;
  reducedMotion: boolean;
  tourSpotlightTechId?: TechId | null;
  onUserInteract?: () => void;
}

/** Responsive container size hook considering BOTH width & height (phone, tablet, 768p laptop, large desktop) */
function useOrbitRadii() {
  const [radii, setRadii] = useState({ inner: 108, outer: 176, stage: 416, iconSize: 28 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w < 420) {
        setRadii({ inner: 82, outer: 132, stage: 312, iconSize: 24 });
      } else if (w < 640) {
        setRadii({ inner: 92, outer: 148, stage: 348, iconSize: 26 });
      } else if (w < 1024 || h < 820) {
        // Tablet & standard 720p-768p laptops: keeps orbit + Tech Inspector 100% inside one viewport
        setRadii({ inner: 102, outer: 164, stage: 388, iconSize: 28 });
      } else {
        setRadii({ inner: 118, outer: 192, stage: 452, iconSize: 30 });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return radii;
}

/** Architectural placeholder portrait SVG when no real avatarUrl is supplied yet */
const PortraitPlaceholderSvg: React.FC<{ initials: string }> = ({ initials }) => (
  <svg
    viewBox="0 0 160 160"
    className="h-full w-full"
    role="img"
    aria-label={`Portrait placeholder ${initials}`}
  >
    <defs>
      <linearGradient id="portrait-warm-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#F4C5A8" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#F1A397" stopOpacity="0.20" />
      </linearGradient>
    </defs>
    <rect width="160" height="160" fill="url(#portrait-warm-bg)" />
    {/* Subtle drafting crosshairs */}
    <path d="M80 12v136M12 80h136" stroke="#DEDCD5" strokeWidth="1" strokeDasharray="3 4" />
    {/* Minimalist geometric bust silhouette */}
    <circle cx="80" cy="60" r="22" fill="#282725" fillOpacity="0.12" stroke="#282725" strokeWidth="1.5" />
    <path
      d="M36 142c4-25 22-40 44-40s40 15 44 40"
      fill="#282725"
      fillOpacity="0.10"
      stroke="#282725"
      strokeWidth="1.5"
    />
    {/* Coral accent registration mark */}
    <path d="M68 118h24" stroke="#D97E70" strokeWidth="2" />
    <text
      x="80"
      y="66"
      textAnchor="middle"
      fill="#282725"
      fontFamily="'Space Grotesk', sans-serif"
      fontSize="16"
      fontWeight="700"
      letterSpacing="2"
    >
      {initials}
    </text>
  </svg>
);

export const ProfileOrbitSection: React.FC<ProfileOrbitSectionProps> = ({
  locale,
  reducedMotion,
  tourSpotlightTechId = null,
  onUserInteract,
}) => {
  const { profile, orbitTechnologies } = PORTFOLIO_DATA;
  const radii = useOrbitRadii();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [hoveredTech, setHoveredTech] = useState<OrbitTechItem | null>(null);
  const [pinnedTech, setPinnedTech] = useState<OrbitTechItem | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [pausedRing, setPausedRing] = useState<'inner' | 'outer' | null>(null);

  // Subtle pointer depth & 3D parallax values for the orbital stage (desktop fine pointer)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawShiftX = useMotionValue(0);
  const rawShiftY = useMotionValue(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 120, damping: 18 });
  const tiltY = useSpring(rawTiltY, { stiffness: 120, damping: 18 });
  const shiftX = useSpring(rawShiftX, { stiffness: 120, damping: 20 });
  const shiftY = useSpring(rawShiftY, { stiffness: 120, damping: 20 });

  const tourTech = tourSpotlightTechId
    ? orbitTechnologies.find((t) => t.id === tourSpotlightTechId) ?? null
    : null;
  const activeTech = pinnedTech ?? hoveredTech ?? tourTech;

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawTiltX.set(-ny * 6.5);
    rawTiltY.set(nx * 6.5);
    rawShiftX.set(nx * 9);
    rawShiftY.set(ny * 9);
  };

  const handleStagePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    rawShiftX.set(0);
    rawShiftY.set(0);
  };

  // Close pinned inspector on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pinnedTech) {
        setPinnedTech(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pinnedTech]);

  const innerItems = orbitTechnologies.filter((t) => t.ring === 'inner');
  const outerItems = orbitTechnologies.filter((t) => t.ring === 'outer');

  const scrollToSection = (id: string) => {
    onUserInteract?.();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const renderOrbitRing = (
    items: OrbitTechItem[],
    radius: number,
    direction: 'cw' | 'ccw',
    orbitSeconds: number
  ) => {
    const isRingPaused =
      reducedMotion ||
      pausedRing === (direction === 'cw' ? 'inner' : 'outer') ||
      Boolean(draggingId && items.some((i) => i.id === draggingId));

    const orbitAnimName = direction === 'cw' ? 'orbit-cw' : 'orbit-ccw';
    const counterAnimName = direction === 'cw' ? 'orbit-ccw' : 'orbit-cw';

    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          animation: reducedMotion
            ? 'none'
            : `${orbitAnimName} ${orbitSeconds}s linear infinite`,
          animationPlayState: isRingPaused ? 'paused' : 'running',
        }}
      >
        {items.map((tech) => {
          const rad = (tech.angleDeg * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          const isSelected = activeTech?.id === tech.id;

          const selfStyle: React.CSSProperties | undefined =
            reducedMotion || tech.selfMotion === 'none'
              ? undefined
              : {
                  animation: `${
                    tech.selfMotion === 'spin' ? 'spin-independent' : 'sway-independent'
                  } ${tech.selfDuration ?? 12}s ${
                    tech.selfMotion === 'spin' ? 'linear' : 'ease-in-out'
                  } infinite`,
                  animationPlayState: isSelected || draggingId === tech.id ? 'paused' : 'running',
                };

          return (
            <div
              key={tech.id}
              className="pointer-events-auto absolute top-1/2 left-1/2"
              style={{
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`,
              }}
            >
              {/* Counter-rotation wrapper keeps SVG logo upright throughout the orbit */}
              <div
                style={{
                  animation: reducedMotion
                    ? 'none'
                    : `${counterAnimName} ${orbitSeconds}s linear infinite`,
                  animationPlayState: isRingPaused ? 'paused' : 'running',
                }}
              >
                {/* Independent desynchronized floating layer */}
                <div
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          animation: `float-organic-${tech.floatVariant} ${tech.floatDuration}s ease-in-out infinite`,
                          animationPlayState: isSelected || draggingId === tech.id ? 'paused' : 'running',
                        }
                  }
                >
                  {/* Draggable & Tappable Transparent SVG Hit Area (ZERO invented tile/box!) */}
                  <motion.button
                    type="button"
                    drag
                    dragSnapToOrigin
                    dragElastic={0.42}
                    dragConstraints={{ left: -56, right: 56, top: -56, bottom: 56 }}
                    dragTransition={{ bounceStiffness: 260, bounceDamping: 20 }}
                    whileHover={reducedMotion ? undefined : { scale: 1.22 }}
                    whileTap={reducedMotion ? undefined : { scale: 1.1 }}
                    onDragStart={() => {
                      onUserInteract?.();
                      setDraggingId(tech.id);
                      setPinnedTech(tech);
                    }}
                    onDragEnd={() => setDraggingId(null)}
                    onMouseEnter={() => {
                      setPausedRing(tech.ring);
                      setHoveredTech(tech);
                    }}
                    onMouseLeave={() => {
                      setPausedRing(null);
                      setHoveredTech((prev) => (prev?.id === tech.id ? null : prev));
                    }}
                    onFocus={() => {
                      setPausedRing(tech.ring);
                      setHoveredTech(tech);
                    }}
                    onBlur={() => {
                      setPausedRing(null);
                      setHoveredTech((prev) => (prev?.id === tech.id ? null : prev));
                    }}
                    onClick={() => {
                      onUserInteract?.();
                      setPinnedTech((prev) => (prev?.id === tech.id ? null : tech));
                    }}
                    aria-label={`${tech.name} — ${tech.categoryLabel[locale]}`}
                    aria-pressed={pinnedTech?.id === tech.id}
                    className={`group relative flex h-12 w-12 cursor-grab flex-col items-center justify-center bg-transparent active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E70] ${
                      isSelected ? 'text-[#D97E70]' : 'text-[#282725] hover:text-[#D97E70]'
                    }`}
                  >
                    {/* Independent self-rotation layer decoupled from orbital transform */}
                    <span className="inline-flex items-center justify-center transition-colors duration-200" style={selfStyle}>
                      <TechLogoSvg id={tech.id} size={radii.iconSize} />
                    </span>

                    {/* Micro technical label shown subtly on hover/selection (no card/badge box) */}
                    <span
                      className={`pointer-events-none absolute top-full mt-0.5 whitespace-nowrap font-mono-tech text-[10px] font-medium tracking-wider transition-opacity duration-200 ${
                        isSelected ? 'opacity-100 text-[#282725]' : 'opacity-0 group-hover:opacity-100 text-[#57534C]'
                      }`}
                    >
                      {tech.name}
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-6xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:pt-28 lg:pb-20"
    >
      {/* Coordinate Eyebrow */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
            01 // {locale === 'id' ? 'PROFIL & SISTEM ORBIT' : 'PROFILE & ORBIT SYSTEM'}
          </span>
        </div>
        <span className="font-mono-tech text-[11px] text-[#57534C]">
          {locale === 'id'
            ? 'Hover, ketuk, atau seret logo teknologi'
            : 'Hover, tap, or drag any technology node'}
        </span>
      </div>

      {/* Main Asymmetric Dual-Column Spatial Hero */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
        {/* LEFT: Overlapping Liquid Glass Profile Composition */}
        <motion.div
          id="profile-card"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1 lg:col-span-6"
        >
          {/* Primary Asymmetric Liquid Glass Panel */}
          <LiquidGlassSurface
            shape="asymmetric"
            depth="primary"
            sheen={!reducedMotion}
            innerClassName="p-6 sm:p-9"
          >
            <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#57534C] uppercase">
              <span className="inline-block h-1.5 w-5 bg-[#F1A397]" />
              <span>{profile.handle}</span>
            </div>

            <h1
              id="profile-heading"
              className="mt-3 font-display text-4xl font-bold leading-[1.06] text-[#282725] sm:text-5xl"
            >
              {profile.name}
            </h1>

            <p className="mt-2 font-display text-base font-medium text-[#57534C] sm:text-lg">
              {profile.role[locale]}
            </p>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#3E3B36] sm:text-[15px]">
              {profile.intro[locale]}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                variant="primary"
                shape="chamfer-sm"
                reducedMotion={reducedMotion}
              >
                <span>{locale === 'id' ? 'Jelajahi Proyek' : 'Explore Projects'}</span>
                <UiIcon
                  name="arrow-right"
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('contact')}
                variant="ghost"
                shape="trapezoid"
                reducedMotion={reducedMotion}
              >
                <span>{locale === 'id' ? 'Hubungi Saya' : 'Get in Touch'}</span>
              </MagneticButton>
            </div>

            {/* Standalone Transparent SVG Social Links (from SolehMajid GitHub) */}
            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#282725]/10 pt-5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub SolehMajid"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#282725] transition-colors hover:text-[#D97E70]"
              >
                <UiIcon name="github" size={20} />
                <span className="font-mono-tech text-xs">GitHub</span>
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram soleh_majid"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#282725] transition-colors hover:text-[#D97E70]"
              >
                <UiIcon name="instagram" size={19} />
                <span className="font-mono-tech text-xs">Instagram</span>
              </a>
              <a
                href={profile.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Legicion"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#282725] transition-colors hover:text-[#D97E70]"
              >
                <UiIcon name="youtube" size={19} />
                <span className="font-mono-tech text-xs">YouTube</span>
              </a>
            </div>
          </LiquidGlassSurface>

          {/* Deliberate Overlapping Elevated Liquid Glass Status Plate */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 18, y: 14 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mt-4 ml-auto max-w-xs sm:-mt-7 sm:mr-4"
          >
            <LiquidGlassSurface
              shape="chamfer-sm"
              depth="elevated"
              tint="coral"
              innerClassName="px-4 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 bg-[#B8CBB8] ring-2 ring-[#6E8A6E]/30"
                  />
                  <span className="text-xs font-medium text-[#282725]">
                    {profile.availability[locale]}
                  </span>
                </div>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono-tech text-[10px] text-[#57534C]">
                <UiIcon name="map-pin" size={12} />
                <span>{profile.location}</span>
              </div>
            </LiquidGlassSurface>
          </motion.div>
        </motion.div>

        {/* RIGHT: Interactive Orbital Technology Constellation Around Octagonal Portrait */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6"
        >
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            style={{
              width: radii.stage,
              height: radii.stage,
              perspective: 900,
              touchAction: 'pan-y',
            }}
            className="relative flex max-w-full items-center justify-center select-none"
          >
            {/* 3D Perspective Responsive Orbital Assembly */}
            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : {
                      rotateX: tiltX,
                      rotateY: tiltY,
                      x: shiftX,
                      y: shiftY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative h-full w-full"
            >
              {/* Hairline Architectural Orbital Trajectory Guides (SVG technical lines, zero glow) */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${radii.stage} ${radii.stage}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx={radii.stage / 2}
                  cy={radii.stage / 2}
                  r={radii.inner}
                  fill="none"
                  stroke="#BFB8A9"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <circle
                  cx={radii.stage / 2}
                  cy={radii.stage / 2}
                  r={radii.outer}
                  fill="none"
                  stroke="#B4AD9D"
                  strokeWidth="1"
                  strokeDasharray="5 8"
                />
                {/* Crosshair registration ticks */}
                <line
                  x1={radii.stage / 2 - radii.outer - 12}
                  y1={radii.stage / 2}
                  x2={radii.stage / 2 - radii.outer + 6}
                  y2={radii.stage / 2}
                  stroke="#F1A397"
                  strokeWidth="1.2"
                />
                <line
                  x1={radii.stage / 2 + radii.outer - 6}
                  y1={radii.stage / 2}
                  x2={radii.stage / 2 + radii.outer + 12}
                  y2={radii.stage / 2}
                  stroke="#F1A397"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Center Octagonal Liquid Glass Portrait Aperture */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <LiquidGlassSurface
                  shape="octagon"
                  depth="elevated"
                  interactiveGloss={false}
                  className="h-28 w-28 sm:h-36 sm:w-36"
                >
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <PortraitPlaceholderSvg initials={profile.initials} />
                  )}
                </LiquidGlassSurface>
              </div>

              {/* Inner Clockwise Orbit (4 official logos) */}
              {renderOrbitRing(innerItems, radii.inner, 'cw', 36)}

              {/* Outer Counter-Clockwise Orbit (5 official logos) */}
              {renderOrbitRing(outerItems, radii.outer, 'ccw', 56)}
            </motion.div>
          </div>

          {/* Interactive Liquid Glass Tech Inspector (works seamlessly for desktop hover/click & mobile tap) */}
          <div className="mt-2 min-h-[108px] w-full max-w-md">
            <AnimatePresence mode="wait">
              {activeTech ? (
                <motion.div
                  key={activeTech.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                >
                  <LiquidGlassSurface
                    shape="chamfer-sm"
                    depth="elevated"
                    innerClassName="px-4 py-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 text-[#D97E70]">
                          <TechLogoSvg id={activeTech.id} size={26} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-display text-sm font-bold text-[#282725]">
                              {activeTech.name}
                            </h2>
                            <span className="font-mono-tech text-[10px] tracking-wider text-[#57534C] uppercase">
                              // {activeTech.categoryLabel[locale]}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#4A4640]">
                            {activeTech.description[locale]}
                          </p>
                        </div>
                      </div>

                      {pinnedTech && (
                        <button
                          type="button"
                          onClick={() => setPinnedTech(null)}
                          aria-label={locale === 'id' ? 'Tutup info teknologi' : 'Close technology info'}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#57534C] hover:text-[#282725]"
                        >
                          <UiIcon name="close" size={15} />
                        </button>
                      )}
                    </div>
                  </LiquidGlassSurface>
                </motion.div>
              ) : (
                <motion.div
                  key="orbit-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="open-corner-frame mx-auto max-w-sm px-5 py-3 text-center"
                >
                  <p className="inline-flex items-center justify-center gap-2 font-mono-tech text-[11px] leading-snug text-[#57534C]">
                    <UiIcon name="drag" size={14} className="shrink-0 text-[#D97E70]" />
                    <span>
                      {locale === 'id'
                        ? 'Ketuk atau seret logo di orbit untuk inspeksi'
                        : 'Tap or drag any orbiting logo to inspect'}
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
