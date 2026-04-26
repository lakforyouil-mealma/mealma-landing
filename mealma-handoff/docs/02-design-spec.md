# MeAlma — Design Specification

This document specifies the page structure, scroll behavior, and animation timings. It is paired with `working-prototype.html` which demonstrates these behaviors as runnable code.

## Aesthetic Direction
**Warm minimal luxury.** Not Apple-clinical-white — the actual product is warm beige matte glass, so the page palette is cream/beige/espresso. Massive negative space. Pin-sharp product photography. Italic serif headlines paired with thin Hebrew body text. Hairline dividers, small-caps tracked eyebrow labels, italic numerals (01, 02, 03) instead of icons.

## Page Structure (top to bottom)

1. **Nav** (fixed, mix-blend-mode: difference for auto-contrast)
2. **Hero** — sticky scroll story, ~500vh tall, 4 chapters
3. **People's Choice Collection** — sticky horizontal pan section, ~280vh tall
4. **Brand Story** — short centered prose
5. **Features Grid** — 4 cards with italic numerals
6. **Suppliers CTA Block** — full-width espresso background, single CTA
7. **Footer** — wordmark, contact info, Instagram

## Hero — Detailed Spec

### Container
- Total scroll length: **500vh** (desktop), **420vh** (mobile)
- Inner sticky container: 100vh, full width
- Bottle stage: absolute-positioned, dead-centered, 38vw × 75vh (desktop), 60vw × 42vh (mobile, shifted to top: 58%)
- The bottle **never moves horizontally**, **never rotates**. Its angle is locked. Only opacity (cross-fade between closed/open) and a final zoom transform happen to it.

### Asset layering inside the bottle stage
- `bottle-closed.jpg` (z-index 5) — visible 0–46% scroll progress
- `bottle-open.png` (z-index 4) — visible 38–100% scroll progress
- Both wrapped in `.bottle-zoom` container with `transform-origin: 50% 22%` so the chapter-4 zoom focuses on the brush area at the top of the open bottle

### Chapter zones (text never overlaps the bottle)
On desktop, chapters 2 and 3 sit in fixed gutters: **27vw wide on the right (chapter 2), 27vw wide on the left (chapter 3)**, leaving the center 38vw clear for the bottle.
On mobile, chapters 2/3/4 stack ABOVE the bottle (which is pushed down to 58% from top) — they cannot overlap because the bottle is constrained to the lower portion of the viewport.

### Scroll progress mapping (0.00 → 1.00)

| Progress | Closed bottle | Open bottle | Active chapter | Notes |
|---|---|---|---|---|
| 0.00–0.05 | opacity 1 | opacity 0 | Chapter 1 fade-in | Brand intro |
| 0.05–0.18 | opacity 1 | opacity 0 | Chapter 1 visible | |
| 0.18–0.25 | opacity 1 | opacity 0 | Chapter 1 fade-out | |
| 0.22–0.32 | opacity 1 | opacity 0 | Chapter 2 fade-in | |
| 0.32–0.46 | opacity 1→0, blur 0→6px | opacity 0→1 | Chapter 2 visible during cross-fade | THIS IS THE "CAP COMES OFF" MOMENT |
| 0.43–0.50 | opacity 0 | opacity 1 | Chapter 2 fade-out | |
| 0.50–0.60 | opacity 0 | opacity 1 | Chapter 3 fade-in | Feature list staggers in |
| 0.60–0.72 | opacity 0 | opacity 1 | Chapter 3 visible, features staggered | |
| 0.68–0.75 | opacity 0 | opacity 1 | Chapter 3 fade-out | |
| 0.72–1.00 | opacity 0 | opacity 1, scale 1.0→1.65 (zoom on brush) | — | Zoom transform begins |
| 0.78–0.92 | opacity 0 | opacity 1, zooming | Chapter 4 fade-in | |
| 0.92–1.00 | opacity 0 | opacity 1, fully zoomed | Chapter 4 + CTAs visible | |

### Easing
**All transforms use `cubic-bezier(0.32, 0.72, 0, 1)`** — Apple's signature curve. No springs, no bounces. Weighted and slow.
For interpolation between scroll keyframes, use a smoothstep function: `t * t * (3 - 2*t)`.

### Chapter content (Hebrew)

**Chapter 1** — top of viewport, centered
- Eyebrow: `MeAlma · גוון 308`
- Headline (italic serif): `דיוק שמרגיש כמו יוקרה`
- Body: `מותג ג׳ל מקצועי. נבנה לטכנאיות שלא מתפשרות.`

**Chapter 2** — right gutter on desktop, top stack on mobile
- Eyebrow: `הפורמולה · 01`
- Headline: `פיגמנט מלא בשכבה אחת`
- Body: `כיסוי מלא במריחה אחת. מרקם נשלט שלא נוזל. ייבוש 30–60 שניות בכל מנורת UV/LED.`

**Chapter 3** — left gutter on desktop, top stack on mobile
- Eyebrow: `העבודה · 02`
- Headline: `שליטה בכל תנועה`
- Feature list (staggered fade-in):
  - 01 — כיסוי בשכבה אחת
  - 02 — 14+ ימי עמידות
  - 03 — ללא TPO
  - 04 — שליטה מלאה במריחה

