# umarali.cc

Personal website of Umar Tahir Ali — Technical Project Manager & AI Enabler.
Bilingual (Arabic / English), built with React, Vite, Tailwind CSS and Framer Motion,
hosted on Firebase Hosting.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Where to edit content

| What | File |
|---|---|
| Contact details, booking link, photo, CV, client logos, articles | `profile.ts` |
| All page text in Arabic and English (services, case studies, testimonials...) | `translations.ts` |
| Share preview (title, description, image) and structured data | `index.html` |
| Share image (1200×630) | `public/og-image.png` |

Optional sections (client logos, testimonials, articles, case-study details,
booking button, CV download) stay hidden until their data is filled in, so the
site never shows placeholder text.

## Analytics

Conversion clicks are sent to Firebase / Google Analytics as events:
`contact_open`, `booking_click`, `whatsapp_click`, `email_click`, `email_copy`,
`linkedin_click`, `cv_download`, `product_click`, `project_visit`,
`article_click`, `see_work_click`, `social_click`, `language_switch`.

## Deploy

```bash
npm run build
firebase deploy --only hosting
```
