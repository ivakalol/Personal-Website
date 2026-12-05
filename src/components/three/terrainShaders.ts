// GLSL for the contour terrain. The surface and every contour line come from one height function,
// so the lines are always analytically exact, anti-aliased with screen-space derivatives, and cost
// no CPU-side geometry updates when the landscape drifts or flattens.

const noise = /* glsl */ `
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

uniform float uTime;
uniform vec2 uMarkerA;
uniform vec2 uMarkerB;
uniform float uRelief;
uniform float uAmplitude;

// Normalised elevation, roughly 0–1: rolling fbm terrain with two summits marking the projects.
float elevation(vec2 p) {
  vec2 drift = vec2(uTime * 0.012, uTime * -0.008);
  vec2 q = p * 0.085 + drift;
  float h = 0.0;
  float a = 0.55;
  for (int i = 0; i < 4; i++) {
    h += a * snoise(q);
    q = q * 2.03 + vec2(1.7, -3.1);
    a *= 0.48;
  }
  h = 0.42 + 0.5 * h;
  // A calmer basin directly behind the portrait keeps the face readable.
  h -= 0.22 * exp(-dot(p - vec2(0.0, 3.0), p - vec2(0.0, 3.0)) / 16.0);
  h += 0.5 * exp(-dot(p - uMarkerA, p - uMarkerA) / 7.0);
  h += 0.46 * exp(-dot(p - uMarkerB, p - uMarkerB) / 8.0);
  return clamp(h, 0.0, 1.15);
}
`;

export const terrainVertex = /* glsl */ `
${noise}
varying vec3 vWorld;
varying float vDepth;

void main() {
  vec2 ground = vec2(position.x, -position.y);
  float h = elevation(ground);
  vec3 world = vec3(ground.x, h * uAmplitude * uRelief, ground.y);
  vWorld = world;
  vec4 view = viewMatrix * vec4(world, 1.0);
  vDepth = -view.z;
  gl_Position = projectionMatrix * view;
}
`;

// The fragment shader re-evaluates the height at every pixel. The mesh only supplies the shape;
// contour lines and shading come from the exact height, so lines stay smooth curves up close
// instead of following the mesh's straight triangle edges.
export const terrainFragment = /* glsl */ `
${noise}
uniform vec2 uLight;
uniform float uPrint;
uniform float uScan;
uniform float uSweep;
uniform float uSweepStrength;
uniform float uMarkers;
uniform float uMarkerDots;
uniform float uCalm;
uniform vec2 uFade;
uniform float uLevels;
uniform vec3 uBase;
uniform vec3 uLine;
uniform vec3 uHigh;
uniform vec3 uBlue;
uniform vec3 uBurgundy;
varying vec3 vWorld;
varying float vDepth;

// Anti-aliased iso-line for value v at integer crossings; width in pixels.
float isoline(float v, float width) {
  float d = abs(fract(v - 0.5) - 0.5);
  float w = max(fwidth(v), 1e-4);
  return 1.0 - smoothstep(w * width * 0.5, w * (width * 0.5 + 1.0), d);
}

void main() {
  float elevationExact = elevation(vWorld.xz);
  vec3 surfacePoint = vec3(vWorld.x, elevationExact * uAmplitude * uRelief, vWorld.z);
  vec3 normal = normalize(cross(dFdx(surfacePoint), dFdy(surfacePoint)));
  if (normal.y < 0.0) normal = -normal;
  vec3 light = normalize(vec3(uLight.x, 0.62, uLight.y));
  float facing = clamp(dot(normal, light), 0.0, 1.0);
  float rake = pow(facing, 2.2);

  float minor = isoline(elevationExact * uLevels, 1.05);
  float major = isoline(elevationExact * uLevels / 5.0, 1.7);

  // Additive build: layers above the print plane are only ghosted toolpaths.
  float built = 1.0 - smoothstep(uPrint - 0.006, uPrint + 0.006, elevationExact);
  float printLayer = exp(-pow((elevationExact - uPrint) / 0.01, 2.0)) * step(uPrint, 1.1);
  float scanLayer = exp(-pow((elevationExact - uScan) / 0.009, 2.0));

  vec3 surface = uBase * (0.45 + 1.15 * facing);
  vec3 lineColor = mix(uLine, uHigh, smoothstep(0.35, 1.0, elevationExact));
  lineColor = mix(lineColor, uBlue, rake * 0.55);
  float lineAlpha = (minor * 0.5 + major * 0.55) * (0.36 + 0.95 * rake + 0.25 * facing);
  lineAlpha *= mix(0.14, 1.0, built);
  // Plan view: slightly quieter lines so the page content above it stays the focus.
  lineAlpha *= 1.0 - 0.28 * uCalm;

  vec3 color = surface + lineColor * lineAlpha;
  color += uBurgundy * (printLayer * 1.6 + scanLayer * 0.9) * max(minor, 0.25);

  // Plan-view toolpath sweep across the map during the hand-off to the projects.
  float sweep = exp(-pow((vWorld.x - uSweep) / 0.06, 2.0));
  float wake = smoothstep(uSweep, uSweep - 6.0, vWorld.x) * step(vWorld.x, uSweep);
  color += uBurgundy * sweep * uSweepStrength * 1.3;
  color += uLine * minor * wake * uSweepStrength * 0.35;

  // Survey markers: concentric rings on the two summits.
  float dA = length(vWorld.xz - uMarkerA);
  float dB = length(vWorld.xz - uMarkerB);
  float ringA = isoline(dA * 1.4, 1.2) * smoothstep(3.2, 0.6, dA);
  float ringB = isoline(dB * 1.4, 1.2) * smoothstep(3.2, 0.6, dB);
  float dotA = 1.0 - smoothstep(0.14, 0.22, dA);
  float dotB = 1.0 - smoothstep(0.14, 0.22, dB);
  color += uBlue * (ringA * 0.75 * uMarkers + dotA * 1.4 * uMarkerDots);
  color += uBurgundy * (ringB * 0.8 * uMarkers + dotB * 1.5 * uMarkerDots);

  // Atmosphere: the landscape dissolves into the page background with distance and at its edges.
  float distanceFade = 1.0 - smoothstep(uFade.x, uFade.y, vDepth);
  float edge = smoothstep(19.0, 13.0, max(abs(vWorld.x), abs(vWorld.z + 3.0)));
  gl_FragColor = vec4(color, distanceFade * edge);
}
`;
