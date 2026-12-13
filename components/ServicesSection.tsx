import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Layers, Cpu, ArrowUpLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { eyebrow, sectionTitle } from '../ui';

interface ServicesSectionProps {
  lang: Language;
  onContactClick: (message?: string) => void;
  t: {
    title: string;
    heading: string;
    subtitle: string;
    forLabel: string;
    deliverablesLabel: string;
    ctaLabel: string;
    items: { title: string; desc: string; audience: string; deliverables: string[]; whatsappMessage?: string }[];
  };
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ t, lang, onContactClick }) => {
  const icons = [ClipboardList, Layers, Cpu];
  // Phones: one card's deliverables open at a time (the first by default). From md up they are always shown.
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  // The middle card is the highlighted one.
  const featuredIndex = 0;

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-28 border-t border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="flex flex-col gap-2.5">
            <span className={eyebrow}>{t.title}</span>
            <h2 className={sectionTitle}>{t.heading}</h2>
          </div>
          {t.subtitle && <p className="text-lg text-[#5B5F66] dark:text-gray-400 max-w-[420px]">{t.subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((service, index) => {
            const Icon = icons[index] ?? ClipboardList;
            const featured = index === featuredIndex;
            const open = openIndex === index;
            return (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
                className={`rounded-[20px] p-6 md:p-8 flex flex-col gap-3 md:gap-4 ${
                  featured
                    ? 'bg-primary dark:bg-blue-700 text-white'
                    : 'bg-white dark:bg-gray-900 border border-[#ECEAE4] dark:border-gray-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${
                      featured ? 'bg-white/15 text-white' : 'bg-primary-soft dark:bg-blue-900/30 text-primary dark:text-blue-300'
                    }`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className={`font-outfit text-sm font-semibold ${featured ? 'text-primary-line' : 'text-[#8A8E95]'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className={`text-[22px] font-bold leading-snug ${featured ? '' : 'text-ink dark:text-gray-100'}`}>{service.title}</h3>
                <p className={`text-base leading-[1.85] ${featured ? 'text-[#DDE3F2]' : 'text-[#3A3E45] dark:text-gray-300'}`}>{service.desc}</p>

                {service.audience && (
                  <div className={`rounded-2xl p-4 ${featured ? 'bg-white/10' : 'bg-[#F6F5F1] dark:bg-gray-800/60'}`}>
                    <p className={`text-xs font-bold mb-1 ${featured ? 'text-primary-line' : 'text-primary dark:text-blue-300'}`}>{t.forLabel}</p>
                    <p className={`text-sm leading-relaxed ${featured ? 'text-[#DDE3F2]' : 'text-[#3A3E45] dark:text-gray-300'}`}>{service.audience}</p>
                  </div>
                )}

                <div className={`pt-4 border-t ${featured ? 'border-[#3A58A8]' : 'border-[#ECEAE4] dark:border-gray-800'}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className={`md:hidden w-full flex items-center justify-between text-sm font-bold ${featured ? 'text-primary-line' : 'text-[#5B5F66] dark:text-gray-400'}`}
                  >
                    {t.deliverablesLabel}
                    <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <p className={`hidden md:block text-xs font-bold mb-3 ${featured ? 'text-primary-line' : 'text-[#5B5F66] dark:text-gray-400'}`}>{t.deliverablesLabel}</p>
                  <ul className={`${open ? 'flex' : 'hidden'} md:flex flex-col gap-2.5 mt-3 md:mt-0 text-[15px] ${featured ? 'text-[#DDE3F2]' : 'text-[#3A3E45] dark:text-gray-300'}`}>
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${featured ? 'bg-white' : 'bg-primary dark:bg-blue-300'}`} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onContactClick(service.whatsappMessage)}
                  className={`mt-auto pt-2 inline-flex items-center gap-1.5 self-start text-[15px] font-semibold hover:underline underline-offset-4 ${
                    featured ? 'text-white' : 'text-primary dark:text-blue-300'
                  }`}
                >
                  {t.ctaLabel}
                  {lang === 'ar' ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
