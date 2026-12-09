import React from 'react';
import { profile } from '../profile';

interface ClientLogosProps {
  t: { title: string };
}

/** Logo strip of organisations worked with. Hidden until profile.clientLogos has entries. */
const ClientLogos: React.FC<ClientLogosProps> = ({ t }) => {
  if (profile.clientLogos.length === 0) return null;

  return (
    <section className="py-10 md:py-14 border-y border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm md:text-base font-medium text-gray-500 dark:text-gray-400 mb-8">{t.title}</p>
        <ul className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 md:gap-x-16">
          {profile.clientLogos.map((c) => (
            <li key={c.name}>
              <img
                src={c.logoUrl}
                alt={c.name}
                title={c.name}
                loading="lazy"
                className="h-8 md:h-10 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition dark:brightness-0 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogos;
