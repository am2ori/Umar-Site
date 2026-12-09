import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { track } from '../analytics';

interface CaseStudy {
  id: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  stat: string;
  challenge: string;
  approach: string;
  result: string;
}

interface PortfolioProps {
  lang: Language;
  t: {
    title: string;
    subtitle: string;
    challenge: string;
    approach: string;
    result: string;
    visit: string;
    projects: CaseStudy[];
  };
}

/** Logo with a text fallback, for logos hosted on sites that block hotlinking. */
const ProjectLogo: React.FC<{ src: string; name: string }> = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <span className="text-xs md:text-sm font-bold text-primary dark:text-blue-300 text-center leading-tight">{name}</span>;
  }
  return (
    <img
      src={src}
      alt={`${name} logo`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="w-full h-full object-contain dark:brightness-0 dark:invert"
    />
  );
};

/**
 * "Selected work" as case studies. Challenge / approach / result are shown
 * only when filled in translations.ts, so a project can start as a short card.
 */
const Portfolio: React.FC<PortfolioProps> = ({ t, lang }) => {
  return (
    <section id="work" className="py-16 md:py-24 bg-white/60 dark:bg-gray-900/60 transition-colors duration-300 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4 font-outfit tracking-tight">{t.title}</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-5"></div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div
          className={
            t.projects.length === 1
              ? 'max-w-3xl mx-auto'
              : t.projects.length === 2
                ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'
          }
        >
          {t.projects.map((project, index) => {
            const details = [
              { label: t.challenge, text: project.challenge },
              { label: t.approach, text: project.approach },
              { label: t.result, text: project.result },
            ].filter((d) => d.text);

            return (
              <motion.article
                key={project.id}
                className="group bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 p-6 md:p-8 flex flex-col relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="flex flex-col items-start gap-4 mb-6">
                  <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm rounded-2xl px-4 py-3 w-36 h-16 md:w-44 md:h-20 flex items-center justify-center">
                    <ProjectLogo src={project.imageUrl} name={project.title.split(' (')[0]} />
                  </div>
                  <span className="bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400 text-xs font-bold px-4 py-2 rounded-full border border-blue-100 dark:border-blue-800 whitespace-nowrap">
                    {project.role}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 text-sm md:text-base">{project.description}</p>

                {project.stat && (
                  <p className="self-start mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary dark:text-blue-300 text-sm font-bold">{project.stat}</p>
                )}

                {details.length > 0 && (
                  <dl className="space-y-4 mb-6">
                    {details.map((d) => (
                      <div key={d.label}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400 mb-1">{d.label}</dt>
                        <dd className="text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">{d.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 px-2.5 py-1.5 rounded-lg">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('project_visit', { project: project.id })}
                      className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-primary transition-colors whitespace-nowrap"
                    >
                      <span>{t.visit}</span>
                      {lang === 'ar' ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
