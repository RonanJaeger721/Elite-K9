# Elite K9 verification report

Verified on 1 December 2026. Source checks and browser checks refer to this implementation; telephone calls and WhatsApp messages were not sent.

## Build and code checks

- `npm run lint`: passed, no warnings or errors.
- `npm run build`: passed, including TypeScript and all generated routes.
- Installation audit: 0 reported vulnerabilities.
- Versions pinned in package.json and package-lock.json.

## Route and asset checks

- All 17 content routes returned HTTP 200, each with one H1 and a distinct title.
- 35 local destinations checked by HTTP; no broken destinations.
- 9 local photographic image files resolved; no missing files in crawl.
- Unknown route correctly returned HTTP 404.
- Full machine results: `qa-results.json`.

## Responsive layout checks

Browser DOM geometry checks on all seven main pages plus the aggression-management detail layout at 320, 375, 390, 768, 1024 and 1440 CSS pixels found no horizontal page overflow. Contact fields stayed inside the viewport at every width. The browser reported 391px for the requested 390px override due to device scaling.

All other service detail routes were opened and checked for headings and overflow. Additional detail-layout checks at 360, 430, 1366 and 1920px found no overflow. Visual inspection covered the hero, services, training selector, gallery, contact form, About and expanded FAQs. Screenshots at some wide overrides were unavailable in the browser tool; DOM geometry remained available. This is representative browser testing, not a claim of testing physical devices.

## Interaction checks

- Mobile menu opens as a modal, follows links, closes and restores focus. Escape handling and focus containment implemented.
- Training selector changes visible programme content and passes the chosen programme to the contact page. Confirmed with Specialist Working Dogs.
- Required empty form fields block preparation; malformed telephone input reports a pattern mismatch.
- Valid sample form generates URL-encoded message containing selected programme and the correct WhatsApp destination, `263774478695`.
- No simulated delivery or confirmed appointment message. User must review and send through WhatsApp.
- Gallery category filters select the matching records. Grooming returned its corresponding photograph.
- Lightbox opens, next-image control changes the photograph, Escape closes and focus returns.
- FAQ native details expands and exposes answer content.
- Carousel next control moved scroll position from 0 to approximately 492px; previous, keyboard, drag and touch paths implemented.
- Scroll down/up reviewed. CSS and Motion reduced-motion handling reviewed in source; OS-level reduced-motion emulation was not available through the connected browser API.
- Runtime console check returned no captured errors.

## Content and production dependencies

- Main phone and WhatsApp strings intentionally differ, matching the supplied brief. The unusually long telephone number remains unaltered; actual telephone dialability was not tested.
- Address spelling retained following the user’s confirmation. Exact business map pin remains outstanding; map is labelled as general Harare view.
- Official Facebook page ownership was not verified; configurable URL remains blank with a clear label.
- Supporting stock photography is disclosed as illustrative. Company team, history and qualifications await supplied information.
- SEO origin is resolved from NEXT_PUBLIC_SITE_URL or Vercel’s project production URL. Local builds without an origin warn about metadataBase; production origin, sitemap and canonical URLs must be verified on the deployment.
- No measured Core Web Vitals or ranking claims are made.

## Deployment

GitHub destination: https://github.com/RonanJaeger721/Elite-K9

Deployment result and final live verification are recorded in the delivery notes after release.

## Basic Obedience content update — 3 December 2026

Client-supplied Basic Obedience Training name, US$250 price, programme description, ten training areas and tagline added. Homepage/service cards, programme selector, training showcase, FAQ and WhatsApp enquiry message use the same programme data. Existing obedience service URL retained. Legacy Dog Obedience Training and Everyday Obedience enquiry links resolve to the new programme selection.

Lint, TypeScript and production build passed. Browser confirmed all ten training areas, the displayed price, preselected enquiry service and an encoded WhatsApp message including “Programme price: US$250” addressed to 263774478695. No message was sent. Layout inspection found no horizontal overflow at the small widths reported by the browser (320 and 391px); wider viewport overrides were inconsistent, so no new wide-screen visual certification is claimed. Training selector and command-list composition were inspected at the browser’s default viewport. No captured runtime errors.
