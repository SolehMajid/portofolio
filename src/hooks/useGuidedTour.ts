import { useCallback, useEffect, useRef, useState } from 'react';
import type { LocalizedText, TechId } from '../data/portfolio';

export type TourStatus = 'idle' | 'playing' | 'paused' | 'completed';
export type TourSpeed = 0.75 | 1 | 1.5;

export interface TourCue {
  id: string;
  sectionId: string;
  targetId?: string;
  label: LocalizedText;
  durationMs: number;
  /** Exact scroll Y computed dynamically for the user's current screen (Phone / Tablet / Laptop) */
  computedY?: number;
  spotlightTechId?: TechId;
  projectIndex?: number;
}

const DEFAULT_FALLBACK_CUE: TourCue = {
  id: 'profile-overview',
  sectionId: 'profile',
  label: { id: '01 Profil — Ahmad Soleh Majid', en: '01 Profile — Ahmad Soleh Majid' },
  durationMs: 3400,
};

/**
 * Dynamically measures EVERY section in the real DOM for the visitor's actual viewport
 * (Phone, Tablet, Laptop, or Ultrawide) and paginates tall sections automatically so
 * ZERO content is ever skipped or cut off on mobile while staying concise on desktop.
 */
function buildAdaptiveTourCues(): TourCue[] {
  const vh = window.innerHeight;
  const topClearance = 70;
  const safeHeight = Math.max(260, vh - topClearance - 18);
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  const clampY = (y: number) => Math.min(maxScroll, Math.max(0, Math.round(y)));

  const cues: TourCue[] = [];

  /** Helper: generates 1..N evenly-spaced viewport stops so the ENTIRE section is seen cleanly */
  const addAdaptiveSectionCues = (
    sectionId: string,
    baseId: string,
    baseLabel: LocalizedText,
    durationPerPageMs: number
  ) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const absTop = window.scrollY + rect.top;
    const elHeight = rect.height;

    const firstY = clampY(absTop - topClearance);
    const lastY = clampY(absTop + elHeight - (vh - 18));
    const totalScrollSpan = Math.max(0, lastY - firstY);

    // If section fits cleanly (or within 48px tolerance), 1 stop is plenty
    if (totalScrollSpan <= 48) {
      cues.push({
        id: baseId,
        sectionId,
        label: baseLabel,
        durationMs: durationPerPageMs,
        computedY: firstY,
      });
      return;
    }

    // Divide span into smooth, overlapping steps (max ~76% of safeHeight per step -> ZERO skipped items!)
    const maxStepPx = Math.max(200, Math.round(safeHeight * 0.76));
    const stepCount = Math.max(1, Math.ceil(totalScrollSpan / maxStepPx));
    const totalPages = stepCount + 1;

    for (let page = 0; page < totalPages; page++) {
      const ratio = page / stepCount;
      const y = clampY(firstY + totalScrollSpan * ratio);
      cues.push({
        id: `${baseId}-p${page + 1}`,
        sectionId,
        label: {
          id: `${baseLabel.id} (${page + 1}/${totalPages})`,
          en: `${baseLabel.en} (${page + 1}/${totalPages})`,
        },
        durationMs: page === 0 ? durationPerPageMs : Math.round(durationPerPageMs * 0.88),
        computedY: y,
      });
    }
  };

  // --- 01 PROFILE & ORBIT ---
  cues.push(
    {
      id: 'profile-overview',
      sectionId: 'profile',
      label: { id: '01 Profil — Orbit', en: '01 Profile — Orbit' },
      durationMs: 3200,
      computedY: 0,
    },
    {
      id: 'profile-python',
      sectionId: 'profile',
      spotlightTechId: 'python',
      label: { id: '01 Orbit — Python', en: '01 Orbit — Python' },
      durationMs: 2800,
      computedY: 0,
    },
    {
      id: 'profile-sql',
      sectionId: 'profile',
      spotlightTechId: 'postgresql',
      label: { id: '01 Orbit — MySQL / SQL', en: '01 Orbit — MySQL / SQL' },
      durationMs: 2800,
      computedY: 0,
    },
    {
      id: 'profile-node',
      sectionId: 'profile',
      spotlightTechId: 'nodejs',
      label: { id: '01 Orbit — Node.js', en: '01 Orbit — Node.js' },
      durationMs: 2800,
      computedY: 0,
    }
  );

  // On Phone/Tablet where #profile-card stacks below the Orbit, explicitly scroll to show the Profile bio card!
  const profileCard = document.getElementById('profile-card');
  if (profileCard) {
    const pRect = profileCard.getBoundingClientRect();
    const cardAbsTop = window.scrollY + pRect.top;
    const cardAbsBottom = cardAbsTop + pRect.height;
    if (cardAbsBottom > vh - 12) {
      cues.push({
        id: 'profile-bio-card',
        sectionId: 'profile',
        targetId: 'profile-card',
        label: { id: '01 Profil — Ahmad Soleh Majid', en: '01 Profile — Ahmad Soleh Majid' },
        durationMs: 4200,
        computedY: clampY(cardAbsTop - topClearance),
      });
    }
  }

  // --- 02 ABOUT ME (auto-paginates on mobile so Education + Current Focus NEVER get cut off!) ---
  addAdaptiveSectionCues(
    'about',
    'about',
    { id: '02 Tentang Saya', en: '02 About Me' },
    4400
  );

  // --- 03 TECHNICAL SKILLS (auto-paginates through ALL skills down to the very last item!) ---
  addAdaptiveSectionCues(
    'skills',
    'skills',
    { id: '03 Keahlian Teknis', en: '03 Technical Skills' },
    3800
  );

  // --- 04 PROJECTS (frames #projects-explorer once, then cycles PRJ 01 -> 04 smoothly in place) ---
  const projEl = document.getElementById('projects-explorer') ?? document.getElementById('projects');
  const projY = projEl
    ? clampY(window.scrollY + projEl.getBoundingClientRect().top - topClearance)
    : undefined;

  for (let i = 0; i < 4; i++) {
    cues.push({
      id: `project-${i}`,
      sectionId: 'projects',
      targetId: 'projects-explorer',
      projectIndex: i,
      label: {
        id: `04 Proyek — PRJ 0${i + 1} / 04`,
        en: `04 Projects — PRJ 0${i + 1} / 04`,
      },
      durationMs: i === 0 ? 4500 : 4200,
      computedY: projY,
    });
  }

  // --- 05 EXPERIENCE & EDUCATION (auto-paginates through every milestone down to Education!) ---
  addAdaptiveSectionCues(
    'experience',
    'experience',
    { id: '05 Riwayat & Linimasa', en: '05 Journey & Timeline' },
    4000
  );

  // --- 06 CONTACT & DIRECT CHANNELS (auto-paginates on mobile so Direct Channels + socials are NEVER cut off!) ---
  addAdaptiveSectionCues(
    'contact',
    'contact',
    { id: '06 Kontak & Saluran', en: '06 Contact & Channels' },
    4200
  );

  return cues.length > 0 ? cues : [DEFAULT_FALLBACK_CUE];
}

