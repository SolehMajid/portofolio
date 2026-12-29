import { useCallback, useEffect, useRef, useState } from 'react';
import type { LocalizedText, TechId } from '../data/portfolio';

export type TourStatus = 'idle' | 'playing' | 'paused' | 'completed';
export type TourSpeed = 0.75 | 1 | 1.5;

export interface TourCue {
  id: string;
  sectionId: string;
  /** Optional inner DOM element id to frame cleanly (e.g. #projects-explorer) */
  targetId?: string;
  label: LocalizedText;
  durationMs: number;
  /** Optional midpoint scroll for tall sections (Skills / Experience) using clean native smooth scroll */
  scrollRatio?: number;
  /** Optional orbit technology logo to spotlight during Profile cues */
  spotlightTechId?: TechId;
  /** Optional project index to showcase during Projects cues */
  projectIndex?: number;
}

export const GUIDED_TOUR_CUES: readonly TourCue[] = [
  {
    id: 'profile-overview',
    sectionId: 'profile',
    label: { id: '01 Profil — Ahmad Soleh Majid', en: '01 Profile — Ahmad Soleh Majid' },
    durationMs: 3600,
  },
  {
    id: 'profile-python',
    sectionId: 'profile',
    spotlightTechId: 'python',
    label: { id: '01 Orbit — Python', en: '01 Orbit — Python' },
    durationMs: 2900,
  },
  {
    id: 'profile-sql',
    sectionId: 'profile',
    spotlightTechId: 'postgresql',
    label: { id: '01 Orbit — SQL / Database', en: '01 Orbit — SQL / Database' },
    durationMs: 2900,
  },
  {
    id: 'profile-node',
    sectionId: 'profile',
    spotlightTechId: 'nodejs',
    label: { id: '01 Orbit — Node.js', en: '01 Orbit — Node.js' },
    durationMs: 2900,
  },
  {
    id: 'about',
    sectionId: 'about',
    scrollRatio: 0,
    label: { id: '02 Tentang Saya', en: '02 About Me' },
    durationMs: 4600,
  },
  {
    id: 'about-more',
    sectionId: 'about',
    scrollRatio: 0.65,
    label: { id: '02 Pendidikan & Fokus', en: '02 Education & Focus' },
    durationMs: 3800,
  },
  {
    id: 'skills-top',
    sectionId: 'skills',
    scrollRatio: 0,
    label: { id: '03 Keahlian Teknis', en: '03 Technical Skills' },
    durationMs: 3800,
  },
  {
    id: 'skills-more',
    sectionId: 'skills',
    scrollRatio: 0.65,
    label: { id: '03 Keahlian — Lanjutan', en: '03 Skills — More' },
    durationMs: 3600,
  },
  {
    id: 'project-0',
    sectionId: 'projects',
    targetId: 'projects-explorer',
    projectIndex: 0,
    label: { id: '04 Proyek — PRJ 01 / 04', en: '04 Projects — PRJ 01 / 04' },
    durationMs: 4600,
  },
  {
    id: 'project-1',
    sectionId: 'projects',
    targetId: 'projects-explorer',
    projectIndex: 1,
    label: { id: '04 Proyek — PRJ 02 / 04', en: '04 Projects — PRJ 02 / 04' },
    durationMs: 4400,
  },
  {
    id: 'project-2',
    sectionId: 'projects',
    targetId: 'projects-explorer',
    projectIndex: 2,
    label: { id: '04 Proyek — PRJ 03 / 04', en: '04 Projects — PRJ 03 / 04' },
    durationMs: 4400,
  },
  {
    id: 'project-3',
    sectionId: 'projects',
    targetId: 'projects-explorer',
    projectIndex: 3,
    label: { id: '04 Proyek — PRJ 04 / 04', en: '04 Projects — PRJ 04 / 04' },
    durationMs: 4400,
  },
  {
    id: 'experience-top',
    sectionId: 'experience',
    scrollRatio: 0,
    label: { id: '05 Riwayat & Linimasa', en: '05 Journey & Timeline' },
    durationMs: 4000,
  },
  {
    id: 'experience-more',
    sectionId: 'experience',
    scrollRatio: 0.65,
    label: { id: '05 Linimasa — Lanjutan', en: '05 Timeline — More' },
    durationMs: 3800,
  },
  {
    id: 'contact',
    sectionId: 'contact',
    label: { id: '06 Kontak & Transmisi', en: '06 Contact & Transmission' },
    durationMs: 4200,
  },
];

