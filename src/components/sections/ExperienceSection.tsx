import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA, type Locale } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  locale: Locale;
  reducedMotion: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  locale,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical architectural spine synced to scroll progress
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 78%',
            scrub: 0.45,
          },
        }
      );

      // Staggered scroll-triggered reveal for milestone entries
      const items = gsap.utils.toArray<HTMLElement>('.timeline-milestone-card');
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
      // Ensure accurate trigger bounds after lazy chunks mount
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* Coordinate Eyebrow */}
      <div className="mb-10">
        <div className="mb-3 flex items-center gap-2.5">
          <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
            05 // {locale === 'id' ? 'PENGALAMAN & PENDIDIKAN' : 'EXPERIENCE & EDUCATION'}
          </span>
        </div>
        <h2
          id="experience-heading"
          className="font-display text-3xl font-bold text-[#282725] sm:text-4xl"
        >
          {locale === 'id' ? 'Linimasa Rekayasa & Akademik' : 'Engineering & Academic Timeline'}
        </h2>
      </div>

      {/* Grid-Anchored Vertical Timeline */}
      <div className="relative pl-7 sm:pl-10">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-2 w-px bg-[#BEB8A8] sm:left-3"
        />

        {/* Scroll-scrubbed Soft Coral active spine */}
        <div
          ref={spineRef}
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[7px] w-[3px] bg-gradient-to-b from-[#F1A397] via-[#F4C5A8] to-[#B8CBB8] sm:left-[11px]"
          style={reducedMotion ? { transform: 'scaleY(1)' } : undefined}
        />

        <div className="space-y-8">
          {PORTFOLIO_DATA.experience.map((item, idx) => {
            // Alternate between chamfered Liquid Glass plates and open-corner bare-grid frames
            const useGlass = idx % 2 === 0;
            const nodeAccent =
              item.type === 'education'
                ? 'bg-[#EFE2A8]'
                : item.type === 'achievement'
                  ? 'bg-[#B8CBB8]'
                  : 'bg-[#F1A397]';

            return (
              <div key={item.id} className="timeline-milestone-card relative">
                {/* Architectural Square Node on the Spine */}
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[25px] h-3.5 w-3.5 border border-[#282725] sm:-left-[34px] ${nodeAccent}`}
                />

                <LiquidGlassSurface
                  shape={useGlass ? 'chamfer' : 'open-corner'}
                  depth={useGlass ? 'primary' : 'subtle'}
                  innerClassName="p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium tracking-[0.16em] text-[#57534C] uppercase">
                      <span aria-hidden="true" className={`h-2 w-2 ${nodeAccent}`} />
                      {item.typeLabel[locale]}
                    </span>
                    <span className="font-mono-tech text-xs font-medium text-[#282725]">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-xl font-bold text-[#282725]">
                      {item.role[locale]}
                    </h3>
                    <span className="font-display text-sm font-medium text-[#57534C]">
                      {item.organization} — {item.location}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#43403B]">
                    {item.description[locale]}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#282725]/10 pt-4">
                    {item.highlights[locale].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3E3B36] sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-3 shrink-0 bg-[#D97E70]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </LiquidGlassSurface>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
