# Built in Layers — the architectural gallery

## Creative hierarchy

The opening is one continuous architectural world. Oversized editorial name typography and the real portrait occupy its foreground; six chamfered structural bays recede into a lit gallery. Featured Projects becomes the next chapter, with large application browser planes rather than ordinary screenshot rows. About, Experience, Education, Skills, Resume, Interests and Contact keep their existing professional content and quiet layouts.

## Composition and material

The first name sits high at the left, while the surname stretches across the lower foreground and passes in front of the portrait's lower body. The face remains natural, clear and unobstructed. The developer introduction and real actions occupy a separate protected reading plane. This deliberately differs from the previous compact name/portrait split.

A continuous floor, side walls, ceiling and six beveled portal frames create a large off-axis perspective. The nearest architecture extends beyond the viewport. Shared extruded geometry, rough metallic surfaces, locally generated light reflections and small recessed light strips create depth without additional props, particles, external HDR files or postprocessing. Burgundy and blue remain restrained reflections rather than complete luminous outlines. The static SVG fallback follows the same architectural direction.

## Scroll score

Native document scrolling controls one GSAP timeline with `scrub: 0.65`. The desktop stage has a 58svh sticky interval; it introduces no separate empty scene or scroll interception. At a 1440×1000 viewport that gives approximately 580px of controlled travel.

- **0–15%:** the camera begins a forward dolly. The reading plane remains clear.
- **15–48%:** the nearest bay moves outward and turns; the middle bay shifts in the opposite direction. The camera changes its look target, exposing different structural depth planes. The portrait moves right and recedes; the first name moves up/left, and the surname moves left with a smaller upward shift.
- **48–100%:** the camera completes 9.2 world units of forward travel, the gallery opens, and “Into the work” appears inside the space. The existing foreground leaves naturally as the sticky interval ends. Projects overlaps the final 8svh through the same dark floor and light seam.
- **Project arrival:** each real browser preview approaches from a different side, with depth, scale, and X/Y/Z rotation resolving to a flat readable image. Each has its own scrubbed timeline; descriptions, technology labels and Live App buttons stay outside the moving layer.

Pointer input only affects the background: camera offsets up to approximately 0.2 units horizontally/0.11 vertically, a tiny architectural angle, and a reflected light shift. Exponential damping uses a 3.2/second response. It never moves the portrait, text or controls. Ambient drift is subtle and pausable. Intentional scrolling still renders on demand while ambient motion is paused.

## Project presentation

Each project has a large typographic title, category and live status, a broad colored architectural stage, an oversized index and a layered browser backing. Real 1200×833 screenshots retain their full aspect ratio. Browser chrome identifies the actual hostname. Instant Paste uses a cool blue stage; Spendime uses a restrained burgundy stage. These are CSS surfaces, not additional WebGL scenes or invented interfaces.

Body copy, confirmed technology tags and prominent Live App actions follow each visual. Instant Paste keeps its confirmed GitHub link. Spendime's public sign-in preview is labeled honestly, and no unconfirmed stack/repository is rendered. Direct project anchors and keyboard focus immediately flatten browser transforms.

## Typography and responsive behavior

Space Grotesk is the display voice, Inter carries reading text, and JetBrains Mono supplies metadata. The established dark palette remains unchanged. Descriptions stay around 16px and project captions at least 13px. Reading content is protected by a directional dark veil; the portrait's face has no tint, filter distortion or overlay.

At 900px and below, the Hero returns to ordinary flow: name, centered portrait, developer role, actions, then introduction. Actions are placed above the long introduction visually on mobile to stay near the first fold; the document reading order remains logical. No mobile sticky runway is introduced. The portrait is smaller and camera travel is limited to five units. Project browser planes have gentler perspective and a full-width mobile stage; descriptions and controls stack naturally.

Reduced motion removes the sticky interval, scroll score, pointer reaction, ambient drift and browser entrances. The same editorial layouts and all essential information remain. Unsupported WebGL or context loss uses the local SVG background. One lazy canvas caps DPR at 1.5 desktop / 1.15 small screens, shares geometry, and stops continuous rendering while paused, offscreen or hidden. All listeners, observers, GSAP contexts and allocated geometry are cleaned up.
