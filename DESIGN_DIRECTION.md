# Built in Layers — one cinematic environment

## Creative hierarchy

The Hero carries the cinematic experience; everything after it supports clear professional reading. Preserve the dark editorial identity, burgundy/blue palette, self-hosted typography, real portrait, and useful CV architecture. Replace the isolated sculpture with a single architectural environment extending beyond the viewport. Avoid scattering props, animated cards, or independent visual worlds across the site.

## Hero composition

Large name typography, a concrete software-developer introduction, and View Projects, View Resume, and Download CV actions occupy a quiet left reading plane. The natural portrait anchors the right side. Offset architectural bays extend beyond the frame and meet a dark floor, breaking the concentric halo into a larger space. Brushed-looking metallic surfaces, smooth curved normals, restrained burgundy seams, cool edges, distant surfaces, and grounded light traces define the depth. Soft foreground veils protect text contrast and keep the face unobstructed. The portrait is not distorted or recolored.

## Motion vocabulary

- **Reveal:** a short introduction sequence, followed by restrained once-only section-heading entrances.
- **Depth:** exponentially damped pointer input makes small camera, background-angle, and reflected-light adjustments. Portrait and text do not follow the cursor.
- **Transition:** one scrubbed timeline advances the camera, splays the architectural layers, separates portrait and copy, and transfers the blue/burgundy light seam into Projects. A 58svh desktop sticky interval overlaps the next section by 14svh; mobile adds no sticky runway. There is no scroll hijacking or scroll-blocking transition.
- **Ambient:** a nearly imperceptible architectural drift, with an accessible pause control. Pause stops ambient and pointer motion; intentional scrolling still renders progress on demand.
- **Arrival:** the first real project screenshot emerges through perspective, depth, and scale, with a restrained reflected sheen. It settles into a flat browser preview. Project text and Live App actions remain outside this transform. Anchor navigation and keyboard focus bypass the preview entrance immediately.
- **Focus:** clear button, link, and navigation responses; actions never depend on hover.

Reduced motion removes the scroll choreography, pointer response, sticky interval, and autonomous movement. Essential information is ordinary HTML. One local SVG environment preserves the composition before WebGL is ready, when unsupported, or after context loss.

## Typography and rhythm

Space Grotesk is the display voice, Inter carries reading text, and JetBrains Mono supplies restrained metadata. Main body text stays comfortably readable, with lighter muted prose, numbered section labels, and deliberate dividers. Keep spacing purposeful rather than creating long empty interruptions.

## Professional sections

Featured Projects immediately follows the Hero; About and Experience follow it with their existing content and layouts. The sticky header exposes Projects, About, Experience, Skills, Resume, and Contact, with an active-section indicator and reliable mobile menu. Work and education are separate editorial columns. Real roles, dates, responsibilities, technologies, and Hub leadership remain fully visible. Datamax's missing details are explicit.

Projects become horizontal case-study rows: large real screenshots beside concise descriptions and visible Live App actions. Instant Paste retains its confirmed GitHub link; Spendime's preview is honestly labeled as its public sign-in page. Skills form six readable groups separated by rules rather than boxed chips. Interests use quiet typographic columns instead of miniature geometric props.

The resume remains a cohesive document with local contents navigation, shared career and skill data, leadership, achievements, languages, and the unchanged supplied PDF. It must remain useful even without a download.

## Responsive and performance principles

Final polish keeps the composition and motion intact. Body and résumé prose use approximately 15–16px, with dates, technology tags, and image captions at least 13px. Long organization names use a looser line height and dates wrap naturally. Beyond the Code retains its editorial columns, with optional real-image/video figures, factual captions, and no empty photo placeholders. Media uses intrinsic dimensions and native controls rather than new visual effects.

Desktop uses a brief sticky Hero. At 900px and below, tablet and mobile use ordinary flow with text/actions first and the portrait centered below, keeping the face and copy separate. Background travel and DPR are lower at these sizes. Professional layouts stack as space requires. Navigation switches to the focus-contained menu at 1100px.

Use one lazy canvas, reused geometry, local generated lighting, capped DPR, and no postprocessing or network HDR assets. Stop continuous rendering offscreen or when the tab is hidden. Paused and reduced-motion scenes render on demand. Clean up observers, events, allocated geometry, and GSAP contexts.
