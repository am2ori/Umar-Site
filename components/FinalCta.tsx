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
    <section className="pb-12 md:pb-20 pt-2 md:pt-4">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[28px] bg-primary dark:bg-blue-700 text-white p-6 sm:p-12 lg:p-16"
        >
          <svg
            aria-hidden="true"
            width="420"
            height="420"
            viewBox="0 0 420 420"
            fill="none"
            stroke="#3A58A8"
            strokeWidth="1.5"
            className="block absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] -end-24 -top-24 sm:-end-28 sm:-top-36 pointer-events-none"
          >
            <circle cx="210" cy="210" r="80" />
            <circle cx="210" cy="210" r="130" />
            <circle cx="210" cy="210" r="180" />
          </svg>

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8">
            <div className="max-w-[620px] flex flex-col gap-3">
              <h2 className="text-3xl md:text-4xl font-bold leading-[1.35] font-outfit">{t.title}</h2>
              <p className="text-[17px] leading-[1.8] text-[#DDE3F2]">{t.sub}</p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-3 lg:min-w-[260px]">
              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-primary px-8 py-4 text-[17px] font-bold hover:bg-primary-soft transition-colors whitespace-nowrap"
              >
                <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                {hasBooking ? t.buttonBooking : t.button}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { source: 'final_cta' })}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 text-white px-8 py-4 text-[17px] font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                {t.whatsapp}
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="hidden lg:block text-center text-sm text-[#DDE3F2] hover:text-white font-outfit transition-colors"
              >
                {profile.contact.email}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCta;
