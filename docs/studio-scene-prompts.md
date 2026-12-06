# MeAlma colour scene: AI prompt pack (VERNIS-style hero)

This pack builds the hero for `/studio` that works like the VERNIS concept (ascentastudio.com/vernis):

1. You tap a bottle in the row. The nails on the hand repaint in that colour, with the colour spreading from the bottle.
2. You tap the hand. The camera moves in to a close-up of the hand, with the chosen bottle beside it.
3. Back: the camera moves out again.

The whole effect depends on **one scene, generated once and then only recoloured**. Every image of a shade must be the same picture as every other, except for the nail colour and the background tint. If the hand or the bottles move even slightly between shades, the effect breaks.

- **Images:** Nano Banana (Gemini image), newest version, at 4K. VERNIS used Nano Banana 2.1.
- **Video:** Kling in *Start & End Frame* mode (VERNIS used Kling 4.0), or Google Veo with *first + last frame*.

---

## The 6 shades in the scene

These go right to left, because the site is in Hebrew and reads from the right. Like VERNIS, the set runs light to dark. All six have a high-quality MeAlma studio photo to use as the colour reference.

| # (from right) | Code | Name | Nail colour | Background tint (site room colour) |
|---|---|---|---|---|
| 1 | 323 | Milky Cream | `#ece3de` | `#ede4df` |
| 2 | 331 | Nude Bliss | `#edb8b5` | `#eebeba` |
| 3 | 325 | Dusty Rose | `#c6acb0` | `#b49ca0` |
| 4 | 132 | Strawberry red | `#d5404d` | `#c23b46` |
| 5 | 223 | Malaga Wine | `#7c011c` | `#72021a` |
| 6 | 327 | Deep Eggplant | `#3a2e2f` | `#362b2b` |

Hex values are a guide for the AI. It won't hit them exactly, and that's fine: I'll read the real background colour from each final photo and match the website to it.

**Want different shades?** Swap any code for another one from the studio series. The studio series is: 117, 118, 132, 133, 165, 166, 174–177, 179, 186–189, 223, 224, 299, 300, 323–331. Keep the light-to-dark order.

### Reference images to download (from lakforyou.com)

**Hand and nail colour.** These MeAlma studio photos give the true colour of each shade:

- 323: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/1F2D4A9D-475B-411C-A45E-AF7627C1AA29.png
- 331: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/A0E5EC1C-0B80-48DC-8A95-EC08E6F763F6.png
- 325: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/53902537-1EFE-4793-91EF-9A56C7E1570E.png
- 132: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/011BBB4F-C18F-4DE3-9D45-231E7CBBECA8.png
- 223: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/2B341533-3ACA-4B22-9B4D-11ECE2EFDD8C.png
- 327: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/C17292E1-2A67-4432-880D-21E0219091AA.png

**Bottles:**

- 323: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA323_c7939dee-3fc1-4dc9-b31e-333ab5ddff34.webp
- 331: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA331_f18e53fe-58d3-444b-ad35-e9b5ddbc2842.webp
- 325: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA325_635f6479-d65a-4e1c-b31d-a111634ff513.webp
- 132: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA132_97072e91-99fc-4e8e-9d07-3b09001b2ac4.webp
- 223: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA223_70830d63-dbba-4700-9f5b-b8a2613c760b.webp
- 327: https://cdn.shopify.com/s/files/1/0540/1332/9579/files/FMA327_f2df8574-06ff-475b-86d7-e30107e51a24.webp

> **Important about the bottle:** a MeAlma bottle is **opaque**. It has a tall matte nude-beige cap and a body that fades from warm beige to white. You can't see the polish inside; the colour shows only on the small number label. All six bottles look almost the same from a distance. That is why every prompt adds **a round glossy colour swatch disc in front of each bottle**. Without the disc, people can't tell which bottle is which.

---

## Step 1: master wide shot, desktop (16:9)

Make this image once and keep regenerating until it's perfect. Every other image is built from it, so take your time here.

