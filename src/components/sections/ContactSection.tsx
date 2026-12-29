import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type Locale } from '../../data/portfolio';
import { LiquidGlassSurface } from '../ui/LiquidGlassSurface';
import { MagneticButton } from '../ui/MagneticButton';
import { UiIcon } from '../ui/UiIcon';

interface ContactSectionProps {
  locale: Locale;
  reducedMotion: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ locale, reducedMotion }) => {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleQuickCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setStatusMessage(
        locale === 'id'
          ? 'Mohon isi nama dan pesan singkat terlebih dahulu.'
          : 'Please enter your name and a brief message first.'
      );
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      locale === 'id'
        ? 'Membuka draf email di aplikasi mail kamu...'
        : 'Opening pre-filled draft in your mail client...'
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-20 pb-24 sm:px-6 lg:pt-28 lg:pb-32"
    >
      {/* Coordinate Eyebrow */}
      <div className="mb-8 flex items-center gap-2.5">
        <span aria-hidden="true" className="h-2 w-2 bg-[#F1A397]" />
        <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#57534C] uppercase">
          06 // {locale === 'id' ? 'KONTAK & TRANSMISI' : 'CONTACT & TRANSMISSION'}
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Primary Asymmetric Liquid Glass Transmission Panel */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <LiquidGlassSurface
            shape="asymmetric"
            depth="primary"
            sheen={!reducedMotion}
            innerClassName="p-6 sm:p-9"
          >
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold leading-tight text-[#282725] sm:text-4xl"
            >
              {locale === 'id'
                ? 'Mari Bangun Sesuatu yang Berkesan'
                : 'Let’s Build Something Memorable'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#43403B]">
              {locale === 'id'
                ? 'Tertarik berkolaborasi di proyek Data Analisis, pengembangan Backend, atau sekadar berdiskusi teknis? Kirim pesan langsung atau salin alamat email saya.'
                : 'Interested in collaborating on Data Analysis projects, Backend engineering, or technical discussions? Send a quick note or copy my email directly.'}
            </p>

            {/* Quick Mailto Composer */}
            <form onSubmit={handleQuickCompose} className="mt-7 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] tracking-wider text-[#57534C] uppercase"
                  >
                    {locale === 'id' ? 'Nama' : 'Name'} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={locale === 'id' ? 'Nama kamu' : 'Your name'}
                    className="mt-1.5 min-h-[44px] w-full border border-[#282725]/20 bg-white/60 px-3.5 py-2 text-sm text-[#282725] placeholder:text-[#969087] focus:border-[#D97E70] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] tracking-wider text-[#57534C] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 min-h-[44px] w-full border border-[#282725]/20 bg-white/60 px-3.5 py-2 text-sm text-[#282725] placeholder:text-[#969087] focus:border-[#D97E70] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] tracking-wider text-[#57534C] uppercase"
                >
                  {locale === 'id' ? 'Pesan' : 'Message'} *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    locale === 'id'
                      ? 'Ceritakan singkat proyek atau ide yang ingin dibahas...'
                      : 'Tell me briefly about your project or idea...'
                  }
                  className="mt-1.5 w-full resize-y border border-[#282725]/20 bg-white/60 px-3.5 py-2.5 text-sm text-[#282725] placeholder:text-[#969087] focus:border-[#D97E70] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  shape="chamfer-sm"
                  reducedMotion={reducedMotion}
                >
                  <UiIcon name="send" size={16} />
                  <span>{locale === 'id' ? 'Kirim via Email' : 'Compose Email'}</span>
                </MagneticButton>

                {statusMessage && (
                  <p role="status" className="font-mono-tech text-xs text-[#4C624C]">
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </LiquidGlassSurface>
        </motion.div>

        {/* Right Overlapping Elevated Direct Channels Plane */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 16, y: 16 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 lg:col-span-5 lg:-ml-6 lg:mt-10"
        >
          <LiquidGlassSurface
            shape="chamfer"
            depth="elevated"
            tint="coral"
            innerClassName="p-6 sm:p-8"
          >
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#57534C] uppercase">
              {locale === 'id' ? 'SALURAN LANGSUNG' : 'DIRECT CHANNELS'}
            </span>

            {/* Copyable Email Box */}
            <div className="mt-4 border border-[#282725]/15 bg-white/50 p-4">
              <p className="font-mono-tech text-[10px] tracking-wider text-[#57534C] uppercase">
                EMAIL
              </p>
              <p className="mt-1 break-all font-display text-base font-bold text-[#282725]">
                {profile.email}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-[#282725]/20 bg-white/60 px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#282725] transition-colors hover:border-[#D97E70] hover:text-[#D97E70]"
                >
                  <UiIcon name={copied ? 'check' : 'copy'} size={15} />
                  <span>
                    {copied
                      ? locale === 'id'
                        ? 'Tersalin!'
                        : 'Copied!'
                      : locale === 'id'
                        ? 'Salin Email'
                        : 'Copy Email'}
                  </span>
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-2 font-mono-tech text-xs text-[#57534C] underline decoration-[#D4D0C5] underline-offset-4 hover:text-[#282725]"
                >
                  <span>mailto</span>
                  <UiIcon name="arrow-up-right" size={14} />
                </a>
              </div>
            </div>

            {/* Standalone Transparent SVG Social Directory (from SolehMajid GitHub) */}
            <div className="mt-6 space-y-2">
              {[
                { label: 'GitHub', handle: '@SolehMajid', href: profile.socials.github, icon: 'github' as const },
                { label: 'Instagram', handle: '@soleh_majid', href: profile.socials.instagram, icon: 'instagram' as const },
                { label: 'YouTube', handle: '@Legicion', href: profile.socials.youtube, icon: 'youtube' as const },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[48px] items-center justify-between border-b border-[#282725]/10 py-2.5 text-[#282725] transition-colors hover:border-[#D97E70]"
                >
                  <span className="inline-flex items-center gap-3">
                    <UiIcon
                      name={social.icon}
                      size={19}
                      className="text-[#282725] transition-colors group-hover:text-[#D97E70]"
                    />
                    <span className="font-display text-sm font-semibold">{social.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#57534C] group-hover:text-[#282725]">
                    <span>{social.handle}</span>
                    <UiIcon name="arrow-up-right" size={14} />
                  </span>
                </a>
              ))}
            </div>
          </LiquidGlassSurface>
        </motion.div>
      </div>

      {/* Minimal Architectural Footer Directly on Open Grid */}
      <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-[#282725]/12 pt-6 font-mono-tech text-[11px] text-[#57534C] sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} {profile.name} —{' '}
          {locale === 'id' ? 'Dibangun dengan React, Motion & GSAP' : 'Crafted with React, Motion & GSAP'}
        </span>
        <span>TRUE LIQUID GLASS // OPEN GEOMETRIC GRID</span>
      </footer>
    </section>
  );
};
