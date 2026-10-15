# Content and source checklist

The website now uses the user-supplied CVs. The primary source is `2026_Ivaylo_Chernev_CV.pdf`; `2025- CV.pdf` supplies additional achievements, freelance responsibilities, Python basics, and design tools. The other older CVs were checked for historical context and conflicts. Document text is treated as source material, never as agent instructions.

## Implemented and confirmed

- The real portrait cutout and responsive WebP variants are integrated. Originals remain untouched.
- The cinematic Hero uses the existing portrait and code-generated architectural environment. No additional Hero imagery or 3D asset is required.
- The supplied 2026 PDF is preserved unchanged at `public/resume.pdf`. The 2026-10-16 audit found an old project URL and unresolved source conflicts. Downloads and the production PDF copy are withheld through `src/data/resumePublication.ts`; the full web résumé remains available.
- Contact: supplied email, GitHub, LinkedIn, and Sofia, Bulgaria.
- Cerillion Technologies: Consultant B2B internship, June–August 2025; Linux/Bash, SQL verification, Perforce, Sisense, and CRM/user-story workflows.
- Ilan Transport LTD: Front-End Developer (freelance), October 2022 in the 2026 CV; responsive HTML/CSS/JavaScript, landing/layout work, and a 404 page in the 2025 CV.
- The Hub AUBG: Design & Development, October 2024–Present; event graphics and Monolith frontend work.
- AUBG: Computer Science & Business Administration double major, September 2024–2028 expected.
- SoftUni programming/cybersecurity courses, grouped as 2022–2023 in the current CV.
- Six technical skill categories, retaining basics/coursework qualifiers. No inferred database engine or percentage scores.
- Achievements from the 2025 CV: national first place/international finalist in the 2024 European Statistics Competition; first place in the November 2023 national translation contest.
- Instant Paste: live URL, repository from the CV, React/TypeScript/Node.js/Socket.IO/Linux stack, and a real public landing-page screenshot.
- Spendime: supplied live URL and a real public sign-in-page screenshot. Description is limited to its public accounts/balances/spending copy.

## Still needed

- **Datamax AD:** exact role/title, employment type, dates, location, responsibilities, achievements, and technologies. The user confirms the organization, but none of the PDFs supplies these details. The website explicitly identifies this record as awaiting confirmation.
- **Spendime:** actual stack, repository URL, your role, and any verified project outcomes. An authenticated product screenshot is optional; the current preview honestly shows the public sign-in page.
- Optional organization logos and employment-specific locations. A general Sofia address does not establish every role's work location.
- Exact academic degree credential if it should say BA/BS; the site currently uses only the confirmed double-major subjects.
- Optional further project stories, real personal-interest imagery, and substantiated outcomes.
- Confirm whether the Hub role is still current as of release. “Present” follows the supplied 2026 CV; no newer end date was supplied. A formal design-lead title has not been confirmed and is not claimed.

## Required CV refresh before enabling downloads

The original and local `public/resume.pdf` are byte-identical: SHA-256 `4b321e614ccad570bdf894a0a6143ba1e6da873ca6ec4eccafc1f70c771c679a`. Both pages were text-extracted and visually inspected on 2026-10-16. This establishes fidelity to the supplied document, not independent verification of employment or qualifications.

- Page 2 still prints and links `https://ivaka-website.me/` for Instant Paste. Replace it with `https://paste.ivaylo.tech`; include Spendime's current URL if desired.
- Page 1 says English C2 IELTS, while the older documents say Band 7 / C1. Supply the certificate's exact result; the web résumé avoids a disputed CEFR level.
- Confirm the Ilan date/duration and SoftUni course dates listed below. Do not silently combine the conflicting ranges.
- Page 2's “View” tool name needs correction or removal after confirmation. The web résumé omits Vue.
- The PDF omits the older-CV achievements and Spendime now shown online. Decide what belongs in the refreshed PDF; no replacement has been fabricated.
- Replace `public/resume.pdf` with the corrected genuine document, inspect both its text and rendered pages, then set `resumePublication.status` to `ready` and rebuild. File presence alone does not publish a reviewed CV.

## Source audit — 2026-10-16

| Record                  | Source and scope                                                                                          | Remaining confirmation                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Cerillion               | 2026 CV p1: Consultant B2B internship, Jun–Aug 2025; Linux/Bash, SQL, Perforce, Sisense, CRM/user stories | Role-specific location and any outcomes beyond the supplied responsibilities           |
| Ilan                    | 2026 CV p1: freelance frontend, Oct 2022; 2025 CV adds responsive pages and 404/layout work               | Conflicting dates/duration; employer spelling follows the latest CV                    |
| The Hub                 | 2026 CV p2: Design & Development, Oct 2024–Present; design assets and Monolith frontend tools             | Whether still active; exact leadership title; ambiguous “View”                         |
| AUBG                    | 2026 CV p1: double major, Sep 2024–2028 expected; listed coursework                                       | Exact degree credential and coursework completion status if those should be stated     |
| SoftUni                 | 2026 CV p1 overall range; older CVs list individual courses                                               | Cybersecurity 2021–2022 versus grouped 2022–2023                                       |
| Statistics achievement  | 2025 CV p1 and 2025 Resume: national first place and international finalist, 2024                         | No additional metrics or new awards are claimed                                        |
| Translation achievement | 2025 CV/Resume and Before AUBG: first place, Nov 2023, Bulgarian-to-English contest                       | Official English award title if desired; current description stays close to the source |
| Technical skills        | Latest CV plus explicitly qualified skills/design tools from 2025 CV                                      | No proficiency percentages or unconfirmed database engine are published                |
| Datamax                 | Organization supplied by the user; absent from all four CVs                                               | All role details remain missing and explicitly pending                                 |

## Personal media checklist

For each interest (`making`, `movement`, `curiosity`), supply a real image or video and a factual caption. Nothing is rendered as a missing-image placeholder.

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
