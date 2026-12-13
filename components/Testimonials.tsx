import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { card, sectionTitle } from '../ui';

interface TestimonialsProps {
  t: {
    title: string;
    items: { quote: string; name: string; role: string; photoUrl?: string }[];
  };
}

/** Hidden until testimonials are added in translations.ts. */
const Testimonials: React.FC<TestimonialsProps> = ({ t }) => {
  if (t.items.length === 0) return null;

  return (
    <section id="testimonials" className="py-14 md:py-28 border-t border-line dark:border-gray-800 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <h2 className={`${sectionTitle} mb-8 md:mb-12`}>{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((item, i) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`${card} p-7 flex flex-col`}
            >
              <Quote className="w-8 h-8 text-primary-line dark:text-blue-900 mb-4 rotate-180" aria-hidden="true" />
              <blockquote className="text-[#3A3E45] dark:text-gray-300 leading-[1.85] flex-grow mb-6">{item.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                {item.photoUrl && <img src={item.photoUrl} alt="" className="w-12 h-12 rounded-full object-cover" loading="lazy" />}
                <div>
                  <p className="font-bold text-ink dark:text-gray-100">{item.name}</p>
                  <p className="text-sm text-[#5B5F66] dark:text-gray-400">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
