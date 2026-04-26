# MeAlma — Asset Manifest

All product assets live in `/assets`. Notes on quality and known issues below.

## Hero Photos

### `bottle-closed.jpg`
- Subject: MeAlma 308 closed bottle, full beauty shot
- Background: pure white (clean)
- Resolution: source ~3000px tall
- **Status:** ✅ Production-ready
- **Use:** Hero scene 1 (closed bottle, opacity 1 from 0–46% scroll)

### `bottle-open.png`
- Subject: MeAlma 308 with brush emerging, color visible inside neck
- Background: **transparent** (already removed)
- Resolution: source ~2700×3600
- **Status:** ✅ Production-ready, but slight artifacting around the brush edge from background removal
- **Use:** Hero scene 2 (open bottle, fades in 38–55%, zoomed at 72–100%)

### `bottle-open-original-bg.jpg`
- Same subject as above but with original gray studio backdrop
- **Status:** Reference only — kept in case the transparent version needs to be re-cut more carefully
- **Use:** Don't ship to production. Keep as backup for re-processing.

## Collection Photo

### `collection-peoples-choice.jpg`
- Subject: 12 bottles in a row, shades 301–312 left-to-right
- Background: light gray studio (NOT pure white — slight cool gray cast)
- Aspect ratio: 3.58:1 (very wide)
- Source resolution: 4535×1266
- **Status:** ⚠️ Background should ideally be removed or color-matched to cream `#F5EFE7`. Currently the gray studio background creates a slight color seam against the page background.
- **Use:** People's Choice Collection horizontal pan section
- **Recommendation for production:** run through remove.bg or similar, then place against the page's cream background. OR re-shoot on white.

## What's Missing (decided to ship without for v1)

### Cap-only photo (for true unscrew animation)
- Tried generating via image AI — quality wasn't good enough
- Decision: skip the literal "cap unscrews" motion. The cross-fade + blur transition between closed and open bottles reads as transformation and is acceptable.

### Tilted bottle showing color
- Originally planned for scene 4
- Decision: replaced with a zoom-into-brush on the open bottle photo. Works because the brush + neck of the open bottle clearly shows the gel color.

### Other shade close-ups
- Only have 308 in close-up form
- Decision: ship v1 with 308 as the hero shade. Add a shade-switcher or per-shade pages in v2.

### Lifestyle / hand shots
- None available
- Decision: ship v1 product-only. The clinical-luxury aesthetic actually works better without lifestyle imagery on the hero. Consider for v2 in a separate "in use" section.

## File Sizes & Optimization

For production, run all images through:
1. Resize: hero images max 1600px on longest edge, collection max 3000px wide
2. Convert to AVIF + WebP fallbacks via `next/image`
3. Strip EXIF metadata

Current file sizes (raw):
- `bottle-closed.jpg`: 233 KB
- `bottle-open.png`: 4.9 MB ← needs heavy optimization, ideally re-export at lower bit depth
- `collection-peoples-choice.jpg`: 816 KB
- `bottle-open-original-bg.jpg`: 386 KB
