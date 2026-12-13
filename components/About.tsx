import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, FileDown, BadgeCheck } from 'lucide-react';
import { profile } from '../profile';
import AppLink from './AppLink';
import { track } from '../analytics';
import { btnSecondary, card, eyebrow, sectionTitle } from '../ui';

interface AboutProps {
  t: {
    badge: string;
    title: string;
    subtitle: string;
    body: string[];
    credentialsTitle: string;
    credentials: { title: string; sub: string }[];
    verify: string;
    linkedin: string;
    cv: string;
  };
}

const About: React.FC<AboutProps> = ({ t }) => {
  const linkClass = `${btnSecondary} !px-4 !py-2.5 !text-sm`;

  return (
    <section id="about" className="py-14 md:py-28 border-t border-line dark:border-gray-800 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2.5">
              <span className={eyebrow}>{t.badge}</span>
              <h2 className={sectionTitle}>
                {t.title} <br />
                <span className="text-[#5B5F66] dark:text-gray-400">{t.subtitle}</span>
              </h2>
            </div>
            <div className="flex flex-col gap-5">
              {t.body[0] && (
                <p className="text-xl md:text-2xl font-semibold text-ink dark:text-gray-100 leading-[1.7] text-balance">{t.body[0]}</p>
              )}
              {t.body.slice(1).map((p, i) => (
                <p
                  key={i}
                  className="text-base md:text-lg text-[#5B5F66] dark:text-gray-400 leading-[1.9] border-s-2 border-primary-line dark:border-gray-700 ps-4 md:ps-5"
                >
                  {p}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`${card} p-7 md:p-9`}
          >
            <h3 className="text-xl font-bold text-ink dark:text-gray-100 mb-2 font-outfit">{t.credentialsTitle}</h3>

            <ul className="divide-y divide-[#ECEAE4] dark:divide-gray-800">
              {t.credentials.map((c, i) => (
                <li key={i} className="flex items-start gap-3.5 py-4 md:py-5">
                  <span className="mt-0.5 w-9 h-9 flex-shrink-0 rounded-xl bg-primary-soft dark:bg-blue-900/30 flex items-center justify-center">
                    <BadgeCheck className="w-5 h-5 text-primary dark:text-blue-300" />
                  </span>
                  <div>
                    <p className="font-bold text-ink dark:text-gray-100">{c.title}</p>
                    {c.sub && <p className="text-sm text-[#5B5F66] dark:text-gray-400 mt-0.5">{c.sub}</p>}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-6 border-t border-[#ECEAE4] dark:border-gray-800">
              <AppLink
                href={profile.contact.linkedin}
                androidPackage="com.linkedin.android"
                onClick={() => track('linkedin_click', { source: 'about' })}
                className={linkClass}
              >
                <Linkedin className="w-4 h-4" />
                {t.linkedin}
              </AppLink>
              {profile.cvUrl && (
                <a href={profile.cvUrl} download onClick={() => track('cv_download')} className={linkClass}>
                  <FileDown className="w-4 h-4" />
                  {t.cv}
                </a>
              )}
              {profile.pmpVerifyUrl && (
                <a href={profile.pmpVerifyUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <BadgeCheck className="w-4 h-4" />
                  {t.verify}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
