/* eslint-disable react-hooks/immutability -- The frame loop mutates Three.js uniforms and a shared motion ref by design. */
import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { MathUtils, PlaneGeometry, ShaderMaterial, Vector2, Vector3 } from 'three';
import type { PerspectiveCamera } from 'three';
import type { HeroMotionState } from '../../hooks/useHeroMotion';
import { terrainFragment, terrainVertex } from './terrainShaders';

export interface SceneProps {
  small: boolean;
  active: boolean;
  animated: boolean;
  motion: RefObject<HeroMotionState>;
  onReady: () => void;
  onFailure: () => void;
}

// Colours are written as raw sRGB triplets: this ShaderMaterial outputs without colour conversion.
const rgb = (hex: string) =>
  new Vector3(
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  );

const MARKER_A = new Vector2(-6.2, -1.6);
const MARKER_B = new Vector2(6.0, -3.6);
const AMPLITUDE = 2.7;
const PRINT_SECONDS = 2.6;

// Camera keyframes: a low view across the ridges → rising → nearly plan view over the map.
const CAMERA = {
  wide: [new Vector3(0, 3.3, 11), new Vector3(0, 8.6, 9.2), new Vector3(0, 16.5, 2.6)],
  wideTarget: [new Vector3(0, 0.55, -4), new Vector3(0, 0, -3), new Vector3(0, 0, -1.2)],
  small: [new Vector3(0, 4.6, 14.5), new Vector3(0, 11, 11), new Vector3(0, 21, 3)],
  smallTarget: [new Vector3(0, 0, -4.5), new Vector3(0, 0, -3.4), new Vector3(0, 0, -2.4)],
};

function bezier(points: Vector3[], t: number, out: Vector3) {
  const [a, b, c] = points;
  const u = 1 - t;
  return out.set(
    u * u * a.x + 2 * u * t * b.x + t * t * c.x,
    u * u * a.y + 2 * u * t * b.y + t * t * c.y,
    u * u * a.z + 2 * u * t * b.z + t * t * c.z,
  );
}

