import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { profile } from '../profile';
import { track } from '../analytics';

interface FinalCtaProps {
  hasBooking: boolean;
  whatsappMessage: string;
  onContactClick: () => void;
  t: { title: string; sub: string; button: string; buttonBooking: string; whatsapp: string };
}

const FinalCta: React.FC<FinalCtaProps> = ({ t, hasBooking, whatsappMessage, onContactClick }) => {
  const whatsappUrl = `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gray-900 dark:bg-gray-800 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden"
        >
          <div className="absolute -top-24 -end-24 w-72 h-72 bg-primary/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-start max-w-2xl">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight">{t.title}</h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed">{t.sub}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg whitespace-nowrap"
              >
                <CalendarCheck className="w-5 h-5" />
                {hasBooking ? t.buttonBooking : t.button}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { source: 'final_cta' })}
                className="inline-flex items-center justify-center gap-2 border border-gray-600 hover:border-green-500 hover:text-green-400 text-white px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" />
                {t.whatsapp}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCta;
