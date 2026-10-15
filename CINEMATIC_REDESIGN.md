# Cinematic Hero & Projects — implementation and verification

Implemented on `codex/cinematic-hero-projects`. Baseline commit `427136d` preserves the complete previous implementation. No deployment, push, external account change or DNS change was performed.

## Visible transformation

- Replaced the decorative circular arcs with one deep, off-axis architectural gallery: six beveled chamfered bays, continuous floor/walls/ceiling, metallic reflections, recessed light strips and restrained blue/burgundy illumination. Architecture extends beyond the viewport; there are no independent floating props or additional canvases.
- Recomposed the Hero around oversized, independently layered first-name and surname typography. The surname occupies the lower foreground, while the real portrait anchors the space behind it. The natural face stays clear. A separate dark reading plane protects the introduction and real actions.
- Replaced the two screenshot rows with large editorial application stages: oversized linked titles, broad browser mockups, layered backings, visible application hostnames, project indices and readable details/actions. Both real screenshots retain their full aspect ratio; Spendime is honestly labeled as a public sign-in page.
- Instant Paste retains `https://paste.ivaylo.tech`, its confirmed stack and repository. Spendime retains `https://spendime.ivaylo.tech`; its unknown stack/repository remains unclaimed. The browser previews, large project titles and Live App controls are functional links.
- Personal data and the Experience, Education, Skills, Resume and Contact components remain unchanged. The full on-page CV remains useful independently of the PDF.

## Scroll and mouse system

GSAP ScrollTrigger drives a shared progress ref and foreground CSS variables, with 0.65-second scrub smoothing. A native 58svh desktop sticky interval provides approximately 580px of travel at 1440×1000. There is no scroll interception, long pinned runway or empty transition screen.

The camera travels from z=11.8 to z=2.6, changes its lateral position and look target, and passes through the nearest structural bay. The near bay shifts outward/turns while the middle bay moves in the opposite direction. Foreground name layers and portrait separate spatially; the next chapter appears within the gallery. The Projects section overlaps the final 8svh of the Hero boundary.

Actual renderer measurements from the captured states:

| Scroll position | Hero progress | Camera z | Structural opening |
| --------------- | ------------: | -------: | -----------------: |
| 0px             |            0% |   11.800 |                 0% |
| 180px           |           31% |   10.171 |                12% |
| 350px           |           60% |    5.466 |                66% |
| 550px           |           95% |    2.612 |               100% |
| 900px           |          100% |    2.600 |               100% |

Both project browsers have independent scrubbed entrances from opposite directions, using CSS depth, X/Y/Z rotation and scale. Their transforms settle to the identity matrix. Descriptions, confirmed technologies and Live App controls are outside the moving layer. Direct anchors and keyboard focus bypass preview transforms immediately.

Mouse input is exponentially damped at 3.2/second. It shifts the camera by approximately ±0.2 horizontal / ±0.11 vertical units, slightly changes the architectural angle and moves reflected light. Portrait, text and controls do not react to the mouse. Ambient pause stops idle/pointer movement; intentional scrolling still renders on demand.

## Evidence

All evidence is local in the ignored `.qa/visual-transformation/` folder, excluded from production. The source PNGs preserve the full captured resolution; comparisons are labeled resized contact sheets. Hero comparisons use the same viewport and reduced-motion setting to compare resting compositions consistently. Motion-enabled screenshots and the recording verify the choreography separately.

| Evidence               | Before                                                                   | After                                                                  |
| ---------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Hero, 1440×1000        | [Desktop before](.qa/visual-transformation/before-hero-desktop.png)      | [Desktop after](.qa/visual-transformation/after-hero-desktop.png)      |
| Hero, 390×844          | [Mobile before](.qa/visual-transformation/before-hero-mobile.png)        | [Mobile after](.qa/visual-transformation/after-hero-mobile.png)        |
| Full Projects, desktop | [Projects before](.qa/visual-transformation/before-projects-desktop.png) | [Projects after](.qa/visual-transformation/after-projects-desktop.png) |
| Full Projects, mobile  | [Projects before](.qa/visual-transformation/before-projects-mobile.png)  | [Projects after](.qa/visual-transformation/after-projects-mobile.png)  |

- [Hero comparison](.qa/visual-transformation/hero-comparison.png), [mobile comparison](.qa/visual-transformation/mobile-comparison.png), [Projects comparison](.qa/visual-transformation/projects-comparison.png).
- [Six-state scroll storyboard](.qa/visual-transformation/scroll-storyboard.png); full-resolution intermediate states are `sequence-01.png` through `sequence-07.png`, including 31%, 60%, 95%, handoff, browser entrance and fully settled browser.
- [14.72-second H.264 scroll recording, 1440×1000](.qa/visual-transformation/hero-to-projects.mp4); original [WebM](.qa/visual-transformation/hero-to-projects.webm). The recording uses native mouse-wheel scrolling and includes both projects. Sampled recording frames were inspected.
- [Static WebGL fallback](.qa/visual-transformation/after-static-fallback.png).
- Additional resting screenshots: 1280×800 laptop, 768×1024 tablet, and 320×740 small mobile. Full application detail captures are `after-instant-paste-desktop.png`, `after-spendime-desktop.png` and their mobile equivalents.
- Renderer progress and overflow results: [browser-results.json](.qa/visual-transformation/browser-results.json). Capture/comparison/performance tools remain under `.qa/`.

