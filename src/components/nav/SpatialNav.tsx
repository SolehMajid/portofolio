import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale } from '../../data/portfolio';
import type { TourCue, TourSpeed, TourStatus } from '../../hooks/useGuidedTour';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { UiIcon } from '../ui/UiIcon';

interface SpatialNavProps {
  activeSection: string;
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  onReplayIntro: () => void;
  tourStatus: TourStatus;
  tourCueIndex: number;
  tourTotalCues: number;
  tourCurrentCue: TourCue;
  tourSpeed: TourSpeed;
  tourPauseReason: 'manual' | 'user-scroll' | null;
  onToggleTour: () => void;
  onSkipNext: () => void;
  onCycleSpeed: () => void;
  onStopTour: () => void;
  onRestartTour: () => void;
  onManualNavigate: () => void;
  reducedMotion: boolean;
}

export const SpatialNav: React.FC<SpatialNavProps> = ({
  activeSection,
  locale,
  onToggleLocale,
  onReplayIntro,
  tourStatus,
  tourCueIndex,
  tourTotalCues,
  tourCurrentCue,
  tourSpeed,
  tourPauseReason,
  onToggleTour,
  onSkipNext,
  onCycleSpeed,
  onStopTour,
  onRestartTour,
  onManualNavigate,
  reducedMotion,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = PORTFOLIO_DATA.nav;
  const activeMeta = navItems.find((item) => item.id === activeSection) ?? navItems[0];
  const isTourActive = tourStatus !== 'idle';
  const isPlaying = tourStatus === 'playing';

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onManualNavigate();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const tourStatusDot =
    tourStatus === 'playing'
      ? 'bg-[#F1A397]'
      : tourStatus === 'completed'
        ? 'bg-[#B8CBB8]'
        : 'bg-[#EFE2A8]';

  const tourStatusText =
    tourStatus === 'playing'
      ? locale === 'id'
        ? 'TUR'
        : 'TOUR'
      : tourStatus === 'completed'
        ? locale === 'id'
          ? 'SELESAI'
          : 'DONE'
        : tourPauseReason === 'user-scroll'
          ? locale === 'id'
            ? 'MANUAL'
            : 'MANUAL'
          : locale === 'id'
            ? 'JEDA'
            : 'PAUSED';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-3.5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5">
        {/* SINGLE-ROW UNIFIED TOUR BAR ON MOBILE/TABLET when tour is active (zero 2nd stacked bar!) */}
        {isTourActive && (
          <div className="pointer-events-auto w-full lg:hidden">
            <LiquidGlassSurface
              shape="chamfer-sm"
              depth="elevated"
              interactiveGloss={false}
              innerClassName="bg-[#FAF8F3]/92"
            >
              {/* Soft Coral 60fps CSS-var progress hairline (works identically on mobile & desktop) */}
              <div aria-hidden="true" className="h-[3px] w-full overflow-hidden bg-[#282725]/10">
                <div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#F1A397] to-[#F4C5A8]"
                  style={{ transform: 'scaleX(var(--tour-progress, 0))' }}
                />
              </div>

              <div className="flex min-h-[44px] items-center justify-between gap-2 px-3 py-1">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span aria-hidden="true" className={`h-2 w-2 shrink-0 ${tourStatusDot}`} />
                  <span className="shrink-0 font-mono-tech text-[10px] font-semibold tracking-wider text-[#57534C]">
                    {String(tourCueIndex + 1).padStart(2, '0')}/
                    {String(tourTotalCues).padStart(2, '0')}
                  </span>
                  <span className="truncate font-display text-xs font-bold text-[#1E1D1B]">
                    {tourStatus === 'completed'
                      ? locale === 'id'
                        ? 'Tur selesai'
                        : 'Tour complete'
                      : tourCurrentCue.label[locale]}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  {tourStatus === 'completed' ? (
                    <button
                      type="button"
                      onClick={onRestartTour}
                      aria-label={locale === 'id' ? 'Ulangi tur' : 'Replay tour'}
                      className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center text-[#1E1D1B]"
                    >
                      <UiIcon name="replay" size={16} />
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={onToggleTour}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center text-[#1E1D1B] hover:text-[#C96A5C]"
                      >
                        <UiIcon name={isPlaying ? 'pause' : 'play'} size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={onSkipNext}
                        aria-label={locale === 'id' ? 'Lewati' : 'Skip'}
                        className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center text-[#1E1D1B] hover:text-[#C96A5C]"
                      >
                        <UiIcon name="skip-forward" size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={onCycleSpeed}
                        aria-label={`Speed ${tourSpeed}x`}
                        className="min-h-[38px] min-w-[34px] cursor-pointer font-mono-tech text-[11px] font-semibold text-[#57534C]"
                      >
                        {tourSpeed}x
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={onStopTour}
                    aria-label={locale === 'id' ? 'Tutup tur' : 'Exit tour'}
                    className="flex min-h-[38px] min-w-[36px] cursor-pointer items-center justify-center text-[#57534C] hover:text-[#1E1D1B]"
                  >
                    <UiIcon name="close" size={16} />
                  </button>
                </div>
              </div>
            </LiquidGlassSurface>
          </div>
        )}

        {/* Left Identity Plate — always shown on desktop; on mobile hidden only while single-row tour bar occupies top */}
        <div className={`pointer-events-auto ${isTourActive ? 'hidden lg:block' : 'block'}`}>
          <LiquidGlassSurface
            shape="chamfer-sm"
            depth="elevated"
            interactiveGloss={false}
            innerClassName="bg-[#FAF8F3]/85"
          >
            <div className="flex min-h-[46px] items-center gap-3 px-4 py-1.5">
              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                className="flex cursor-pointer items-center gap-2.5 text-left"
                aria-label="Back to Profile"
              >
                <svg
                  viewBox="0 0 28 28"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                  className="text-[#1E1D1B]"
                >
                  <polygon points="7,2 21,2 26,7 26,21 21,26 7,26 2,21 2,7" strokeOpacity="0.4" />
                  <path d="M12.5 10.5H8.5v3.5h4v4h-4" />
                  <path d="M15.5 18V10.5l3 4 3-4V18" stroke="#C96A5C" />
                </svg>
                <span className="font-display text-sm font-bold tracking-tight text-[#1E1D1B]">
                  {PORTFOLIO_DATA.profile.shortName}
                </span>
              </button>

              <span aria-hidden="true" className="h-4 w-px bg-[#282725]/15" />

              <span className="font-mono-tech text-[11px] font-medium tracking-wider text-[#57534C]">
                <span className="text-[#C96A5C]">{activeMeta.code}</span> /{' '}
                {activeMeta.label[locale].toUpperCase()}
              </span>
            </div>
          </LiquidGlassSurface>
        </div>

        {/* DESKTOP RIGHT/CENTER: Seamlessly swaps between Navigation HUD and Single-Row Tour Bar (ZERO vertical stacking!) */}
        <nav
          aria-label="Primary portfolio navigation"
          className="pointer-events-auto hidden items-center gap-2 lg:flex"
        >
          {isTourActive ? (
            <LiquidGlassSurface
              shape="chamfer-sm"
              depth="elevated"
              interactiveGloss={false}
              innerClassName="bg-[#FAF8F3]/92"
            >
              {/* Soft Coral 60fps CSS-var progress hairline (works identically on mobile & desktop) */}
              <div aria-hidden="true" className="h-[3px] w-full overflow-hidden bg-[#282725]/10">
                <div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#F1A397] to-[#F4C5A8]"
                  style={{ transform: 'scaleX(var(--tour-progress, 0))' }}
                />
              </div>

              <div className="flex min-h-[43px] items-center gap-3 px-4 py-1">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className={`h-2 w-2 shrink-0 ${tourStatusDot}`} />
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#57534C] uppercase">
                    {tourStatusText} {String(tourCueIndex + 1).padStart(2, '0')}/
                    {String(tourTotalCues).padStart(2, '0')}
                  </span>
                </div>

                <span aria-hidden="true" className="h-3.5 w-px bg-[#282725]/15" />

                <span className="max-w-[230px] truncate font-display text-xs font-bold text-[#1E1D1B]">
                  {tourStatus === 'completed'
                    ? locale === 'id'
                      ? 'Semua bagian selesai ditampilkan'
                      : 'All sections presented'
                    : tourCurrentCue.label[locale]}
                </span>

                <span aria-hidden="true" className="h-3.5 w-px bg-[#282725]/15" />

                <div className="flex items-center gap-0.5">
                  {tourStatus === 'completed' ? (
                    <button
                      type="button"
                      onClick={onRestartTour}
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 px-2 font-mono-tech text-[11px] font-semibold text-[#1E1D1B] hover:text-[#C96A5C]"
                    >
                      <UiIcon name="replay" size={14} />
                      <span>{locale === 'id' ? 'Ulangi' : 'Replay'}</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={onToggleTour}
                        title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
                        aria-label={isPlaying ? 'Pause tour' : 'Resume tour'}
                        className="flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center text-[#1E1D1B] transition-colors hover:text-[#C96A5C]"
                      >
                        <UiIcon name={isPlaying ? 'pause' : 'play'} size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={onSkipNext}
                        title={locale === 'id' ? 'Lewati (→)' : 'Skip (→)'}
                        aria-label={locale === 'id' ? 'Lewati tahap berikutnya' : 'Skip next'}
                        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 px-2 font-mono-tech text-[11px] font-semibold text-[#1E1D1B] transition-colors hover:text-[#C96A5C]"
                      >
                        <span>{locale === 'id' ? 'Lewati' : 'Skip'}</span>
                        <UiIcon name="skip-forward" size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={onCycleSpeed}
                        title={locale === 'id' ? 'Ubah kecepatan' : 'Change speed'}
                        aria-label={`Speed ${tourSpeed}x`}
                        className="min-h-[34px] min-w-[36px] cursor-pointer px-1 font-mono-tech text-[11px] font-semibold text-[#57534C] transition-colors hover:text-[#1E1D1B]"
                      >
                        {tourSpeed}x
                      </button>
                    </>
                  )}

                  <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[#282725]/15" />

                  <button
                    type="button"
                    onClick={onStopTour}
                    title={locale === 'id' ? 'Keluar Tur (Esc)' : 'Exit Tour (Esc)'}
                    aria-label={locale === 'id' ? 'Tutup tur otomatis' : 'Close guided tour'}
                    className="flex min-h-[34px] min-w-[32px] cursor-pointer items-center justify-center text-[#57534C] transition-colors hover:text-[#1E1D1B]"
                  >
                    <UiIcon name="close" size={15} />
                  </button>
                </div>
              </div>
            </LiquidGlassSurface>
          ) : (
            <>
              <LiquidGlassSurface
                shape="trapezoid"
                depth="elevated"
                interactiveGloss={false}
                innerClassName="bg-[#FAF8F3]/85"
              >
                <ul className="flex min-h-[46px] items-center gap-0.5 px-5 py-1">
                  {navItems.map((item) => {
                    const isActive = item.id === activeSection;
                    return (
                      <li key={item.id} className="relative">
                        <button
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`relative flex min-h-[36px] cursor-pointer items-center gap-1.5 px-3 py-1 font-display text-xs font-semibold tracking-wide transition-colors ${
                            isActive ? 'text-[#1E1D1B]' : 'text-[#57534C] hover:text-[#1E1D1B]'
                          }`}
                        >
                          <span className="font-mono-tech text-[10px] opacity-65">{item.code}</span>
                          <span>{item.label[locale]}</span>
                          {isActive && (
                            <motion.span
                              layoutId="nav-active-indicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-x-2.5 bottom-0 h-[2px] bg-[#F1A397]"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </LiquidGlassSurface>

              <LiquidGlassSurface
                shape="chamfer-sm"
                depth="primary"
                interactiveGloss={false}
                innerClassName="bg-[#FAF8F3]/85"
              >
                <div className="flex min-h-[46px] items-center gap-1 px-2.5 py-1">
                  <button
                    type="button"
                    onClick={onToggleTour}
                    title={locale === 'id' ? 'Mulai Tur Otomatis' : 'Play Guided Tour'}
                    aria-label={locale === 'id' ? 'Mulai Tur Otomatis' : 'Play Guided Tour'}
                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 px-2 font-mono-tech text-[11px] font-semibold text-[#1E1D1B] uppercase transition-colors hover:text-[#C96A5C]"
                  >
                    <UiIcon name="play" size={13} className="text-[#C96A5C]" />
                    <span>Play</span>
                  </button>
                  <span aria-hidden="true" className="h-3.5 w-px bg-[#282725]/15" />
                  <button
                    type="button"
                    onClick={() => onToggleLocale(locale === 'id' ? 'en' : 'id')}
                    aria-label={locale === 'id' ? 'Switch to English' : 'Ubah ke Bahasa Indonesia'}
                    className="min-h-[34px] cursor-pointer px-2 font-mono-tech text-[11px] font-medium text-[#1E1D1B] uppercase transition-colors hover:text-[#C96A5C]"
                  >
                    {locale === 'id' ? 'ID' : 'EN'}
                  </button>
                  <span aria-hidden="true" className="h-3.5 w-px bg-[#282725]/15" />
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    title={locale === 'id' ? 'Putar Ulang Intro' : 'Replay Intro'}
                    aria-label={locale === 'id' ? 'Putar Ulang Intro' : 'Replay Intro'}
                    className="flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center text-[#57534C] transition-colors hover:text-[#1E1D1B]"
                  >
                    <UiIcon name="replay" size={15} />
                  </button>
                </div>
              </LiquidGlassSurface>
            </>
          )}
        </nav>

        {/* Mobile & Tablet Standard Controls when Tour is Idle */}
        {!isTourActive && (
          <div className="pointer-events-auto flex items-center gap-2 lg:hidden">
            <LiquidGlassSurface
              shape="chamfer-sm"
              depth="elevated"
              interactiveGloss={false}
              innerClassName="bg-[#FAF8F3]/85"
            >
              <div className="flex min-h-[46px] items-center gap-1 px-2">
                <button
                  type="button"
                  onClick={onToggleTour}
                  aria-label={locale === 'id' ? 'Mulai Tur Otomatis' : 'Play Guided Tour'}
                  className="flex min-h-[42px] min-w-[42px] cursor-pointer items-center justify-center text-[#C96A5C]"
                >
                  <UiIcon name="play" size={16} />
                </button>
                <span aria-hidden="true" className="h-4 w-px bg-[#282725]/15" />
                <button
                  type="button"
                  onClick={() => onToggleLocale(locale === 'id' ? 'en' : 'id')}
                  aria-label={locale === 'id' ? 'Switch to English' : 'Ubah ke Bahasa Indonesia'}
                  className="min-h-[40px] min-w-[40px] cursor-pointer font-mono-tech text-xs font-semibold text-[#1E1D1B] uppercase"
                >
                  {locale}
                </button>
                <span aria-hidden="true" className="h-4 w-px bg-[#282725]/15" />
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-spatial-drawer"
                  aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                  className="flex min-h-[42px] min-w-[42px] cursor-pointer items-center justify-center text-[#1E1D1B]"
                >
                  <UiIcon name={mobileOpen ? 'close' : 'menu'} size={20} />
                </button>
              </div>
            </LiquidGlassSurface>
          </div>
        )}
      </div>

      {/* Mobile Chamfered Liquid Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && !isTourActive && (
          <motion.nav
            id="mobile-spatial-drawer"
            aria-label="Mobile portfolio navigation"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto mx-auto mt-3 max-w-md lg:hidden"
          >
            <LiquidGlassSurface
              shape="chamfer"
              depth="elevated"
              interactiveGloss={false}
              innerClassName="bg-[#FAF8F3]/92"
            >
              <div className="p-4">
                <ul className="grid grid-cols-2 gap-2">
                  {navItems.map((item) => {
                    const isActive = item.id === activeSection;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleNavClick(item.id)}
                          className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between border px-3.5 py-2 text-left transition-colors ${
                            isActive
                              ? 'border-[#F1A397] bg-[#F1A397]/15 text-[#1E1D1B]'
                              : 'border-[#282725]/10 bg-white/40 text-[#57534C] hover:border-[#282725]/30'
                          }`}
                        >
                          <span className="font-display text-sm font-semibold">
                            {item.label[locale]}
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#57534C]">
                            {item.code}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-[#282725]/10 pt-3">
                  <span className="font-mono-tech text-[10px] tracking-wider text-[#57534C] uppercase">
                    {locale === 'id' ? 'Navigasi Spasial' : 'Spatial Navigation'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onReplayIntro();
                    }}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 font-mono-tech text-xs text-[#1E1D1B] hover:text-[#C96A5C]"
                  >
                    <UiIcon name="replay" size={14} />
                    <span>{locale === 'id' ? 'Ulangi Intro' : 'Replay Intro'}</span>
                  </button>
                </div>
              </div>
            </LiquidGlassSurface>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
