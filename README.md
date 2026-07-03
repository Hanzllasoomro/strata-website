# Strata — Data Observability Landing Page

A production-quality, fully responsive marketing site for **Strata**, a fictional
data-pipeline observability product, built with plain HTML5, CSS3, and vanilla
ES6+ JavaScript — no frameworks, no build step, no dependencies.

## Concept

Strata's core visual idea comes from its subject: a data pipeline is a stack of
**layers** (ingestion → transform → storage → serving), like sediment. That
metaphor drives the design system:

- **Palette** — dark graphite (`#12151a`) base with a copper/amber accent
  (`#e3a857`) and a mineral-teal secondary (`#4fd1c5`), evoking layered rock
  and mineral veins rather than a generic SaaS blue.
- **Signature element** — the hero "core sample" card and the numbered
  service/process layers (01–04), which are a real sequence (a request
  actually passes through these layers in order).
- **Type** — Space Grotesk for display (technical, geometric) paired with
  Inter for body copy and JetBrains Mono for data/labels.

## Getting started

No build tools required. Open `index.html` directly in a browser, or serve the
folder with any static server, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Folder structure

```
/project
  index.html
  /css
    style.css        variables, reset, typography, layout, components
    responsive.css    breakpoints: 480 / 768 / 1024 / 1280 / 1440
    animations.css    keyframes + scroll-reveal utility
  /js
    main.js           all interactivity (see below)
  /images
  /icons
  /fonts
  README.md
```

## Features implemented

**Layout & design**
Semantic HTML5, mobile-first responsive layout, CSS custom properties,
Flexbox + Grid, `clamp()`/`min()`/`max()` fluid type and spacing, glassmorphism
navbar, gradient text, floating cards, SVG icons throughout.

**JavaScript interactions**
Sticky/blurring navbar, animated hamburger menu with scroll-locked mobile
drawer, scrollspy active-link tracking, smooth scroll, back-to-top button,
persisted dark/light theme toggle, animated stat counters (Intersection
Observer), scroll-reveal animations, hero word-rotator (typing effect),
accessible accordion (FAQ), case-study category filtering, autoplaying
testimonial slider with dot navigation, real-time form validation, scroll
progress bar, button ripple effect, cursor glow, and a layered loading screen.

**Accessibility**
Skip link, semantic landmarks, `aria-*` states on all interactive widgets,
visible focus rings, alt text on every image, `prefers-reduced-motion`
support that disables non-essential animation.

**Performance**
Native `loading="lazy"` on below-the-fold images, `requestAnimationFrame`
for scroll handlers, IntersectionObserver instead of scroll-based checks for
reveal/counters, no external JS dependencies.

## Browser support

Latest two versions of Chrome, Firefox, Safari, and Edge.
