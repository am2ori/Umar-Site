import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { track } from '../analytics';

interface ProductItem {
  id: string;
  title: string;
  stat: string;
  description: string;
  cta: string;
  link: string;
  logoUrl: string;
}

interface ProductsSectionProps {
  lang: Language;
  t: {
    title: string;
    subtitle: string;
    items: ProductItem[];
  };
}

const ProductsSection: React.FC<ProductsSectionProps> = ({ lang, t }) => {
  return (
    <section id="products" className="scroll-mt-24 py-16 md:py-24 relative overflow-hidden bg-gray-50/50 dark:bg-gray-900/50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4 font-outfit tracking-tight"
          >
            {t.title}
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-5"></div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {t.items.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 md:p-10 lg:p-12 shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden relative group flex flex-col items-center text-center h-full transition-colors duration-300"
            >
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl group-hover:bg-blue-400/10 transition-colors duration-500"></div>

              {/* Logo */}
              <div className="w-28 h-28 md:w-32 md:h-32 bg-gray-50 dark:bg-gray-700/50 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-600 flex items-center justify-center flex-shrink-0 transform group-hover:scale-105 transition-all duration-500 relative z-10 mb-8">
                <img 
                  src={product.logoUrl} 
                  alt={`${product.title} Logo`} 
                  className="w-full h-full object-contain dark:brightness-0 dark:invert"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col flex-grow items-center w-full">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 font-outfit">
                  {product.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mb-6 font-inter flex-grow">
                  {product.description}
                </p>
                {product.stat && (
                  <p className="mb-6 px-4 py-2 rounded-full bg-primary/10 text-primary dark:text-blue-300 text-sm font-bold">{product.stat}</p>
                )}
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('product_click', { product: product.id })}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25 w-full sm:w-auto mt-auto"
                >
                  <span>{product.cta}</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
