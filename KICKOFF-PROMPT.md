# Paste this entire message into Claude Code as your first message

---

I'm building a luxury landing page for **MeAlma**, a professional gel polish brand based in Israel. Domain is `mealma.co.il`. Hebrew only (RTL).

I have a complete handoff package attached. Before doing anything else, please:

1. **Read `/mnt/skills/public/frontend-design/SKILL.md` and acknowledge that you'll follow its principles.** This site must not look like a generic AI-generated landing page. We're going for warm minimal luxury — Augustinus Bader, Aesop, Apple AirPods Pro page level of refinement. The frontend-design skill is critical here.

2. **Read these handoff documents in order:**
   - `README.md` — overview of the package
   - `docs/01-brand-brief.md` — brand identity, copy, locked palette, fonts, all CTAs
   - `docs/02-design-spec.md` — page structure, exact scroll-progress mappings for the hero animation, known issues, accessibility requirements
   - `docs/03-assets-manifest.md` — notes on each photo and what's missing

3. **Open `reference/working-prototype.html` in a browser preview.** This is a single-file working prototype I built that demonstrates the intended scroll behavior, palette, and feel. Scroll through it on desktop AND mobile viewport sizes. Pay close attention to:
   - The closed-bottle → open-bottle cross-fade with blur (around 32–46% scroll)
   - The chapter text appearing in side gutters (desktop) or stacked above the bottle (mobile)
   - The final-scene zoom into the brush area
   - The People's Choice horizontal pan section — note: this section has a known bug where the image sometimes doesn't render. The design spec describes the fix.

4. **Confirm you understand before writing any code.** Tell me what you read, what's clear, and any ambiguities you want resolved before starting.

## Stack (locked)
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS — palette as CSS variables, NOT hardcoded Tailwind colors
- Framer Motion for scroll-triggered animations (`useScroll`, `useTransform`)
- Lenis for smooth scroll, `lerp: 0.08`
- `next/font/google` for **Cormorant Garamond** (display) and **Heebo** (Hebrew body) — both with `display: swap`
- `next/image` for all images with explicit dimensions
- Deploy target: Vercel

## Build order — do not skip
1. Confirm you've read everything (step 4 above)
2. Set up Next.js project, configure RTL globally (`<html lang="he" dir="rtl">`), set up fonts and Tailwind palette as CSS variables
3. Build the **Hero section only** — get the scroll animation matching the prototype before moving on. Show me a working preview, then we iterate on timing/easing.
4. Build the **People's Choice Collection section** — fix the bug from the prototype. Use Framer Motion's `useScroll` with a section ref, and gate the pan animation on the image's `onLoad` so it doesn't try to measure width before the image is loaded.
5. Build remaining sections (Brand Story, Features, Suppliers CTA, Footer)
6. Polish: image optimization, Lighthouse pass, accessibility audit, reduced-motion support

## Hard rules — never violate
- All WhatsApp / Instagram / mailto links open in the **same tab**. No `target="_blank"` anywhere.
- The bottle in the hero **never moves horizontally** and **never rotates**. It stays dead-center. Only opacity (cross-fade) and a final zoom transform happen to it.
- Text chapters in the hero **physically cannot overlap the bottle** — on desktop they live in fixed side gutters, on mobile they stack above the bottle.
- Use Cormorant Garamond and Heebo. Do NOT default to Inter, Roboto, Space Grotesk, or any generic geometric sans. The serif/Heebo pairing matches the actual product packaging.
- Color palette is locked — do not invent shades. Use exactly the 8 CSS variables defined in `docs/01-brand-brief.md` under "Final Palette".
- No emoji, no gradient backgrounds (except the legibility gradients on the hero), no glassmorphism, no neumorphism, no rounded-2xl-everywhere, no purple, no drop shadows on the bottle (the photos already have them baked in).
- Restraint is the design. White space is the design.

## What "done" looks like
- Hero scroll feels weighted and slow, matching the easing `cubic-bezier(0.32, 0.72, 0, 1)`
- All four chapters appear and disappear cleanly with no overlap on the bottle
- Closed → open bottle cross-fade with subtle blur reads as "the cap came off"
- Final zoom lands on the brush + gel color
- Collection section pans smoothly through 12 bottles, counter ticks 301 → 312
- WhatsApp CTAs open in same tab, send to `https://wa.me/972547778055`
- Mobile experience works without text behind the bottle
- Lighthouse 95+ across all metrics
- Reduced-motion users get a graceful fallback

## Start now
Begin with step 1 (read the skill), then step 2 (read the docs), then step 3 (open the prototype). Then summarize back to me what you've understood and any questions before writing a single line of code.
