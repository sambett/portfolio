'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getDotTexture } from './dotTexture';
import { usePrefersReducedMotion } from '../../hooks/useAnimations';

/**
 * Stack morph — one cloud of particles that keeps reshaping into the stages of
 * the work: a database (store), three lakehouse layers in bronze / silver / gold
 * (refine), and a Kubernetes cluster of nodes (run).
 *
 * Every visual knob lives here. Tweak and reload.
 */
export const MORPH_CONFIG = {
  count: 1500, // particles; every shape uses the same ones
  hold: 2.6, // seconds each shape stays
  morph: 1.4, // seconds a transition takes
  pointSize: 0.07,
  opacity: 1,
  indigo: '#6366f1',
  layers: ['#b7794a', '#9aa3b2', '#d1a03a'], // bronze, silver, gold
  drift: 0.025, // tiny idle wobble, 0 = perfectly still shapes
  spin: 0.18, // rad/s
  camera: [0, 1.5, 4.3] as [number, number, number],
  fov: 40,
};

type Shape = { pos: Float32Array; col: Float32Array };

function buildShapes(n: number): Shape[] {
  const indigo = new THREE.Color(MORPH_CONFIG.indigo);
  const layerCols = MORPH_CONFIG.layers.map((c) => new THREE.Color(c));
  const rand = (() => {
    let s = 42;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  const make = (fill: (i: number, p: THREE.Vector3, c: THREE.Color) => void): Shape => {
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const p = new THREE.Vector3();
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      fill(i, p, c);
      pos.set([p.x, p.y, p.z], i * 3);
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { pos, col };
  };

  // 1) Database: three disc rims + the cylinder wall between them
  const db = make((i, p, c) => {
    const a = rand() * Math.PI * 2;
    if (i % 5 < 3) {
      const level = (i % 5) - 1; // -1, 0, 1
      p.set(Math.cos(a) * 1.1, level * 0.75, Math.sin(a) * 1.1);
    } else {
      p.set(Math.cos(a) * 1.1, (rand() - 0.5) * 1.5, Math.sin(a) * 1.1);
    }
    c.copy(indigo);
  });

  // 2) Lakehouse: three stacked grids, bronze → silver → gold from bottom to top
  const per = Math.ceil(n / 3);
  const side = Math.ceil(Math.sqrt(per));
  const lake = make((i, p, c) => {
    const layer = Math.min(2, Math.floor(i / per));
    const k = i - layer * per;
    const gx = (k % side) / (side - 1) - 0.5;
    const gz = Math.floor(k / side) / (side - 1) - 0.5;
    p.set(gx * 2.2, (layer - 1) * 0.8, gz * 2.2);
    c.copy(layerCols[layer]);
  });

  // 3) Cluster: 3×3 nodes, each a small cube drawn by its edges
  const cluster = make((i, p, c) => {
    const node = i % 9;
    const cx = ((node % 3) - 1) * 0.95;
    const cz = (Math.floor(node / 3) - 1) * 0.95;
    const h = 0.28;
    const edge = Math.floor(rand() * 12);
    const t = rand() * 2 - 1;
    const s1 = edge & 1 ? 1 : -1;
    const s2 = edge & 2 ? 1 : -1;
    const axis = Math.floor(edge / 4);
    const v = [0, 0, 0];
    v[axis] = t;
    v[(axis + 1) % 3] = s1;
    v[(axis + 2) % 3] = s2;
    p.set(cx + v[0] * h, v[1] * h, cz + v[2] * h);
    c.copy(indigo);
  });

  return [db, lake, cluster];
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Cloud({ animate, onStage }: { animate: boolean; onStage: (i: number) => void }) {
  const C = MORPH_CONFIG;
  const shapes = useMemo(() => buildShapes(C.count), [C.count]);
  const pointsRef = useRef<THREE.Points>(null!);
  const group = useRef<THREE.Group>(null!);
  const positions = useMemo(() => shapes[0].pos.slice(), [shapes]);
  const colors = useMemo(() => shapes[0].col.slice(), [shapes]);
  const lastStage = useRef(0);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => { invalidate(); }, [invalidate]);

  useFrame((state, dt) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    const cycle = C.hold + C.morph;
    const idx = Math.floor(t / cycle) % shapes.length;
    const local = t % cycle;
    const next = (idx + 1) % shapes.length;
    const m = local < C.hold ? 0 : easeInOut((local - C.hold) / C.morph);
    const stage = m > 0.5 ? next : idx;
    if (stage !== lastStage.current) {
      lastStage.current = stage;
      onStage(stage);
    }
    const a = shapes[idx];
    const b = shapes[next];
    for (let i = 0; i < positions.length; i++) {
      const wobble = C.drift ? Math.sin(t * 1.5 + i * 0.37) * C.drift : 0;
      positions[i] = a.pos[i] + (b.pos[i] - a.pos[i]) * m + wobble;
      colors[i] = a.col[i] + (b.col[i] - a.col[i]) * m;
    }
    const geo = pointsRef.current.geometry;
    (geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (geo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    group.current.rotation.y += dt * C.spin;
  });

  return (
    <group ref={group}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={C.count} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={C.count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={C.pointSize}
          vertexColors
          map={getDotTexture()}
          transparent
          opacity={C.opacity}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function StackMorph({ active, onStage }: { active: boolean; onStage: (i: number) => void }) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const animate = active && !reduced;

  return (
    <Canvas
      camera={{ position: MORPH_CONFIG.camera, fov: MORPH_CONFIG.fov }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={animate ? 'always' : 'demand'}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0, 0);
        setReady(true);
      }}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 900ms ease', pointerEvents: 'none' }}
    >
      <Cloud animate={animate} onStage={onStage} />
    </Canvas>
  );
}
