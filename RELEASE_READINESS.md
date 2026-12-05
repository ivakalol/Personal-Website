# Release readiness — Contours redesign, 2026-12-05

## What changed

- New Hero concept and WebGL scene (contour landscape → project map), new cover composition with the real portrait, new scroll and pointer choreography, new static fallback rendered from the scene.
- Projects rebuilt as “map plates”: real screenshots lift off the map plane as they scroll in; copy and actions stay still.
- All other sections restyled on a shared survey-sheet system; content now includes the Datamax role and Head of Design title Ivaylo confirmed in December 2026.
- New social cover, metadata, docs and tests. The previous gallery scene, its styles and hooks were removed (they remain in git history).

## Checks actually run

Environment: Linux container, Node 22.23, Google Chrome for Testing 158 (headless) with **SwiftShader software WebGL**; no physical GPU or device.

- `npm run lint`: passed.
- `npm run typecheck`: passed (also part of `npm run build`).
- `npm run build`: passed, including `validate:build` (required assets, CNAME, bundled references, source-only exclusions, PDF withheld).
- `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`: **30 passed** (portfolio, cinematic and release specs).
- Visual inspection of screenshots at 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 390×844 and 320×640; section screenshots of Projects, About, Experience, Skills, Resume, Beyond the Code and Contact at 1440px.
- Scroll sequence inspected at 0, 25, 50, 75, 100% of the runway and past it, with recorded scene diagnostics:

| Progress | Camera y | Camera z | Relief | Light angle |
| -------: | -------: | -------: | -----: | ----------: |
|     0.00 |    3.300 |   11.000 |  1.000 |      −2.250 |
|     0.25 |    4.434 |   10.572 |  1.000 |      −2.130 |
|     0.50 |    9.250 |    8.000 |  0.798 |      −1.675 |
|     0.75 |   14.904 |    3.906 |  0.214 |      −1.218 |
|     1.00 |   16.500 |    2.600 |  0.200 |      −1.100 |

- A Hero-to-Projects browser recording (1280×800) was captured. Because rendering was software-only, its frame rate is not representative of real hardware.
- Graphics chunk: `three-*.js` 877 kB (239 kB gzip), down from 933 kB (259 kB gzip) in the previous design; scene code 9 kB. `dist/` is about 3.3 MB across 34 files before compression (portrait variants and the social PNG are the largest).

## Not measured

- No frame-time or Core Web Vitals measurements: software WebGL in this environment would not say anything useful about real devices. Measure on a mid-range phone and a laptop before relying on performance claims.
- No manual screen-reader pass; automated axe scans are not a substitute.
- The GitHub Actions workflow was not executed, nothing was pushed, and no DNS or repository settings were changed.

## Before publishing

- Review the Datamax and The Hub wording and the open questions in CONTENT_TO_FILL.md.
- The downloadable CV stays hidden until a corrected PDF is supplied (the uploaded 2026 CV is byte-identical to `public/resume.pdf`).

## Refinement pass — 2026-12-05 (afternoon)

Focused on pacing, line quality, reading contrast, section spacing and visitor-facing copy. The concept, portrait composition and palette are unchanged.

- **Pacing:** runway shortened from 78svh to 62svh; Projects now starts directly beneath the Hero content and rises over the sticky map for the whole runway. At the end of the runway (1440×900) the Instant Paste project is already in the viewport. The floating map labels were removed; a legend in the Projects header (real links, matching ring colours) replaces them.
- **Contours:** height is now evaluated per pixel in the fragment shader (lines are smooth curves up close); desktop mesh 280² → 360², mobile 150² → 160²; plan-view lines quietened ~28%. The static fallback image was re-rendered from the updated scene.
- **Reading contrast:** feathered 80% plates behind the Hero introduction and facts; graded dark backing behind the Projects heading over the map.
- **Spacing:** section padding, header margins, ledger gaps, entry padding and the Contact heading were tightened.
- **Copy:** removed “Same data as the rest of the site”, the Datamax “will be added once confirmed” note, the redundant Datamax description and “captured October 2026” captions. Unknowns are listed in CONTENT_TO_FILL.md under “Needed from Ivaylo”.
- **Checks run:** lint, typecheck, build with output validation, `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` **30 passed** (new assertions: first project visible at the end of the runway, no internal wording in `main`, legend links). Sequence and section screenshots re-inspected at 1440×900. Same software-WebGL limitation as above; no performance measurements.

## Publishing and SEO pass — 2026-12-05

- Build-time prerendering: `dist/index.html` now contains the full page (about 37 kB of HTML) and hydrates without warnings at 1440 px, 390 px and with reduced motion (checked in the browser console). With JavaScript disabled the page still shows the name, projects and all sections.
- schema.org JSON-LD (WebSite, ProfilePage, Person, two SoftwareApplication entries) generated from `src/data/`; new title/description, Open Graph profile and Twitter tags, `rel="me"`, sitemap `lastmod`. The noscript fallback was removed because the HTML itself now carries the content.
- `validate:build` fails if prerendering did not happen, if the name/projects/JSON-LD are missing, or if there is not exactly one `<h1>`.
- Checks run: lint, typecheck, build, `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` **31 passed** (new: prerendered content, structured data, no hydration errors).
- Not done: nothing was pushed or deployed; DNS and repository settings are untouched; Search Console registration requires the owner.
