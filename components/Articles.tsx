import React from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { articles, blogUrl } from '../profile';
import { track } from '../analytics';

interface ArticlesProps {
  lang: Language;
  t: { title: string; subtitle: string; readMore: string; all: string };
}

/** Latest articles (e.g. from Medad). Hidden until profile.articles has entries. */
const Articles: React.FC<ArticlesProps> = ({ t, lang }) => {
  if (articles.length === 0) return null;
  const Arrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="articles" className="py-16 md:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4 font-outfit tracking-tight">{t.title}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">{t.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('article_click', { url: a.url })}
              className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl hover:border-primary/30 transition-all flex flex-col"
            >
              {a.date && <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{a.date}</p>}
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3 group-hover:text-primary transition-colors">{a.title}</h3>
              {a.excerpt && <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4 flex-grow">{a.excerpt}</p>}
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-primary">
                {t.readMore} <Arrow className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
        {blogUrl && (
          <div className="text-center mt-10">
            <a href={blogUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
              {t.all} <Arrow className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Articles;
