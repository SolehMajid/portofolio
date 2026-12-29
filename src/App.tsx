import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA, type Locale } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useGuidedTour } from './hooks/useGuidedTour';
import { useGlobalPointerTracking } from './hooks/usePointerPosition';
import { useReducedMotion } from './hooks/useReducedMotion';
import { GeometricGridCanvas } from './components/ui/GeometricGridCanvas';
import { StartExperience } from './components/intro/StartExperience';
import { SpatialNav } from './components/nav/SpatialNav';
import { ProfileOrbitSection } from './components/sections/ProfileOrbitSection';

const AboutSection = lazy(() =>
  import('./components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('./components/sections/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import('./components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceSection = lazy(() =>
  import('./components/sections/ExperienceSection').then((m) => ({ default: m.ExperienceSection }))
);
const ContactSection = lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const SECTION_IDS = PORTFOLIO_DATA.nav.map((item) => item.id);

export const App: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement | null>(null);

  const [locale, setLocale] = useState<Locale>('id');
  const [hasEntered, setHasEntered] = useState<boolean>(false);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Global desktop cursor optical tracking on the open geometric grid
  useGlobalPointerTracking(!reducedMotion);

  // Active section tracker for Spatial HUD
  const activeSection = useActiveSection(SECTION_IDS, hasEntered);

  // Cinematic Guided Auto-Play Tour (user-first override)
  const tour = useGuidedTour({ enabled: hasEntered, reducedMotion });

  // Lock body scroll only while the Start Experience gate is active
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      // Refresh ScrollTrigger measurements once lazy sections settle
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      return () => window.clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  const handleEnterExperience = useCallback(
    (autoPlay: boolean) => {
      setHasEntered(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (autoPlay) {
        // Gentle beat so Profile fades in calmly before the tour clock starts
        window.setTimeout(() => tour.startTour(0), 520);
      } else {
        tour.stopTour();
      }
    },
    [tour]
  );

  const handleReplayIntro = useCallback(() => {
    tour.stopTour();
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasEntered(false);
  }, [tour]);

  const handleUserTakeover = useCallback(() => {
    if (tour.status === 'playing') {
      tour.pauseTour('manual');
    }
  }, [tour]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full text-[#282725]">
        {/* Persistent Edge-to-Edge Open Geometric Grid Background
            Drift gently on Intro; keep GPU-cached during main scrolling for silky 60-120fps glass */}
        <GeometricGridCanvas
          gridRef={gridRef}
          animateDrift={!hasEntered}
          reducedMotion={reducedMotion}
        />

        {/* Phase 0: Start Experience Opening Gate */}
        {!hasEntered && (
          <StartExperience
            locale={locale}
            onToggleLocale={setLocale}
            onComplete={handleEnterExperience}
            gridRef={gridRef}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Main Interactive Portfolio Environment */}
        {hasEntered && (
          <>
            <a
              href="#profile"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#282725] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:text-[#F8F8F4]"
            >
              {locale === 'id' ? 'Langsung ke konten utama' : 'Skip to main content'}
            </a>

            <SpatialNav
              activeSection={activeSection}
              locale={locale}
              onToggleLocale={setLocale}
              onReplayIntro={handleReplayIntro}
              tourStatus={tour.status}
              tourCueIndex={tour.cueIndex}
              tourTotalCues={tour.totalCues}
              tourCurrentCue={tour.currentCue}
              tourSpeed={tour.speed}
              tourPauseReason={tour.pauseReason}
              onToggleTour={() => tour.togglePlayPause(activeSection)}
              onSkipNext={tour.skipNext}
              onCycleSpeed={tour.cycleSpeed}
              onStopTour={tour.stopTour}
              onRestartTour={() => tour.startTour(0)}
              onManualNavigate={handleUserTakeover}
              reducedMotion={reducedMotion}
            />

            <motion.main
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative z-10"
            >
              <ProfileOrbitSection
                locale={locale}
                reducedMotion={reducedMotion}
                tourSpotlightTechId={tour.activeSpotlightTechId}
                onUserInteract={handleUserTakeover}
              />

              <Suspense
                fallback={
                  <div className="mx-auto max-w-6xl px-6 py-16 font-mono-tech text-xs text-[#57534C]">
                    {locale === 'id' ? 'Memuat ruang kerja...' : 'Loading workspace...'}
                  </div>
                }
              >
                <AboutSection locale={locale} reducedMotion={reducedMotion} />
                <SkillsSection locale={locale} reducedMotion={reducedMotion} />
                <ProjectsSection
                  locale={locale}
                  reducedMotion={reducedMotion}
                  tourProjectIndex={tour.activeTourProjectIndex}
                  onUserInteract={handleUserTakeover}
                />
                <ExperienceSection locale={locale} reducedMotion={reducedMotion} />
                <ContactSection locale={locale} reducedMotion={reducedMotion} />
              </Suspense>
            </motion.main>
          </>
        )}
      </div>
    </MotionConfig>
  );
};

export default App;
