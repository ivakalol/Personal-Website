# IVAYLO.TECH — permanent project instructions

## Scope and stack

This is Ivaylo Chernev's static single-page portfolio at https://ivaylo.tech. Use React, strict TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, and GSAP/ScrollTrigger. No Next.js, server rendering, backend, authentication, database, paid APIs, or client-side routes. Keep Vite `base: '/'` and anchor navigation. Do not introduce a second animation framework for work that CSS or GSAP can handle.

## Art direction

The concept is **Built in Layers**: one cinematic architectural Hero environment, editorial typography, and personal curiosity. Use the tokens in `src/styles/index.css`: background #090C12, surface #161B26, ink #F2F4F8, muted #9CA7BA, burgundy #A44869, blue #819DFF. Space Grotesk for display, Inter for body, JetBrains Mono for metadata. Fonts are self-hosted. Six beveled, chamfered architectural bays, continuous floor/walls/ceiling and restrained reflected light form a deep gallery behind the real portrait. Oversized first-name and surname layers frame the portrait; the face stays clear. The introduction and actions occupy a protected reading plane. Featured Projects follows the Hero for a direct cinematic handoff. Both real screenshots have opposite-direction scrubbed CSS perspective entrances inside large editorial browser stages; copy and actions stay still. Other professional sections use quiet editorial rows, rules, and clear text. Do not reintroduce standalone floating props, hover-driven project tilt, miniature 3D scenes, or repeated decorative cards. Avoid glow-heavy aesthetics, generic glass cards, stock particles, and invented product interfaces.

## Content integrity

All editable content belongs in `src/data/`, with interfaces in `types.ts`. The user supplied four CV PDFs; the 2026 CV is the primary source for overlapping roles, dates, and skills. The 2025 CV adds achievements, Python/design tools, and freelance responsibilities. Never invent credentials, metrics, roles, technologies, or URLs. Cerillion's B2B internship is confirmed for June–August 2025. Datamax AD is a known affiliation from the user, but its role/dates remain unknown: retain the explicit pending record without inventing a job title. Preserve the basics qualifiers in technical skills. Do not interpret the CV's “View” as Vue. Resolve source conflicts as documented in CONTENT_TO_FILL.md; never silently merge conflicting dates or proficiency levels.

The current project URLs are https://paste.ivaylo.tech and https://spendime.ivaylo.tech. Instant Paste's repository is confirmed in the 2026 PDF. No Spendime repository or stack is confirmed. Local project previews are real public-page screenshots captured on 2026-10-15; Spendime's is a sign-in page. Do not label it as an authenticated dashboard. Preserve the real portrait and original assets.

## Professional usability and resume

Balance creative presentation with a clear professional CV. Keep readable navigation to About, Experience, Projects, Skills, Resume, and Contact available while scrolling. Use concrete headings, legible dates, visible Live App links, and at least 14–16px body text. Avoid enormous empty gaps and tiny low-contrast metadata. Education and work must be visually distinct.

The dedicated `#resume` section must remain useful without a PDF. Experience, education, skills, leadership, and achievements reuse the same data as their portfolio sections; never create divergent resume copies. The supplied 2026 PDF is preserved at `public/resume.pdf`, but the final audit found an old project URL and conflicting details. `src/data/resumePublication.ts` currently withholds downloads and the production PDF until a genuine corrected file is reviewed. File presence alone must not publish an outdated document. Download links use the shared ResumeDownload component, publication status, and build-time availability. Restart/rebuild after changing the file or status. Do not fabricate a replacement resume.

Keep reading prose around 15–16px, dates/tags/captions at least 13px, and important controls comfortably readable. Preserve the cinematic gallery, foreground name/portrait composition, typography, palette, editorial project stages and professional section structure unless a new user request explicitly changes the design scope. Beyond the Code supports typed real images and native video through InterestMedia; never invent personal photography. Reserve media dimensions, lazy-load photos, avoid autoplay, and require captions/transcripts for supplied speech/audio.

## Accessibility and motion

Maintain semantic sections and heading order, skip link, focus visibility, keyboard-operable mobile navigation with Escape and focus containment, meaningful image alternatives, and readable contrast. Essential content must remain usable without WebGL. Respect reduced motion in GSAP, CSS, and 3D rendering. Ambient motion must be pausable. The Hero uses a short native sticky interval on desktop, no sticky interval on mobile, and no scroll animation or sticky hold with reduced motion. Mouse response affects only the background; keep the face and reading content stable and unobstructed. Anchor jumps and keyboard focus must bypass the project preview transform immediately. Keep project text and Live App actions outside the animated layer. Never hijack scroll or make essential information hover-only.

## Performance and maintenance

Use one lazy-loaded WebGL canvas. Cap DPR, stop continuous rendering offscreen or when hidden, use demand rendering when paused/reduced motion, and preserve the SVG fallback for unsupported WebGL or context loss. Do not use network-dependent HDR environments. Reuse geometry and dispose allocated resources; clean up GSAP contexts, observers, event listeners, and timers. Keep components focused and avoid unnecessary dependencies.

`scripts/production-assets.ts` omits only known source-only copies from the build output: the original JPEG/PNG, the old SVG used by the social-cover generator, and a withheld PDF. Preserve those source files and all test/editing tools. The portrait runtime uses the existing WebP variants. `npm run build` also validates the release output; never prune arbitrary paths or delete originals to reduce deployment size.

## Verification and deployment

Run `npm run lint`, `npm run build`, and relevant Playwright checks after substantive changes. Do not claim tests you did not run. Visual QA should include desktop and mobile. `npm ci` must work with the tracked lockfile. GitHub Pages uses `.github/workflows/deploy.yml`; do not publish through another hosting service unless asked. Do not change external DNS. Preserve existing subdomains, especially paste.ivaylo.tech. Never delete user work or unrelated files to tidy the checkout.
