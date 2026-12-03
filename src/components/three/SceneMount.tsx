'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface SceneMountProps {
  className?: string;
  /** Receives `active`: true while the slot is on (or near) screen, so scenes can pause off-screen. */
  children: (active: boolean) => ReactNode;
}

/**
 * Mounts a 3D scene only once its slot scrolls near the viewport, and tells it
 * when it leaves again so it can stop rendering. Keeps three.js off the
 * critical path and the GPU idle while the scene isn't visible.
 */
export function SceneMount({ className, children }: SceneMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {mounted && children(active)}
    </div>
  );
}
