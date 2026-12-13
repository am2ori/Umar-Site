import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { eyebrow, sectionTitle } from '../ui';

interface MethodologyProps {
  lang: Language;
  t: {
    title: string;
    heading: string;
    subtitle: string;
    steps: { title: string; desc: string; step: string }[];
  };
}

const Methodology: React.FC<MethodologyProps> = ({ t }) => {
  return (
    <section id="methodology" className="scroll-mt-20 py-14 md:py-28 border-t border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="flex flex-col gap-2.5">
            <span className={eyebrow}>{t.title}</span>
            <h2 className={sectionTitle}>{t.heading}</h2>
          </div>
          {t.subtitle && <p className="text-lg text-[#5B5F66] dark:text-gray-400 max-w-[440px]">{t.subtitle}</p>}
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-8 gap-y-0 md:gap-y-10">
          {t.steps.map((step, index) => (
            <motion.li
              key={index}
              className="flex gap-4 md:flex-col md:gap-3"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="flex flex-col items-center md:flex-row">
                <span
                  className={`w-[34px] h-[34px] rounded-full flex items-center justify-center flex-shrink-0 font-outfit text-sm font-semibold ${
                    index === 0
                      ? 'bg-primary dark:bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-900 border-2 border-primary dark:border-blue-400 text-primary dark:text-blue-300'
                  }`}
                >
                  {Number(step.step)}
                </span>
                {index < t.steps.length - 1 && (
                  <>
                    <span
                      className={`md:hidden flex-1 w-0.5 mt-1.5 ${index === 0 ? 'bg-primary dark:bg-blue-600' : 'bg-[#D7DCE8] dark:bg-gray-800'}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`hidden lg:block flex-1 h-0.5 ${index === 0 ? 'bg-primary dark:bg-blue-600' : 'bg-[#D7DCE8] dark:bg-gray-800'}`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </div>
              <div className="flex flex-col gap-1.5 pb-7 md:pb-0 md:gap-3">
                <h3 className="text-lg md:text-xl font-bold text-ink dark:text-gray-100 md:mt-1">{step.title}</h3>
                <p className="text-[15px] leading-[1.8] text-[#3A3E45] dark:text-gray-300">{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Methodology;
