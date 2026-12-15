import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Check, Copy, ExternalLink, CalendarCheck, Linkedin } from 'lucide-react';
import { profile } from '../profile';
import { track } from '../analytics';
import AppLink from './AppLink';

// Custom WhatsApp Icon
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  customMessage?: string;
  t: {
    title: string;
    subtitle: string;
    available: string;
    booking: string;
    bookingDesc: string;
    emailLabel: string;
    copy: string;
    send: string;
    close: string;
    tagline: string;
  };
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, t, customMessage }) => {
  const [copied, setCopied] = useState(false);
  const { email, whatsapp, whatsappDisplay, linkedin } = profile.contact;
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(customMessage || '')}`;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    track('email_copy');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="relative bg-white dark:bg-gray-900 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl overflow-hidden border border-white dark:border-gray-800"
          >
            {/* Header with Decorative Background */}
            <div className="relative p-8 md:p-10 bg-gradient-to-br from-blue-50 dark:from-blue-900/20 via-white dark:via-gray-900 to-transparent overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              
              <button
                onClick={onClose}
                aria-label={t.close}
                className="absolute top-6 end-6 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 transition-all shadow-sm z-20"
              >
                <X size={20} />
              </button>

              <div className="relative z-10 text-center">
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-950/60 border border-green-100 dark:border-green-800/60 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase tracking-wider mb-4"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  {t.available}
                </motion.div>
                
                <h3 id="contact-title" className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2 leading-tight">
                  {t.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg max-w-sm mx-auto">
                  {t.subtitle}
                </p>
              </div>
            </div>

            {/* Action Cards */}
            <div className="p-6 md:p-8 space-y-4">
              {profile.bookingUrl && (
                <a
                  href={profile.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('booking_click', { source: 'contact_modal' })}
                  className="group flex items-center justify-between p-5 rounded-3xl bg-primary text-white shadow-lg shadow-primary/20 border border-blue-400 hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <CalendarCheck className="w-8 h-8" />
                    </div>
                    <div className="text-start">
                      <p className="font-bold text-xl leading-none mb-1">{t.booking}</p>
                      <p className="text-sm font-medium opacity-80">{t.bookingDesc}</p>
                    </div>
                  </div>
                  <ExternalLink size={18} className="opacity-70" />
                </a>
              )}

              {/* WhatsApp Card */}
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { source: 'contact_modal' })}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-between gap-3 p-4 sm:p-5 rounded-3xl bg-green-500 text-white shadow-lg shadow-green-500/20 transition-all border border-green-400"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="bg-white/20 p-2.5 sm:p-3 rounded-2xl shrink-0 backdrop-blur-sm group-hover:bg-white group-hover:text-green-600 transition-colors">
                    <WhatsAppIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <div className="text-start min-w-0">
                    <p className="font-bold text-lg sm:text-xl leading-snug mb-0.5">WhatsApp</p>
                    <p className="text-sm font-medium opacity-90" dir="ltr">{whatsappDisplay}</p>
                  </div>
                </div>
                <div className="bg-white/20 p-2 rounded-full shrink-0 opacity-0 group-hover:opacity-100 transition-all">
                  <ExternalLink size={18} />
                </div>
              </motion.a>

              {/* Email Card */}
              <div className="group relative flex items-center justify-between gap-3 p-4 sm:p-5 rounded-3xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-700 hover:border-primary/30 dark:hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-blue-500/5">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-2.5 sm:p-3 rounded-2xl shrink-0 text-primary dark:text-blue-400 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <div className="text-start min-w-0 flex-1">
                    <p className="font-bold text-base sm:text-xl leading-snug mb-0.5 text-gray-800 dark:text-gray-100 whitespace-nowrap">{t.emailLabel}</p>
                    <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 truncate" dir="ltr">{email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 shrink-0">
                  <button 
                    onClick={copyEmail}
                    className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-blue-300 hover:border-primary/50 transition-all shadow-sm"
                    title={t.copy}
                    aria-label={t.copy}
                  >
                    {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                  </button>
                  <a 
                    href={`mailto:${email}`}
                    onClick={() => track('email_click', { source: 'contact_modal' })}
                    className="p-2.5 sm:p-3 rounded-xl bg-primary text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10"
                    title={t.send}
                    aria-label={t.send}
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="px-6 md:px-8 -mt-2 mb-4">
              <AppLink
                href={linkedin}
                androidPackage="com.linkedin.android"
                onClick={() => track('linkedin_click', { source: 'contact_modal' })}
                className="flex items-center justify-center gap-2 p-3 rounded-2xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-[#0A66C2] dark:hover:text-blue-300 border border-gray-200 dark:border-gray-700 hover:border-[#0A66C2]/40 dark:hover:border-blue-400/50 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </AppLink>
            </div>

            <div className="px-8 pb-8 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wide">{t.tagline}</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;