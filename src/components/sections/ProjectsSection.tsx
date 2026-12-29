import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale, type ProjectItem } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { MagneticButton } from '../ui/MagneticButton';
import { UiIcon } from '../ui/UiIcon';

interface ProjectsSectionProps {
  locale: Locale;
  reducedMotion: boolean;
  tourProjectIndex?: number | null;
  onUserInteract?: () => void;
}

/**
 * Architectural transparent SVG project preview visuals (strictly warm palette — zero blue/purple).
 * Serves as crisp interactive visual previews until real project screenshots are added.
 */
const ProjectVisualPreview: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.previewTheme) {
    case 'spatial':
      return (
        <svg
          viewBox="0 0 640 380"
          className="h-full w-full"
          role="img"
          aria-label={`Visual preview of ${project.title}`}
        >
          <rect width="640" height="380" fill="#FAF9F5" fillOpacity="0.68" />
          {/* Architectural drafting lines */}
          <path
            d="M0 95H640M0 190H640M0 285H640M160 0V380M320 0V380M480 0V380"
            stroke="#DEDCD5"
            strokeWidth="1"
          />
          {/* Node connections */}
          <path
            d="M210 130 L345 130 L345 225 L430 225"
            fill="none"
            stroke="#D97E70"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          <path d="M210 165 L210 250 L290 250" fill="none" stroke="#282725" strokeWidth="1.4" />
          {/* Spatial Canvas Node 1 */}
          <polygon
            points="66,76 232,76 248,92 248,176 66,176"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#282725"
            strokeWidth="1.4"
          />
          <rect x="84" y="96" width="64" height="6" fill="#F1A397" />
          <rect x="84" y="114" width="134" height="4" fill="#282725" fillOpacity="0.6" />
          <rect x="84" y="128" width="108" height="4" fill="#57534C" fillOpacity="0.5" />
          <rect x="84" y="142" width="120" height="4" fill="#57534C" fillOpacity="0.4" />
          {/* Spatial Canvas Node 2 */}
          <polygon
            points="356,92 558,92 574,108 574,174 356,174"
            fill="#F4C5A8"
            fillOpacity="0.32"
            stroke="#282725"
            strokeWidth="1.4"
          />
          <rect x="374" y="112" width="84" height="6" fill="#282725" />
          <rect x="374" y="130" width="166" height="4" fill="#282725" fillOpacity="0.45" />
          <rect x="374" y="144" width="120" height="4" fill="#282725" fillOpacity="0.35" />
          {/* Spatial Canvas Node 3 */}
          <rect
            x="290"
            y="206"
            width="234"
            height="92"
            fill="#FFFFFF"
            fillOpacity="0.75"
            stroke="#282725"
            strokeWidth="1.4"
          />
          <circle cx="314" cy="230" r="6" fill="#B8CBB8" />
          <rect x="330" y="226" width="110" height="6" fill="#282725" />
          <rect x="308" y="250" width="180" height="4" fill="#57534C" fillOpacity="0.55" />
          <rect x="308" y="266" width="142" height="4" fill="#57534C" fillOpacity="0.4" />
          {/* Viewport HUD label */}
          <text
            x="66"
            y="48"
            fill="#57534C"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="11"
            letterSpacing="2"
          >
            TOKO REJEKI MORO // KATALOG UMKM + MANAJEMEN STOK
          </text>
        </svg>
      );

    case 'telemetry':
      return (
        <svg
          viewBox="0 0 640 380"
          className="h-full w-full"
          role="img"
          aria-label={`Visual preview of ${project.title}`}
        >
          <rect width="640" height="380" fill="#FAF9F5" fillOpacity="0.68" />
          {/* Subtle axes */}
          <path d="M72 72V292H576" stroke="#282725" strokeWidth="1.2" fill="none" />
          <path
            d="M72 128H576M72 184H576M72 240H576"
            stroke="#DEDCD5"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {/* P95 Latency Curve (Warm Coral) */}
          <path
            d="M72 232 L134 218 L196 164 L258 188 L320 142 L382 154 L444 120 L506 138 L568 110"
            fill="none"
            stroke="#D97E70"
            strokeWidth="2.4"
          />
          {/* P50 Baseline Curve (Charcoal Dashed) */}
          <path
            d="M72 264 L134 256 L196 244 L258 248 L320 230 L382 236 L444 222 L506 226 L568 214"
            fill="none"
            stroke="#282725"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          {/* Data Point Markers */}
          {[
            [196, 164],
            [320, 142],
            [444, 120],
            [568, 110],
          ].map(([cx, cy], i) => (
            <rect
              key={i}
              x={cx - 4}
              y={cy - 4}
              width="8"
              height="8"
              fill="#F8F8F4"
              stroke="#D97E70"
              strokeWidth="2"
            />
          ))}
          <text
            x="72"
            y="48"
            fill="#57534C"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="11"
            letterSpacing="2"
          >
            PSD-AUDIO // MFCC + CHROMA + ZCR + RMS (22.05 KHZ)
          </text>
          <rect x="72" y="314" width="12" height="4" fill="#D97E70" />
          <text x="92" y="320" fill="#282725" fontFamily="'JetBrains Mono', monospace" fontSize="10">
            SAWMILL SIGNAL
          </text>
          <rect x="206" y="314" width="12" height="4" fill="#282725" />
          <text x="226" y="320" fill="#282725" fontFamily="'JetBrains Mono', monospace" fontSize="10">
            NON-SAWMILL
          </text>
        </svg>
      );

    case 'ledger':
      return (
        <svg
          viewBox="0 0 640 380"
          className="h-full w-full"
          role="img"
          aria-label={`Visual preview of ${project.title}`}
        >
          <rect width="640" height="380" fill="#FAF9F5" fillOpacity="0.68" />
          {/* Architectural bar composition — warm palette only */}
          <path d="M72 280H568" stroke="#282725" strokeWidth="1.2" />
          {[
            { x: 96, h: 120, fill: '#B8CBB8' },
            { x: 162, h: 164, fill: '#F4C5A8' },
            { x: 228, h: 98, fill: '#F1A397' },
            { x: 294, h: 186, fill: '#B8CBB8' },
            { x: 360, h: 138, fill: '#EFE2A8' },
            { x: 426, h: 152, fill: '#F4C5A8' },
            { x: 492, h: 196, fill: '#282725' },
          ].map((bar, i) => (
            <g key={i}>
              <rect
                x={bar.x}
                y={280 - bar.h}
                width="38"
                height={bar.h}
                fill={bar.fill}
                fillOpacity="0.82"
                stroke="#282725"
                strokeWidth="1"
              />
            </g>
          ))}
          <text
            x="72"
            y="48"
            fill="#57534C"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="11"
            letterSpacing="2"
          >
            E-COMMERCE BE // PHP 8 + MYSQL 8 + MIDTRANS + RAJAONGKIR
          </text>
        </svg>
      );

    case 'studio':
    default:
      return (
        <svg
          viewBox="0 0 640 380"
          className="h-full w-full"
          role="img"
          aria-label={`Visual preview of ${project.title}`}
        >
          <rect width="640" height="380" fill="#FAF9F5" fillOpacity="0.68" />
          {/* Spring curve & keyframe timeline preview */}
          <path d="M72 190H568" stroke="#DEDCD5" strokeWidth="1" strokeDasharray="4 4" />
          <path
            d="M72 260 C 150 260, 175 88, 250 142 C 296 176, 330 198, 390 186 C 440 178, 495 190, 568 190"
            fill="none"
            stroke="#282725"
            strokeWidth="2.2"
          />
          <circle cx="250" cy="142" r="7" fill="#F1A397" stroke="#282725" strokeWidth="1.5" />
          <circle cx="390" cy="186" r="6" fill="#F4C5A8" stroke="#282725" strokeWidth="1.5" />
          {/* Chamfered component wireframe */}
          <polygon
            points="406,68 552,68 568,84 568,144 406,144"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#282725"
            strokeWidth="1.4"
          />
          <rect x="424" y="90" width="96" height="6" fill="#F1A397" />
          <rect x="424" y="108" width="120" height="4" fill="#57534C" fillOpacity="0.55" />
          <text
            x="72"
            y="48"
            fill="#57534C"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="11"
            letterSpacing="2"
          >
            PSD---CITRA // GLCM + RGB FEATURES — STREAMLIT APP
          </text>
        </svg>
      );
  }
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  locale,
  reducedMotion,
  tourProjectIndex = null,
  onUserInteract,
}) => {
  const projects = PORTFOLIO_DATA.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailProject, setDetailProject] = useState<ProjectItem | null>(null);

  // Sync stage cleanly when Guided Tour advances through PRJ 01 -> 04
  useEffect(() => {
    if (tourProjectIndex !== null && tourProjectIndex >= 0 && tourProjectIndex < projects.length) {
      setActiveIndex(tourProjectIndex);
    }
  }, [projects.length, tourProjectIndex]);

  const activeProject = projects[activeIndex];

  const handlePrev = () => {
    onUserInteract?.();
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };
  const handleNext = () => {
    onUserInteract?.();
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  // Close modal on Escape
  useEffect(() => {
    if (!detailProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-16"
    >
      {/* Header + Selector Controls */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
              04 // {locale === 'id' ? 'SHOWCASE PROYEK INTERAKTIF' : 'INTERACTIVE PROJECT SHOWCASE'}
            </span>
          </div>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold text-[#282725] sm:text-4xl"
          >
            {locale === 'id' ? 'Karya & Eksperimen Pilihan' : 'Selected Builds & Experiments'}
          </h2>
        </div>

        {/* Next / Prev Controls */}
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs text-[#57534C]">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={locale === 'id' ? 'Proyek sebelumnya' : 'Previous project'}
            className="lg-surface flex h-11 w-11 cursor-pointer items-center justify-center border border-white/80 text-[#282725] transition-colors hover:border-[#F1A397] hover:text-[#D97E70]"
          >
            <UiIcon name="chevron-left" size={18} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={locale === 'id' ? 'Proyek berikutnya' : 'Next project'}
            className="lg-surface flex h-11 w-11 cursor-pointer items-center justify-center border border-white/80 text-[#282725] transition-colors hover:border-[#F1A397] hover:text-[#D97E70]"
          >
            <UiIcon name="chevron-right" size={18} />
          </button>
        </div>
      </div>

      {/* Unified Explorer Wrapper (#projects-explorer) keeps selector rail + preview + info framed together */}
      <div id="projects-explorer" className="mt-5 sm:mt-7">
        {/* Interactive Selector Rail — lightweight translucent tabs (avoids 4 extra backdrop-filter layers) */}
        <div
          role="tablist"
          aria-label={locale === 'id' ? 'Daftar proyek' : 'Project selector'}
          className="grid grid-cols-4 gap-1.5 sm:gap-2.5"
        >
          {projects.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onUserInteract?.();
                  setActiveIndex(idx);
                }}
                className={`lg-shape-chamfer-sm relative min-h-[46px] cursor-pointer px-2.5 py-2 text-left transition-colors sm:min-h-[56px] sm:px-4 sm:py-2.5 ${
                  isActive
                    ? 'bg-[#282725] text-[#F8F8F4]'
                    : 'border border-[#282725]/12 bg-[#FAF8F3]/78 text-[#1E1D1B] hover:bg-white/90'
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] opacity-80">
                  <span>0{idx + 1}</span>
                  <span className="hidden sm:inline">{proj.year}</span>
                </div>
                <p className="mt-0.5 hidden truncate font-display text-xs font-semibold sm:mt-1 sm:block sm:text-sm">
                  {proj.title}
                </p>
                <p className="mt-0.5 truncate font-display text-[11px] font-semibold sm:hidden">
                  {proj.title.split(' ')[0]}
                </p>
                {isActive && (
                  <motion.span
                    layoutId="project-rail-accent"
                    className="absolute inset-x-2 bottom-0 h-[2px] bg-[#F1A397] sm:inset-x-3"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Overlapping Dual-Plane Liquid Glass Showcase Stage */}
        <div id="projects-stage" className="relative mt-4 sm:mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid grid-cols-1 items-center gap-3.5 sm:gap-5 lg:grid-cols-12"
          >
            {/* Back Plane: Sharp-Corner Translucent Visual Stage — explicitly row 1 cols 1-8 so Front Plane overlaps on the SAME row! */}
            <div className="lg:col-start-1 lg:col-span-8 lg:row-start-1">
              <LiquidGlassSurface
                shape="sharp"
                depth="subtle"
                interactiveGloss
                innerClassName="p-2.5 sm:p-3.5"
              >
                <div className="relative aspect-[16/9] max-h-[172px] w-full overflow-hidden border border-[#282725]/10 sm:aspect-[16/10] sm:max-h-[245px] lg:max-h-[375px]">
                  <ProjectVisualPreview project={activeProject} />
                </div>
                <div className="mt-2 flex items-center justify-between px-1 font-mono-tech text-[10px] tracking-wider text-[#57534C] uppercase sm:mt-2.5">
                  <span>{activeProject.code} // VISUAL PREVIEW</span>
                  <span>{activeProject.year}</span>
                </div>
              </LiquidGlassSurface>
            </div>

            {/* Front Overlapping Chamfered Liquid Glass Specification Plane — explicitly row 1 cols 8-12 (overlaps col 8 cleanly, NEVER drops to row 2!) */}
            <div className="relative z-20 lg:col-start-8 lg:col-span-5 lg:row-start-1">
              <LiquidGlassSurface
                shape="chamfer"
                depth="elevated"
                sheen={!reducedMotion}
                innerClassName="bg-[#FAF8F3]/70 p-4 sm:p-6 lg:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#D97E70] uppercase">
                    {activeProject.code}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#57534C]">
                    {activeProject.year}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-xl font-bold text-[#282725] sm:mt-2 sm:text-2xl lg:text-[1.65rem]">
                  {activeProject.title}
                </h3>
                <p className="mt-0.5 font-display text-xs font-medium text-[#57534C] sm:mt-1 sm:text-sm">
                  {activeProject.subtitle[locale]}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[#3E3B36] sm:mt-3.5 sm:text-sm">
                  {activeProject.summary[locale]}
                </p>

                {/* Tech Stack Tags */}
                <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#282725]/15 bg-white/50 px-2 py-0.5 font-mono-tech text-[10px] text-[#282725] sm:px-2.5 sm:py-1 sm:text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Controls */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                  <MagneticButton
                    onClick={() => {
                      onUserInteract?.();
                      setDetailProject(activeProject);
                    }}
                    variant="primary"
                    shape="chamfer-sm"
                    reducedMotion={reducedMotion}
                  >
                    <UiIcon name="layers" size={16} />
                    <span>{locale === 'id' ? 'Eksplorasi Detail' : 'Explore Details'}</span>
                  </MagneticButton>

                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#282725]/20 px-3.5 py-2 font-mono-tech text-xs font-medium text-[#282725] transition-colors hover:border-[#D97E70] hover:text-[#D97E70]"
                  >
                    <UiIcon name="github" size={16} />
                    <span>GitHub</span>
                  </a>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#282725]/20 px-3.5 py-2 font-mono-tech text-xs font-medium text-[#282725] transition-colors hover:border-[#6E8A6E] hover:text-[#4C624C]"
                    >
                      <span>Live</span>
                      <UiIcon name="arrow-up-right" size={15} />
                    </a>
                  )}
                </div>
              </LiquidGlassSurface>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>

      {/* Interactive Layered Project Deep-Dive Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#282725]/28 p-4 backdrop-blur-[4px] sm:p-6"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto"
            >
              <LiquidGlassSurface
                shape="asymmetric"
                depth="elevated"
                innerClassName="p-6 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#282725]/12 pb-4">
                  <div>
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#D97E70] uppercase">
                      {detailProject.code} // {detailProject.year}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="mt-1 font-display text-2xl font-bold text-[#282725] sm:text-3xl"
                    >
                      {detailProject.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#57534C]">
                      {detailProject.subtitle[locale]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDetailProject(null)}
                    aria-label={locale === 'id' ? 'Tutup detail proyek' : 'Close project details'}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[#282725]/15 text-[#282725] transition-colors hover:border-[#D97E70] hover:text-[#D97E70]"
                  >
                    <UiIcon name="close" size={18} />
                  </button>
                </div>

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#3E3B36]">
                  <div>
                    <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#57534C] uppercase">
                      {locale === 'id' ? 'TANTANGAN UTAMA' : 'CORE CHALLENGE'}
                    </h4>
                    <p className="mt-1.5">{detailProject.challenge[locale]}</p>
                  </div>

                  <div>
                    <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#57534C] uppercase">
                      {locale === 'id' ? 'PENDEKATAN ARSITEKTUR' : 'ARCHITECTURAL APPROACH'}
                    </h4>
                    <p className="mt-1.5">{detailProject.architecture[locale]}</p>
                  </div>

                  <div>
                    <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#57534C] uppercase">
                      {locale === 'id' ? 'SOROTAN FITUR' : 'KEY HIGHLIGHTS'}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {detailProject.highlights[locale].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-3 shrink-0 bg-[#F1A397]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {detailProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#282725]/15 bg-white/55 px-2.5 py-1 font-mono-tech text-[11px] text-[#282725]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#282725]/12 pt-5">
                  <MagneticButton
                    href={detailProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    shape="chamfer-sm"
                    reducedMotion={reducedMotion}
                  >
                    <UiIcon name="github" size={16} />
                    <span>{locale === 'id' ? 'Buka Repositori' : 'View Repository'}</span>
                  </MagneticButton>

                  {detailProject.liveUrl && (
                    <MagneticButton
                      href={detailProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      shape="trapezoid"
                      reducedMotion={reducedMotion}
                    >
                      <span>{locale === 'id' ? 'Buka Live Demo' : 'Open Live Demo'}</span>
                      <UiIcon name="arrow-up-right" size={15} />
                    </MagneticButton>
                  )}
                </div>
              </LiquidGlassSurface>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