**Chapter 4** — bottom strip
- Eyebrow: `הקולקציה · 03`
- Headline: `70 גוונים. שתי קולקציות.`
- Body: `Winter ו־People's Choice. צבעים שמדברים בעד עצמם.`
- Primary CTA: `קבלו הצעת שיתוף פעולה ←` → `https://wa.me/972547778055` (same tab)
- Secondary CTA: `גלו את הקולקציה ←` → smooth scroll to `#collection`

### Top and bottom legibility gradients
The hero sticky container has a top gradient (200px) and bottom gradient (240px) of `var(--cream)` fading to transparent. This guarantees that chapter 1 (top) and chapter 4 (bottom) are always readable even when the zoomed bottle visually crosses their zone.

### Decorative hero details (desktop only)
- Vertical hairline rules at 40px from each edge (top to bottom)
- Horizontal hairline rules at 80px from top and bottom
- Top-right shade marker: `SHADE 308 ●` with a 14px lilac dot in `var(--accent-lilac)`
- Bottom-center scroll indicator: `גלילה` text + animated 1px vertical line that pulses (CSS keyframes)

## People's Choice Collection — Detailed Spec

### Container
- Outer section: position relative, height 280vh
- Inner sticky: 100vh, flex column

### Layout
- **Top header (40-80px padding):** Eyebrow `קולקציה · People's Choice`, italic serif headline `12 גוונים שנבחרו על ידכן`
- **Middle pan track (flex: 1):** The wide collection photo (3.58:1 ratio, ~12 bottles) sits at full track height and pans horizontally as scroll progresses
- **Bottom footer (40-80px padding, hairline border-top):** Live shade counter on the left (LTR-isolated number, e.g. `301`), gentle hint on the right `גללו לחקירת הקולקציה`

### Pan logic — critical
The prototype had a bug here. **The fix:** measure the actual rendered image width via `imageElement.offsetWidth` rather than calculating from height × ratio. Only run the pan loop when `image.complete && image.offsetWidth > 0`.

```javascript
const imageWidth = collectionImg.offsetWidth;
const totalPan = Math.max(0, imageWidth - window.innerWidth);
const panX = lerp(0, -totalPan, smoothstep(scrollProgress));
track.style.transform = `translateX(${panX}px)`;
```

### Edge gradients
Both edges of the pan track-wrap have 120px-wide cream-soft gradients (`::before` on right, `::after` on left) that mask the hard image cuts.

### Counter
- Wrapper: `dir="ltr"` with `unicode-bidi: isolate` to prevent RTL flipping the slash
- Updates as `Math.floor(301 + cProgress * 11)` — smoothly counts 301 → 312
- Italic serif, small (14px), color `var(--espresso)`

### Known issue from the prototype
The collection pan needs further debugging — on mobile the image was sometimes not appearing because of timing issues between image loading and the JS measuring offsetWidth. **Recommendation:** in the production Next.js build, use Framer Motion's `useScroll` with the section as `target` and use the loaded state of the `<Image>` component to gate the animation. The `working-prototype.html` shows the intended visual outcome but its scroll driver implementation can be replaced with a cleaner Framer Motion pattern.

## Sections After the Hero/Collection

### Brand Story
- Background: `var(--cream-soft)`
- Padding: 120px 40px
- Centered, max-width 640px
- Eyebrow: `אודות המותג`
- Italic serif headline: `נולד מתוך הצורך של אנשי המקצוע`
- Body: full "About" paragraph from brand brief

### Features Grid
- Background: `var(--cream)`
- Border-top and border-bottom: 1px hairline
- 4 columns on desktop, 2 columns on mobile
- Each card has:
  - Italic serif numeral (01, 02, 03, 04) in `var(--beige-deep)`, 60px bottom margin to title
  - Italic serif title (26px, 2 lines)
  - Body description (13px, secondary text color)
  - Right-aligned (RTL)
- Hairline borders between cards

### Suppliers CTA Block
- Background: `var(--espresso)`
- Text color: `var(--cream)`
- Padding: 160px vertical
- Eyebrow: `לספקים וסיטונאים` in `var(--beige-deep)`
- Italic serif headline (40-72px clamp): `מותג שנבנה לטכנאיות, לא לפשרות.`
- Single CTA button (cream background, espresso text): `קבלו הצעת שיתוף פעולה ←`

### Footer
- Background: `var(--cream)`
- Border-top: 1px hairline
- Wordmark + tagline on the right
- Contact stack on the left: WhatsApp, email, Instagram
- Bottom strip with `mealma.co.il` and `© 2026 MeAlma` separated

## Performance Targets
- Lighthouse: 95+ Performance, 100 Accessibility, 100 Best Practices
- LCP < 1.8s
- CLS < 0.05
- All images via `next/image` with explicit dimensions
- Hero photos: `priority`, format AVIF/WebP
- Collection photo: lazy load with placeholder blur, format AVIF/WebP
- Fonts via `next/font/google` with `display: swap`

## Accessibility
- All decorative elements have `aria-hidden="true"`
- Bottle images have meaningful alt text in Hebrew
- Skip-to-content link
- All interactive elements keyboard-focusable with visible focus rings (1px solid `var(--espresso)`, 4px offset)
- Reduced-motion: if `prefers-reduced-motion`, disable the cross-fade and zoom; show closed bottle in chapters 1-2, open bottle in chapters 3-4 with simple opacity transitions; keep collection pan but reduce duration
- Hebrew set on `<html lang="he" dir="rtl">`
