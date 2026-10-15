/* eslint-disable react-hooks/immutability -- R3F updates Three.js objects and a shared animation ref imperatively. */
import { useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { ExtrudeGeometry, Group, MathUtils, PointLight, Shape } from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import type { HeroMotionState } from '../../hooks/useHeroMotion';

interface SceneProps {
  small: boolean;
  active: boolean;
  animated: boolean;
  motion: RefObject<HeroMotionState>;
  onReady: () => void;
  onFailure: () => void;
}

function archGeometry(radius: number, width: number, depth: number) {
  const start = -Math.PI * 0.48;
  const end = Math.PI * 1.38;
  const shape = new Shape();
  shape.absarc(0, 0, radius, start, end, false);
  shape.lineTo(Math.cos(end) * (radius - width), Math.sin(end) * (radius - width));
  shape.absarc(0, 0, radius - width, end, start, true);
  shape.closePath();
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 56,
  });
  // Smooth the curved sides without softening the precision-cut face edges.
  return toCreasedNormals(geometry, Math.PI / 5);
}

function Architecture({ small, active, animated, motion, onReady, onFailure }: SceneProps) {
  const architecture = useRef<Group>(null);
  const nearLayer = useRef<Group>(null);
  const middleLayer = useRef<Group>(null);
  const farLayer = useRef<Group>(null);
  const reflectedLight = useRef<PointLight>(null);
  const clock = useRef(0);
  const ready = useRef(false);
  const { gl, invalidate } = useThree();
  const geometry = useMemo(
    () => ({
      arch: archGeometry(4.25, 0.52, 0.22),
      edge: archGeometry(3.74, 0.018, 0.018),
      inset: archGeometry(4.31, 0.07, 0.025),
    }),
    [],
  );
  useEffect(() => () => Object.values(geometry).forEach((item) => item.dispose()), [geometry]);
  useEffect(() => {
    const controller = motion.current;
    const update = () => {
      if (active) invalidate();
    };
    controller.invalidate = update;
    update();
    return () => {
      if (controller.invalidate === update) controller.invalidate = undefined;
    };
  }, [active, animated, invalidate, motion]);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [gl, onFailure]);

  useFrame(({ camera }, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    if (!architecture.current) return;
    if (animated) clock.current += Math.min(delta, 0.05);
    const progress = motion.current.progress;
    const advance = MathUtils.smootherstep(progress, 0, 1);
    const separation = MathUtils.smoothstep(progress, 0.18, 0.94);
    const pointer = animated ? motion.current.pointer : { x: 0, y: 0 };
    const smoothing = animated ? 1 - Math.exp(-3 * delta) : 1;
    // Offset bays share one vanishing space. The foreground bay opens as the camera advances.
    architecture.current.position.set(
      small ? 1.6 - advance * 0.15 : 3.3 - advance * 0.35,
      small ? -1.65 : -0.35 + advance * 0.2,
      -1.2,
    );
    architecture.current.rotation.x = MathUtils.lerp(
      architecture.current.rotation.x,
      -0.08 + advance * 0.09 + pointer.y * 0.018,
      smoothing,
    );
    architecture.current.rotation.y = MathUtils.lerp(
      architecture.current.rotation.y,
      -0.35 - advance * 0.18 + pointer.x * 0.035,
      smoothing,
    );
    architecture.current.rotation.z =
      -0.18 + advance * 0.12 + Math.sin(clock.current * 0.18) * 0.005;
    if (nearLayer.current) {
      nearLayer.current.position.set(1.1 + separation * 1.3, -0.5, 1.1 + separation * 1.4);
      nearLayer.current.rotation.set(0.04, -0.12 - separation * 0.23, -0.34);
    }
    if (middleLayer.current) {
      middleLayer.current.position.set(-0.65 - separation * 0.65, 0.65, -3.2 + advance * 0.6);
      middleLayer.current.rotation.set(0.02, 0.08 + separation * 0.12, 0.16);
    }
    if (farLayer.current) {
      farLayer.current.position.set(-1.55 + advance * 0.25, -0.2, -7.5);
      farLayer.current.rotation.z = -0.1 - advance * 0.06;
    }
    camera.position.z = 9.7 - advance * (small ? 1.0 : 3.2);
    camera.position.x = MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.12 + advance * 0.3,
      smoothing,
    );
    camera.position.y = MathUtils.lerp(
      camera.position.y,
      0.15 + pointer.y * -0.06 + advance * 0.16,
      smoothing,
    );
    if (reflectedLight.current) {
      reflectedLight.current.position.x = MathUtils.lerp(
        reflectedLight.current.position.x,
        3.8 + pointer.x * 0.5 - advance * 1.1,
        smoothing,
      );
      reflectedLight.current.intensity = 11 + separation * 5;
    }
  });

  return (
    <>
      <group ref={architecture} scale={small ? 0.78 : 1}>
        <group ref={farLayer} scale={[1.28, 1.38, 1]}>
          <mesh geometry={geometry.arch}>
            <meshStandardMaterial color="#29364c" metalness={0.75} roughness={0.46} />
          </mesh>
          <mesh geometry={geometry.edge} position={[0, 0, 0.25]}>
            <meshStandardMaterial color="#b18aa1" emissive="#a44869" emissiveIntensity={0.3} />
          </mesh>
        </group>
        <group ref={middleLayer} scale={[1.3, 1.35, 1]}>
          <mesh geometry={geometry.arch}>
            <meshPhysicalMaterial
              color="#424e64"
              metalness={0.86}
              roughness={0.32}
              clearcoat={0.12}
            />
          </mesh>
          <mesh geometry={geometry.inset} position={[0, 0, 0.25]}>
            <meshStandardMaterial
              color="#81506b"
              metalness={0.75}
              roughness={0.38}
              emissive="#a44869"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
        <group ref={nearLayer} scale={[1.32, 1.4, 1]}>
          <mesh geometry={geometry.arch}>
            <meshPhysicalMaterial
              color="#535f75"
              metalness={0.88}
              roughness={0.3}
              clearcoat={0.18}
            />
          </mesh>
          <mesh geometry={geometry.edge} position={[0, 0, 0.25]}>
            <meshStandardMaterial
              color="#819dff"
              metalness={0.55}
              roughness={0.4}
              emissive="#819dff"
              emissiveIntensity={0.48}
            />
          </mesh>
        </group>
      </group>
      <pointLight
        ref={reflectedLight}
        position={[3.8, -0.8, 3]}
        intensity={11}
        distance={19}
        color="#a44869"
      />
      <mesh position={[0, -4.05, -5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#111824" roughness={0.36} metalness={0.72} />
      </mesh>
      <mesh position={[8, 0, -9]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[34, 18]} />
        <meshStandardMaterial color="#111927" roughness={0.5} metalness={0.65} />
      </mesh>
      {[3.5, 6.7].map((x) => (
        <mesh key={x} position={[x, -4.03, -9]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.018, 28]} />
          <meshStandardMaterial color="#819dff" emissive="#819dff" emissiveIntensity={0.24} />
        </mesh>
      ))}
    </>
  );
}

