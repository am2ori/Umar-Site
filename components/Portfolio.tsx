import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { track } from '../analytics';
import { card, eyebrow, sectionTitle } from '../ui';

interface CaseStudy {
  id: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  /** 'soon' shows a "coming soon" label instead of the visit link. Omit once launched. */
  status?: string;
  stat: string;
  /** Why the project was started, in the founder's own words. */
  why?: string;
  challenge: string;
  approach: string;
  result: string;
}

/** A stopped project: a compact tile in the "discontinued" group. */
interface ArchivedProject {
  id: string;
  title: string;
  role: string;
  description: string;
  approach?: string;
  period?: string;
  imageUrl?: string;
}

interface PortfolioProps {
  lang: Language;
  t: {
    title: string;
    heading: string;
    subtitle: string;
    why?: string;
    challenge: string;
    approach: string;
    result: string;
    visit: string;
    soon: string;
    archivedTitle: string;
    archivedLabel: string;
    archived: ArchivedProject[];
    projects: CaseStudy[];
  };
}

/** Logo with a text fallback, for logos that fail to load. */
const ProjectLogo: React.FC<{ src: string; name: string }> = ({ src, name }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <span className="text-lg font-bold text-primary dark:text-blue-300">{name}</span>;
  }
  return (
    <img
      src={src}
      alt={`${name} logo`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-auto max-w-[150px] object-contain object-start dark:brightness-0 dark:invert"
    />
  );
};

const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return '';
  }
};

/**
 * "Selected work". Challenge / approach / result are shown only when filled
 * in translations.ts, so a project can start as a short card. Add a project
 * by adding an entry to work.projects in both languages (a ready-made
 * template sits at the end of each projects array). With status: 'soon' the
 * card shows a "coming soon" label and no link.
 */
