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
  photoUrl: '/images/umar.webp',

  /** Path to a CV / company-profile PDF inside /public, e.g. '/umar-ali-cv.pdf'. */
  cvUrl: '',

  /** Public credential verification link (e.g. the PMP badge on Credly). */
  pmpVerifyUrl: '',

  /** Logos of organisations you worked with or for, shown in a strip under the hero.
   *  Files go in /public/images/clients. `scale` evens out logos of different shapes (1 = default height). */
  clientLogos: [
    { name: { ar: 'وزارة الحج والعمرة', en: 'Ministry of Hajj and Umrah' }, logoUrl: '/images/clients/moh.png', scale: 0.8 },
    { name: { ar: 'جامعة أم القرى', en: 'Umm Al-Qura University' }, logoUrl: '/images/clients/uqu.svg', scale: 0.95 },
    { name: { ar: 'شركة إيزي باي', en: 'EasyPay' }, logoUrl: '/images/logos/easypay.webp', scale: 0.45 },
    { name: { ar: 'شركة المدينة الأولى', en: 'First City' }, logoUrl: '/images/clients/firstcity.png', scale: 0.8 },
    { name: { ar: 'جمعية هدية الحاج والمعتمر', en: 'Hadiyah Association' }, logoUrl: '/images/clients/hadiyah.png', scale: 0.75 },
    { name: { ar: 'شركة اليمامة', en: 'Al Yamama' }, logoUrl: '/images/clients/yamama.png', scale: 0.8 },
    { name: { ar: 'الكلية التقنية بمكة', en: 'College of Technology, Makkah' }, logoUrl: '/images/clients/tvtc.png', scale: 0.8 },
    { name: { ar: 'عبد الغني الصائغ للذهب والمجوهرات', en: 'Abdul Ghani Al-Sayegh Gold & Jewelry' }, logoUrl: '/images/clients/abdulghani.png', scale: 0.9 },
    { name: { ar: 'هات لينك', en: 'Hatt Link' }, logoUrl: '/images/logos/hattlink.png', scale: 0.65 },
    { name: { ar: 'مِداد', en: 'Medad' }, logoUrl: '/images/logos/medad.png', scale: 0.5 },
  ] as { name: { ar: string; en: string }; logoUrl: string; scale?: number }[],
};

