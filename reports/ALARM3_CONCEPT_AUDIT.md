# ALARM3 concept audit

Final verification date: 2026-08-31.

## CURRENT SITE

### Verified strengths

- The official site contains a broad and specific service catalogue.
- Phone, email, Facebook, WhatsApp, Waze, address, registration number, and a repair-request route are public.
- Latvian, English, and Russian variants are exposed.
- The official site contains a real 2024 photograph of the Brīvības iela 403D service entrance.

### Verified weaknesses

1. At 320 px, the contact strip, social row, two-part logo block, and mobile selector occupy roughly 397 px before the hero content begins.
2. At 320 px, the hero heading is about 160 px wide and breaks into five lines. The primary booking action is not visible in the initial 800 px viewport.
3. The hero places white text over a bright clock-and-cars image, so readability changes across the image.
4. Desktop branding is split across two image assets with a large empty gap between them.
5. The service dropdown exposes 19 deep links; the homepage repeats a similar long list and repeated article headings.
6. The mobile homepage measured about 16,687 px high at 390 px.
7. The repair form asks for car make, year, engine type, engine size, repair type, description, name, phone, email, and a file before first contact.
8. The mobile menu uses a generic “Go to...” select-style control rather than task-based navigation.
9. Service cards repeat titles and category labels without separating diagnostic, mechanical, electrical, security, and convenience needs.
10. The contact page mixes contact information with a long price list, tag cloud, city links, and repeated company information.
11. No positive horizontal overflow was reproduced at 320 or 390 px during research. The verified issue is cramped composition and poor prioritisation, not a proven overflow defect.

## NEW CONCEPT

- Places the core proposition, Brīvības iela 403D location, call action, and booking action in the first screen.
- Reorganises the catalogue into four customer situations while retaining official service terminology.
- Uses the real service entrance as the primary visual and labels service imagery as illustrations from the existing ALARM3 site.
- Replaces the long first-contact questionnaire with four practical fields.
- Keeps call and booking controls persistently available on mobile.
- Uses one restrained system of existing-brand blue, red, cool white, and graphite.
- Uses dependency-free JavaScript for the menu, accessible tabs, transparent demo response, and information dialog.
- Removes header blur after browser QA exposed a fixed-position containment bug in the first mobile-menu implementation.

## MOBILE

### Before

- 320 px: hero heading in five lines; main CTA below the first screen.
- 390 px: stacked header elements dominate the first screen.
- The broad service list appears before a clear next action.

### After

- Tested at 320×800, 360×800, 390×844, 430×932, 768×1024, 1024×768, 1440×900, and 1920×1080.
- Horizontal overflow: 0 px at every tested width.
- Primary mobile controls measured at least 44×44 px.
- At 320 px, heading, service explanation, booking button, and phone button are all visible before the hero image.
- Menu fills the available viewport, moves focus to the first item, traps focus within the open navigation, makes background regions inert, closes with Escape, and restores the page state.
- Full-page screenshots are stored locally in `reports/screenshots/`.

## CONVERSION

- One dominant intent label: “Pieteikt remontu”.
- Phone action is usable from the hero, menu, contact card, and mobile action bar.
- Four service situations replace the 19-link decision wall.
- Real location context appears in the hero rather than only in the footer/contact page.
- Form friction is reduced to service, problem, name, and phone.
- The demo response explicitly says no request was sent or stored.

## FACT CHECK

### Confirmed

- ALARM3 / SIA “CAR ALARM SYSTEM”, registration number LV40003943902.
- Brīvības iela 403D, Rīga, LV-1024.
- +371 270 42 777 and alarm3@inbox.lv.
- Official website links to Facebook, WhatsApp, and Waze.
- Service scope and the existing appointment/check-in sequence are drawn from official ALARM3 pages.

### Inference

- Four customer-oriented service situations are an information-architecture proposal based on the verified catalogue.
- The order of service priorities should be confirmed by the client before production.

### Unknown or client-dependent

- Opening hours, warranties, staff count, certifications, ratings, years in business, response time, and production form destination.
- Final rights/approval for all official-site images and availability of original logo/source files.

See `RESEARCH_REGISTRY.md` for source-by-source verification.

## ASSETS

- `official-wordmark.png` and `official-car-mark.webp`: official header/logo assets.
- `service-front.webp`: real 2024 Brīvības iela 403D service entrance photograph.
- `diagnostics.webp`, `auto-electric.webp`, `security-system.webp`, and `exhaust-repair.jpg`: service illustrations from official ALARM3 pages.
- Self-hosted Barlow fonts from the Fontsource package under the included OFL licence.

No image is presented as a newly completed client project.

## QA RESULTS

- Playwright responsive matrix: 8/8 PASS.
- Console errors: 0.
- Page errors: 0.
- Failed requests and HTTP error responses: 0.
- Broken loaded images: 0.
- Accessible button names missing: 0.
- Images without `alt`: 0.
- Lighthouse local mobile lab: performance 94, accessibility 100, best practices 100, CLS 0.049, TBT 0 ms. This is one local synthetic run, not field data.
- Lighthouse SEO score is intentionally reduced by the required staging `noindex`; indexing protection is a feature of this concept.

## SECURITY

- Static runtime has no third-party scripts, dynamic code execution, HTML injection, storage, analytics, API keys, or network submission.
- `Content-Security-Policy` limits content to same-origin assets, blocks connections and form actions, and disallows objects.
- All external new-tab links use `noopener noreferrer`.
- Demo form handling uses fixed DOM text and never serialises or transmits visitor input.
- Secret scan returned no matches.
- `robots.txt` disallows all crawling and the document includes `noindex,nofollow`.

## SKILLS USED

- `deep-interview`: converted the sales conversation into a fact-safe demo brief and isolated client-dependent decisions.
- `redesign-existing-projects`, `design-taste-frontend`, `design-grill`, `visual-verdict`: audit-first redesign, anti-template critique, and visual sign-off.
- `frontend-design`, `ui-ux-pro-max`, `landing`, `copy`: task-based information architecture, conversion path, and concise natural Latvian copy.
- `tokens`, `uicolor`, `impeccable`, `web-design-guidelines`: coherent colour/spacing/type system and responsive polish.
- `a11y`: landmarks, labels, focus handling, inert background, keyboard tabs, touch targets, contrast, and reduced-motion support.
- `emil-design-eng`: restrained tactile transitions without a motion library.
- `seo-local`, `seo-schema`: verified NAP handling and the decision not to publish misleading structured data on a noindex sales demo.
- `performance`: dependency-light build, self-hosted fonts, responsive official imagery, and measured lab verification.
- `browser:control-in-app-browser` and `playwright-skill`: real-site research, visual inspection, interaction tests, and the eight-viewport matrix.
- `security-audit`: sink inventory, trust-boundary review, external-link checks, CSP review, and secret scan.
- `ralph`: iterative find-fix-retest loop for the mobile navigation defect.

Image-generation steps from visual skills were intentionally skipped because the brief prohibits generated imagery.

## AI GENERATED IMAGES

NONE

