# IVAYLO.TECH — Built in Layers

Ivaylo Chernev's static personal portfolio: a cinematic architectural Hero, real portrait, readable CV, and editorial project showcase. Production URL: https://ivaylo.tech.

## Stack

React 19, strict TypeScript, Vite, Tailwind CSS 4, Three.js, React Three Fiber, Drei, GSAP and ScrollTrigger. CSS handles small responses, GSAP coordinates the Hero's scroll progress and quiet heading reveals, and one lazy R3F canvas renders the background architecture. Fonts are bundled locally. No backend, client routes, paid APIs, or external asset runtime dependencies.

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally http://127.0.0.1:5173.

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run preview
```

`build` checks TypeScript and writes `dist/`. `preview` serves that production bundle locally, normally on port 4173. Neither server is production hosting.

## Browser checks

```sh
npx playwright install chromium
npm run test:e2e
```

The suite starts a production preview and covers both live app links, shared resume data, PDF download, sticky/active navigation, mobile menu/focus, categorized skills, email copy, reduced motion, WebGL fallback/context loss, and viewport overflow. Cinematic checks cover actual camera travel/reversal, both project entrances, intermediate desktop/mobile project transforms, their completed readable state, anchor/focus bypasses, breakpoint resizing, paused canvas stability, and the unchanged reading plane during mouse input. It also runs axe accessibility scans on desktop, mobile, the open mobile menu, and the Hero exit. On Windows with Microsoft Edge installed, set `$env:PLAYWRIGHT_CHANNEL='msedge'` before running tests to use Edge without a Chromium download. The deployment workflow runs lint, typecheck, and build; browser checks run locally unless added to CI.

To regenerate the tracked social sharing PNG after changing its artwork, run `node scripts/generate-social-cover.mjs` with a Playwright browser installed (or the Edge environment variable above). The production build uses the existing PNG and does not require a browser.

## Architecture and content

- `src/data/`: profile, experience, education, projects, focus areas, interests, and typed interfaces.
- `src/components/sections/`: eight sections, including the dedicated on-page resume.
- `src/components/three/`: lazy Hero environment, capability detection, context handling, fallback, and motion control.
- `src/components/layout/` and `ui/`: navigation and shared primitives.
- `src/hooks/`: preferences and GSAP lifecycle.
- `src/styles/index.css`: design tokens and responsive compositions.
- `src/styles/portfolio.css`: professional information hierarchy, sticky navigation, career entries, project cards, skill groups, and resume layouts.
- `src/styles/cinematic.css`: the cinematic Hero composition and calmer editorial section refinements.
- `public/images/`: local imagery, fallback, and social cover.

The Hero uses the supplied cutout through its 480/960/1280px transparent WebP variants, including a WebP default source. The original `Professional_NoBackground.png` and `IMG_5930.jpeg` stay intact locally for editing, and are omitted from the release output. To regenerate web copies, run `python scripts/optimize-portrait.py` with Pillow installed. The portrait keeps its original proportions and natural face; its cinematic gallery is code-generated, with no processing applied to the face.

See [CONTENT_TO_FILL.md](CONTENT_TO_FILL.md) for the source audit and unresolved details, and [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md) for art direction. CareerEntry and skills share one source between the portfolio and résumé. The supplied `public/resume.pdf` is genuine and unchanged, but still contains an older project URL and unresolved details. Downloads and its production copy are withheld by `src/data/resumePublication.ts`. Replace it with a reviewed corrected file, change status to `ready`, then restart/rebuild. The complete web résumé remains available independently.

Beyond the Code supports typed image/video records in `src/data/interests.ts`. Supply real media with intrinsic dimensions, captions and alt text; speech/audio needs caption tracks and a transcript. Images load lazily; video uses native controls, `preload="none"`, and no autoplay. Without supplied media, the section keeps its finished text layout.

`scripts/production-assets.ts` removes only known non-runtime copies from `dist/`, preserving originals, generator inputs, and test tools. `npm run build` also runs `npm run validate:build` to check required assets, domain, and output hygiene. Both Live App buttons retain their supplied URLs; the screenshots show real public pages, including Spendime's labeled sign-in page.

## Accessibility and performance

Semantic landmarks, heading order, skip link, visible focus, external-link announcements, keyboard-operable mobile menu with focus containment and Escape, reduced-motion behavior, and pausable ambient motion are implemented. Essential information is outside WebGL. Unsupported WebGL and context loss retain a local SVG environment. The canvas stops continuous rendering when offscreen, hidden, paused, or reduced motion is requested. DPR is capped at 1.5 (1.15 on small screens). Geometry is shared and lighting is generated locally. No scroll hijacking or forced preloader.

The desktop Hero has a short native sticky interval (58svh) where a scrubbed GSAP timeline advances the camera 9.2 world units through six beveled architectural bays, opens their spacing, and separates the portrait and oversized name layers before handing off to Featured Projects. The project section overlaps only the final 8svh of the Hero boundary; no extra empty scene or second canvas is introduced. Both real screenshots emerge from opposite sides through CSS perspective and settle flat inside large editorial browser stages, while descriptions, confirmed technology tags and Live App links remain stable. Native project anchors and keyboard focus bypass that entrance immediately.

Pointer input is exponentially damped and limited to small camera, architectural-angle, and reflected-light shifts. Mobile uses ordinary document flow and gentler camera travel/perspective. Reduced motion removes the scroll sequence, preview entrance, and pointer response entirely. The pause control stops idle and pointer motion; deliberate scroll still updates the scene on demand. About, experience, skills, interests, resume, and contact retain their existing layouts and content.

The separately requested 3D dependency chunk is intentionally larger than the content bundle. Automated checks supplement real device and assistive-technology testing; no universal performance guarantee is implied.

## GitHub Pages deployment

1. Commit source **and `package-lock.json`**, then push to `main`.
2. In GitHub **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
3. `.github/workflows/deploy.yml` installs with `npm ci`, runs lint, TypeScript, and build, validates output, then uses official Pages artifact upload and deployment actions.
4. Pushes to `main` or manual workflow dispatch deploy the site. The `github-pages` environment reports the URL.

Vite uses `base: '/'` for the custom root domain. There is no server routing requirement. `public/CNAME` contains `ivaylo.tech`; configure the custom domain in Pages settings too. The root-domain build targets ivaylo.tech, rather than the repository-path URL before the domain is attached.

This implementation does not push changes, change account settings, or modify external DNS automatically.

## Custom domain and DNS

Set **ivaylo.tech** as the custom domain in Pages settings. Verify ownership and use the current apex A/AAAA targets from [GitHub's documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Update only apex records needed for the portfolio, after checking existing apex services. Add an optional `www` CNAME only if desired. Enable **Enforce HTTPS** after DNS and certificate validation.

**Preserve all unrelated DNS records and existing services, especially `paste.ivaylo.tech`.** Do not delete its records or replace the zone with a blanket configuration. This project makes no DNS changes.

The root-domain build and Pages deployment follow the [official Vite deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).
