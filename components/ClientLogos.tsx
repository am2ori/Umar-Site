import React from 'react';
import { profile } from '../profile';
import type { Language } from '../types';

interface ClientLogosProps {
  t: { title: string };
  lang: Language;
}

/**
 * Logo strip of organisations worked with. Hidden until profile.clientLogos has entries.
 * Phones: one slow, looping row (pauses on touch, plain scrolling when the OS asks for less motion).
 * It drifts left to right in Arabic and right to left in English.
 * Tablet and up: a centred grid.
 */
const ClientLogos: React.FC<ClientLogosProps> = ({ t, lang }) => {
  if (profile.clientLogos.length === 0) return null;

  const imgClass =
    'max-w-full w-auto h-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition dark:brightness-0 dark:invert';

  return (
    <section className="py-10 md:py-14 border-y border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-6 md:gap-8">
        <p className="text-sm text-[#5B5F66] dark:text-gray-400">{t.title}</p>

        {/* Phones: marquee. dir="ltr" keeps the loop maths simple in both languages. */}
        <div
          dir="ltr"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
          }}
          className="md:hidden -mx-5 sm:-mx-8 overflow-hidden motion-reduce:overflow-x-auto"
        >
          <div
            className={`flex w-max animate-marquee motion-reduce:animate-none active:[animation-play-state:paused] ${
              lang === 'ar' ? '[animation-direction:reverse]' : ''
            }`}
          >
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1 ? true : undefined}>
                {profile.clientLogos.map((c) => (
                  <li key={c.name.en} className="w-[112px] h-14 px-3.5 flex items-center justify-center">
                    <img
                      src={c.logoUrl}
                      alt={copy === 0 ? c.name[lang] : ''}
                      loading="lazy"
                      style={{ maxHeight: `${(c.scale ?? 1) * 100}%` }}
                      className={imgClass}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <ul className="hidden md:flex flex-wrap justify-center gap-y-7">
          {profile.clientLogos.map((c) => (
            <li key={c.name.en} className="w-1/5 h-16 px-4 flex items-center justify-center">
              <img
                src={c.logoUrl}
                alt={c.name[lang]}
                title={c.name[lang]}
                loading="lazy"
                style={{ maxHeight: `${(c.scale ?? 1) * 100}%` }}
                className={imgClass}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
