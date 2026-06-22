# InnovateX — Attention is Gravity

A cinematic single-page digital experience built with Next.js, React Three Fiber, GSAP, and Framer Motion.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS 4**
- **Three.js** + **React Three Fiber** + **Drei**
- **GSAP** + ScrollTrigger
- **Framer Motion**
- **Lenis** smooth scroll

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Experience Flow

1. **Opening** — Particle gravity formation → cinematic copy → INNOVATEX reveal
2. **Hero** — Glass/chrome 3D core with mouse interaction
3. **The Problem** — Chaotic social posts → statistics → emotional payoff
4. **What We Do** — Interactive service pillars that merge
5. **Personal Branding** — Silhouette transformation narrative
6. **Engagement** — Orbiting comment ecosystem
7. **Reel Production** — Phone mockup with HOOK → CONVERSION stages
8. **Showcase** — 3D-style project worlds with modal depth
9. **Clients** — Logo depth tunnel
10. **Testimonials** — Holographic cursor-reactive cards
11. **Contact** — Futuristic communication console
12. **Finale** — Gravity sphere pulse → “Build unforgettable”

The **Gravity Companion** (fixed R3F canvas) evolves shape, color, and scale as you scroll.

## Performance Notes

- 3D scenes lazy-loaded (`dynamic` + `ssr: false`)
- Reduced particle counts on opening canvas
- `prefers-reduced-motion` skips intro and Lenis
- Canvas `dpr` capped for GPU efficiency

## Project Structure

```
src/
  app/              # Layout, globals, page
  components/
    experience/     # Root orchestrator, opening
    sections/       # Scroll narrative sections
    three/          # R3F scenes
    ui/             # Magnetic button, kinetic text
  hooks/            # Lenis, mouse, motion prefs
  lib/              # GSAP registration
```
