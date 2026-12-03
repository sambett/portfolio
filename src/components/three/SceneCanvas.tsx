'use client';

import { Canvas, type RootState } from '@react-three/fiber';
import { useState, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useAnimations';

type CameraProps = { position: [number, number, number]; fov: number };

interface SceneCanvasProps {
  /** From SceneMount: true while the scene is on (or near) screen. */
  active: boolean;
  camera: CameraProps;
  /** Receives `animate`: false when off-screen or when the visitor prefers reduced motion. */
  children: (animate: boolean) => ReactNode;
  onCreated?: (state: RootState) => void;
}

/**
 * Shared canvas setup for every decorative 3D scene on the site:
 * transparent background, capped pixel ratio, fade-in once ready,
 * renders only while animating (on demand otherwise), and never
 * intercepts clicks meant for the page underneath.
 */
export function SceneCanvas({ active, camera, children, onCreated }: SceneCanvasProps) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const animate = active && !reduced;

  return (
    <Canvas
      camera={camera}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={animate ? 'always' : 'demand'}
      onCreated={(state) => {
        onCreated?.(state);
        setReady(true);
      }}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 900ms ease', pointerEvents: 'none' }}
    >
      {children(animate)}
    </Canvas>
  );
}
