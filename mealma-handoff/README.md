# MeAlma Landing Page — Handoff Package

This folder contains everything Claude Code needs to build the MeAlma luxury landing page (mealma.co.il).

## Folder Structure

```
mealma-handoff/
├── README.md                           ← you are here
├── KICKOFF-PROMPT.md                   ← paste this to Claude Code as your first message
├── assets/
│   ├── bottle-closed.jpg               ← Hero scene 1
│   ├── bottle-open.png                 ← Hero scene 2 (transparent bg)
│   ├── bottle-open-original-bg.jpg     ← Backup with original gray bg
│   └── collection-peoples-choice.jpg   ← 12-bottle collection band
├── reference/
│   └── working-prototype.html          ← Single-file working prototype
└── docs/
    ├── 01-brand-brief.md               ← Brand identity, copy, palette, fonts
    ├── 02-design-spec.md               ← Page structure, scroll timings, animations
    └── 03-assets-manifest.md           ← Notes on each photo + what's missing
```

## How to Use This Package

### 1. Open Claude Code in a fresh project folder
```
cd ~/projects
mkdir mealma
cd mealma
claude
```

### 2. In your first message, attach these files:
- `KICKOFF-PROMPT.md` (paste content into the message)
- `docs/01-brand-brief.md` (attach as file)
- `docs/02-design-spec.md` (attach as file)
- `docs/03-assets-manifest.md` (attach as file)
- `reference/working-prototype.html` (attach as file — Claude Code can open and inspect it)
- All four files from `assets/` (attach as files)

### 3. Let Claude Code build
It should:
1. Read `KICKOFF-PROMPT.md`
2. Read the brand brief and design spec
3. Open the working prototype in a browser preview to see the intended behavior
4. Set up Next.js 14 + Tailwind + Framer Motion + Lenis
5. Build the hero scroll section first, get it working, show you
6. Build the collection section with the bug fix noted in the design spec
7. Build the rest of the sections
8. Optimize and polish

## Known Issues to Address

The prototype works but has two known issues that Claude Code should fix in the production build:

1. **Collection horizontal pan is finicky on mobile** — the prototype calculates image width via DOM measurement which has timing issues. In Next.js + Framer Motion, use `useScroll` with a section ref and gate the animation on the `<Image>` component's `onLoad` callback.

2. **Open bottle PNG is 4.9 MB** — needs proper optimization. Use `next/image` with explicit dimensions and let it generate AVIF/WebP variants.

## Stack Decisions

- **Framework:** Next.js 14 (App Router) — for performance, image optimization, deployment to Vercel
- **Language:** TypeScript
- **Styling:** Tailwind CSS — but use design tokens (CSS variables) for the palette, not hardcoded Tailwind colors. The cream/beige/espresso palette is custom.
- **Animation:** Framer Motion — `useScroll`, `useTransform`, `motion` components. Cleaner than the manual rAF loop in the prototype.
- **Smooth scroll:** Lenis — `lerp: 0.08`, with proper RTL handling
- **Fonts:** `next/font/google` for Cormorant Garamond and Heebo, both with `display: swap`
- **Deployment target:** Vercel

## What This Package Does NOT Include

- A backend / contact form handler — v1 routes everything to WhatsApp directly
- Multilingual setup — Hebrew only for v1
- CMS — content is hardcoded in components for v1
- Analytics — add post-launch
- E-commerce — this is a landing page, not a store

## Contact / Continuation
If anything in the brief is ambiguous, the design spec or brand brief takes precedence over the prototype. The prototype is for *visual reference of the intended motion and look*, not for code copy-paste.
