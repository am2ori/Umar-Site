import React from 'react';
import { profile } from '../profile';

interface ClientLogosProps {
  t: { title: string };
}

/** Logo strip of organisations worked with. Hidden until profile.clientLogos has entries. */
const ClientLogos: React.FC<ClientLogosProps> = ({ t }) => {
  if (profile.clientLogos.length === 0) return null;

  return (
    <section className="py-10 md:py-12 border-y border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-6">
        <p className="text-sm text-[#5B5F66] dark:text-gray-400">{t.title}</p>
        <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
          {profile.clientLogos.map((c) => (
            <li key={c.name}>
              <img
                src={c.logoUrl}
                alt={c.name}
                title={c.name}
                loading="lazy"
                className="h-8 md:h-10 w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition dark:brightness-0 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
