# LensCameo local audit and handoff

## Findings and decisions

The App Router site had working source templates for five services, seven main pages and twelve category/format pairs. The supplied earlier visual check covered the entry panels for ten pairs only. No live crawl was performed. Local inspection found nine editorial fixtures marked preview, zero commissioned records, no populated city records and no public project stories. Sample requests were a real fallback. Whether they reduce conversion remains a hypothesis.

The previous standalone build, remote font build step, empty dynamic lists and default image loader conflicted with offline static output. Work used component state for filters, film tiles intercepted a first touch for preview, and only multi-frame stories had detail URLs. The contact form required a phone number and lacked a copy option. No analytics or submission endpoint was needed.

P0 implementation order was static build and publication filtering, portfolio discovery, then service and enquiry journeys. P1 covered navigation, metadata, privacy and responsive review. The new structure keeps Home → featured stories when available → five shoot categories → booking steps → enquiry. Work → Photo or Film → category → approved projects or samples. Project → gallery or native film → contextual WhatsApp draft. Service details link to the relevant collection and preselect the enquiry via public URL fragments.

## Local route evidence

All paths below refer to the matching exported HTML files. Run npm.cmd run check:static after building. The checker verifies single H1, canonical, sitemap/index consistency, unique indexable titles and descriptions, preview image existence, parseable JSON-LD and local file targets. It does not click links or validate external responses.

| Route | Purpose, finding and acceptance check | Priority and dependency |
|---|---|---|
| / | Hero, categories and timeline retained. Featured grid waits for approved records. Check category links and logo. | P0 media |
| /work | Discovery previously depended on state. Verify direct format links and available category tiles. | P0 ready |
| /work/photo | New static photo list, including portraits. Verify category destinations. | P0 media |
| /work/film | New static film list, including social video. Verify category destinations. | P0 media |
| /services | Both sets of service cards in HTML. Check format selection and portfolio destinations. | P0 interaction QA |
| /services/wedding-photography | Wedding planning → /work/weddings/photo | P0 photos |
| /services/pre-wedding-shoot | Shared wedding photos with film switch. No independent pre-wedding collection. | P1 approved subset |
| /services/car-delivery-shoot | Showroom planning → /work/automotive/photo with film switch | P0 media |
| /services/birthday-photography | Family timing → /work/birthdays-family/photo | P0 consent |
| /services/brand-documentary-films | Brief → both brand and documentary film links | P0 films |
| /about | Existing approach, city list and editorial album retained. Check studio details before expanding. | P2 owner |
| /contact | Three steps, coverage, optional phone and name, review, copy, call and email. Check Back and validation on devices. | P0 interaction QA |
| /faq | General, booking and privacy guidance. Confirm terms before adding specifics. | P1 owner |
| /privacy | Form, browser history and removal contact. Confirm retention and legal wording. | P1 owner |

### Portfolio availability

Each cell below was exported with no public work, noindex and no sitemap entry. Each had a WhatsApp draft for the selected medium and a contact fragment. These are P0 content dependencies. For each approved record verify that its collection replaces the panel, becomes indexable, links to a stable project page and disappears from discovery when withdrawn.

| Customer need | Photo | Film |
|---|---|---|
| Wedding and pre-wedding | /work/weddings/photo | /work/weddings/film |
| Birthday and family | /work/birthdays-family/photo | /work/birthdays-family/film |
| Car delivery | /work/automotive/photo | /work/automotive/film |
| Documentary | /work/documentaries/photo | /work/documentaries/film |
| Brand | /work/brands/photo | /work/brands/film |
| Portrait | /work/portraits/photo | Unsupported |
| Social | Unsupported | /work/social-videos/film |

The existing city template is parked in components/CityPage.tsx because Next 16.5.3 rejects an empty parameter list during export. No populated city URL was removed. Restore it under app/locations/[city]/page.tsx only with independently useful approved cityContent in data/pages.ts. The share handler generates twelve local images at build time. Robots, sitemap, manifest and custom 404 files exist. Host redirects, MIME types and actual status codes remain outside this local test.

## Verification

- Production webpack export and TypeScript passed. ESLint passed. Ten existing Node tests passed after compiling both lib/*.test.ts files to CommonJS. They cover helpers and fixtures, not the active browser form.
- 26 HTML routes, 12 indexed, 12 sample drafts, 1,223 local href/src references including repeats and framework files. No runtime image optimizer URLs found. JSON syntax was tested, not search-engine eligibility.
- An isolated local test using existing editorial artwork verified two WebP outputs, rejected duplicate IDs and traversal filenames, and excluded drafts and unapproved records. No test project entered the website.
- Headless desktop Chrome, static HTML copies with local CSS/fonts embedded, framework scripts removed, 800px-high frames. No document-width overflow detected on Home, Work, wedding photo, family film, Services, Contact, About, FAQ and brand film service at widths 320, 360, 375, 390, 412, 430, 500, 768, 820, 1024, 1280, 1440 and 1920. These are layout checks only. Preview files show Home at 1440, Work at 1280, family film at 390 and Contact at 320. The Work capture waited for image decoding.
- Updated browser checks used local copies of all 26 HTML exports in headless Chrome at 520 × 850 with local script paths and injected axe-core. Menu opening and Escape dismissal passed on each page. No errors were captured by the page error and console.error listeners. The WCAG 2 A/AA, 2.1 AA and 2.2 AA tagged axe checks returned no violations in those states. This is not a conformance certification.
- Hero advance, six Film service cards, Automotive Film preselection, review, invalid and valid phone input, and Back value preservation passed. No final handoff was triggered.
- A separate 28-page test export used editorial fixtures and a silent WebM signal. Arrow navigation, simulated touch swipe, project draft reference, focus restoration, dialog opening and player removal passed. Chrome decoded the embedded test signal with native controls. File-only testing used preloaded chunks and remapped media paths. This does not validate production codecs, actual client media, byte ranges or sound. The final export excludes test projects.
- Outstanding checks include before screenshots, Lighthouse (not installed), field vitals, screen reader, physical devices, zoom, Safari, Firefox, clipboard, cross-page history and external app behavior. Edge headless returned no usable report. No real enquiries or live changes.
- The build uses locally cached Latin font files from the previous Next build. Retain applicable font license notices and confirm redistribution paperwork before release. The favicon uses the camera paths from the selected SVG. Run npm.cmd run icons to regenerate SVG, multi-size ICO, Apple and manifest PNG files, then rebuild. The static checker verifies exported sizes and approved project inventory.

## Remaining owner decisions

1. Supply approved project selections, captions, titles, location permissions, release restrictions, film rights, posters and any public reel. Start with one strong project. See ../portfolio/README.md.
2. Confirm packages, combined coverage, pricing, timelines, travel, revisions, previews, payment, cancellation, delivery and file retention before making promises.
3. Approve team history, testimonials, portraits, city-specific evidence, privacy contact and safeguards for minors. Keep private records separate.
4. Assign a maintainer and backup owner. Budget roughly half a day for first-batch editorial QA after assets arrive and a day for device and accessibility testing, excluding fixes and content preparation.
5. P3, separate approval only. Check existing search profiles and service-area eligibility, verify Search Console and Bing ownership, review genuine credit opportunities and decide whether anonymous portfolio and draft clicks merit measurement. A click does not establish a sent enquiry or booking. No new tracking, accounts, outreach or integrations were introduced.
