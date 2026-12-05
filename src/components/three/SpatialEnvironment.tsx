/* eslint-disable react-hooks/immutability -- Three.js frame updates share an imperative animation ref with GSAP. */
import { useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { ExtrudeGeometry, Group, MathUtils, Path, PointLight, Shape, Vector3 } from 'three';
import type { HeroMotionState } from '../../hooks/useHeroMotion';

interface SceneProps {
  small: boolean;
  active: boolean;
  animated: boolean;
  motion: RefObject<HeroMotionState>;
  onReady: () => void;
  onFailure: () => void;
}

// A chamfered portal cut out of a continuous architectural wall, rather than a floating prop.
function portalGeometry(thickness: number, depth: number) {
  const shape = new Shape();
  shape.moveTo(-6, -4.5);
  shape.lineTo(6, -4.5);
  shape.lineTo(6, 3.5);
  shape.lineTo(4.2, 5.1);
  shape.lineTo(-4.2, 5.1);
  shape.lineTo(-6, 3.5);
  shape.closePath();
  const hole = new Path();
  hole.moveTo(-6 + thickness, -4.5 + thickness);
  hole.lineTo(-6 + thickness, 3.5 - thickness * 0.45);
  hole.lineTo(-4.2 + thickness * 0.4, 5.1 - thickness);
  hole.lineTo(4.2 - thickness * 0.4, 5.1 - thickness);
  hole.lineTo(6 - thickness, 3.5 - thickness * 0.45);
  hole.lineTo(6 - thickness, -4.5 + thickness);
  hole.closePath();
  shape.holes.push(hole);
  return new ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
}

function Gallery({ small, active, animated, motion, onReady, onFailure }: SceneProps) {
  const architecture = useRef<Group>(null);
  const foreground = useRef<Group>(null);
  const middle = useRef<Group>(null);
  const light = useRef<PointLight>(null);
  const ready = useRef(false);
  const time = useRef(0);
  const target = useMemo(() => new Vector3(), []);
  const { gl, invalidate } = useThree();
  const geometry = useMemo(
    () => ({
      portal: portalGeometry(0.58, 0.72),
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
    if (animated) time.current += Math.min(delta, 0.05);
    const progress = motion.current.progress;
    const travel = MathUtils.smootherstep(progress, 0, 1);
    const opening = MathUtils.smoothstep(progress, 0.15, 0.9);
    const pointer = animated ? motion.current.pointer : { x: 0, y: 0 };
    const damping = animated ? 1 - Math.exp(-3.2 * delta) : 1;
    // The dolly passes the first portal; the second bay shifts toward the incoming project plane.
    camera.position.set(
      MathUtils.lerp(camera.position.x, 0.5 + travel * 1.2 + pointer.x * 0.2, damping),
      MathUtils.lerp(camera.position.y, 0.85 - travel * 0.4 - pointer.y * 0.11, damping),
      (small ? 14.5 : 11.8) - travel * (small ? 5 : 9.2),
    );
    target.set(2.5 - travel * 2 + pointer.x * 0.12, 0.6 - travel * 0.3, -15);
    camera.lookAt(target);
    architecture.current.position.set(small ? 0.5 : 2.6, small ? -1 : 0, 0);
    architecture.current.rotation.z = -0.085 + travel * 0.065;
    architecture.current.rotation.y = MathUtils.lerp(
      architecture.current.rotation.y,
      -0.12 + pointer.x * 0.018 + Math.sin(time.current * 0.16) * 0.003,
      damping,
    );
    if (foreground.current) {
      foreground.current.position.set(opening * 2.7, opening * 0.55, 2 + opening * 1.2);
      foreground.current.rotation.y = -opening * 0.22;
    }
    if (middle.current) {
      middle.current.position.set(-opening * 1.15, -opening * 0.15, -3.6);
      middle.current.rotation.y = opening * 0.12;
    }
    if (light.current) {
      light.current.position.x = MathUtils.lerp(
        light.current.position.x,
        -3 + pointer.x * 0.8 + travel * 6,
        damping,
      );
      light.current.intensity = 25 + opening * 25;
    }
    // Read-only diagnostics let browser tests verify actual camera travel, not just CSS progress.
    gl.domElement.dataset.cameraZ = camera.position.z.toFixed(3);
    gl.domElement.dataset.cameraX = camera.position.x.toFixed(3);
    gl.domElement.dataset.portalOpening = opening.toFixed(3);
  });

  const portal = (index: number) => (
    <>
      <mesh geometry={geometry.portal}>
        <meshStandardMaterial
          color={index % 2 ? '#3c465c' : '#535d73'}
          metalness={0.88}
          roughness={0.34}
        />
      </mesh>
      <mesh position={index % 2 ? [5.38, -0.2, 0.77] : [0, 4.48, 0.77]}>
        <planeGeometry args={index % 2 ? [0.025, 6.7] : [8.1, 0.025]} />
        <meshStandardMaterial
          color={index % 2 ? '#a44869' : '#819dff'}
          emissive={index % 2 ? '#a44869' : '#819dff'}
          emissiveIntensity={0.35}
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>
    </>
  );
  return (
    <>
      <group ref={architecture}>
        <group ref={foreground} position={[0, 0, 2]}>
          {portal(0)}
        </group>
        <group ref={middle} position={[0, 0, -3.6]} scale={[0.97, 0.97, 1]}>
          {portal(1)}
        </group>
        {[-9.2, -14.8, -20.4, -26].map((z, index) => (
          <group key={z} position={[index * -0.38, index * 0.08, z]} scale={[0.95, 0.95, 1]}>
            {portal(index + 2)}
          </group>
        ))}
        <mesh position={[0, -4.5, -15]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 70]} />
          <meshStandardMaterial color="#121925" metalness={0.72} roughness={0.29} />
        </mesh>
        <mesh position={[6.4, 1, -15]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[62, 14]} />
          <meshStandardMaterial color="#1e2736" metalness={0.82} roughness={0.4} />
        </mesh>
        <mesh position={[-6.4, 1, -15]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[62, 14]} />
          <meshStandardMaterial color="#182031" metalness={0.7} roughness={0.45} />
        </mesh>
        {[-5.6, -3.1, 3.1, 5.6].map((x, i) => (
          <mesh key={x} position={[x, -4.48, -15]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[i === 1 || i === 2 ? 0.015 : 0.055, 62]} />
            <meshBasicMaterial color={i % 2 ? '#819dff' : '#a44869'} transparent opacity={0.45} />
          </mesh>
        ))}
        <mesh position={[0, 5.35, -15]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13, 62]} />
          <meshStandardMaterial color="#101621" metalness={0.65} roughness={0.5} />
        </mesh>
      </group>
      <pointLight
        ref={light}
        position={[-3, 2.8, 5]}
        intensity={25}
        distance={28}
        color="#b66186"
      />
    </>
  );
}

