import React from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';

interface AboutSectionProps {
  locale: Locale;
  reducedMotion: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ locale, reducedMotion }) => {
  const { about } = PORTFOLIO_DATA;

  const revealProps = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16"
    >
      {/* Coordinate Eyebrow */}
      <div className="mb-5 flex items-center gap-2.5">
        <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
        <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
          02 // {locale === 'id' ? 'TENTANG SAYA' : 'ABOUT ME'}
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: Open-Grid Bare Architectural Editorial Block */}
        <motion.div {...revealProps(0)} className="lg:col-span-6">
          <LiquidGlassSurface shape="open-corner" innerClassName="p-5 sm:p-6">
            <h2
              id="about-heading"
              className="font-display text-2xl font-bold leading-tight text-[#282725] sm:text-3xl"
            >
              {about.heading[locale]}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#43403B]">
              {about.paragraphs[locale].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Developer Interests directly on open grid — compact so all 4 fit cleanly in 1 laptop viewport */}
            <div className="mt-5 border-t border-[#282725]/12 pt-4">
              <h3 className="font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[#57534C] uppercase">
                {about.interests.title[locale]}
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {about.interests.items[locale].map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2 text-xs font-medium leading-snug text-[#282725] sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-2.5 shrink-0 bg-[#F1A397]"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </LiquidGlassSurface>
        </motion.div>

        {/* RIGHT: Deliberate Overlapping Dual Liquid Glass Planes (Education + Current Focus) */}
        <div className="relative lg:col-span-6">
          {/* Back Sharp-Corner Glass Plane: Education */}
          <motion.div {...revealProps(0.1)} className="relative z-10 w-full sm:w-[92%]">
            <LiquidGlassSurface
              shape="sharp"
              depth="primary"
              sheen={!reducedMotion}
              innerClassName="p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#282725]/10 pb-2.5">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#57534C] uppercase">
                  {about.education.title[locale]}
                </span>
                <span className="font-mono-tech text-[11px] text-[#D97E70]">
                  {about.education.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[#282725] sm:text-xl">
                {about.education.degree[locale]}
              </h3>
              <p className="mt-0.5 font-display text-xs font-medium text-[#57534C] sm:text-sm">
                {about.education.institution}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#43403B]">
                {about.education.focus[locale]}
              </p>
            </LiquidGlassSurface>
          </motion.div>

          {/* Front Overlapping Chamfered Elevated Glass Plane: Current Learning Journey */}
          <motion.div
            {...revealProps(0.22)}
            className="relative z-20 mt-4 ml-auto w-full sm:-mt-6 sm:w-[88%]"
          >
            <LiquidGlassSurface
              shape="chamfer"
              depth="elevated"
              tint="coral"
              innerClassName="p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#282725] uppercase">
                  {about.learning.title[locale]}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#4C624C]">
                  <span className="h-2 w-2 bg-[#B8CBB8]" />
                  ACTIVE
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#3E3B36]">
                {about.learning.summary[locale]}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {about.learning.topics.map((topic) => (
                  <span
                    key={topic}
                    className="border border-[#282725]/15 bg-white/45 px-2.5 py-1 font-mono-tech text-[11px] text-[#282725]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </LiquidGlassSurface>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
