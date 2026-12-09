import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Lightbulb, Award, Linkedin, FileDown, BadgeCheck } from 'lucide-react';
import { profile } from '../profile';
import { track } from '../analytics';

interface AboutProps {
  t: {
    badge: string;
    title: string;
    subtitle: string;
    body: string[];
    features: { label: string; desc: string }[];
    credentialsTitle: string;
    credentials: { title: string; sub: string }[];
    verify: string;
    linkedin: string;
    cv: string;
  };
}

const About: React.FC<AboutProps> = ({ t }) => {
  const icons = [<TrendingUp className="w-5 h-5" />, <ShieldCheck className="w-5 h-5" />, <Lightbulb className="w-5 h-5" />];

  const linkClass =
    'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-colors';

  return (
    <section id="about" className="py-16 md:py-24 bg-transparent relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="text-primary dark:text-blue-400 font-bold tracking-wider text-sm uppercase mb-3 block font-inter">{t.badge}</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-6 leading-tight font-outfit tracking-tight">
              {t.title} <br />
              <span className="text-gray-500 dark:text-gray-400">{t.subtitle}</span>
            </h2>

            <div className="space-y-4 text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 font-inter">
              {t.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {t.features.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400 rounded-lg">
                    {icons[idx]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-gray-100 text-base md:text-lg font-outfit">{item.label}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-inter">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Credentials card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-xl shadow-blue-900/5 p-6 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-primary text-white rounded-xl">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 font-outfit">{t.credentialsTitle}</h3>
            </div>

            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              {t.credentials.map((c, i) => (
                <li key={i} className="flex items-start gap-3 py-4">
                  <BadgeCheck className="w-5 h-5 text-primary dark:text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-gray-800 dark:text-gray-100">{c.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{c.sub}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('linkedin_click', { source: 'about' })}
                className={linkClass}
              >
                <Linkedin className="w-4 h-4" />
                {t.linkedin}
              </a>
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
