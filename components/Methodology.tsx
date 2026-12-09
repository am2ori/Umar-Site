
import React from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Sparkles, Rocket } from 'lucide-react';
import { Language } from '../types';

interface MethodologyProps {
  lang: Language;
  t: {
    title: string;
    subtitle: string;
    steps: { title: string; desc: string; step: string; }[];
  };
}

const Methodology: React.FC<MethodologyProps> = ({ t, lang }) => {
  const icons = [
    <Search className="w-6 h-6" />,
    <Calendar className="w-6 h-6" />,
    <Sparkles className="w-6 h-6" />,
    <Rocket className="w-6 h-6" />
  ];

  return (
    <section id="methodology" className="scroll-mt-24 py-16 md:py-24 bg-transparent relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <motion.h2 
            className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4 font-outfit tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t.title}
          </motion.h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-inter">
            {t.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
             <motion.div 
               className={`h-full bg-gradient-to-l from-primary to-blue-300 ${lang === 'ar' ? 'origin-right' : 'origin-left'}`}
               initial={{ scaleX: 0 }}
               whileInView={{ scaleX: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
             />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {t.steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative z-10 flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (index * 0.2), duration: 0.5 }}
              >
                {/* Step Indicator (Circle) */}
                <div className="hidden lg:flex w-16 h-16 rounded-full bg-white dark:bg-gray-800 border-[3px] border-gray-100 dark:border-gray-700 text-primary dark:text-blue-400 font-bold text-xl items-center justify-center mb-8 shadow-sm z-10 transition-colors duration-300 hover:border-primary dark:hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/30">
                  {step.step}
                </div>

                {/* Card */}
                <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-500 group h-full hover:-translate-y-2">
                   {/* Layout: Icon + Title */}
                   <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 mb-4">
                      {/* Icon */}
                      <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-400 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        {icons[index]}
                      </div>
                      
                      {/* Mobile Step Indicator */}
                      <span className="lg:hidden text-2xl font-bold text-gray-300 dark:text-gray-600 ms-auto">
                        {step.step}
                      </span>
                   </div>
                   
                   <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 font-outfit">{step.title}</h3>
                   <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-inter">
                     {step.desc}
                   </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
