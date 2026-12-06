#!/usr/bin/env node
/**
 * Turns the AI-generated MeAlma colour scene (docs/studio-scene-prompts.md) into web assets for /studio.
 *
 *   npm run build:scene -- "<folder with wide-323.png, close-m-327.png, in-132.mp4 …>"
 *
 * Writes:
 *   public/studio/scene/{wide,tall,close,close-tall}-<code>-<width>.webp   two widths per image
 *   public/studio/scene/{in,out}[-tall]-<code>.mp4                         camera move in, and reversed out
 *   lib/studio/scene.json                                                  edge colours per image (for the bars
 *                                                                          around the photo) + the shade order
 * Needs ffmpeg on the PATH (videos) and sharp (already in node_modules via Next).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/studio/scene');
const MANIFEST = path.join(ROOT, 'lib/studio/scene.json');

// Right-to-left order of the bottles in the photos (see the prompt pack).
const CODES = ['323', '331', '325', '132', '223', '327'];
// source prefix → public prefix, widths
const IMAGES = [
  { src: 'wide', out: 'wide', widths: [1600, 2560] },
  { src: 'wide-m', out: 'tall', widths: [1080, 1440] },
  { src: 'close', out: 'close', widths: [1600, 2560] },
  { src: 'close-m', out: 'close-tall', widths: [1080, 1440] },
];
const VIDEOS = [
  { src: 'in', out: '', scale: '1600:-2', crf: 24 },
  { src: 'in-m', out: '-tall', scale: '1080:-2', crf: 26 },
];
// The AI clips are 5 s; the site plays them twice as fast.
const SPEED = 2;

const src = process.argv[2];
if (!src || !existsSync(src)) {
  console.error('usage: npm run build:scene -- "<folder with the scene files>"');
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });

const hex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

/** Average colour of a horizontal band (fractions of the height), middle 60% of the width. */
async function band(file, y0, y1) {
  const img = sharp(file);
  const { width, height } = await img.metadata();
  const top = Math.round(height * y0);
  const h = Math.max(1, Math.round(height * (y1 - y0)));
  const { data } = await sharp(file)
    .extract({ left: Math.round(width * 0.2), top, width: Math.round(width * 0.6), height: h })
    .resize(1, 1, { kernel: 'cubic' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return hex(data[0], data[1], data[2]);
}

const kb = (f) => Math.round(statSync(f).size / 1024);
const manifest = { codes: CODES, edges: {} };
let total = 0;

for (const code of CODES) {
  manifest.edges[code] = {};
  for (const { src: s, out, widths } of IMAGES) {
    const file = path.join(src, `${s}-${code}.png`);
    if (!existsSync(file)) throw new Error(`missing ${file}`);
    for (const w of widths) {
      const dest = path.join(OUT, `${out}-${code}-${w}.webp`);
      await sharp(file).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(dest);
      total += kb(dest);
    }
    manifest.edges[code][out] = [await band(file, 0, 0.02), await band(file, 0.98, 1)];
  }
  for (const { src: s, out, scale, crf } of VIDEOS) {
    const file = path.join(src, `${s}-${code}.mp4`);
    if (!existsSync(file)) throw new Error(`missing ${file}`);
    const enc = ['-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    const vf = `setpts=PTS/${SPEED},fps=30,scale=${scale}`;
    const inDest = path.join(OUT, `in${out}-${code}.mp4`);
    const outDest = path.join(OUT, `out${out}-${code}.mp4`);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', file, '-vf', vf, ...enc, inDest]);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', file, '-vf', `reverse,${vf}`, ...enc, outDest]);
    total += kb(inDest) + kb(outDest);
  }
  console.log(`✓ ${code}`);
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`✓ public/studio/scene — ${(total / 1024).toFixed(1)} MB · lib/studio/scene.json`);
