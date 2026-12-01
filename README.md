# Elite K9 Solutions Zimbabwe

Complete Next.js / TypeScript business website, designed and developed by Jaeger Media & Technologies (Pvt) Ltd.

## Local preview

Use Node.js 22 or later. From this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production checks: `npm run lint` and `npm run build`. Preview the production build using `npm start`.

## Routes and interactions

Seven main pages: Home, About, Services, Training, Gallery, Contact, FAQs. Ten generated service detail routes. The interactive training path passes a selected programme to the enquiry form. Gallery includes filters, native modal lightbox, previous/next controls, Escape and focus return. The horizontal photography gallery supports arrows, keyboard, touch scrolling and mouse dragging; it does not autoplay.

The enquiry form validates inputs and prepares a URL-encoded WhatsApp message. The visitor reviews and sends it in WhatsApp. There is no fake submission, appointment reservation, email delivery, account system or database. Enquiry details remain in browser memory until navigation/reload; no local storage or analytics is used.

## Contacts and configuration

Main telephone is deliberately preserved as **07744478695**, with `tel:07744478695`. WhatsApp is **0774478695**, with destination **https://wa.me/263774478695**. These differ intentionally. The telephone string has an unusual length: confirm dialability directly with the client before advertising internationally; do not silently change it.

Business address: 108 Logan Park, Hertifield, Harare, Zimbabwe. The user supplied this spelling and confirmed it in this chat. The map shows Harare generally because an exact business pin has not been supplied. Directions are requested directly from the team.

`NEXT_PUBLIC_SITE_URL` controls canonical URLs, sitemap and absolute social metadata. On Vercel the verified project production URL is used as a fallback. For a future custom domain, update this environment variable and redeploy. Register the final sitemap in Google Search Console after domain ownership verification.

`NEXT_PUBLIC_FACEBOOK_URL` is intentionally blank until the official page is verified. A descriptive label is shown without an invented Facebook destination. No email address or delivery provider was supplied; preferred contact methods are telephone and WhatsApp.

## Client content still needed

- Authentic team and company photography, with publication permission.
- Approved biographies, company history, qualifications and exact training methods.
- Confirmed availability, schedules, durations, prices and any course entry requirements.
- Exact map pin, official Facebook URL, official domain and optional company email.
- Final approval of proposed introductory marketing copy and new identity.

No testimonials, ratings, years in business, accreditations, guaranteed outcomes, prices or available dogs have been fabricated. Images are explicitly illustrative. The services describe enquiry themes; programme arrangements are confirmed by the team.

## Brand assets

See `public/brand/` for horizontal, stacked and icon lockups in brand colour, black and white; transparent SVGs and PNGs; favicon SVG/ICO/32px PNG; 180px Apple touch icon; 1200×630 social image; and the brand sheet. SVG wordmarks keep editable vector text; Arial is the specified fallback face. The emblem is original path geometry. Preserve proportions and clear space.

## Maintenance

Content and contact configuration: `lib/content.ts`. UI and interactions: `components/site.tsx`. Routes: `app/`. Design tokens and responsive layouts: `app/globals.css`. Images use local optimised WebP files and Next.js responsive delivery. Motion is restrained and respects reduced-motion CSS and Motion preferences. Dependencies are pinned by package and lockfile. No backend is needed for the chosen WhatsApp handoff.
