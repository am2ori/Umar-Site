import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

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
    <section id="testimonials" className="py-16 md:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-12 text-center font-outfit tracking-tight">{t.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {t.items.map((item, i) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 p-6 md:p-8 shadow-sm flex flex-col"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4 rotate-180" />
              <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed flex-grow mb-6">{item.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                {item.photoUrl && <img src={item.photoUrl} alt="" className="w-12 h-12 rounded-full object-cover" loading="lazy" />}
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-100">{item.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.role}</p>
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