const Portfolio: React.FC<PortfolioProps> = ({ t, lang }) => {
  // Phones: the project cards sit in one swipeable row; the dots follow the scroll position.
  const [active, setActive] = useState(0);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    setActive(Math.round((Math.abs(el.scrollLeft) / max) * (t.projects.length - 1)));
  };
  const isFounder = (role: string) => ['المؤسس', 'شريك مؤسس', 'Founder', 'Co-Founder'].includes(role);

  return (
    <section id="work" className="py-14 md:py-28 border-t border-line dark:border-gray-800 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="flex flex-col gap-2.5">
            <span className={eyebrow}>{t.title}</span>
            <h2 className={sectionTitle}>{t.heading}</h2>
          </div>
          {t.subtitle && <p className="text-lg text-[#5B5F66] dark:text-gray-400 max-w-[460px]">{t.subtitle}</p>}
        </div>

        <div
          onScroll={onScroll}
          className={`flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-px-5 sm:scroll-px-8 md:scroll-px-0 gap-4 md:gap-5 -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 pb-2 md:pb-0 scrollbar-hide ${
            t.projects.length === 1
              ? 'md:max-w-xl'
              : t.projects.length === 2 || t.projects.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {t.projects.map((project, index) => {
            const details = [
              { label: t.why ?? '', text: project.why ?? '' },
              { label: t.challenge, text: project.challenge },
              { label: t.approach, text: project.approach },
              { label: t.result, text: project.result },
            ].filter((d) => d.text);
            const host = hostOf(project.link);

            return (
              <motion.article
                key={project.id}
                className={`${card} p-5 md:p-7 flex flex-col gap-3 md:gap-4 snap-start shrink-0 w-[86%] sm:w-[60%] md:w-auto hover:shadow-[0_18px_40px_rgba(31,63,143,0.08)] transition-shadow duration-300`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <div className="flex items-center justify-between gap-3 min-h-[52px]">
                  <div className="h-11 flex items-center">
                    <ProjectLogo src={project.imageUrl} name={project.title.split(' (')[0]} />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap ${
                      isFounder(project.role)
                        ? 'bg-primary-soft text-primary dark:bg-blue-900/30 dark:text-blue-300'
                        : 'bg-[#F2F1EC] text-[#3A3E45] dark:bg-gray-800 dark:text-gray-300'
                    }`}
                  >
                    {project.role}
                  </span>
                </div>

                <h3 className="text-[22px] font-bold text-ink dark:text-gray-100 mt-1">{lang === 'ar' ? project.title.split(' (')[0] : project.title}</h3>
                <p className="text-[15px] leading-[1.85] text-[#3A3E45] dark:text-gray-300">{project.description}</p>

                {project.stat && (
                  <p className="self-start px-4 py-1.5 rounded-full bg-primary-soft dark:bg-blue-900/30 text-primary dark:text-blue-300 text-sm font-bold">{project.stat}</p>
                )}

                {details.length > 0 && (
                  <dl className="space-y-4">
                    {details.map((d) => (
                      <div key={d.label}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-300 mb-1">{d.label}</dt>
                        <dd className="text-[15px] leading-relaxed text-[#3A3E45] dark:text-gray-300">{d.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <li key={tag} className="rounded-full bg-[#F2F1EC] dark:bg-gray-800 px-3 py-1 text-[13px] text-[#3A3E45] dark:text-gray-300">
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.status === 'soon' && (
                  <p className="mt-auto pt-4 border-t border-[#ECEAE4] dark:border-gray-800 flex items-center gap-2 text-[15px] font-semibold text-primary dark:text-blue-300">
                    <span className="w-2 h-2 rounded-full bg-primary dark:bg-blue-300 animate-pulse" aria-hidden="true" />
                    {t.soon}
                  </p>
                )}

                {project.link && project.status !== 'soon' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('project_visit', { project: project.id })}
                    className="mt-auto pt-4 border-t border-[#ECEAE4] dark:border-gray-800 flex items-center justify-between gap-3 text-[15px] font-semibold text-primary dark:text-blue-300 hover:underline underline-offset-4"
                  >
                    <span>{t.visit}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[#5B5F66] dark:text-gray-400 font-outfit" dir="ltr">
                      {host}
                      {lang === 'ar' ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </span>
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>

        {t.projects.length > 1 && (
          <div className="md:hidden flex justify-center gap-1.5 mt-4" aria-hidden="true">
            {t.projects.map((p, i) => (
              <span
                key={p.id}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'w-5 bg-primary dark:bg-blue-300' : 'w-1.5 bg-[#CFCDC5] dark:bg-gray-700'}`}
              />
            ))}
          </div>
        )}

        {t.archived.length > 0 && (
          <div className="mt-10 md:mt-16">
            <div className="flex items-center gap-4 mb-5">
              <h3 className="text-sm font-semibold text-[#5B5F66] dark:text-gray-400 whitespace-nowrap">{t.archivedTitle}</h3>
              <span className="h-px flex-1 bg-line dark:bg-gray-800" aria-hidden="true" />
            </div>
            <ul
              className={
                t.archived.length === 1
                  ? 'grid grid-cols-1'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
              }
            >
              {t.archived.map((a) => {
                const isSingle = t.archived.length === 1;
                return (
                  <li
                    key={a.id}
                    className={`rounded-[20px] border border-line dark:border-gray-800 bg-white/65 dark:bg-gray-900/50 p-5 md:p-7 ${
                      isSingle
                        ? 'flex flex-col md:flex-row md:items-center gap-5 md:gap-8'
                        : 'flex flex-col gap-3.5'
                    }`}
                  >
                    <div
                      className={`flex flex-col gap-3 ${
                        isSingle
                          ? 'md:w-[270px] shrink-0 md:border-e md:border-line/80 dark:md:border-gray-800 md:pe-8'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        {a.imageUrl ? (
                          <div className="h-8 flex items-center grayscale opacity-75">
                            <ProjectLogo src={a.imageUrl} name={a.title.split(' (')[0]} />
                          </div>
                        ) : (
                          <span />
                        )}
                        <span className="rounded-full bg-[#F2F1EC] dark:bg-gray-800 px-3 py-1 text-xs font-semibold text-[#5B5F66] dark:text-gray-400 whitespace-nowrap">
                          {t.archivedLabel}
                        </span>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-ink dark:text-gray-100">
                          {lang === 'ar' ? a.title.split(' (')[0] : a.title}
                        </p>
                        <p className="text-sm text-[#5B5F66] dark:text-gray-400 mt-0.5">
                          {a.role}
                          {a.period ? ` · ${a.period}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 flex-1">
                      <p className="text-[15px] leading-[1.8] text-[#3A3E45] dark:text-gray-300">{a.description}</p>
                      {a.approach && (
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-300 mb-1">
                            {t.approach}
                          </p>
                          <p className="text-[15px] leading-[1.75] text-[#3A3E45] dark:text-gray-300">{a.approach}</p>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