export default function SpatialEnvironment(props: SceneProps) {
  return (
    <div className="environment-canvas">
      <Canvas
        camera={{ position: [0.5, 0.85, 11.8], fov: 49, near: 0.1, far: 75 }}
        dpr={[1, props.small ? 1.15 : 1.5]}
        frameloop={props.animated ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        fallback={null}
      >
        <fog attach="fog" args={['#090c12', 12, 49]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[-3, 8, 7]} intensity={2.8} color="#c6d4fa" />
        <pointLight position={[6, 4, -4]} intensity={70} distance={30} color="#819dff" />
        <pointLight position={[0, 3, -17]} intensity={85} distance={24} color="#c193ad" />
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            position={[0, 6, 3]}
            scale={[14, 3, 1]}
            intensity={3}
            rotation={[Math.PI / 3, 0, 0]}
          />
          <Lightformer
            form="rect"
            position={[7, 1, -5]}
            scale={[3, 14, 1]}
            intensity={4}
            color="#a1b6ff"
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            position={[-7, 2, 0]}
            scale={[2, 12, 1]}
            intensity={2.5}
            color="#b96b8d"
            rotation={[0, Math.PI / 2, 0]}
          />
        </Environment>
        <Gallery {...props} />
      </Canvas>
    </div>
  );
}
