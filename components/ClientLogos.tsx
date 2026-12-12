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
    <section className="py-10 md:py-12 border-y border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-6 md:gap-7">
        <p className="text-sm text-[#5B5F66] dark:text-gray-400">{t.title}</p>
        <ul className="flex flex-wrap items-center gap-x-9 gap-y-6 md:justify-between">
          {profile.clientLogos.map((c) => (
            <li key={c.name.en}>
              <img
                src={c.logoUrl}
                alt={c.name[lang]}
                title={c.name[lang]}
                loading="lazy"
                style={{ ['--s' as string]: c.scale ?? 1 }}
                className="h-[calc(1.75rem*var(--s))] md:h-[calc(2.5rem*var(--s))] w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition dark:brightness-0 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
