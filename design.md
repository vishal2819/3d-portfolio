# Vishal Ramteke Portfolio — Design System & Architecture

## Overview

Editorial-styled developer portfolio inspired by [tovmach.com](https://www.tovmach.com).
Single-page React + Vite app with Motion animations, no external router, native scroll navigation.

---

## Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `ink` | `#0B0B13` | Page background |
| `ink-elevated` | `#12121A` | Card backgrounds |
| `paper` | `#F4F1EA` | Primary text |
| `text-secondary` | `#9A989A` | Body copy |
| `text-muted` | `#6B696B` | Muted labels |
| `accent` | `#A8FF2E` | CTAs, active states, highlights |
| `border-subtle` | `#2A2A3A` | Dividers, card borders |

### Typography

| Family | Role | Weights |
|--------|------|---------|
| **Syne** | Display headings | 600–800 |
| **Inter** | Body text | 300–500 |
| **JetBrains Mono** | Meta-labels, numbers, code | 400–500 |

### Spacing Scale

- Section padding: `clamp(5rem, 12vh, 10rem)` (`py-section`)
- Narrow section: `clamp(3rem, 8vh, 6rem)`
- Max width viewport: `1440px`

---

## Animation Stack

Primary library: **[motion](https://motion.dev)** (formerly framer-motion v12+)

Usage pattern:
```jsx
import { motion, useScroll, useTransform } from "motion/react";
```

Key patterns used:
- **Spring stagger**: `variants={{ hidden, visible }}` on list items
- **Scroll-linked parallax**: `useScroll` + `useTransform` for depth layers
- **IntersectionObserver fade-in**: custom hook in `src/hooks/useScrollProgress.jsx`
- **Mouse-tracking spotlight**: `useMotionValue` on MagicCard

Reduced motion respected via CSS media query in `index.css`.

---

## Component Architecture

```
src/
├── components/
│   ├── Hero.jsx           # Full-viewport opener with tech marquee
│   ├── About.jsx          # Editorial narrative + stats panel
│   ├── Works.jsx          # Project cards with glare hover
│   ├── Tech.jsx           # Capability grid with detail rows
│   ├── Experience.jsx     # Timeline with connecting line
│   ├── Approach.jsx       # MagicCard 3-panel engineering philosophy
│   ├── Contact.jsx        # Info panel + Google Apps Script form
│   ├── Footer.jsx         # Closing CTA + footer nav
│   ├── Navbar.jsx         # Fixed nav + scroll progress bar
│   ├── SectionHeading.jsx # Reusable numbered section title
│   └── magicui/
│       ├── index.jsx      # MagicCard + GlareHover
│       ├── flickering-grid.tsx # SVG dot-grid background
│       └── reveal-text.jsx # Character-level scroll animation
├── hooks/
│   └── useScrollProgress.jsx
├── constants/
│   ├── index.js           # All business data
│   └── design-tokens.js   # Named color + section constants
└── lib/
    └── cn.ts              # twMerge(clsx(...)) utility
```

---

## Dependencies

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` ^18.2 | UI runtime |
| `motion` ^14 | Animation engine |
| `lucide-react` ^1.85 | Icon system |
| `clsx` + `tailwind-merge` | Class composition |
| `class-variance-authority` | Variant management (declared, not heavily used yet) |

### Removed Dependencies

- `framer-motion` → replaced with `motion` (same API surface)
- Three.js / canvas 3D assets (deleted as unused bloat)
- emailjs, mailchimp, react-router-dom (removed)

---

## Sections (numbered for editorial flow)

| No. | ID | Content |
|-----|----|---------|
| 00 | top | Hero — name, positioning, CTAs, contact row |
| 01 | about | Narrative bio + stats panel + certifications |
| 02 | work | Featured project + grid of archived projects |
| 03 | expertise | 6 capability cards with drill-down tags |
| 04 | experience | Timeline: current roles + earlier role + education |
| 05 | approach | 3 principles (evidence-first, resilience, delivery) |
| 06 | contact | Status badges, direct links, message form |

Feedbacks section is intentionally disabled (no authentic material per PRODUCT.md policy).

---

## SEO Configuration

- JSON-LD structured data (`Person` schema) in `index.html`
- Open Graph + Twitter card meta tags
- Semantic HTML heading hierarchy (`h1` → `h2` per section)
- Canonical URL, geo metadata, robots directives
- Favicon: `/logo.svg` (SVG inline logo)

---

## Build Output

- **Bundle**: ~393 KB JS (gzip: 128 KB) · 22 KB CSS (gzip: 5.5 KB)
- **Framework**: Vite 4.x + React 18
- **Styling**: Tailwind CSS v3 (custom tokens in `tailwind.config.cjs`)
- **Output dir**: `dist/`

---

## How to Run

```bash
npm install        # Install dependencies
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Production build to dist/
npm run preview    # Preview production build locally
```