interface UseGuidedTourOptions {
  enabled: boolean;
  reducedMotion: boolean;
}

/**
 * Compositor-native Guided Tour engine:
 * - Uses browser native `window.scrollTo({ behavior: 'smooth' })` so scrolling executes
 *   on the GPU compositor thread at locked 60-120fps (ZERO main-thread JS scroll stuttering).
 * - Updates progress bar via direct DOM ref (`scaleX`) for 0 React re-renders per second.
 * - Detects real physical user input only (`wheel`, `touchmove`, scrollbar drag, scroll keys)
 *   so manual exploration immediately pauses cleanly and never fights the user.
 */
export function useGuidedTour({ enabled, reducedMotion }: UseGuidedTourOptions) {
  const [status, setStatus] = useState<TourStatus>('idle');
  const [cueIndex, setCueIndex] = useState<number>(0);
  const [speed, setSpeed] = useState<TourSpeed>(1);
  const [pauseReason, setPauseReason] = useState<'manual' | 'user-scroll' | null>(null);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);
  const lastScrollTargetKeyRef = useRef<string | null>(null);
  const speedRef = useRef<TourSpeed>(1);
  speedRef.current = speed;

  const currentCue = GUIDED_TOUR_CUES[cueIndex] ?? GUIDED_TOUR_CUES[0];

  const updateProgressBarDom = useCallback((ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    document.documentElement.style.setProperty('--tour-progress', clamped.toFixed(4));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
  }, []);

  /**
   * Computes a clean scroll target that keeps the framed content 100% below the single-row
   * SpatialNav bar (~68px) across Phone, Tablet, and Laptop.
   */
  const scrollToCue = useCallback(
    (cue: TourCue, force = false) => {
      const targetId = cue.targetId ?? cue.sectionId;
      const targetEl =
        (cue.targetId ? document.getElementById(cue.targetId) : null) ??
        document.getElementById(cue.sectionId);
      if (!targetEl) return;

      const key = `${targetId}:${cue.scrollRatio ?? 0}`;
      if (!force && lastScrollTargetKeyRef.current === key) {
        return;
      }

      const vh = window.innerHeight;
      // Single-row SpatialNav height + comfortable breathing gap
      const topClearance = 74;
      const rect = targetEl.getBoundingClientRect();
      const absTop = window.scrollY + rect.top;
      const elHeight = rect.height;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      // If this is a secondary scrollRatio cue on a section that ALREADY fits in viewport (e.g. large desktop),
      // keep scroll steady without unnecessary micro-movement
      if (cue.scrollRatio && cue.scrollRatio > 0 && elHeight <= vh - topClearance - 24) {
        lastScrollTargetKeyRef.current = key;
        return;
      }

      lastScrollTargetKeyRef.current = key;

      let targetY: number;
      if (cue.sectionId === 'profile') {
        targetY = 0;
      } else if (cue.scrollRatio && cue.scrollRatio > 0) {
        // Never jump further than 68% of safe viewport height so middle items (e.g. Skills on phone) are NEVER skipped!
        const safeViewport = Math.max(240, vh - topClearance - 24);
        const overflow = Math.max(0, elHeight - safeViewport);
        const stepAdvance = Math.min(overflow, Math.round(safeViewport * cue.scrollRatio));
        targetY = absTop - topClearance + stepAdvance;
      } else {
        targetY = absTop - topClearance;
      }

      targetY = Math.min(maxScroll, Math.max(0, Math.round(targetY)));

      if (Math.abs(targetY - window.scrollY) < 12) return;

      window.scrollTo({
        top: targetY,
        left: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const startTour = useCallback(
    (startIndex = 0) => {
      const clamped = Math.max(0, Math.min(GUIDED_TOUR_CUES.length - 1, startIndex));
      elapsedRef.current = 0;
      lastScrollTargetKeyRef.current = null;
      updateProgressBarDom(0);
      setCueIndex(clamped);
      setPauseReason(null);
      setStatus('playing');
    },
    [updateProgressBarDom]
  );

  const startFromSection = useCallback(
    (sectionId: string) => {
      const found = GUIDED_TOUR_CUES.findIndex((c) => c.sectionId === sectionId);
      startTour(found >= 0 ? found : 0);
    },
    [startTour]
  );

  const pauseTour = useCallback((reason: 'manual' | 'user-scroll' = 'manual') => {
    setStatus((prev) => {
      if (prev === 'playing') {
        setPauseReason(reason);
        return 'paused';
      }
      return prev;
    });
  }, []);

  const resumeTour = useCallback(
    (currentVisibleSectionId?: string) => {
      setPauseReason(null);
      if (pauseReason === 'user-scroll' && currentVisibleSectionId) {
        const currentCueSection = GUIDED_TOUR_CUES[cueIndex]?.sectionId;
        if (currentCueSection !== currentVisibleSectionId) {
          startFromSection(currentVisibleSectionId);
          return;
        }
        lastScrollTargetKeyRef.current = null;
      }

      setStatus((prev) => {
        if (prev === 'paused') return 'playing';
        if (prev === 'completed' || prev === 'idle') {
          elapsedRef.current = 0;
          lastScrollTargetKeyRef.current = null;
          updateProgressBarDom(0);
          setCueIndex(0);
          return 'playing';
        }
        return prev;
      });
    },
    [cueIndex, pauseReason, startFromSection, updateProgressBarDom]
  );

  const togglePlayPause = useCallback(
    (currentSectionId?: string) => {
      if (status === 'playing') {
        pauseTour('manual');
      } else if (status === 'paused') {
        resumeTour(currentSectionId);
      } else if (status === 'completed') {
        startTour(0);
      } else {
        startFromSection(currentSectionId ?? 'profile');
      }
    },
    [pauseTour, resumeTour, startFromSection, startTour, status]
  );

  const stopTour = useCallback(() => {
    elapsedRef.current = 0;
    lastScrollTargetKeyRef.current = null;
    updateProgressBarDom(0);
    setPauseReason(null);
    setStatus('idle');
  }, [updateProgressBarDom]);

  const forceScrollNextRef = useRef<boolean>(false);

  const skipNext = useCallback(() => {
    elapsedRef.current = 0;
    updateProgressBarDom(0);
    setPauseReason(null);
    forceScrollNextRef.current = true;

    setCueIndex((prev) => {
      // If a secondary scrollRatio cue isn't needed on a large desktop screen, skip straight past it
      let nextIdx = prev + 1;
      if (nextIdx < GUIDED_TOUR_CUES.length) {
        const candidate = GUIDED_TOUR_CUES[nextIdx];
        if (candidate.scrollRatio && candidate.scrollRatio > 0) {
          const el = document.getElementById(candidate.sectionId);
          if (el && el.getBoundingClientRect().height <= window.innerHeight - 98) {
            nextIdx += 1;
          }
        }
      }

      if (nextIdx >= GUIDED_TOUR_CUES.length) {
        setStatus('completed');
        return prev;
      }
      setStatus('playing');
      return nextIdx;
    });
  }, [updateProgressBarDom]);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 0.75 : 1));
  }, []);

  // Scroll smoothly on cue transitions ONLY (not when speed changes!)
  useEffect(() => {
    if (!enabled || status !== 'playing') return;
    const cue = GUIDED_TOUR_CUES[cueIndex];
    if (!cue) return;

    const shouldForce = forceScrollNextRef.current;
    forceScrollNextRef.current = false;

    // Auto-skip secondary scrollRatio cues when section already fits entirely on screen (e.g. wide desktop)
    if (cue.scrollRatio && cue.scrollRatio > 0) {
      const el = document.getElementById(cue.sectionId);
      if (el && el.getBoundingClientRect().height <= window.innerHeight - 98) {
        setCueIndex((prev) => Math.min(GUIDED_TOUR_CUES.length - 1, prev + 1));
        return;
      }
    }

    const raf = window.requestAnimationFrame(() => {
      scrollToCue(cue, shouldForce);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [cueIndex, enabled, scrollToCue, status]);

  // Zero-re-render RAF timer loop updating progress bar DOM directly
  useEffect(() => {
    if (!enabled || status !== 'playing') return;

    let rafId = 0;
    lastFrameRef.current = performance.now();
    const durationMs = currentCue.durationMs;

    const tick = (now: number) => {
      const dt = Math.min(80, now - lastFrameRef.current);
      lastFrameRef.current = now;
      elapsedRef.current += dt * speedRef.current;

      const pct = Math.min(1, elapsedRef.current / durationMs);
      updateProgressBarDom(pct);

      if (elapsedRef.current >= durationMs) {
        elapsedRef.current = 0;
        updateProgressBarDom(0);

        if (cueIndex + 1 >= GUIDED_TOUR_CUES.length) {
          updateProgressBarDom(1);
          setStatus('completed');
          return;
        }
        setCueIndex((prev) => prev + 1);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [cueIndex, currentCue.durationMs, enabled, status, updateProgressBarDom]);

  // Clean Physical User Input Override (NEVER false-triggers during native smooth scroll)
  useEffect(() => {
    if (!enabled || status !== 'playing') return;

    let touchStartY: number | null = null;

    const onWheel = () => pauseTour('user-scroll');

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY !== null && e.touches.length > 0) {
        if (Math.abs(e.touches[0].clientY - touchStartY) > 16) {
          pauseTour('user-scroll');
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // User clicking/dragging browser scrollbar directly
      if (e.clientX >= document.documentElement.clientWidth) {
        pauseTour('user-scroll');
      }
    };

    const onKeyScroll = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isInput) return;

      if (
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'Home' ||
        e.key === 'End'
      ) {
        pauseTour('user-scroll');
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyScroll);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyScroll);
    };
  }, [enabled, pauseTour, status]);

  // Tour keyboard shortcuts when active (Space = Pause/Resume, ArrowRight = Skip, Escape = Stop)
  useEffect(() => {
    if (!enabled || status === 'idle') return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.isContentEditable;
      if (isInteractive) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        skipNext();
      } else if (e.key === 'Escape') {
        stopTour();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, skipNext, status, stopTour, togglePlayPause]);

  // Auto-dismiss completed banner after 5s
  useEffect(() => {
    if (status !== 'completed') return;
    const timer = window.setTimeout(() => setStatus('idle'), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const activeSpotlightTechId =
    status === 'playing' || status === 'paused' ? currentCue.spotlightTechId ?? null : null;

  const activeTourProjectIndex =
    (status === 'playing' || status === 'paused') && typeof currentCue.projectIndex === 'number'
      ? currentCue.projectIndex
      : null;

  return {
    status,
    cueIndex,
    totalCues: GUIDED_TOUR_CUES.length,
    currentCue,
    progressBarRef,
    speed,
    pauseReason,
    activeSpotlightTechId,
    activeTourProjectIndex,
    startTour,
    startFromSection,
    pauseTour,
    resumeTour,
    togglePlayPause,
    stopTour,
    skipNext,
    cycleSpeed,
  };
}
