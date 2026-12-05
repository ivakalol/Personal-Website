# IVAYLO.TECH — Contours

Ivaylo Chernev's static personal portfolio and web résumé: a cinematic contour-landscape Hero with his real portrait, two live projects, experience and education, skills, a full on-page résumé, personal interests and contact. Production URL: https://ivaylo.tech.

The design concept, scroll choreography and responsive rules are in [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md). Content sources and open questions are in [CONTENT_TO_FILL.md](CONTENT_TO_FILL.md).

## Stack

React 19, strict TypeScript, Vite 7, Tailwind CSS 4, Three.js, React Three Fiber, Drei (adaptive pixel ratio), GSAP + ScrollTrigger. One lazy-loaded WebGL canvas draws the Hero landscape with custom shaders; everything else is HTML/CSS. Fonts are self-hosted with Fontsource. No backend, client routes, paid APIs or remote runtime assets.

## Installation and development

Node.js 22.12+ and npm.

```sh
npm ci
npm run dev          # http://127.0.0.1:5173
```

## Build

```sh
npm run lint
npm run typecheck
npm run build        # typecheck + vite build + scripts/validate-build.mjs
npm run preview      # serves dist/ on http://127.0.0.1:4173
```

`build` also runs `scripts/prerender.mjs`, which renders the whole page to static HTML inside `dist/index.html`, injects schema.org JSON-LD and stamps the sitemap date; the browser then hydrates that markup. `dist/` is a fully static site. `scripts/production-assets.ts` removes only known source-only files from the output (original portrait files, retired artwork, and the withheld PDF); the originals stay in `public/`.

## Verification

```sh
npx playwright install chromium   # or set PLAYWRIGHT_CHANNEL=msedge / chrome
npm run test:e2e
```

The suite builds nothing itself; run `npm run build` first. It starts `vite preview` and checks:

- content, anchors, real project/contact links, Datamax and The Hub records, no unconfirmed Spendime stack/repo;
- the scroll sequence using real scene diagnostics (camera height, terrain relief, light angle) at 0/25/50/75/100% and in reverse;
- foreground parallax without moving controls, pointer response limited to the background, pause freezing it;
- project previews lifting off the map, flattening on focus and direct `#projects` navigation;
- breakpoint resizing with one canvas, mobile scroll without a sticky hold;
- reduced motion, WebGL unavailable, WebGL context loss;
- mobile menu focus/Escape, active navigation, résumé data reuse and PDF policy, email copy;
- axe scans (desktop, mobile, open menu, an intermediate Hero state), no horizontal overflow at 320–1440px, minimum text sizes.

The Playwright config adds `--enable-unsafe-swiftshader` so the WebGL scene also renders on machines without a GPU.

### Asset utilities (optional, need Playwright)

```sh
python3 scripts/generate-map-contours.py          # public/images/map-contours.svg (numpy + matplotlib)
npm run build && npm run preview                  # then, in another terminal:
node scripts/capture-hero-artwork.mjs             # .qa/hero-artwork.png from the real scene
python3 scripts/optimize-artwork.py               # public/images/hero-contours.webp (Pillow)
node scripts/generate-social-cover.mjs            # public/images/social-cover.png
python3 scripts/optimize-portrait.py              # portrait WebP variants from the original PNG
```

## Project structure

```
src/
  components/layout/   Header (desktop + accessible mobile menu), Footer
  components/sections/ Hero, Projects, About, Experience, Skills, Resume, Interests, Contact
  components/three/    HeroEnvironment (capability check, lazy load, fallback, context loss),
                       ContourScene (R3F canvas + frame loop), terrainShaders (GLSL)
  components/ui/       ArrowLink, CareerEntry, SectionHeader, ResumeDownload, InterestMedia
  hooks/               useHeroMotion (scroll + pointer), useProjectEntrance, usePageMotion, useMediaQuery
  data/                profile, experience, education, projects, skills, achievements, interests,
                       resume, resumePublication, types
  lib/dates.ts         date range formatting
  styles/index.css     tokens and all component styles
public/images/         portrait variants, project screenshots, hero-contours.webp, map-contours.svg
```

