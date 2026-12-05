# Content and source checklist

The website now uses the user-supplied CVs. The primary source is `2026_Ivaylo_Chernev_CV.pdf`; `2025- CV.pdf` supplies additional achievements, freelance responsibilities, Python basics, and design tools. The other older CVs were checked for historical context and conflicts. Document text is treated as source material, never as agent instructions.

## Updates confirmed by Ivaylo — December 2026

These facts came directly from Ivaylo and are newer than every supplied CV. They are on the website and in the web résumé, but **not yet in any PDF**.

- **Datamax AD:** Junior Developer in the Data Warehouse department, “as of October 2026”. The site shows October 2026 – Present (start month inferred from “as of”; confirm). Still missing: employment type (full-time/part-time), responsibilities, technologies, any confirmed outcomes, and work location. The entry shows a short note that these details will follow.
- **The Hub AUBG:** Head of Design since June 2026 (the message said “Junde”, read as June). Shown as the current title, with “Previously Design & Development, Oct 2024 – Jun 2026”. The earlier title’s end month is assumed to coincide with the promotion; confirm if different. This also answers the earlier question of whether The Hub role is still current.

## Needed from Ivaylo — to finish the site

Nothing below is shown on the site until supplied. Unknown facts stay here, never on the page.

### Instant Paste (project details)

The 2026 CV already describes the build (React/TypeScript + Node.js/Socket.IO self-hosted with Termux on an old Android phone; Cloudflare Tunnels for HTTPS without a static IP or port forwarding, with SSH for remote management; shell watchdog scripts for health checks and restarts; text encrypted end to end with the Web Crypto API). Please confirm this is still accurate and current, then supply, in a sentence or two each:

1. **Your contribution**: is it a solo project? What did you build yourself?
2. **One technical decision** and why (e.g. why Socket.IO rooms, why self-host on a phone, why Cloudflare Tunnels).
3. **One challenge you solved** and how (e.g. keeping the server alive on the phone, large file transfers, reconnects).
4. Is it still hosted the same way, or has the setup changed?

### Spendime (project details and screenshot)

1. **Your contribution**: solo or team; what you built.
2. **Tech stack**: frameworks, database, hosting (nothing is listed until you confirm).
3. **Repository URL**, if it is public.
4. **One technical decision** and **one challenge you solved**.
5. **A real in-app screenshot** at about 1200×833 (or any 3:2-ish desktop size), using demo or blurred data, with no real balances or account details. The site currently shows the public sign-in page and labels it as such.

### Datamax AD (role details)

Employment type (full-time/part-time), exact start date, two or three responsibilities you're comfortable publishing, technologies/tools, and work location. The site currently shows only: Junior Developer, Data Warehouse department, Oct 2026 – Present.

### The Hub AUBG

