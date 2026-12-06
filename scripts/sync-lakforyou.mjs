// Pulls the MeAlma collections from lakforyou.com and writes lib/studio/shades.json.
// Run: npm run sync:shades
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'lib/studio/shades.json');
const STORE = 'https://lakforyou.com';

const COLLECTIONS = [
  { family: 'gel-color', handle: 'mealma-לק-גל-מי-אלמה' },
  { family: 'color-rubber-base', handle: 'mealma-ראבר-בייס-בצבע-מי-אלמה' },
  { family: 'base-top', handle: 'mealma-בייס-וטופ-מי-אלמה' },
];

// Names printed on the studio hand photos (the store titles carry only the code).
const NAMES = {
  331: 'Nude Bliss', 330: 'Cream Vanilla', 329: 'Mocha Grey', 328: 'Milky Baby Pink',
  327: 'Deep Eggplant', 326: 'Caramel Latte', 325: 'Dusty Rose', 324: 'Peach Nude',
  323: 'Milky Cream', 300: 'Coconut Milk', 299: 'Bubble Bunny', 224: 'Plum Bordeaux',
  223: 'Malaga Wine', 189: 'Taupe Brown', 188: 'Taupe Gray',
};

// Manual corrections for the hand/interior guess, keyed by product handle → image position.
const KIND_OVERRIDES = {};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url) {
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    const res = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (mealma-landing sync)', accept: 'application/json' },
    });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) {
      const wait = Math.min(Number(res.headers.get('retry-after')) || 30, 120) * 1000 + attempt * 5000;
      console.log(`  ${res.status} — waiting ${Math.round(wait / 1000)}s (attempt ${attempt})`);
      await sleep(wait);
      continue;
    }
    throw new Error(`${res.status} ${url}`);
  }
  throw new Error(`gave up on ${url}`);
}

async function loadColours() {
  const html = await readFile(path.join(ROOT, 'public/colors.html'), 'utf8');
  const map = new Map();
  const plateRe = /<section class="plate" id="([^"]+)">([\s\S]*?)<\/section>/g;
  for (const [, id, body] of html.matchAll(plateRe)) {
    const groupName = (body.match(/<h2>(.*?)<\/h2>/) || [])[1] || '';
    const group = id.replace(/^gel-color-/, '');
    const tipRe = /<g class="tip" data-code="([^"]+)" data-hex="([^"]+)">([\s\S]*?)(?=<g class="tip"|<\/svg>)/g;
    for (const [, code, hex, inner] of body.matchAll(tipRe)) {
      const label = [...inner.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)]
        .map((m) => m[1].replace(/<[^>]+>/g, '').trim())
        .filter((t) => t && t !== code)
        .join(' ');
      map.set(code, { hex, group, groupName, label });
    }
  }
  return map;
}

const fileOf = (src) => decodeURIComponent(src.split('/').pop().split('?')[0]);
// Store naming: FMA*/Ma* = bottle or brush-inside shots, MeAlma-* and UUID names = hands.
const isInterior = (src) => /^F?M[Aa](?!lma)/.test(fileOf(src)) || /back\./i.test(fileOf(src));
const img = (im) => ({ src: im.src, w: im.width, h: im.height });

function codeOf(family, p) {
  const t = p.title.trim();
  if (family === 'color-rubber-base') return (t.match(/RB\s?(\d{3})/i) || [])[1] ? `RB${t.match(/RB\s?(\d{3})/i)[1]}` : p.handle;
  if (family === 'gel-color') return (t.match(/(\d{3})\s*$/) || [])[1] || p.handle;
  return /טופ/.test(t) ? 'top' : /בייס/.test(t) ? 'base' : p.handle;
}

const BASE_TOP_HEX = { top: '#f6f2ee', base: '#efdfd5' };

async function main() {
  const colours = await loadColours();
  const shades = [];
  for (const { family, handle } of COLLECTIONS) {
    const url = `${STORE}/collections/${encodeURIComponent(handle)}/products.json?limit=250`;
    console.log(`→ ${family}`);
    const { products } = await getJson(url);
    console.log(`  ${products.length} products`);
    for (const p of products) {
      const code = codeOf(family, p);
      const c = colours.get(code);
      const v = p.variants[0] || {};
      const [first, ...rest] = p.images;
      let hand = null;
      let interior = null;
      for (const im of rest) {
        const forced = KIND_OVERRIDES[p.handle]?.[im.position];
        const kind = forced || (isInterior(im.src) ? 'interior' : 'hand');
        if (kind === 'hand' && !hand) hand = img(im);
        if (kind === 'interior' && !interior) interior = img(im);
      }
      shades.push({
        id: `${family}-${code}`,
        family,
        code,
        title: p.title.trim(),
        name:
          family === 'base-top'
            ? p.title.split('|')[0].trim()
            : NAMES[code] || c?.label || null,
        hex: c?.hex || BASE_TOP_HEX[code] || null,
        group: family === 'gel-color' ? c?.group || null : family,
        groupName: family === 'gel-color' ? c?.groupName || null : null,
        price: Number(v.price) || 59,
        compareAt: v.compare_at_price ? Number(v.compare_at_price) : null,
        available: v.available !== false,
        isNew: p.tags.some((t) => /new/i.test(t)),
        url: `${STORE}/products/${p.handle}`,
        bottle: first ? img(first) : null,
        hand,
        handStudio: Boolean(hand && hand.w === 1086 && hand.h === 1448 && !/^MeAlma-/.test(fileOf(hand.src))),
        interior,
      });
    }
    await sleep(4000);
  }
  shades.sort((a, b) => a.family.localeCompare(b.family) || a.code.localeCompare(b.code, undefined, { numeric: true }));
  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify({ syncedAt: new Date().toISOString(), shades }, null, 1) + '\n');
  const count = (f) => shades.filter((s) => s.family === f).length;
  console.log(
    `✓ ${shades.length} shades → ${path.relative(ROOT, OUT)} ` +
      `(gel ${count('gel-color')}, rubber ${count('color-rubber-base')}, base/top ${count('base-top')}; ` +
      `${shades.filter((s) => s.hand).length} with hand photos, ${shades.filter((s) => !s.hex).length} without colour)`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
