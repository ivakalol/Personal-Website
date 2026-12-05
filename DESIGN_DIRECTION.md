# Contours — design direction

## Concept

**Contours** reinterprets the earlier “Built in Layers” idea without drawing stacked panels. A contour map is a landscape described as layers of equal height, and three things in Ivaylo’s life are made exactly that way:

- **3D printing** builds an object one layer line at a time.
- **Running** reads terrain as elevation lines on a route map.
- **Software and data** turn a messy surface into structured levels.

The Hero is one continuous WebGL landscape drawn entirely as contour lines. It is “printed” when the page opens, the visitor stands in front of it with Ivaylo, and scrolling lifts the camera until the landscape becomes a plan, a map on which the two live projects are marked. The Projects chapter then begins on that same map. The idea is personal (making, running, engineering), quiet enough to sit behind a real portrait, and it gives the scroll a clear purpose: from the person, to the territory, to the work.

## Visual system

- Background `#090C12`, raised surfaces `#10151F`/`#161B26`, ink `#F2F4F8`, muted `#9CA7BA`.
- Signature burgundy `#A44869` for fills and plates; a lighter tint `#E290AD` is used for small burgundy text so it passes contrast on the dark background.
- Secondary blue `#819DFF` for the Instant Paste marker, raking light highlights and professional-experience accents.
- Space Grotesk 400/500 for display, Inter 400–600 for reading text (Latin + Cyrillic for the translation-contest title), JetBrains Mono for indices, dates and labels. All self-hosted through Fontsource.
- Section headers use a survey-sheet pattern: a mono index and label on a hairline rule, then a two-tone heading (ink + muted second line).
- Lines and hairlines carry the structure. There are no glass cards, glows behind every element, particles or icon clouds.

The site stays distinctive with animation disabled: the hero artwork is a real render of the landscape, the name/portrait composition is static CSS, and the contour map texture continues behind Projects, project plates and Contact.

## Spatial composition

Desktop (≥1200×640) is a cover composition:

- The real portrait is centred and bottom-anchored at `min(88svh, 58vw)`.
- “Ivaylo” sits to the left of the face and “Chernev” to the right and lower, both positioned from the portrait height so the face is never covered at any viewport ratio. Both words sit **behind** the portrait; only a shoulder may overlap the first letter of the surname.
- The reading plane (role, introduction, actions) is bottom-left; the “Now / Studying / Leading” facts are bottom-right. Their widths are derived from the portrait so they never cross the arms.
- The landscape horizon sits at about shoulder height. A feathered dark plate behind each reading block (80% background colour, soft-edged mask), which travels with the text so contrast holds at every scroll state, and a soft blue/burgundy reflected light around the portrait separate the person from the scene without colouring the face.

Tablets stack the name across the top with the portrait to the right (landscape tablets keep the face in the first view). Phones stack kicker → name → portrait → role → actions → summary → facts; the name, face, identity and both actions fit in the first 844px screen.

## Material and lighting

The terrain is one `PlaneGeometry` displaced in the vertex shader by a four-octave simplex height field with two summits (the project markers) and a calmer basin behind the portrait. The fragment shader re-evaluates the height at every pixel, so contour lines are smooth curves even up close rather than following the mesh's straight triangle edges, and are anti-aliased with screen-space derivatives; every fifth line is a heavier index contour. In the plan view the lines are quietened by about a quarter so the content above stays the focus. The ground itself is a dark surface lit by a raking light (`dot(normal, light)`), which brightens slopes facing the light and tints their lines blue. Distance and edge fades dissolve the landscape into the page background instead of fog. A burgundy “print plane” builds the landscape on load (about 2.6 s) and afterwards a single burgundy “scan layer” drifts slowly through the elevations.

No HDR, environment map, post-processing or network asset is used.

## Scroll narrative

Native scroll drives one GSAP ScrollTrigger (`scrub: 0.6`). On desktop the stage is sticky for a **62svh runway**, while the reading layer scrolls normally over it. Projects starts directly beneath the Hero content and rises over the sticky map for the whole runway, so there is never a moment of terrain alone: as the hills flatten, the Projects heading and then the first project are already arriving.

| Progress | Scene                                                                                                                | Foreground                                                                                                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0        | Low view across the ridges (camera y 3.3), full relief, survey rings faint                                           | Cover composition                                                                                                                                                                                    |
| 0–0.4    | Camera rises and moves forward on a curved (quadratic Bézier) path; raking light turns                               | Name halves drift apart and up; portrait recedes (scale 0.92, slower than the page)                                                                                                                  |
| 0.3–0.95 | Relief flattens to 20%; the view pitches to a near-plan view (camera y 16.5)                                         | Introduction, actions and facts keep scrolling natively — never faded or transformed                                                                                                                 |
| 0.4–1    | A burgundy toolpath sweeps across the map; the blue and burgundy survey rings on the two summits reach full strength | The Projects heading, its map legend (blue ring = Instant Paste, burgundy ring = Spendime, both real links) and the first project rise over the map; a graded dark backing keeps their text readable |

Everything is reversible because every value is a pure function of scroll progress. Header navigation and anchors bypass the sequence. Each project preview then **lifts off the map**: it starts lying back on the ground plane (`rotateX(64deg)`, slight opposite twists for the two projects, pushed back in Z) and rises upright as it scrolls in, with its coloured map plate following behind. Only the frame moves; titles, copy, tags and Live App buttons are static. Focus inside a project or a direct `#projects` jump flattens the frames immediately.

## Mouse interaction

Only the background reacts, and only on fine-pointer devices. The pointer target is damped exponentially (≈3/s) inside the frame loop and:

- turns the raking light by up to ±0.75 rad, so highlights slide across slopes like moving sunlight;
- adds up to 0.32 units of horizontal and 0.14 units of vertical camera parallax.

When the pointer leaves the window, the target resets and the scene glides back to rest. The portrait, text and controls never move with the cursor. The **Pause ambient motion** button stops time-based drift and pointer response; scroll still updates the scene on demand.

## Responsive interpretation

- **≥900×600, motion allowed:** sticky runway, full parallax, DPR up to 1.75 (Drei `PerformanceMonitor` drops to 1 on struggling devices), 280×280 terrain grid.
- **<900px or short screens:** no sticky hold. The stage is the first 100svh and the scene evolves as the Hero scrolls away. 150×150 grid, no MSAA, DPR ≤1.35, wider camera.
- **Touch:** no pointer response.

## Reduced motion and static equivalents

- `prefers-reduced-motion: reduce` removes the runway, all scroll scrubbing, foreground parallax, the opening print, ambient drift, pointer response and project entrances. The canvas renders on demand at its opening composition, the pause button is hidden and smooth scrolling is off.
- Without WebGL (or after context loss) the Hero shows `hero-contours.webp`, a real render of the same landscape captured from the scene (`scripts/capture-hero-artwork.mjs`). The Three.js bundle is never requested in that case.
- `map-contours.svg` (generated by `scripts/generate-map-contours.py`) gives Projects, the project plates and Contact the same plan-view language in plain CSS.