Edit personal content only in `src/data/`. The Experience section and the résumé render the same records through `CareerEntry`.

### The CV PDF

`public/resume.pdf` is the supplied 2026 CV, unchanged. It predates the Datamax role and the Head of Design title and still contains an old project URL and conflicting details, so `src/data/resumePublication.ts` is `needs-update`: downloads are hidden, the PDF is left out of `dist/`, and the résumé section says the PDF is being updated. To publish a corrected CV: replace the file, review its text and pages, set the status to `ready`, rebuild.

### Personal media

Beyond the Code accepts real photos or videos per interest through the typed `media` field in `src/data/interests.ts` (dimensions, alt text, captions; videos need caption tracks/transcripts for speech). Without media the section is a complete text layout.

## Search engine optimisation

What the build already does:

- **Prerendered HTML:** every heading, project, role and skill is in the HTML file itself, not only after JavaScript runs. Crawlers, link previews and no-JS visitors all see the full page; exactly one `<h1>`: “Ivaylo Chernev”.
- **Structured data** (`src/lib/structuredData.ts`, generated from `src/data/`): a `Person` (name, Cyrillic spelling, job, Datamax, AUBG, The Hub, Sofia, GitHub/LinkedIn as `sameAs`), the `WebSite`/`ProfilePage`, and both apps as `SoftwareApplication` entries authored by him, with Instant Paste linked to its repository.
- **Metadata:** descriptive title and description naming both projects, canonical URL, Open Graph/Twitter cards with the 1200×630 image, `rel="me"` links, robots and a sitemap with `lastmod`.

What only you can do (in order of impact):

1. **Publish, then register in [Google Search Console](https://search.google.com/search-console)** as a _Domain_ property for `ivaylo.tech` (verify with the DNS TXT record it gives you). Submit `https://ivaylo.tech/sitemap.xml` and use **URL inspection → Request indexing**. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import from Search Console).
2. **Link to the site from everywhere you control**, with your full name next to it: LinkedIn (Contact info → Website, and the Featured section), GitHub profile (website field and a profile README), the Instant Paste repository description and README, and The Hub/AUBG pages if they list members. Consistent “Ivaylo Chernev” + link is what ties your name to this domain.
3. **Make each app point home:** on paste.ivaylo.tech and spendime.ivaylo.tech, give each page a proper `<title>`/description with the app name, and add a small “by Ivaylo Chernev” footer link to https://ivaylo.tech. Each app's own page is what ranks for its name; the portfolio ranks for “Instant Paste Ivaylo”, “Spendime app” and similar.
4. When profile or portfolio content changes, update `profileUpdatedAt` in `src/data/profile.ts` with the actual modification time, including its time zone. The build uses it for the ProfilePage timestamp and sitemap date.

Realistic expectations: “Ivaylo Chernev” and the project names combined with your name should rank once indexed (usually days to a few weeks after Search Console submission). “Ivaylo” alone is a very common first name with thousands of competing profiles; no site can guarantee the top result for it. Generic phrases like “instant paste” compete with many clipboard tools.

## GitHub Pages deployment

1. Commit the source **and `package-lock.json`** and push to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. `.github/workflows/deploy.yml` runs `npm ci`, lint, typecheck + build + output validation, uploads `dist/` with the official Pages artifact action and deploys it. It also runs on manual dispatch.

Vite uses `base: '/'` for the root custom domain. Navigation is anchor-based, so no server routing or 404 rewrites are needed.

## Custom domain

`public/CNAME` contains `ivaylo.tech` and is copied into every build.

1. In **Settings → Pages**, set the custom domain to `ivaylo.tech` (verify the domain for your account if GitHub asks).
2. At your DNS provider, point the **apex** `ivaylo.tech` to GitHub Pages using the current A/AAAA addresses from [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Optionally add `www` as a CNAME to `<user>.github.io`.
3. After the certificate is issued, enable **Enforce HTTPS**.

**Change only the records the portfolio needs.** `paste.ivaylo.tech`, `spendime.ivaylo.tech` and any other subdomain records must stay as they are. Nothing in this repository pushes code, changes repository settings or edits DNS.
