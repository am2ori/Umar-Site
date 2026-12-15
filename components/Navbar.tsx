import React, { useState } from 'react';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../types';

interface NavbarProps {
  onContactClick: () => void;
  hasBooking: boolean;
  lang: Language;
  toggleLang: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  t: {
    items: { label: string; href: string }[];
    cta: string;
    ctaBooking: string;
    name: string;
    menu: string;
    toggleTheme: string;
    toggleLang: string;
  };
}

const iconButton =
  'flex items-center justify-center h-10 min-w-[2.5rem] rounded-full border border-line dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 text-[#3A3E45] dark:text-gray-300 hover:border-primary hover:text-primary dark:hover:text-blue-300 dark:hover:border-blue-400 transition-colors';

const Navbar: React.FC<NavbarProps> = ({ onContactClick, hasBooking, lang, toggleLang, isDarkMode, toggleTheme, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ctaLabel = hasBooking ? t.ctaBooking : t.cta;

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-paper/85 dark:bg-gray-950/85 backdrop-blur-lg border-b border-line/70 dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setIsOpen(false);
          }}
          className="text-xl font-bold text-ink dark:text-gray-100 hover:text-primary dark:hover:text-blue-300 transition-colors font-outfit tracking-tight whitespace-nowrap"
        >
          {t.name}
        </a>

        <nav className="hidden lg:flex items-center gap-9" aria-label={t.menu}>
          {t.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-[15px] text-[#3A3E45] dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className={iconButton} aria-label={t.toggleTheme} title={t.toggleTheme}>
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button onClick={toggleLang} aria-label={t.toggleLang} title={t.toggleLang} className={`${iconButton} gap-1.5 px-3 text-sm font-semibold`}>
            <Globe className="w-4 h-4" />
            <span className={lang === 'en' ? 'font-arabic text-base leading-none' : ''}>{lang === 'ar' ? 'EN' : 'ع'}</span>
          </button>

          <button
            onClick={onContactClick}
            className="hidden lg:inline-flex items-center rounded-full border border-ink dark:border-gray-500 text-ink dark:text-gray-100 px-5 h-10 text-[15px] font-semibold hover:bg-primary hover:border-primary hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors whitespace-nowrap"
          >
            {ctaLabel}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className={`${iconButton} lg:hidden`}
          >
            <span className="sr-only">{t.menu}</span>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[72px] bg-black/25 dark:bg-black/50 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="relative lg:hidden border-t border-b border-line dark:border-gray-800 bg-paper dark:bg-gray-950 shadow-xl shadow-black/10 dark:shadow-black/40"
            >
              <div className="px-5 sm:px-8 py-4 flex flex-col">
                {t.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="py-3.5 text-base font-medium text-ink dark:text-gray-100 border-b border-line/60 dark:border-gray-800 hover:text-primary dark:hover:text-blue-300 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onContactClick();
                  }}
                  className="mt-4 rounded-full bg-primary dark:bg-blue-600 text-white py-3.5 text-base font-semibold hover:bg-primary-dark transition-colors"
                >
                  {ctaLabel}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
