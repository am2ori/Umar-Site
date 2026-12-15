import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Linkedin } from 'lucide-react';
import { Language } from '../types';
import { profile } from '../profile';
import AppLink from './AppLink';
import { track } from '../analytics';
import { btnPrimary } from '../ui';

interface HeroProps {
  onContactClick: () => void;
  hasBooking: boolean;
  lang: Language;
  t: {
    role: string;
    headlineTop: string;
    headlineBottom: string;
    subtext: string;
    cta: string;
    ctaBooking: string;
    photoAlt: string;
    available: string;
    facts: { label: string; desc: string }[];
    badgeTitle: string;
    badgeSub: string;
  };
}

const Hero: React.FC<HeroProps> = ({ onContactClick, hasBooking, t, lang }) => {
  const isRTL = lang === 'ar';
  const hasPhoto = Boolean(profile.photoUrl);

  return (
    <section id="hero" className="relative pt-[96px] md:pt-[120px] pb-12 md:pb-24 overflow-x-clip">
      <div
        className={`max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 grid gap-10 lg:gap-[72px] items-center ${
          hasPhoto ? 'lg:grid-cols-[1.25fr_1fr]' : ''
        }`}
      >
        <motion.div
          className="flex flex-col gap-5 md:gap-7"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex self-start items-center gap-2.5 bg-white dark:bg-gray-900 border border-line dark:border-gray-700 rounded-full px-4 py-2 text-sm text-[#3A3E45] dark:text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#1E9E6A] shadow-[0_0_0_4px_#DDF1E7] dark:shadow-[0_0_0_4px_rgba(30,158,106,0.25)]" aria-hidden="true" />
            {t.available}
          </span>

          <h1 className={`text-4xl sm:text-5xl lg:text-[58px] font-bold text-ink dark:text-gray-100 tracking-tight font-outfit ${isRTL ? 'leading-[1.35]' : 'leading-[1.22]'}`}>
            {t.headlineTop}{' '}
            <span
              className={`text-primary dark:text-blue-300 underline decoration-primary-line dark:decoration-blue-800/80 decoration-[6px] [text-decoration-skip-ink:none] ${
                isRTL ? 'underline-offset-[16px]' : 'underline-offset-[10px]'
              }`}
            >
              {t.headlineBottom}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#3A3E45] dark:text-gray-300 leading-[1.85] max-w-[560px]">
            <span className="block md:inline font-semibold text-ink dark:text-gray-100 mb-1.5 md:mb-0">{t.role}.</span>{' '}
            <span className="block md:inline text-[#5B5F66] md:text-inherit dark:text-gray-400 dark:md:text-inherit">{t.subtext}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={onContactClick} className={`${btnPrimary} !px-7 !py-3.5 md:!px-8 md:!py-4`}>
              <span>{hasBooking ? t.ctaBooking : t.cta}</span>
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
            <AppLink
              href={profile.contact.linkedin}
              androidPackage="com.linkedin.android"
              onClick={() => track('linkedin_click', { source: 'hero' })}
              className="hidden sm:flex items-center justify-center w-[54px] h-[54px] rounded-full bg-white dark:bg-gray-900 border border-line dark:border-gray-700 text-[#3A3E45] dark:text-gray-300 hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </AppLink>
          </div>

          <ul
            className={`flex flex-wrap gap-x-5 gap-y-2.5 sm:grid sm:gap-6 pt-5 md:pt-6 border-t border-line dark:border-gray-800 ${
              t.facts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            }`}
          >
            {t.facts.map((f) => (
              <li key={f.label} className="flex items-start gap-2.5">
                <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary dark:text-blue-300" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[15px] text-ink dark:text-gray-100 text-balance">{f.label}</p>
                  {f.desc && <p className="text-[13px] text-[#5B5F66] dark:text-gray-400">{f.desc}</p>}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        {hasPhoto && (
          <motion.div
            className="relative w-full max-w-[420px] lg:max-w-none mx-auto mb-8 lg:mb-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {/* Decoration: dot grid bottom-start, outline frame top-end */}
            <div
              aria-hidden="true"
              className="absolute -bottom-7 -start-7 w-32 h-32 sm:w-44 sm:h-44 rounded-3xl text-primary-line dark:text-blue-900"
              style={{ backgroundImage: 'radial-gradient(currentColor 1.5px, transparent 1.5px)', backgroundSize: '18px 18px' }}
            />
            <div aria-hidden="true" className="absolute -top-4 -end-4 w-28 h-28 rounded-3xl border-2 border-primary dark:border-blue-400" />

            <img
              src={profile.photoUrl}
              alt={t.photoAlt}
              width={1000}
              height={1250}
              fetchPriority="high"
              className="relative block w-full aspect-[5/4] lg:aspect-[4/5] object-cover object-top rounded-3xl bg-[#E4E2DC] dark:bg-gray-800"
            />

            <div className="absolute -bottom-6 lg:bottom-6 start-3 sm:-start-9 flex items-center gap-3.5 sm:gap-4 bg-white dark:bg-gray-900 rounded-[18px] px-4 py-3 sm:px-5 sm:py-4 shadow-[0_16px_40px_rgba(22,24,29,0.12)] dark:shadow-black/40 border border-transparent dark:border-gray-800">
              <img
                src="/images/logos/pmp.png"
                alt=""
                width={44}
                height={44}
                className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full bg-white p-0.5 dark:ring-2 dark:ring-white/15 dark:brightness-95"
              />
              <img src="/images/logos/emba.png" alt="" width={64} height={36} className="w-14 sm:w-16 h-8 sm:h-9 object-contain dark:brightness-0 dark:invert" />
              <div className="text-[13px] leading-relaxed text-[#3A3E45] dark:text-gray-300">
                <b className="text-ink dark:text-gray-100">{t.badgeTitle}</b>
                {t.badgeSub && (
                  <>
                    <br />
                    {t.badgeSub}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
