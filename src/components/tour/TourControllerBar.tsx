import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Locale } from '../../data/portfolio';
import type { TourCue, TourSpeed, TourStatus } from '../../hooks/useGuidedTour';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { UiIcon } from '../ui/UiIcon';

interface TourControllerBarProps {
  locale: Locale;
  status: TourStatus;
  cueIndex: number;
  totalCues: number;
  currentCue: TourCue;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  speed: TourSpeed;
  pauseReason: 'manual' | 'user-scroll' | null;
  reducedMotion: boolean;
  onTogglePlayPause: () => void;
  onSkipNext: () => void;
  onCycleSpeed: () => void;
  onStop: () => void;
  onRestart: () => void;
}

/**
 * Compact docked Liquid Glass Tour Controller positioned directly beneath SpatialNav
 * (top-right on desktop/tablet, slim strip under mobile bar) so it NEVER collides with
 * the Profile Tech Inspector, status badge, or Project action buttons below.
 */
export const TourControllerBar: React.FC<TourControllerBarProps> = ({
  locale,
  status,
  cueIndex,
  totalCues,
  currentCue,
  progressBarRef,
  speed,
  pauseReason,
  reducedMotion,
  onTogglePlayPause,
  onSkipNext,
  onCycleSpeed,
  onStop,
  onRestart,
}) => {
  const isVisible = status !== 'idle';

  const statusBadge =
    status === 'playing'
      ? locale === 'id'
        ? 'TUR OTOMATIS'
        : 'GUIDED TOUR'
      : status === 'completed'
        ? locale === 'id'
          ? 'SELESAI'
          : 'COMPLETE'
        : pauseReason === 'user-scroll'
          ? locale === 'id'
            ? 'DIJEDA (MANUAL)'
            : 'PAUSED (MANUAL)'
          : locale === 'id'
            ? 'DIJEDA'
            : 'PAUSED';

  const statusDotColor =
    status === 'playing'
      ? 'bg-[#F1A397]'
      : status === 'completed'
        ? 'bg-[#B8CBB8]'
        : 'bg-[#EFE2A8]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          role="region"
          aria-label={locale === 'id' ? 'Kontrol Tur Otomatis' : 'Guided Tour Controls'}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-[64px] z-40 px-4 sm:top-[68px] sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl justify-end">
            <div className="pointer-events-auto w-full sm:w-auto sm:min-w-[380px] sm:max-w-[460px]">
              <LiquidGlassSurface
                shape="chamfer-sm"
                depth="elevated"
                interactiveGloss={false}
                innerClassName="bg-[#FAF8F3]/88"
              >
                {/* Zero-re-render 60fps Soft Coral progress bar via DOM ref */}
                <div aria-hidden="true" className="h-[3px] w-full overflow-hidden bg-[#282725]/10">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#F1A397] to-[#F4C5A8]"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2.5 px-3.5 py-2">
                  {/* Left: Compact Live Cue Status */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 ${statusDotColor}`}
                      />
                      <span className="truncate font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#57534C] uppercase">
                        {statusBadge}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#57534C]">
                        {String(cueIndex + 1).padStart(2, '0')}/{String(totalCues).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-display text-xs font-bold text-[#1E1D1B]">
                      {status === 'completed'
                        ? locale === 'id'
                          ? 'Semua bagian selesai ditampilkan'
                          : 'All sections presented'
                        : currentCue.label[locale]}
                    </p>
                  </div>

                  {/* Right: Standalone Transparent SVG Controls */}
                  <div className="flex shrink-0 items-center gap-0.5">
                    {status === 'completed' ? (
                      <button
                        type="button"
                        onClick={onRestart}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 px-2.5 font-mono-tech text-xs font-semibold text-[#1E1D1B] transition-colors hover:text-[#C96A5C]"
                      >
                        <UiIcon name="replay" size={14} />
                        <span>{locale === 'id' ? 'Ulangi' : 'Replay'}</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={onTogglePlayPause}
                          aria-label={
                            status === 'playing'
                              ? locale === 'id'
                                ? 'Jeda tur otomatis'
                                : 'Pause guided tour'
                              : locale === 'id'
                                ? 'Lanjutkan tur otomatis'
                                : 'Resume guided tour'
                          }
                          title={status === 'playing' ? 'Pause (Space)' : 'Play (Space)'}
                          className="flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center text-[#1E1D1B] transition-colors hover:text-[#C96A5C]"
                        >
                          <UiIcon name={status === 'playing' ? 'pause' : 'play'} size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={onSkipNext}
                          aria-label={
                            locale === 'id' ? 'Lewati ke bagian berikutnya' : 'Skip to next step'
                          }
                          title={locale === 'id' ? 'Lewati (→)' : 'Skip (→)'}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 px-2 font-mono-tech text-[11px] font-semibold text-[#1E1D1B] transition-colors hover:text-[#C96A5C]"
                        >
                          <span className="hidden sm:inline">
                            {locale === 'id' ? 'Lewati' : 'Skip'}
                          </span>
                          <UiIcon name="skip-forward" size={15} />
                        </button>

                        <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[#282725]/15" />

                        <button
                          type="button"
                          onClick={onCycleSpeed}
                          aria-label={
                            locale === 'id'
                              ? `Kecepatan tur ${speed}x`
                              : `Tour speed ${speed}x`
                          }
                          title={locale === 'id' ? 'Ubah kecepatan' : 'Change speed'}
                          className="min-h-[38px] min-w-[34px] cursor-pointer px-1 font-mono-tech text-[11px] font-semibold text-[#57534C] transition-colors hover:text-[#1E1D1B]"
                        >
                          {speed}x
                        </button>
                      </>
                    )}

                    <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[#282725]/15" />

                    <button
                      type="button"
                      onClick={onStop}
                      aria-label={locale === 'id' ? 'Tutup tur otomatis' : 'Stop guided tour'}
                      title={locale === 'id' ? 'Keluar Tur (Esc)' : 'Exit Tour (Esc)'}
                      className="flex min-h-[38px] min-w-[36px] cursor-pointer items-center justify-center text-[#57534C] transition-colors hover:text-[#1E1D1B]"
                    >
                      <UiIcon name="close" size={15} />
                    </button>
                  </div>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