function Terrain({ small, active, animated, motion, onReady, onFailure }: SceneProps) {
  const { gl, invalidate } = useThree();
  const ready = useRef(false);
  const clock = useRef({ time: 0, print: 0, pointer: new Vector2(), light: 0 });
  const scratch = useMemo(() => ({ position: new Vector3(), target: new Vector3() }), []);
  const geometry = useMemo(
    () => new PlaneGeometry(42, 42, small ? 160 : 360, small ? 160 : 360),
    [small],
  );
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: terrainVertex,
        fragmentShader: terrainFragment,
        transparent: true,
        depthWrite: true,
        uniforms: {
          uTime: { value: 0 },
          uRelief: { value: 1 },
          uAmplitude: { value: AMPLITUDE },
          uLevels: { value: 26 },
          uLight: { value: new Vector2(-0.7, -0.7) },
          uPrint: { value: 1.2 },
          uScan: { value: 0.62 },
          uSweep: { value: -40 },
          uSweepStrength: { value: 0 },
          uMarkers: { value: 0.35 },
          uMarkerDots: { value: 0 },
          uCalm: { value: 0 },
          uMarkerA: { value: MARKER_A },
          uMarkerB: { value: MARKER_B },
          uFade: { value: new Vector2(13, 30) },
          uBase: { value: rgb('#0e131d') },
          uLine: { value: rgb('#56637c') },
          uHigh: { value: rgb('#c9d1e0') },
          uBlue: { value: rgb('#819dff') },
          uBurgundy: { value: rgb('#c4527c') },
        },
      }),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  // Scroll updates request a frame when the loop is rendering on demand.
  useEffect(() => {
    const controller = motion.current;
    const request = () => {
      if (active) invalidate();
    };
    controller.invalidate = request;
    request();
    return () => {
      if (controller.invalidate === request) controller.invalidate = undefined;
    };
  }, [active, invalidate, motion]);

  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [gl, onFailure]);

  useFrame((state, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    const camera = state.camera as PerspectiveCamera;
    const uniforms = material.uniforms;
    const step = Math.min(delta, 1 / 20);
    const c = clock.current;
    if (animated) {
      c.time += step;
      c.print = Math.min(1, c.print + step / PRINT_SECONDS);
    } else {
      c.print = 1;
    }

    const progress = MathUtils.clamp(motion.current.progress, 0, 1);
    const t = MathUtils.smootherstep(progress, 0, 1);
    const damping = animated ? 1 - Math.exp(-3 * step) : 1;
    const pointerTarget = animated ? motion.current.pointer : { x: 0, y: 0 };
    c.pointer.x = MathUtils.lerp(c.pointer.x, pointerTarget.x, damping);
    c.pointer.y = MathUtils.lerp(c.pointer.y, pointerTarget.y, damping);

    // Camera: one continuous curved move driven only by scroll; pointer adds a whisper of parallax.
    bezier(small ? CAMERA.small : CAMERA.wide, t, scratch.position);
    bezier(small ? CAMERA.smallTarget : CAMERA.wideTarget, t, scratch.target);
    const sway = animated ? Math.sin(c.time * 0.11) * 0.06 : 0;
    camera.position.set(
      scratch.position.x + c.pointer.x * 0.32 + sway,
      scratch.position.y - c.pointer.y * 0.14,
      scratch.position.z,
    );
    camera.lookAt(scratch.target.x + c.pointer.x * 0.12, scratch.target.y, scratch.target.z);

    // Terrain: the relief flattens into a plan as the camera rises.
    const relief = 1 - 0.8 * MathUtils.smoothstep(t, 0.28, 0.95);
    uniforms.uTime.value = c.time;
    uniforms.uRelief.value = relief;
    uniforms.uCalm.value = MathUtils.smoothstep(t, 0.35, 0.9);
    const fade = uniforms.uFade.value as Vector2;
    fade.set(MathUtils.lerp(13, 24, t), MathUtils.lerp(30, 44, t));

    // Raking light: turns with scroll and, subtly, with the pointer.
    const angle = -2.25 + t * 1.15 + c.pointer.x * 0.75;
    (uniforms.uLight.value as Vector2).set(Math.cos(angle), Math.sin(angle) - c.pointer.y * 0.25);

    // Print plane (opening build) and the idle scan layer.
    const build = 1 - Math.pow(1 - c.print, 3);
    uniforms.uPrint.value = MathUtils.lerp(-0.05, 1.2, build);
    uniforms.uScan.value =
      c.print < 1
        ? -1
        : animated
          ? 0.18 + 0.72 * (0.5 + 0.5 * Math.sin(c.time * 0.16 - 1.3))
          : 0.62;

    // Hand-off: a toolpath sweep across the plan view and the project markers coming forward.
    uniforms.uSweep.value = MathUtils.lerp(-17, 17, MathUtils.smoothstep(t, 0.42, 1));
    uniforms.uSweepStrength.value = MathUtils.smoothstep(t, 0.38, 0.56);
    const markers = MathUtils.lerp(0.35, 1, MathUtils.smoothstep(t, 0.3, 0.75));
    uniforms.uMarkers.value = markers;
    uniforms.uMarkerDots.value = MathUtils.smoothstep(t, 0.4, 0.75);

    // Read-only diagnostics so browser tests can verify real scene changes.
    const data = gl.domElement.dataset;
    data.cameraY = camera.position.y.toFixed(3);
    data.cameraZ = camera.position.z.toFixed(3);
    data.relief = relief.toFixed(3);
    data.light = angle.toFixed(3);
    data.print = c.print.toFixed(3);
    data.markers = markers.toFixed(3);
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}

export default function ContourScene(props: SceneProps) {
  const { small, active, animated } = props;
  const ceiling = small ? 1.35 : 1.75;
  // Drei's monitor lowers the pixel ratio on devices that cannot hold a smooth frame rate.
  const [dpr, setDpr] = useState(ceiling);
  return (
    <Canvas
      className="environment-canvas"
      dpr={[1, Math.min(dpr, ceiling)]}
      frameloop={!active ? 'never' : animated ? 'always' : 'demand'}
      camera={{ fov: small ? 50 : 36, near: 0.1, far: 90, position: [0, 3.3, 11] }}
      gl={{ antialias: !small, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(ceiling)} />
      <Terrain {...props} />
    </Canvas>
  );
}
