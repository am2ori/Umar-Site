import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Linkedin } from 'lucide-react';
import { Language } from '../types';
import { profile } from '../profile';
import { track } from '../analytics';

interface HeroProps {
  onContactClick: () => void;
  hasBooking: boolean;
  lang: Language;
  t: {
    name: string;
    role: string;
    headlineTop: string;
    headlineBottom: string;
    subtext: string;
    cta: string;
    ctaBooking: string;
    ctaSecondary: string;
    cert1: string;
    cert2: string;
    photoAlt: string;
    nodes: string[];
  };
}

const LiveDataFlow = ({ labels, isRTL }: { labels: string[], isRTL: boolean }) => {
  // SVG nodes layout - Fixed positions for the background visual
  const nodes = [
    { id: 'start', x: 50, y: 250, r: 5 },
    { id: 'p1', x: 150, y: 150, r: 4 },
    { id: 'p2', x: 150, y: 350, r: 4 },
    { id: 'hub', x: 300, y: 250, r: 10 },
    { id: 'e1', x: 450, y: 100, r: 4 },
    { id: 'e2', x: 450, y: 250, r: 4 },
    { id: 'e3', x: 450, y: 400, r: 4 },
  ];

  const links = [
    { from: 'start', to: 'p1' },
    { from: 'start', to: 'p2' },
    { from: 'p1', to: 'hub' },
    { from: 'p2', to: 'hub' },
    { from: 'hub', to: 'e1' },
    { from: 'hub', to: 'e2' },
    { from: 'hub', to: 'e3' },
  ];

  // Specific spatial configuration for cards based on language
  // Ordered as: 0: Project Management, 1: Business Consulting, 2: Digital Transformation, 3: AI Tools
  const floatingLabels = isRTL ? [
    // Arabic (RTL) Layout - Keep as is per user request
    { text: labels[0], x: "10%", y: "15%", delay: 0, color: "bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800 text-primary dark:text-blue-300" },
    { text: labels[1], x: "70%", y: "10%", delay: 0.5, color: "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 shadow-sm" },
    { text: labels[2], x: "65%", y: "80%", delay: 1, color: "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 shadow-sm" },
    { text: labels[3], x: "5%", y: "75%", delay: 1.5, color: "bg-primary text-white shadow-lg" },
  ] : [
    // English (LTR) Optimized Layout - Perfectly aligned Quadrants
    { text: labels[0], x: "5%", y: "15%", delay: 0, color: "bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800 text-primary dark:text-blue-300" },
    { text: labels[1], x: "65%", y: "12%", delay: 0.5, color: "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 shadow-sm" },
    { text: labels[2], x: "62%", y: "76%", delay: 1, color: "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 shadow-sm" },
    { text: labels[3], x: "8%", y: "82%", delay: 1.5, color: "bg-primary text-white shadow-lg shadow-primary/20" },
  ];

  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center relative bg-white/40 dark:bg-gray-800/40 backdrop-blur-sm rounded-[2rem] border border-blue-50 dark:border-gray-700 shadow-xl p-4 overflow-hidden transition-colors duration-300">
      <svg viewBox="0 0 500 500" className="w-full h-full max-w-[500px] z-10 pointer-events-none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {links.map((link, i) => {
          const start = nodes.find(n => n.id === link.from)!;
          const end = nodes.find(n => n.id === link.to)!;
          return (
            <g key={i}>
              <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="url(#lineGrad)" strokeWidth="1.5" />
              <motion.circle 
                r="2.5" fill="#2563EB"
                initial={{ cx: start.x, cy: start.y, opacity: 0 }}
                animate={{ cx: [start.x, end.x], cy: [start.y, end.y], opacity: [0, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
              />
            </g>
          );
        })}

        {nodes.map((node) => (
          <circle key={node.id} cx={node.x} cy={node.y} r={node.r} fill={node.id === 'hub' ? '#2563EB' : 'currentColor'} className="text-white dark:text-gray-800" stroke="#2563EB" strokeWidth="2" />
        ))}
      </svg>
      
      <div className="absolute inset-0 z-20 pointer-events-none">
        {floatingLabels.map((label, idx) => (
           <motion.div 
            key={idx}
            className={`absolute px-4 py-2.5 rounded-2xl shadow-sm border text-[10px] md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${label.color}`}
            style={{ left: label.x, top: label.y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
            transition={{ opacity: { delay: 0.5 + idx * 0.2 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
          >
            {label.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Hero: React.FC<HeroProps> = ({ onContactClick, hasBooking, t, lang }) => {
  const isRTL = lang === 'ar';

  const goToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    track('see_work_click', { source: 'hero' });
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-28 pb-12 overflow-hidden bg-transparent">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24">
          <motion.div
            className="flex-1 text-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-100 mb-2 font-outfit">{t.name}</p>
            <span className="inline-block px-4 py-1.5 bg-blue-50/80 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-primary dark:text-blue-300 rounded-full text-xs md:text-sm font-bold mb-6">
              {t.role}
            </span>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 dark:text-gray-100 mb-6 leading-tight font-outfit tracking-tight flex flex-col gap-2 md:gap-3">
              <span>{t.headlineTop}</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-indigo-600 animate-gradient-x pb-2">
                {t.headlineBottom}
              </span>
            </h1>

            <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mb-8 font-medium font-inter">
              {t.subtext}
            </p>

            <div className={`flex flex-wrap gap-4 md:gap-6 items-center mb-8 border-primary/20 ${isRTL ? 'border-r-4 pr-4' : 'border-l-4 pl-4'}`}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white dark:bg-gray-800 rounded shadow-sm border border-gray-100 dark:border-gray-700 p-1">
                  <img
                    src="https://drive.google.com/thumbnail?id=1bYOAafE1XRAvx93La2Xg-OFcqHkDAII0&sz=w100"
                    alt=""
                    width="32"
                    height="32"
                    className="w-full h-full object-contain dark:brightness-0 dark:invert"
                  />
                </div>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{t.cert1}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white dark:bg-gray-800 rounded shadow-sm border border-gray-100 dark:border-gray-700 p-1">
                  <img
                    src="https://drive.google.com/thumbnail?id=1joa-u67FNTN_vgIjcCsbTvo48-LnKvRy&sz=w100"
                    alt=""
                    width="32"
                    height="32"
                    className="w-full h-full object-contain"
                  />
                </div>
                {profile.pmpVerifyUrl ? (
                  <a
                    href={profile.pmpVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-gray-700 dark:text-gray-300 underline decoration-dotted underline-offset-4 hover:text-primary"
                  >
                    {t.cert2}
                  </a>
                ) : (
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{t.cert2}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <button
                onClick={onContactClick}
                className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl shadow-primary/20 hover:bg-blue-700 transition-all"
              >
                <span>{hasBooking ? t.ctaBooking : t.cta}</span>
                {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
              </button>
              <a
                href="#work"
                onClick={goToWork}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-all"
              >
                {t.ctaSecondary}
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('linkedin_click', { source: 'hero' })}
                className="flex items-center justify-center w-14 h-14 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-[#0A66C2] hover:border-[#0A66C2] transition-all self-center sm:self-auto"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 w-full max-w-lg h-[350px] md:h-[450px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {profile.photoUrl ? (
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-white/60 dark:border-gray-700">
                <img
                  src={profile.photoUrl}
                  alt={t.photoAlt}
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>
            ) : (
              <LiveDataFlow labels={t.nodes} isRTL={isRTL} />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
