# Release readiness — pre-redesign baseline, 2026-10-16

This is the historical audit of baseline commit `427136d`, before the explicitly requested visual transformation. See CINEMATIC_REDESIGN.md for the current Hero/Projects implementation and its verification. The focused polish was complete at that baseline. The existing palette, typefaces, portrait, cinematic environment, project layout, and section order are preserved. The graphics scene chunk is unchanged. Technical checks pass; the downloadable CV remains withheld pending a corrected genuine document.

## Completed and verified functionality

- Improved reading sizes: main descriptions generally 16px; compact résumé descriptions, skill lists, and achievement prose 15px; dates/tags/captions at least 13px. Organization names have a more comfortable line height and résumé labels align more consistently.
- Beyond the Code retains its editorial columns and supports real images with dimensions, alt text, responsive sources, captions and focal position, plus native controlled video with posters, caption tracks and transcripts. No personal media was invented or added to the public site. Its text-only state remains complete.
- Instant Paste's Live App points to `https://paste.ivaylo.tech`; Spendime's points to `https://spendime.ivaylo.tech`. Both public destinations returned HTTP 200 in Edge during this audit. Authentication and internal app workflows were not exercised.
- Career, education, skills, and achievements were checked against all four supplied CVs. The website and web résumé reuse the same data. Datamax remains explicitly pending; no role, metric, credential, repository, or technology was fabricated. See CONTENT_TO_FILL.md for the source matrix and conflicts.
- The original two-page 2026 CV was extracted and visually inspected. The local copy matches the supplied file byte for byte. Its old project URL and conflicts are documented; it is not offered as a completed current document.
- The release build omits the unused original JPEG/PNG copies, the SVG used only by the social-cover generator, and the withheld PDF. All originals and test/generation tools remain locally intact. The existing WebP variants provide the same real portrait at runtime. Approximately 11.88 MB of non-runtime copies are excluded; current `dist/` is approximately 2.51 MB across 31 files, before HTTP compression.
- Build output validation checks required runtime assets, bundled HTML references, the custom domain, source-only exclusions, and PDF fidelity when one is published. No external DNS, account, hosting or deployment settings were changed.

### Checks actually run

- `npm run lint`: passed.
- `npm run typecheck`: passed, also included in production build.
- `npm run build`: passed, including `npm run validate:build`.
- `npm run format:check`: passed.
- `PLAYWRIGHT_CHANNEL=msedge npm run test:e2e`: **28 passed** against the production preview. Covers anchors, shared résumé records, CV publication policy, real app hrefs, email copy, mobile menu/focus/Escape, coursework keyboard disclosure, back-to-top, reduced motion, scene pause/context loss/fallback, intermediate cinematic states, breakpoint resizing, source-asset preservation and readable text sizes.
- Automated axe scans: desktop, mobile, open mobile menu, and the motion-enabled Hero exit passed. These do not replace manual assistive-technology testing.
- Visual inspection: 1440×1000, 1280×800, 768×1024, 390×844 and 320×740. No horizontal overflow or overlap between the scroll cue and motion control was found. Experience, projects, skills, résumé, interests and contact were inspected on desktop and mobile.
- Isolated media harness: existing portrait plus a clearly labeled silent color test clip, outside production. Image decode, native video playback, no autoplay, caption tracks, keyboard transcript disclosure, no overflow, and axe checks passed at 1440px and 390px. This does not establish the quality or accessibility of future personal media files.
- GitHub Actions references resolve to official commits: [checkout](https://github.com/actions/checkout/commit/3d3c42e5aac5ba805825da76410c181273ba90b1), [setup-node](https://github.com/actions/setup-node/commit/820762786026740c76f36085b0efc47a31fe5020), [configure-pages](https://github.com/actions/configure-pages/commit/45bfe0192ca1faeb007ade9deae92b16b8254a0d), [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/commit/fc324d3547104276b827a68afc52ff2a11cc49c9), [deploy-pages](https://github.com/actions/deploy-pages/commit/368f82528645a54fb793d4d04e342629a3f51346). The hosted workflow itself was not executed.

### Scrolling performance sample

After fonts and the lazy scene warmed up, a controlled wheel sequence crossed the Hero and projects. Edge headless, local production preview, one active page:

| Sample                            | Frames | Median frame interval | 95th percentile | Long tasks ≥50ms | Layout shift during sample |
| --------------------------------- | -----: | --------------------: | --------------: | ---------------: | -------------------------: |
| Desktop, 1440×1000                |    159 |                16.7ms |          16.8ms |                0 |                          0 |
| Mobile emulation, 390×844, DPR 2  |    161 |                16.7ms |          16.8ms |                0 |                          0 |
| Mobile emulation, 4× CPU slowdown |    157 |                16.7ms |          16.9ms |                0 |                          0 |

The mobile canvas rendered at approximately 1.15 DPR. Browser tests also verified that rendering stops while paused and offscreen, and pointer input leaves the reading plane still. These are short local warm-state samples using the host GPU, not measurements from a physical mid-range phone or a cold-load performance guarantee. The largest desktop frame interval was 50ms; the throttled mobile maximum was 33.4ms. No new animation system, dependency, or canvas was added.

## Missing personal content

- Datamax: role/title, employment type, dates, location, responsibilities, accomplishments and tools.
- Confirm Ilan dates/duration, the exact IELTS result, SoftUni course dates, and whether the Hub role is still current. Clarify the ambiguous “View” stack entry; Vue is not claimed.
- Exact degree credential and coursework completion status if those should be stated more specifically.
- Spendime's confirmed stack, repository, role and outcomes; an authenticated screenshot is optional.
- Real photos/videos for 3D printing, running/fitness and creative interests, with factual captions, alt text, dimensions and accessible audio alternatives.

## Issues to resolve before launch

1. **CV content:** replace the supplied PDF with a corrected genuine version before enabling downloads. It still links to `ivaka-website.me`, states an IELTS level that conflicts with older sources, and contains ambiguous date/tool details. No replacement was fabricated. `src/data/resumePublication.ts` is deliberately `needs-update`; `public/resume.pdf` is preserved, while download controls and its production copy are omitted. After review, set status to `ready` and rebuild. The website can function as a web résumé without the PDF, but the complete downloadable-CV deliverable is not ready.
2. **Hosted release verification:** after the intended source changes are committed and pushed, run the Pages workflow and verify domain/HTTPS and the deployed links/assets. Local checks do not prove account-level Pages or DNS configuration. Preserve all unrelated subdomains and records.

No unresolved functional, responsive, automated accessibility, build or lint failure was found in the tested configurations. Source-supported claims have not been independently verified with employers or issuing institutions.

## Optional improvements after launch

- Add the real personal media through the existing typed interface; do not add visual filler to compensate for missing photographs.
- Add confirmed project case studies, organization logos, and an authenticated Spendime preview.
- Test physical mobile devices, Safari/Firefox, screen readers, and cold-load network performance. Keep reduced motion and static WebGL fallback available.
- Refresh the social-sharing artwork if desired; it is an existing static asset and was not redesigned in this pass.

## Audit artifacts

Local tools and evidence remain under `.qa/release-audit/` (ignored and excluded from deployment): rendered CV pages/text extracts, responsive screenshots, browser results, media fixture/checks, and performance samples. Sensitive source extracts and test media are not in `dist/`.
