'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getDotTexture } from './dotTexture';
import { usePrefersReducedMotion } from '../../hooks/useAnimations';

/**
 * Medallion rings — Bronze → Silver → Gold, the layers of a medallion data lake.
 * Data packets travel along each ring: many and scattered on bronze (raw data),
 * fewer and tidier on silver, a few clean, bright ones on gold (refined data).
 *
 * Every visual knob lives here. Tweak and reload.
 */
export const RINGS_CONFIG = {
  rings: [
    // radius in scene units (the photo spans about ±1.1); tilt = [x, y, z] in radians; spin = rad/s (sign = direction)
    { color: '#b7794a', radius: 1.42, tilt: [1.2, 0.45, 0.12], spin: 0.09, packets: 70, jitter: 0.1, packetSize: 0.075 },
    { color: '#9aa3b2', radius: 1.66, tilt: [1.32, -0.5, 0.28], spin: -0.06, packets: 38, jitter: 0.035, packetSize: 0.08 },
    { color: '#d1a03a', radius: 1.9, tilt: [1.08, 0.35, -0.38], spin: 0.045, packets: 16, jitter: 0, packetSize: 0.1 },
  ],
  ringThickness: 0.008, // tube radius of each ring
  offsetX: -0.45, // shifts the rings toward the text so they don't get cut at the screen edge
  ringOpacity: 0.6,
  packetOpacity: 0.95,
  flowSpeed: 0.22, // how fast packets travel along their ring (rad/s)
  wobble: 0.6, // how much raw (jittered) packets shimmer, 0 = still
  parallax: 0.22, // how far the whole piece leans toward the pointer (rad)
  parallaxEase: 0.05, // 0..1, lower = softer follow
  cameraZ: 6,
  fov: 40,
};

type RingSpec = (typeof RINGS_CONFIG.rings)[number];

function Ring({ spec, animate }: { spec: RingSpec; animate: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const pointsRef = useRef<THREE.Points>(null!);

  // Fixed per-packet randomness: phase along the ring and radial offset.
  const seeds = useMemo(
    () =>
      Array.from({ length: spec.packets }, (_, i) => ({
        phase: (i / spec.packets) * Math.PI * 2 + Math.random() * 0.35,
        offset: (Math.random() - 0.5) * 2 * spec.jitter,
        lift: (Math.random() - 0.5) * 2 * spec.jitter,
      })),
    [spec]
  );
  const positions = useMemo(() => new Float32Array(spec.packets * 3), [spec.packets]);

  const place = (t: number) => {
    const dir = Math.sign(spec.spin) || 1;
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      const a = s.phase + t * RINGS_CONFIG.flowSpeed * dir;
      const shimmer = spec.jitter ? Math.sin(t * 1.3 + i) * spec.jitter * 0.4 * RINGS_CONFIG.wobble : 0;
      const r = spec.radius + s.offset + shimmer;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.sin(a) * r;
      positions[i * 3 + 2] = s.lift;
    }
    const attr = pointsRef.current?.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
    if (attr) attr.needsUpdate = true;
  };

  useEffect(() => place(0), []); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((state, dt) => {
    if (!animate) return;
    group.current.rotation.z += dt * spec.spin;
    place(state.clock.elapsedTime);
  });

  return (
    <group rotation={spec.tilt as unknown as THREE.Euler}>
      <group ref={group}>
        <mesh>
          <torusGeometry args={[spec.radius, RINGS_CONFIG.ringThickness, 8, 220]} />
          <meshBasicMaterial color={spec.color} transparent opacity={RINGS_CONFIG.ringOpacity} />
        </mesh>
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={spec.packets} array={positions} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            size={spec.packetSize}
            color={spec.color}
            map={getDotTexture()}
            transparent
            opacity={RINGS_CONFIG.packetOpacity}
            depthWrite={false}
            sizeAttenuation
          />
        </points>
      </group>
    </group>
  );
}

function Rings({ animate }: { animate: boolean }) {
  const root = useRef<THREE.Group>(null!);
  const pointer = useRef({ x: 0, y: 0 });

  // The canvas sits behind the photo with pointer-events off, so listen on window.
  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [animate]);

  useFrame(() => {
    if (!animate) return;
    const k = RINGS_CONFIG.parallaxEase;
    root.current.rotation.y += (pointer.current.x * RINGS_CONFIG.parallax - root.current.rotation.y) * k;
    root.current.rotation.x += (pointer.current.y * RINGS_CONFIG.parallax - root.current.rotation.x) * k;
  });

  return (
    <group ref={root} position={[RINGS_CONFIG.offsetX, 0, 0]}>
      {RINGS_CONFIG.rings.map((spec, i) => (
        <Ring key={i} spec={spec} animate={animate} />
      ))}
    </group>
  );
}

export default function MedallionRings({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const animate = active && !reduced;

  return (
    <Canvas
      camera={{ position: [0, 0, RINGS_CONFIG.cameraZ], fov: RINGS_CONFIG.fov }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={animate ? 'always' : 'demand'}
      onCreated={() => setReady(true)}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 900ms ease', pointerEvents: 'none' }}
    >
      <Rings animate={animate} />
    </Canvas>
  );
}
