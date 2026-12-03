'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getDotTexture } from './dotTexture';
import { usePrefersReducedMotion } from '../../hooks/useAnimations';

/**
 * Project constellation — every project is a point in a little "embedding space",
 * clustered by category and linked to its nearest neighbours, like vectors in a
 * semantic-search index. Picking a filter lights up that cluster.
 *
 * Every visual knob lives here. Tweak and reload.
 */
export const CONSTELLATION_CONFIG = {
  clusterRadius: 2.6, // how far category clusters sit from the centre
  clusterSpread: 0.7, // how loosely projects scatter inside their cluster
  stretchX: 3.1, // widens the layout so clusters frame the section title
  neighbours: 2, // links drawn from each project to its nearest projects
  pointColor: '#a5b4fc', // indigo-300, readable on the dark section
  highlightColor: '#ffffff',
  pointSize: 0.17,
  linkColor: '#818cf8',
  linkOpacity: 0.4,
  dimOpacity: 0.2, // opacity of projects outside the selected filter
  dust: 260, // faint background points for depth, 0 to disable
  dustOpacity: 0.22,
  spin: 0.05, // slow turn of the whole space (rad/s)
  parallax: 0.2,
  parallaxEase: 0.05,
  ease: 0.08, // how quickly highlight changes settle (0..1)
  cameraZ: 6.5,
  fov: 45,
};

export interface ConstellationProject {
  id: string;
  category: string;
}

// Small deterministic hash so a project always lands in the same spot.
function hash(str: string, salt: number) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000; // 0..1
}

function Space({
  projects,
  selectedCategory,
  animate,
}: {
  projects: ConstellationProject[];
  selectedCategory: string;
  animate: boolean;
}) {
  const C = CONSTELLATION_CONFIG;
  const root = useRef<THREE.Group>(null!);
  const pointer = useRef({ x: 0, y: 0 });
  const nodes = useRef<(THREE.Mesh | null)[]>([]);

  const { positions, links } = useMemo(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category)));
    const centers = new Map<string, THREE.Vector3>();
    categories.forEach((c, i) => {
      const a = (i / categories.length) * Math.PI * 2;
      const y = (hash(c, 7) - 0.5) * 1.6;
      centers.set(c, new THREE.Vector3(Math.cos(a) * C.clusterRadius * C.stretchX, y, Math.sin(a) * C.clusterRadius * 0.6));
    });
    const positions = projects.map((p) => {
      const c = centers.get(p.category)!;
      return new THREE.Vector3(
        c.x + (hash(p.id, 1) - 0.5) * 2 * C.clusterSpread,
        c.y + (hash(p.id, 2) - 0.5) * 2 * C.clusterSpread,
        c.z + (hash(p.id, 3) - 0.5) * 2 * C.clusterSpread
      );
    });
    // k-nearest-neighbour links, deduplicated
    const seen = new Set<string>();
    const segs: number[] = [];
    positions.forEach((a, i) => {
      positions
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((o) => o.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, C.neighbours)
        .forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (seen.has(key)) return;
          seen.add(key);
          const b = positions[j];
          segs.push(a.x, a.y, a.z, b.x, b.y, b.z);
        });
    });
    return { positions, links: new Float32Array(segs) };
  }, [projects, C.clusterRadius, C.clusterSpread, C.neighbours, C.stretchX]);

  const dust = useMemo(() => {
    const arr = new Float32Array(C.dust * 3);
    for (let i = 0; i < C.dust; i++) {
      arr[i * 3] = (hash(`d${i}`, 11) - 0.5) * 22;
      arr[i * 3 + 1] = (hash(`d${i}`, 12) - 0.5) * 5;
      arr[i * 3 + 2] = (hash(`d${i}`, 13) - 0.5) * 6;
    }
    return arr;
  }, [C.dust]);

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [animate]);

  // When paused (reduced motion / off-screen), render one frame to show a new filter.
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); }, [selectedCategory, invalidate]);

  const white = useMemo(() => new THREE.Color(C.highlightColor), [C.highlightColor]);
  const base = useMemo(() => new THREE.Color(C.pointColor), [C.pointColor]);

  useFrame((_, dt) => {
    const g = root.current;
    if (animate) {
      g.rotation.y += dt * C.spin;
      g.rotation.x += (pointer.current.y * C.parallax - g.rotation.x) * C.parallaxEase;
    }
    const k = animate ? C.ease : 1;
    projects.forEach((p, i) => {
      const m = nodes.current[i];
      if (!m) return;
      const mat = m.material as THREE.MeshBasicMaterial;
      const all = selectedCategory === 'all';
      const on = all || p.category === selectedCategory;
      const targetScale = on && !all ? 1.6 : 1;
      const targetOpacity = on ? 1 : C.dimOpacity;
      m.scale.setScalar(m.scale.x + (targetScale - m.scale.x) * k);
      mat.opacity += (targetOpacity - mat.opacity) * k;
      mat.color.lerp(on && !all ? white : base, k);
    });
  });

  return (
    <group ref={root}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={links.length / 3} array={links} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color={C.linkColor} transparent opacity={C.linkOpacity} />
      </lineSegments>

      {positions.map((pos, i) => (
        <mesh key={projects[i].id} position={pos} ref={(m) => { nodes.current[i] = m; }}>
          <sphereGeometry args={[C.pointSize / 2, 16, 16]} />
          <meshBasicMaterial color={C.pointColor} transparent opacity={1} />
        </mesh>
      ))}

      {C.dust > 0 && (
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={C.dust} array={dust} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            size={0.04}
            color={C.pointColor}
            map={getDotTexture()}
            transparent
            opacity={C.dustOpacity}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
}

export default function ProjectConstellation({
  active,
  projects,
  selectedCategory,
}: {
  active: boolean;
  projects: ConstellationProject[];
  selectedCategory: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const animate = active && !reduced;

  return (
    <Canvas
      camera={{ position: [0, 0, CONSTELLATION_CONFIG.cameraZ], fov: CONSTELLATION_CONFIG.fov }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={animate ? 'always' : 'demand'}
      onCreated={() => setReady(true)}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 900ms ease', pointerEvents: 'none' }}
    >
      <Space projects={projects} selectedCategory={selectedCategory} animate={animate} />
    </Canvas>
  );
}
