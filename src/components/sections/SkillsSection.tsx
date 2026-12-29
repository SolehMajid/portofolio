import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale, type SkillCategory } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { TechLogoSvg } from '../ui/TechLogoSvg';

interface SkillsSectionProps {
  locale: Locale;
  reducedMotion: boolean;
}

type FilterValue = 'all' | SkillCategory;

const CATEGORIES: { value: FilterValue; label: { id: string; en: string } }[] = [
  { value: 'all', label: { id: 'Semua', en: 'All' } },
  { value: 'languages', label: { id: 'Bahasa', en: 'Languages' } },
  { value: 'frameworks', label: { id: 'Framework', en: 'Frameworks' } },
  { value: 'tools', label: { id: 'Tools', en: 'Tools' } },
  { value: 'databases', label: { id: 'Database', en: 'Databases' } },
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ locale, reducedMotion }) => {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('all');
  const [focusedSkillId, setFocusedSkillId] = useState<string | null>(null);

  const visibleSkills =
    selectedCategory === 'all'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-16"
    >
      {/* Header Row Directly on Open Grid */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
              03 // {locale === 'id' ? 'KEAHLIAN TEKNIS' : 'TECHNICAL SKILLS'}
            </span>
          </div>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold text-[#282725] sm:text-4xl"
          >
            {locale === 'id' ? 'Teknologi & Fokus Penerapan' : 'Stack & Engineering Focus'}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#57534E]">
            {locale === 'id'
              ? 'Tanpa persentase buatan — berikut teknologi yang saya gunakan sehari-hari beserta konteks penerapannya dalam proyek nyata.'
              : 'No invented skill bars — a transparent index of the languages, frameworks, tools, and databases I work with in production.'}
          </p>
        </div>

        {/* Angled Trapezoid Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={locale === 'id' ? 'Filter kategori keahlian' : 'Filter skill categories'}
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.value)}
                className={`lg-shape-trapezoid relative min-h-[42px] cursor-pointer px-5 py-2 font-display text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'bg-[#282725] text-[#F8F8F4]'
                    : 'lg-surface text-[#57534E] hover:text-[#282725]'
                }`}
              >
                <span>{cat.label[locale]}</span>
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-underline"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-[#F1A397]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sharp-Corner Liquid Glass Architectural Taxonomy Workspace */}
      <div className="mt-6 sm:mt-8">
        <LiquidGlassSurface
          shape="sharp"
          depth="primary"
          sheen={!reducedMotion}
          innerClassName="p-3.5 sm:p-6"
        >
          {/* Column Metadata Header */}
          <div className="hidden grid-cols-12 gap-4 border-b border-[#282725]/12 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#57534C] uppercase md:grid">
            <span className="col-span-4">{locale === 'id' ? 'TEKNOLOGI' : 'TECHNOLOGY'}</span>
            <span className="col-span-3">{locale === 'id' ? 'PERAN UTAMA' : 'PRIMARY ROLE'}</span>
            <span className="col-span-5">{locale === 'id' ? 'KONTEKS PENERAPAN' : 'PRACTICAL CONTEXT'}</span>
          </div>

          <motion.div layout={!reducedMotion} className="divide-y divide-[#282725]/10">
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill, idx) => {
                const isHighlighted = focusedSkillId === skill.id;
                return (
                  <motion.div
                    key={skill.id}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, delay: reducedMotion ? 0 : idx * 0.025 }}
                    onMouseEnter={() => setFocusedSkillId(skill.id)}
                    onMouseLeave={() => setFocusedSkillId(null)}
                    className={`grid grid-cols-1 items-center gap-1 py-2.5 transition-colors sm:py-3 md:grid-cols-12 md:gap-4 md:px-2 ${
                      isHighlighted ? 'bg-white/45' : 'bg-transparent'
                    }`}
                  >
                    {/* Standalone Transparent Official SVG Logo + Name (Zero tile behind logo!) */}
                    <div className="flex items-center gap-3.5 md:col-span-4">
                      {skill.techId && (
                        <span
                          className={`transition-colors duration-200 ${
                            isHighlighted ? 'text-[#D97E70]' : 'text-[#282725]'
                          }`}
                        >
                          <TechLogoSvg id={skill.techId} size={24} />
                        </span>
                      )}
                      <div>
                        <h3 className="font-display text-base font-bold text-[#282725]">
                          {skill.name}
                        </h3>
                        <span className="font-mono-tech text-[10px] tracking-wider text-[#57534C] uppercase md:hidden">
                          {skill.focus[locale]}
                        </span>
                      </div>
                    </div>

                    {/* Focus Tag */}
                    <div className="hidden md:col-span-3 md:block">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#57534E]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 transition-colors ${
                            isHighlighted ? 'bg-[#F1A397]' : 'bg-[#B8CBB8]'
                          }`}
                        />
                        {skill.focus[locale]}
                      </span>
                    </div>

                    {/* Practical Context */}
                    <p className="text-xs leading-relaxed text-[#43403B] sm:text-sm md:col-span-5">
                      {skill.usage[locale]}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </LiquidGlassSurface>
      </div>
    </section>
  );
};