**Attach:** the 325 hand photo (image 1), then the six bottle photos (images 2–7).

```
Use the attached images as exact references.
Image 1 is a MeAlma studio photo: copy this hand exactly — skin tone, slim elegant fingers, short squoval nails with a glossy gel finish, clean natural cuticles.
Images 2–7 are MeAlma gel polish bottles: copy the bottle design exactly — an OPAQUE bottle with a tall matte nude-beige cap, the body fading from warm beige at the top to white at the bottom, the "MeAlma — Designed for Perfection" logo, a small coloured label with the shade number, and "Gel Color 18ml". The bottle is not transparent: the polish colour is visible only on the small label.

Create a photorealistic high-end beauty product photograph, 16:9, 4K.
Camera about 30° above the surface, looking slightly down. A seamless matte surface that curves up into the background, all one soft dusty-rose colour (about #b49ca0), no visible horizon line.
A woman's hand rests flat and relaxed on the surface in the upper-left part of the frame, the wrist entering from the left edge, fingers pointing to the right. Her nails are painted MeAlma 325 Dusty Rose (#c6acb0): glossy, perfectly even, clean.
In the lower third, a perfectly straight row of six MeAlma bottles, evenly spaced across the frame, all the same size, facing the camera at the same angle, labels readable. From RIGHT to LEFT the label numbers are: 323, 331, 325, 132, 223, 327.
In front of each bottle lies a small round glossy swatch disc painted in that bottle's colour: 323 milky cream #ece3de, 331 nude pink #edb8b5, 325 dusty rose #c6acb0, 132 strawberry red #d5404d, 223 deep wine #7c011c, 327 deep eggplant #3a2e2f.
Soft diffused studio light from the top left, soft realistic shadows, everything in sharp focus. Minimal, premium, editorial.
Leave clean empty surface above the hand on the right side and along the bottom edge (website text goes there).
Nothing else in the frame: no jewellery, no props, no added text, no watermark.
```

**Check before moving on:**

- The hand has 5 fingers that look natural.
- All 6 label numbers are correct and in the right order.
- The swatch discs are in the right colours.
- The bottles are all the same size, in a straight line.

---

## Step 1b: master wide shot, mobile (9:16)

**Attach:** the approved 16:9 master (image 1).

```
Image 1 is the approved scene. Recreate the SAME scene with the SAME hand, nails, six bottles, swatch discs, surface colour and lighting, recomposed for a vertical 9:16 phone screen, 4K:
camera pulled further back so all six bottles fit across the width with a small margin on both sides; the bottle row sits just below the middle of the frame; the hand rests above the row with its fingertips near the centre of the frame;
plain empty surface across the top fifth (for the header) and the bottom fifth (for the buy panel).
Bottle order from right to left stays 323, 331, 325, 132, 223, 327. Photorealistic, everything sharp, no added text.
```

---

## Step 2: one version per shade (recolour only)

Do this 5 times for desktop and 5 times for mobile, once for each shade other than 325.

**Always edit the master from Step 1 / 1b**, never the previous edit. Each edit drifts a little, and chaining edits adds the drift up.

**Attach:** the master (image 1) and the studio hand photo of the new shade (image 2).

```
Edit image 1. Image 2 is a photo of the real MeAlma [CODE] [NAME] gel polish on nails.
Change ONLY these two things:
1. The polish on all five nails → exactly the colour and glossy finish of the nails in image 2 (about [NAIL HEX]).
2. The surface and background → one soft tone of that same colour (about [ROOM HEX]), with the same light and shadows as now.
Everything else must stay pixel-identical: the hand's position and finger shapes, the six bottles and their labels, the swatch discs, the camera angle, crop, lighting, reflections and shadows. Do not move, add, remove or resize anything.
```

Fill in `[CODE] [NAME] [NAIL HEX] [ROOM HEX]` from the shade table. For example:
`MeAlma 132 strawberry red` · `#d5404d` · `#c23b46`.

