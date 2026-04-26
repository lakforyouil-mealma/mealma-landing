import sharp from 'sharp';
import { mkdir, copyFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = join(ROOT, 'mealma-handoff', 'assets');
const OUT = join(ROOT, 'public', 'images');

async function ensureDir(p) {
  if (!existsSync(p)) await mkdir(p, { recursive: true });
}

async function logSize(path, label) {
  try {
    const s = await stat(path);
    console.log(`  ${label}: ${(s.size / 1024).toFixed(1)} KB`);
  } catch {}
}

async function main() {
  await ensureDir(OUT);

  // bottle-closed.png — transparent background version
  const closedSrc = join(SRC, 'bottle-closed-transperant.png');
  const closedOut = join(OUT, 'bottle-closed.png');
  await sharp(closedSrc)
    .resize({ width: 1400, withoutEnlargement: true })
    .png({ quality: 85, compressionLevel: 9, palette: false })
    .toFile(closedOut);
  console.log('bottle-closed.png (transparent) →');
  await logSize(closedOut, 'output');

  // bottle-open.png — 4.9MB, compress aggressively while keeping transparency
  const openSrc = join(SRC, 'bottle-open.png');
  const openOut = join(OUT, 'bottle-open.png');
  await sharp(openSrc)
    .resize({ width: 1400, withoutEnlargement: true })
    .png({ quality: 85, compressionLevel: 9, palette: false })
    .toFile(openOut);
  console.log('bottle-open.png →');
  await logSize(openOut, 'output');

  // collection-peoples-choice.jpg — keep wide
  const colSrc = join(SRC, 'collection-peoples-choice.jpg');
  const colOut = join(OUT, 'collection-peoples-choice.jpg');
  await sharp(colSrc)
    .resize({ width: 3000, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(colOut);
  console.log('collection-peoples-choice.jpg →');
  await logSize(colOut, 'output');

  // Base + Top Coat (closed/open)
  const bases = [
    { src: 'base closed.png', out: 'base-closed.png' },
    { src: 'base open.png', out: 'base-open.png' },
    { src: 'top closed.png', out: 'top-closed.png' },
    { src: 'top open.png', out: 'top-open.png' },
    { src: 'polygel.png', out: 'polygel.png' },
  ];
  for (const b of bases) {
    const srcPath = join(SRC, b.src);
    if (!existsSync(srcPath)) continue;
    const outPath = join(OUT, b.out);
    await sharp(srcPath)
      .resize({ width: 1400, withoutEnlargement: true })
      .png({ quality: 85, compressionLevel: 9, palette: false })
      .toFile(outPath);
    console.log(`${b.src} →`);
    await logSize(outPath, 'output');
  }

  // Logos — keep transparency, resize to reasonable display sizes
  const logos = [
    { src: 'logo-black.png', out: 'logo-black.png', width: 800 },
    { src: 'logo-white.png', out: 'logo-white.png', width: 800 },
  ];
  for (const l of logos) {
    const srcPath = join(ROOT, l.src);
    if (!existsSync(srcPath)) continue;
    const outPath = join(OUT, l.out);
    await sharp(srcPath)
      .resize({ width: l.width, withoutEnlargement: true })
      .png({ quality: 92, compressionLevel: 9 })
      .toFile(outPath);
    console.log(`${l.src} →`);
    await logSize(outPath, 'output');
  }

  console.log('\n✓ Asset optimization complete');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
