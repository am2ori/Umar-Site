import React from 'react';
import { profile } from '../profile';
import type { Language } from '../types';

interface ClientLogosProps {
  t: { title: string };
  lang: Language;
}

/** Logo strip of organisations worked with. Hidden until profile.clientLogos has entries. */
const ClientLogos: React.FC<ClientLogosProps> = ({ t, lang }) => {
  if (profile.clientLogos.length === 0) return null;

  return (
    <section className="py-10 md:py-14 border-y border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-6 md:gap-8">
        <p className="text-sm text-[#5B5F66] dark:text-gray-400">{t.title}</p>
        <ul className="flex flex-wrap justify-center gap-y-5 md:gap-y-7">
          {profile.clientLogos.map((c) => (
            <li key={c.name.en} className="w-1/4 md:w-1/5 h-11 md:h-16 px-1.5 md:px-4 flex items-center justify-center">
              <img
                src={c.logoUrl}
                alt={c.name[lang]}
                title={c.name[lang]}
                loading="lazy"
                style={{ maxHeight: `${(c.scale ?? 1) * 100}%` }}
                className="max-w-full w-auto h-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition dark:brightness-0 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
