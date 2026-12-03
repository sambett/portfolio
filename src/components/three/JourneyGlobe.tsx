'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getDotTexture } from './dotTexture';
import { usePrefersReducedMotion } from '../../hooks/useAnimations';

/**
 * Journey globe — a dotted Earth with arcs from home (Monastir) to the places
 * AIESEC took me: Turkey, Morocco and India. A light travels along each arc.
 *
 * Every visual knob lives here. Tweak and reload.
 */
export const GLOBE_CONFIG = {
  radius: 1.5,
  dots: 1600, // dot density on the sphere
  dotSize: 0.036,
  dotColor: '#5048e5', // primary-600
  dotOpacity: 0.45,
  arcColor: '#5048e5',
  arcOpacity: 0.85,
  arcThickness: 0.009,
  arcLift: 0.55, // how high arcs rise above the surface
  travellerColor: '#d1a03a', // the light moving along each arc
  travellerSize: 0.035,
  travelSpeed: 0.18, // laps per second along an arc
  home: { name: 'Monastir', lat: 35.77, lon: 10.83, color: '#e70013' }, // Tunisian red
  places: [
    { name: 'Turkey', lat: 39.0, lon: 35.0 },
    { name: 'Morocco', lat: 31.8, lon: -7.1 },
    { name: 'India', lat: 30.7, lon: 76.6 },
  ],
  markerSize: 0.04,
  focus: { lat: 16, lon: 34 }, // the point of the globe that faces the viewer
  sway: 0.45, // how far it rocks left/right around the focus (rad)
  swaySpeed: 0.25, // rad/s
  cameraZ: 4.4,
  fov: 42,
};

function toVec(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

function Globe({ animate }: { animate: boolean }) {
  const spinner = useRef<THREE.Group>(null!);
  const travellers = useRef<(THREE.Mesh | null)[]>([]);
  const C = GLOBE_CONFIG;

  // Evenly spread dots (Fibonacci sphere)
  const dotPositions = useMemo(() => {
    const arr = new Float32Array(C.dots * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < C.dots; i++) {
      const y = 1 - (i / (C.dots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      arr[i * 3] = Math.cos(t) * r * C.radius;
      arr[i * 3 + 1] = y * C.radius;
      arr[i * 3 + 2] = Math.sin(t) * r * C.radius;
    }
    return arr;
  }, [C.dots, C.radius]);

  const home = useMemo(() => toVec(C.home.lat, C.home.lon, C.radius), [C]);

  const arcs = useMemo(
    () =>
      C.places.map((p) => {
        const end = toVec(p.lat, p.lon, C.radius);
        const mid = home.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(C.radius + C.arcLift);
        const curve = new THREE.QuadraticBezierCurve3(home, mid, end);
        return { curve, end, tube: new THREE.TubeGeometry(curve, 64, C.arcThickness, 6, false) };
      }),
    [C, home]
  );

  // Turn the globe so the focus point faces the camera.
  const baseY = useMemo(() => {
    const f = toVec(C.focus.lat, C.focus.lon, 1);
    return -Math.atan2(f.x, f.z);
  }, [C.focus]);
  const tiltX = (C.focus.lat * Math.PI) / 180;

  useFrame((state) => {
    const t = animate ? state.clock.elapsedTime : 0;
    spinner.current.rotation.y = baseY + Math.sin(t * C.swaySpeed) * C.sway;
    arcs.forEach((arc, i) => {
      const m = travellers.current[i];
      if (!m) return;
      const u = animate ? (t * C.travelSpeed + i / arcs.length) % 1 : 0.5;
      m.position.copy(arc.curve.getPoint(u));
      const s = Math.sin(u * Math.PI); // fade in/out at both ends
      m.scale.setScalar(0.4 + 0.6 * s);
    });
  });

  return (
    <group rotation={[tiltX, 0, 0]}>
      <group ref={spinner}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={C.dots} array={dotPositions} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            size={C.dotSize}
            color={C.dotColor}
            map={getDotTexture()}
            transparent
            opacity={C.dotOpacity}
            depthWrite={false}
            sizeAttenuation
          />
        </points>

        {arcs.map((arc, i) => (
          <group key={C.places[i].name}>
            <mesh geometry={arc.tube}>
              <meshBasicMaterial color={C.arcColor} transparent opacity={C.arcOpacity} />
            </mesh>
            <mesh position={arc.end}>
              <sphereGeometry args={[C.markerSize, 16, 16]} />
              <meshBasicMaterial color={C.arcColor} />
            </mesh>
            <mesh ref={(m) => { travellers.current[i] = m; }}>
              <sphereGeometry args={[C.travellerSize, 16, 16]} />
              <meshBasicMaterial color={C.travellerColor} />
            </mesh>
          </group>
        ))}

        <mesh position={home}>
          <sphereGeometry args={[C.markerSize * 1.4, 20, 20]} />
          <meshBasicMaterial color={C.home.color} />
        </mesh>
      </group>
    </group>
  );
}

export default function JourneyGlobe({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const animate = active && !reduced;

  return (
    <Canvas
      camera={{ position: [0, 0, GLOBE_CONFIG.cameraZ], fov: GLOBE_CONFIG.fov }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={animate ? 'always' : 'demand'}
      onCreated={() => setReady(true)}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 900ms ease', pointerEvents: 'none' }}
    >
      <Globe animate={animate} />
    </Canvas>
  );
}
