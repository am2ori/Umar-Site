
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Lightbulb, Sparkles, ArrowUpLeft, ArrowUpRight, Check, Users } from 'lucide-react';
import { Language } from '../types';

interface ServicesSectionProps {
  lang: Language;
  onContactClick: (message?: string) => void;
  t: {
    title: string;
    subtitle: string;
    forLabel: string;
    deliverablesLabel: string;
    ctaLabel: string;
    items: { title: string; desc: string; audience: string; deliverables: string[]; whatsappMessage?: string }[];
  };
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ t, lang, onContactClick }) => {
  const icons = [
    <Briefcase className="w-8 h-8" />,
    <Lightbulb className="w-8 h-8" />,
    <Sparkles className="w-8 h-8" />
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <section id="services" className="scroll-mt-24 py-20 md:py-28 bg-white dark:bg-gray-900 border-y border-gray-50 dark:border-gray-800 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-6 font-outfit tracking-tight">
              {t.title}
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-medium">
              {t.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {t.items.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white dark:bg-gray-800 p-8 md:p-10 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Subtle background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[4rem] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Icon Container */}
              <div className="mb-8 w-16 h-16 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300 shadow-sm">
                {icons[index]}
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 group-hover:text-primary dark:group-hover:text-primary transition-colors leading-tight font-outfit">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base mb-6 font-inter">
                {service.desc}
              </p>

              <div className="mb-6 p-4 rounded-2xl bg-gray-50 dark:bg-gray-700/40">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-400 mb-1.5">
                  <Users className="w-4 h-4" />
                  {t.forLabel}
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{service.audience}</p>
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">{t.deliverablesLabel}</p>
              <ul className="space-y-2 mb-8">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Check className="w-4 h-4 text-primary dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="mt-auto flex flex-col gap-6">
                <button 
                  onClick={() => onContactClick(service.whatsappMessage)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 font-bold border border-gray-100 dark:border-gray-600 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-sm"
                >
                  <span>{t.ctaLabel}</span>
                  {lang === 'ar' ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </button>
                
                {/* Decorative bottom line */}
                <div className={`h-1 w-12 bg-gray-100 dark:bg-gray-700 group-hover:w-full group-hover:bg-primary/30 transition-all duration-500 rounded-full ${lang === 'ar' ? 'mr-0' : 'ml-0'}`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
