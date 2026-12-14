'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const GREEN = '#3fb950';
const GREEN_DARK = '#1f6f33';
const BLUE = '#2f81f7';
const MUTED = '#8b949e';

function useReducedMotion() {
  const [reduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  return reduced;
}

function makeCurve(points: number[][], tension = 0.5) {
  return new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    'catmullrom',
    tension,
  );
}

function Branch({
  curve,
  color,
  count,
  radius = 0.05,
}: {
  curve: THREE.CatmullRomCurve3;
  color: string;
  count: number;
  radius?: number;
}) {
  const nodes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        return { t, point: curve.getPointAt(t) };
      }),
    [curve, count],
  );

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 160, radius, 10, false]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          roughness={0.35}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      {nodes.map(({ t, point }, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[i === nodes.length - 1 ? 0.2 : 0.13, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={i === nodes.length - 1 ? 1.4 : 0.9}
            roughness={0.2}
            metalness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function Traveller({
  curve,
  color,
  speed,
  offset,
}: {
  curve: THREE.CatmullRomCurve3;
  color: string;
  speed: number;
  offset: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * speed + offset) % 1;
    const p = curve.getPointAt(t);
    if (ref.current) ref.current.position.copy(p);
    if (light.current) light.current.position.copy(p);
  });

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>
      <pointLight ref={light} color={color} intensity={8} distance={3.5} />
    </group>
  );
}

function Stars() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      const r = 9 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        color={MUTED}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function Grid() {
  return (
    <gridHelper
      args={[40, 40, '#1b2430', '#141b24']}
      position={[0, -3.4, 0]}
    />
  );
}

function CommitGraph() {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const reduced = useReducedMotion();

  const mainBranch = useMemo(
    () =>
      makeCurve([
        [-6.5, -1.4, 0.5],
        [-3.6, 0.4, 0.9],
        [-0.8, -0.5, 0.2],
        [1.8, 0.9, -0.4],
        [4.2, 0.1, 0.4],
        [6.4, 1.1, 0],
      ]),
    [],
  );

  const sideBranch = useMemo(
    () =>
      makeCurve([
        [-0.8, -0.5, 0.2],
        [0.4, -2.1, 0.9],
        [2.4, -2.3, 0.4],
        [4.2, 0.1, 0.4],
      ]),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const spin = reduced ? 0 : delta * 0.11;
    group.current.rotation.y += spin;
    group.current.rotation.x +=
      (pointer.y * 0.12 - group.current.rotation.x) * 0.04;
    group.current.position.y = -2.55 + (reduced ? 0 : Math.sin(t * 0.45) * 0.12);
  });

  return (
    <group ref={group} scale={0.66}>
      <Branch curve={mainBranch} color={GREEN} count={7} />
      <Branch curve={sideBranch} color={BLUE} count={4} radius={0.035} />
      {!reduced && (
        <>
          <Traveller curve={mainBranch} color={GREEN} speed={0.09} offset={0} />
          <Traveller
            curve={sideBranch}
            color={BLUE}
            speed={0.07}
            offset={0.45}
          />
        </>
      )}
      <Stars />
      <Grid />
    </group>
  );
}

export default function SceneInner() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.5, 9.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <fog attach="fog" args={['#0d1117', 12, 26]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 8]} intensity={1.1} />
      <pointLight position={[-6, -2, 4]} color={GREEN_DARK} intensity={20} />
      <CommitGraph />
    </Canvas>
  );
}