interface UseGuidedTourOptions {
  enabled: boolean;
  reducedMotion: boolean;
}

export function useGuidedTour({ enabled, reducedMotion }: UseGuidedTourOptions) {
  const [status, setStatus] = useState<TourStatus>('idle');
  const [cues, setCues] = useState<TourCue[]>([DEFAULT_FALLBACK_CUE]);
  const [cueIndex, setCueIndex] = useState<number>(0);
  const [speed, setSpeed] = useState<TourSpeed>(1);
  const [pauseReason, setPauseReason] = useState<'manual' | 'user-scroll' | null>(null);

  const elapsedRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);
  const lastScrolledYRef = useRef<number | null>(null);
  const speedRef = useRef<TourSpeed>(1);
  speedRef.current = speed;

  const currentCue = cues[cueIndex] ?? cues[0] ?? DEFAULT_FALLBACK_CUE;

  const updateProgressBarDom = useCallback((ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    document.documentElement.style.setProperty('--tour-progress', clamped.toFixed(4));
  }, []);

  const scrollToCue = useCallback(
    (cue: TourCue, force = false) => {
      if (typeof cue.computedY !== 'number') return;

      if (!force && lastScrolledYRef.current !== null && Math.abs(lastScrolledYRef.current - cue.computedY) < 8) {
        return;
      }

      lastScrolledYRef.current = cue.computedY;
      if (Math.abs(cue.computedY - window.scrollY) < 10) return;

      window.scrollTo({
        top: cue.computedY,
        left: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const startTour = useCallback(
    (startIndex = 0) => {
      const freshCues = buildAdaptiveTourCues();
      const clamped = Math.max(0, Math.min(freshCues.length - 1, startIndex));
      elapsedRef.current = 0;
      lastScrolledYRef.current = null;
      updateProgressBarDom(0);
      setCues(freshCues);
      setCueIndex(clamped);
      setPauseReason(null);
      setStatus('playing');
    },
    [updateProgressBarDom]
  );

  const startFromSection = useCallback(
    (sectionId: string) => {
      const freshCues = buildAdaptiveTourCues();
      const found = freshCues.findIndex((c) => c.sectionId === sectionId);
      const idx = found >= 0 ? found : 0;
      elapsedRef.current = 0;
      lastScrolledYRef.current = null;
      updateProgressBarDom(0);
      setCues(freshCues);
      setCueIndex(idx);
      setPauseReason(null);
      setStatus('playing');
    },
    [updateProgressBarDom]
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
        const currentCueSection = cues[cueIndex]?.sectionId;
        if (currentCueSection !== currentVisibleSectionId) {
          startFromSection(currentVisibleSectionId);
          return;
        }
        lastScrolledYRef.current = null;
      }

      setStatus((prev) => {
        if (prev === 'paused') return 'playing';
        if (prev === 'completed' || prev === 'idle') {
          startTour(0);
          return 'playing';
        }
        return prev;
      });
    },
    [cueIndex, cues, pauseReason, startFromSection, startTour]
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
    lastScrolledYRef.current = null;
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
      if (prev + 1 >= cues.length) {
        setStatus('completed');
        return prev;
      }
      setStatus('playing');
      return prev + 1;
    });
  }, [cues.length, updateProgressBarDom]);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 0.75 : 1));
  }, []);

  // Trigger smooth compositor scroll when active cue changes
  useEffect(() => {
    if (!enabled || status !== 'playing') return;
    const cue = cues[cueIndex];
    if (!cue) return;

    const shouldForce = forceScrollNextRef.current;
    forceScrollNextRef.current = false;

    const raf = window.requestAnimationFrame(() => {
      scrollToCue(cue, shouldForce);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [cueIndex, cues, enabled, scrollToCue, status]);

  // Zero-re-render RAF timer loop updating --tour-progress CSS variable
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

        if (cueIndex + 1 >= cues.length) {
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
  }, [cueIndex, cues.length, currentCue.durationMs, enabled, status, updateProgressBarDom]);

  // Recalculate cue scroll targets cleanly if device orientation or viewport size changes
  useEffect(() => {
    if (!enabled || status === 'idle') return;
    const onResize = () => {
      const rebuilt = buildAdaptiveTourCues();
      setCues(rebuilt);
      setCueIndex((prev) => Math.min(prev, rebuilt.length - 1));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [enabled, status]);

  // Physical User Input Override: immediately pauses when user manually scrolls or swipes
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

  // Tour keyboard controls (Space = Pause/Resume, ArrowRight = Skip, Escape = Stop)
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
    totalCues: cues.length,
    currentCue,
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