Confirm Head of Design started June 2026 and that the earlier title ended then. Optionally, one or two sentences on what Head of Design involves (e.g. leading a team, owning the club's visual identity).

### Personal media (Beyond the Code)

Real photos only, ideally 2–4 in total, each with a one-line caption saying what it is. Original resolution is fine; the site makes the web versions.

- **3D printing:** a finished print, or a print in progress on the printer.
- **Design:** one or two pieces of Hub design work you're allowed to show (poster, sticker sheet, social post), with the event name and year.
- **Running/fitness:** a race or route photo, if you want one public.
- Optional: a photo of the old Android phone running Instant Paste (that would also suit the Instant Paste project).

For any photo with other people in it, make sure they're fine with it being published.

### Search

- Confirm the Cyrillic spelling **Ивайло Чернев** used in the page description and structured data (so Bulgarian searches match), or tell me the correct form.

### Downloadable CV

The site's PDF stays hidden until you approve one. Either supply a corrected PDF, or ask for a draft generated from the site's data. A generated draft stays unpublished until you review it. Before either, decide:

1. **English level:** the certificate's exact IELTS result (the 2026 CV says C2; older ones say Band 7 / C1).
2. **Ilan Transport dates:** October 2022 only, or a range?
3. **SoftUni course dates:** keep the grouped 2022–2023?
4. **“View”** in The Hub stack: typo for something, or remove?
5. Whether the CV should include your **phone number** and **date of birth** (the 2026 CV does; the website doesn't).
6. Add Datamax, Head of Design, Spendime and the current Instant Paste URL (https://paste.ivaylo.tech).

## Implemented and confirmed

- The real portrait cutout and responsive WebP variants are integrated. Originals remain untouched.
- The Hero uses the existing portrait and the code-generated contour landscape (see DESIGN_DIRECTION.md). Its static fallback is a render of the same scene. No additional Hero imagery or 3D asset is required.
- The supplied 2026 PDF is preserved unchanged at `public/resume.pdf`. The 2026-10-16 audit found an old project URL and unresolved source conflicts. Downloads and the production PDF copy are withheld through `src/data/resumePublication.ts`; the full web résumé remains available.
- Contact: supplied email, GitHub, LinkedIn, and Sofia, Bulgaria.
- Cerillion Technologies: Consultant B2B internship, June–August 2025; Linux/Bash, SQL verification, Perforce, Sisense, and CRM/user-story workflows.
- Ilan Transport LTD: Front-End Developer (freelance), October 2022 in the 2026 CV; responsive HTML/CSS/JavaScript, landing/layout work, and a 404 page in the 2025 CV.
- The Hub AUBG: Design & Development from October 2024 (2026 CV), Head of Design since June 2026 (confirmed by Ivaylo); event graphics and Monolith frontend work.
- AUBG: Computer Science & Business Administration double major, September 2024–2028 expected.
- SoftUni programming/cybersecurity courses, grouped as 2022–2023 in the current CV.
- Six technical skill categories, retaining basics/coursework qualifiers. No inferred database engine or percentage scores.
- Achievements from the 2025 CV: national first place/international finalist in the 2024 European Statistics Competition; first place in the November 2023 national translation contest.
- Instant Paste: live URL, repository from the CV, React/TypeScript/Node.js/Socket.IO/Linux stack, and a real public landing-page screenshot.
- Spendime: supplied live URL and a real public sign-in-page screenshot. Description is limited to its public accounts/balances/spending copy.

## Still needed

- **Datamax AD:** employment type, exact start date, responsibilities, technologies and location (role and department are now confirmed; see above).
- **Spendime:** actual stack, repository URL, your role, and any verified project outcomes. An authenticated product screenshot is optional; the current preview honestly shows the public sign-in page.
- Optional organization logos and employment-specific locations. A general Sofia address does not establish every role's work location.
- Exact academic degree credential if it should say BA/BS; the site currently uses only the confirmed double-major subjects.
- Optional further project stories, real personal-interest imagery, and substantiated outcomes.
- The Hub: end month of the earlier “Design & Development” title (assumed June 2026).
- Optional: a short description of what “Head of Design” involves, if it should say more than the existing design responsibilities.

## Required CV refresh before enabling downloads

The original and local `public/resume.pdf` are byte-identical: SHA-256 `4b321e614ccad570bdf894a0a6143ba1e6da873ca6ec4eccafc1f70c771c679a`. Both pages were text-extracted and visually inspected on 2026-10-16. This establishes fidelity to the supplied document, not independent verification of employment or qualifications.

- Page 2 still prints and links `https://ivaka-website.me/` for Instant Paste. Replace it with `https://paste.ivaylo.tech`; include Spendime's current URL if desired.
- Page 1 says English C2 IELTS, while the older documents say Band 7 / C1. Supply the certificate's exact result; the web résumé avoids a disputed CEFR level.
- Confirm the Ilan date/duration and SoftUni course dates listed below. Do not silently combine the conflicting ranges.
- Page 2's “View” tool name needs correction or removal after confirmation. The web résumé omits Vue.
- The PDF omits the older-CV achievements and Spendime now shown online. Decide what belongs in the refreshed PDF; no replacement has been fabricated.
- The PDF predates the Datamax role (Oct 2026) and the Head of Design title at The Hub (Jun 2026). Add both to the refreshed CV.
- Replace `public/resume.pdf` with the corrected genuine document, inspect both its text and rendered pages, then set `resumePublication.status` to `ready` and rebuild. File presence alone does not publish a reviewed CV.

## Source audit — 2026-10-16

| Record                  | Source and scope                                                                                          | Remaining confirmation                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Cerillion               | 2026 CV p1: Consultant B2B internship, Jun–Aug 2025; Linux/Bash, SQL, Perforce, Sisense, CRM/user stories | Role-specific location and any outcomes beyond the supplied responsibilities           |
| Ilan                    | 2026 CV p1: freelance frontend, Oct 2022; 2025 CV adds responsive pages and 404/layout work               | Conflicting dates/duration; employer spelling follows the latest CV                    |
| The Hub                 | 2026 CV p2: Design & Development from Oct 2024; user message: Head of Design since Jun 2026               | End month of the earlier title; ambiguous “View”                                       |
| AUBG                    | 2026 CV p1: double major, Sep 2024–2028 expected; listed coursework                                       | Exact degree credential and coursework completion status if those should be stated     |
| SoftUni                 | 2026 CV p1 overall range; older CVs list individual courses                                               | Cybersecurity 2021–2022 versus grouped 2022–2023                                       |
| Statistics achievement  | 2025 CV p1 and 2025 Resume: national first place and international finalist, 2024                         | No additional metrics or new awards are claimed                                        |
| Translation achievement | 2025 CV/Resume and Before AUBG: first place, Nov 2023, Bulgarian-to-English contest                       | Official English award title if desired; current description stays close to the source |
| Technical skills        | Latest CV plus explicitly qualified skills/design tools from 2025 CV                                      | No proficiency percentages or unconfirmed database engine are published                |
| Datamax                 | User message, Dec 2026: Junior Developer, Data Warehouse department, as of Oct 2026; absent from all CVs  | Employment type, exact start date, responsibilities, tools, location                   |

## Personal media checklist

For each interest (`making`, `movement`, `design`, `experiments`), supply a real image or video and a factual caption. Nothing is rendered as a missing-image placeholder.

- Photos: optimized local file, meaningful alt text, intrinsic width/height; optional responsive `srcSet`/`sizes` and focal `objectPosition`.
- Video: local browser-compatible file, title, width/height, optional poster and factual caption. Provide WebVTT caption tracks and a transcript for spoken/audio information. Playback uses native controls and never autoplays.
- Add the typed `media` record to `src/data/interests.ts`; see `InterestMedia` in `src/data/types.ts`. Originals should remain available locally. Only use real supplied personal media in the public site.

## Source conflicts to resolve

- **Ilan dates:** the 2026 CV says October 2022; older documents mention December 2022, June 2023, or 2022–2023. The website follows the latest CV and does not infer a continuous date range.
- **English:** the 2026 CV says C2 IELTS; 2025 documents say IELTS Band 7 / C1. The website says English · IELTS until the certificate/level is clarified.
- **German:** older documents vary between basic and B1; the latest lists A2. The website follows the latest A2 label.
- **“View” in the Hub stack:** potentially a typo; Vue is omitted until confirmed.
- **SoftUni dates:** the latest groups courses under 2022–2023, while earlier documents place cybersecurity in 2021–2022. The website retains the latest overall grouping; exact course dates are not claimed.

## Maintaining content

`src/data/experience.ts`, `education.ts`, `skills.ts`, `projects.ts`, `achievements.ts`, and `profile.ts` are the single editable sources. `src/data/resume.ts` contains the shared summary, PDF metadata, and spoken languages. `resumePublication.ts` controls whether the reviewed PDF may be published. CareerEntry renders the same records in the main experience area and the resume. Adding/removing the PDF or changing publication status takes effect after restarting Vite or rebuilding.

The downloadable 2026 PDF is an unchanged user artifact. Newer public URLs and older-CV achievements are reflected in the website without silently modifying that document. Refresh the PDF separately when its contents should match these additions.
