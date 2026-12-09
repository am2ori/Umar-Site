import React, { useState, useEffect } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import About from './components/About';
import Portfolio from './components/Portfolio';
import ServicesSection from './components/ServicesSection';
import Methodology from './components/Methodology';
import Testimonials from './components/Testimonials';
import ProductsSection from './components/ProductsSection';
import Articles from './components/Articles';
import FinalCta from './components/FinalCta';
import TechStack from './components/TechStack';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import WhatsAppButton from './components/WhatsAppButton';
import ProgressBar from './components/ProgressBar';
import BackToTop from './components/BackToTop';
import { translations } from './translations';
import { profile } from './profile';
import { track } from './analytics';
import { Language } from './types';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [activeMessage, setActiveMessage] = useState<string>('');

  // Arabic is the default: many visitors in the Gulf use English-language
  // phones but still expect an Arabic site. English only when chosen.
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem('lang') === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const t = translations[lang];
  const hasBooking = Boolean(profile.bookingUrl);

  const openContactModal = (source: string, message?: string) => {
    track('contact_open', { source });
    setActiveMessage(message || t.services.defaultWhatsappMessage);
    setIsContactModalOpen(true);
  };

  /** Main call to action: booking page when configured, otherwise the contact modal. */
  const primaryAction = (source: string) => {
    if (hasBooking) {
      track('booking_click', { source });
      window.open(profile.bookingUrl, '_blank', 'noopener,noreferrer');
    } else {
      openContactModal(source);
    }
  };

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('lang', next);
      } catch {}
      track('language_switch', { to: next });
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    } catch {}
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((d) => !d);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 relative transition-colors duration-300 ${
          lang === 'ar' ? 'font-arabic' : 'font-sans'
        }`}
      >
        {/* Subtle animated background */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[120px]"
          />
        </div>

        <ProgressBar isRTL={lang === 'ar'} />

        <div className="relative z-10">
          <Navbar
            onContactClick={() => primaryAction('navbar')}
            hasBooking={hasBooking}
            lang={lang}
            toggleLang={toggleLang}
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
            t={t.navbar}
          />
          <main>
            <Hero onContactClick={() => primaryAction('hero')} hasBooking={hasBooking} t={t.hero} lang={lang} />
            <ClientLogos t={t.clients} />
            <About t={t.about} />
            <Portfolio t={t.work} lang={lang} />
            <ServicesSection
              t={t.services}
              lang={lang}
              onContactClick={(msg) => openContactModal('services', msg)}
            />
            <Methodology t={t.methodology} lang={lang} />
            <Testimonials t={t.testimonials} />
            <ProductsSection t={t.products} lang={lang} />
            <Articles t={t.articles} lang={lang} />
            <FinalCta
              t={t.finalCta}
              hasBooking={hasBooking}
              whatsappMessage={t.whatsapp.message}
              onContactClick={() => primaryAction('final_cta')}
            />
            <TechStack t={t.techStack} />
          </main>
          <Footer t={t.footer} />
          <ContactModal
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
            customMessage={activeMessage}
            t={t.contact}
          />
          <WhatsAppButton t={t.whatsapp} />
          <BackToTop label={t.backToTop} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
