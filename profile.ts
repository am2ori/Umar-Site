/**
 * Site-wide personal data.
 *
 * Every optional field below is "fill when ready": if it is empty, the
 * section or button that uses it is hidden, so the site never shows
 * placeholder text. Text that differs per language lives in translations.ts.
 */

export const profile = {
  siteUrl: 'https://umarali.cc',

  contact: {
    email: 'info@umarali.cc',
    whatsapp: '966552038349',
    whatsappDisplay: '+966 55 203 8349',
    linkedin: 'https://www.linkedin.com/in/umartahirali/',
    x: 'https://x.com/UmarHowsawi',
  },

  /** Booking link (Calendly, Google Calendar appointment page, Cal.com...).
   *  When set, every main call-to-action opens it instead of the contact modal. */
  bookingUrl: '',

  /** Path to a professional portrait inside /public, e.g. '/images/umar.jpg'.
   *  When set, it replaces the animated diagram in the hero. */
  photoUrl: '',

  /** Path to a CV / company-profile PDF inside /public, e.g. '/umar-ali-cv.pdf'. */
  cvUrl: '',

  /** Public credential verification link (e.g. the PMP badge on Credly). */
  pmpVerifyUrl: '',

  /** Logos of organisations you worked with or for. Files go in /public/logos. */
  clientLogos: [] as { name: string; logoUrl: string }[],
};

/** Your blog home page (e.g. your Medad profile). Shown as "All articles". */
export const blogUrl = '';

/** Latest 3 articles. The "Articles" section appears once this has entries. */
export const articles: { title: string; url: string; date?: string; excerpt?: string }[] = [];
