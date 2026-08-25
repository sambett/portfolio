'use client';

import { useCallback, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from 'react';
import { usePrefersReducedMotion } from './useAnimations';

/**
 * Magnetic hover: tracks the cursor within an element's bounds and returns a
 * small transform offset (clamped to `strength` px) to apply to its inner
 * content, so the content drifts toward the cursor and resets on leave.
 * Position tracking is JS (mousemove), the actual motion is a CSS transition.
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 8) {
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<T>) => {
      if (reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      setOffset({ x: relX * strength, y: relY * strength });
    },
    [reduced, strength]
  );

  const onMouseLeave = useCallback(() => setOffset({ x: 0, y: 0 }), []);

  const style: CSSProperties = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: 'transform 200ms ease-out',
  };

  return { ref, onMouseMove, onMouseLeave, style };
}