export default function SpatialEnvironment(props: SceneProps) {
  return (
    <div className="environment-canvas">
      <Canvas
        camera={{ position: [0, 0.15, 9.7], fov: 42, near: 0.1, far: 45 }}
        dpr={[1, props.small ? 1.15 : 1.5]}
        frameloop={props.animated ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        fallback={null}
      >
        <fog attach="fog" args={['#090c12', 10, 31]} />
        <ambientLight intensity={0.32} />
        <directionalLight position={[-2, 6, 6]} intensity={2.3} color="#d2d9ec" />
        <pointLight position={[5, 1, 4]} intensity={15} distance={20} color="#819dff" />
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            position={[-2, 5, 4]}
            scale={[10, 2, 1]}
            intensity={2.5}
            rotation={[Math.PI / 3, 0, 0]}
          />
          <Lightformer
            form="rect"
            position={[7, 0, 1]}
            scale={[3, 10, 1]}
            intensity={3}
            color="#a9baff"
            rotation={[0, -Math.PI / 3, 0]}
          />
          <Lightformer
            form="rect"
            position={[-4, -2, 1]}
            scale={[7, 2, 1]}
            intensity={1.5}
            color="#b87692"
            rotation={[0, Math.PI / 4, 0]}
          />
        </Environment>
        <Architecture {...props} />
      </Canvas>
    </div>
  );
}