**Check:** open the master and the new image on top of each other and switch between them. Only the nails and the background should change. If the hand or the bottles jump, regenerate.

---

## Step 3: close-up of the hand (where the camera ends up)

### 3a. Close-up master: 325, desktop 16:9, then mobile 9:16

**Attach:** the 325 wide shot (image 1).

```
Image 1 is the wide shot. Create the close-up the camera sees after moving in towards the hand:
the same hand with the same MeAlma 325 Dusty Rose nails, the same surface colour and light, now seen from slightly above; the hand fills about two thirds of the frame, fingers pointing right;
the MeAlma 325 bottle stands just beyond the fingertips, its label "325" readable, with its round dusty-rose swatch disc in front of it.
Photorealistic, 16:9 (then a second version at 9:16 with the hand vertical, fingers pointing up), 4K, everything sharp, no added text.
```

### 3b. One close-up per shade

Do this once for each of the other 5 shades, at both sizes.

**Attach:** the close-up master (image 1) and the studio hand photo of the new shade (image 2).

```
Edit image 1. Image 2 is the real MeAlma [CODE] [NAME] polish on nails.
Change ONLY: (1) the nail polish → exactly the colour in image 2 (about [NAIL HEX]); (2) the surface and background → a soft tone of that colour (about [ROOM HEX]); (3) the number on the bottle's small label → "[CODE]", and the swatch disc in front of the bottle → the same colour as the nails.
Everything else stays pixel-identical: hand position, fingers, bottle shape and position, camera, crop, light and shadows.
```

If the label number keeps coming out wrong, drop the bottle from the close-up and ask for **just the hand**. The website will place the real product photo beside it instead.

---

## Step 4: the camera move (video)

Make one clip per shade per orientation: 6 desktop and 6 mobile.

In Kling, choose **Start & End Frame** (in Veo, *first and last frame*):

- **Start frame:** wide shot of the shade (Step 2)
- **End frame:** close-up of the same shade (Step 3)
- **Length:** the shortest available (5 s). I'll trim and speed it up on the site.
- **Quality:** 1080p or higher. Same aspect as the frames.

```
A slow, smooth camera push-in from the first frame to the last frame, ending exactly on the last frame.
The hand stays completely still — no finger movement. The bottles stay still.
The nail colour and the background colour never change. No flicker, no morphing, no new objects, no text.
Soft, constant studio light. Cinematic, gentle ease-in and ease-out.
```

**Negative prompt** (if the tool has one):

```
hand moving, finger twitch, extra fingers, colour shift, flicker, morphing bottles, changing label text, camera shake, zoom pulse
```

You don't need to make the return trip. I'll make it by playing each clip backwards (ffmpeg).

---

## Step 5: hand it over

Put the files in `public/studio/scene/` in this project, named like this (`[code]` = 323, 331, …):

| File | What it is |
|---|---|
| `wide-[code].png` | Step 2, desktop 16:9 |
| `wide-m-[code].png` | Step 2, mobile 9:16 |
| `close-[code].png` | Step 3, desktop 16:9 |
| `close-m-[code].png` | Step 3, mobile 9:16 |
| `in-[code].mp4` | Step 4, desktop |
| `in-m-[code].mp4` | Step 4, mobile |

That's 24 images and 12 videos in total.

Then I'll do the rest:

- convert everything to light web formats;
- make the reverse videos;
- measure where each bottle and the hand sit in the photo, so they become the tap targets;
- check that all versions line up;
- build the hero.

The colour spill effect already exists on `/studio`. With perfectly aligned images it will look exactly like the nails being painted.

## Quick quality checklist

- [ ] The nails in each image match the real MeAlma studio photo of that code side by side. Colour is what customers buy, so reject anything that's off.
- [ ] The hand has 5 natural fingers and the same pose in every shade.
- [ ] The bottle labels read 323 · 331 · 325 · 132 · 223 · 327, from right to left.
- [ ] Nothing moves between shades except the nails and the background.
- [ ] The videos start and end exactly on their frames, with no colour change along the way.