## Checks actually completed

- `npm run lint`: passed.
- `npm run typecheck`: passed, also included in the production build.
- `npm run build`: passed, including release asset validation.
- `npm run format:check`: passed.
- Production browser suite in installed Microsoft Edge: **30 passed**. This includes the existing 28 checks plus actual camera travel/reversal and both-project spatial entrances. Anchors, live hrefs, shared résumé data, PDF publication policy, email copy, focus-contained mobile navigation/Escape, coursework disclosure, back-to-top, resizing and text sizes remain covered.
- Automated axe checks pass for desktop, mobile, open mobile navigation and the intermediate Hero exit. Keyboard project focus bypass, reduced motion, scene pause/offscreen rendering and WebGL/context-loss fallback also pass.
- Visually inspected initial and intermediate desktop states, Projects, laptop, tablet, mobile, small mobile, the fallback, comparisons and sampled recording frames. No horizontal overflow was found at 320, 390, 768, 1024 or 1440px. This is browser emulation, not physical-device or screen-reader certification.

The first test run caught a zero-height heading box in the layered layout and low contrast during the initial CTA fade. The heading now owns a real layout box. The opening fade was removed, leaving text and controls fully readable from first paint; cinematic movement is scroll-led. A metadata label is a span rather than being incorrectly treated as body prose. The final full suite passed after these corrections and the linked project-title refinement.

## Responsiveness and performance

At 900px and below, the Hero uses normal document flow with a smaller centered portrait and no sticky runway. Name, face, developer role and both primary actions appear within the first screen at 390×844. The long introduction follows the actions visually. Camera travel drops to five units and project perspective becomes gentler. Reduced motion removes scroll/ambient/pointer motion and all browser entrances while retaining the composed static layouts.

There is one lazy canvas, shared portal geometry, local environment lighting, no postprocessing, no new dependency and no network HDR. DPR remains capped at 1.5 desktop / 1.15 small screens. Continuous rendering stops while paused, offscreen or hidden. Geometry, GSAP contexts, observers and listeners have cleanup. The new SVG maintains the architectural composition when WebGL fails.

Final warm-state scrolling sample in local headless Edge, measured without recording/encoding or the test suite running:

| Sample                            | Frames | Median interval | 95th percentile | Maximum interval | JS long tasks ≥50ms | Measured layout shift |
| --------------------------------- | -----: | --------------: | --------------: | ---------------: | ------------------: | --------------------: |
| Desktop 1440×1000                 |    156 |          16.7ms |          16.8ms |           66.7ms |                   0 |                     0 |
| Mobile emulation 390×844, DPR 2   |    161 |          16.7ms |          16.8ms |           33.3ms |                   0 |                     0 |
| Mobile emulation, 4× CPU slowdown |    156 |          16.7ms |          16.8ms |           66.6ms |                   0 |                     0 |

The mobile canvas used approximately 1.15 DPR. Raw data: [performance-results.json](.qa/visual-transformation/performance-results.json). These are short warm-state samples on the host GPU, not a cold-load or real-phone guarantee. Isolated slow frames remain. The separate Three.js dependency chunk is approximately 933KB uncompressed / 259KB gzip. The full output is 2,513,290 bytes across 31 files before HTTP compression; original portrait files, QA artifacts and the withheld CV remain excluded.

## Remaining limitations and content

- No new Hero/project asset is required. Existing real portrait and screenshots were reused; no personal imagery or product interface was invented.
- The genuine supplied CV is still preserved and intentionally withheld from download pending a corrected reviewed PDF. This publication policy is unchanged. The existing missing role/date/IELTS/course details, Datamax information, Spendime stack/repository and optional personal media remain documented in CONTENT_TO_FILL.md.
- Physical mid-range phones, Safari/Firefox, screen readers and cold-load network conditions were not tested. The local tests do not establish deployed Pages/domain/HTTPS behavior.
- Larger editorial project stages take more vertical space than the previous compact rows. Linked titles, previews, native anchors and stable Live App controls keep both apps directly accessible.
- The existing social sharing PNG was not redesigned. No hosting, DNS or unrelated professional section was changed.

Run locally with `npm ci` and `npm run dev`. Review this branch before merging/pushing through the existing GitHub Pages workflow.
