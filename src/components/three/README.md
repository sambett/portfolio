# 3D scenes

Decorative react-three-fiber scenes. Each one is loaded lazily and never blocks the page.

| File | Used in | What it shows |
| --- | --- | --- |
| `JourneyGlobe.tsx` | Volunteering | Dotted globe with arcs from Monastir to Turkey, Morocco and India |
| `ProjectConstellation.tsx` | Projects | Projects as points in an "embedding space"; the active filter lights up its cluster |
| `StackMorph.tsx` | Skills | One particle cloud morphing database → lakehouse layers → Kubernetes cluster |

Shared building blocks:

- `SceneMount.tsx` mounts a scene only when it scrolls near the viewport and reports whether it is on screen.
- `SceneCanvas.tsx` is the common `<Canvas>` setup: transparent, fade-in, pauses when off screen or under reduced motion, click-through.
- `dotTexture.ts` is the round sprite used for particles.
- `stages.ts` holds StackMorph's captions so the section can read them without importing three.js.

To add a scene: build it with `SceneCanvas`, import it in a section with `next/dynamic` (`ssr: false`), and wrap it in `SceneMount`.

Every scene keeps its visual settings (colours, sizes, speeds) in a `*_CONFIG` object at the top of its file.
