/**
 * Add to bag: an open MeAlma box pops up by the button that was pressed, the shade's bottle hops out of the button
 * and drops into it, then the box flies into the bag — the header bag while the hero is on screen, otherwise the
 * bottom bag bar. Adding again while the box is still out drops the next bottle into the same box.
 *
 * Box: public/studio/box.webp (from docs/studio-box-prompt.md, trimmed to the box). The bottle is drawn between two
 * copies of it; the front copy is clipped to the front wall, so the bottle sinks in behind it.
 * Bottle: the lakforyou product photo — every shade's photo has the same layout, so one outline cuts each one out.
 */
import type { Shade } from '@/lib/studio/types';

const BOX_SRC = '/studio/box.webp';
const BOX_RATIO = 673 / 520; // height / width
/** Top edge of the front wall (its white cardboard edge included), as a fraction of the box height. */
const RIM = 0.532;
const FRONT = `inset(${RIM * 100}% 0 0 0)`;

/** The part of the product photo that holds the bottle (fractions of the photo); base and top coat sit further right. */
const CROP = { x: 0.09, w: 0.5, y: 0.012, h: 0.95 };
const BASE_TOP_SHIFT = 0.158;
/** Bottle outline in % of that crop, traced from the photos. */
const OUTLINE =
  'polygon(45.2% 0.5%, 29.2% 1%, 26.8% 1.5%, 25.6% 2.4%, 22.2% 23.4%, 17.3% 47.3%, 17.5% 47.8%, 24.2% 48.3%, 10% 49.7%, ' +
  '4.7% 51%, 2.2% 52.6%, 2.6% 91.1%, 4.5% 92.4%, 10.3% 94.3%, 10.7% 95.8%, 12.6% 96.9%, 22.1% 98.8%, 38.7% 99.6%, ' +
  '58.1% 99.6%, 77% 98.8%, 83.7% 98%, 86.7% 97.3%, 88.4% 95.8%, 88.9% 94.3%, 93.9% 92.8%, 96.1% 91.5%, 96.7% 90.1%, ' +
  '97.6% 52.8%, 96.6% 51.7%, 91.1% 50%, 77.2% 48.5%, 80.3% 48.2%, 80.4% 47.2%, 75.6% 2.4%, 73.8% 1.5%, 70.6% 1.1%, 52.5% 0.5%)';

/** Where bottles stand in the box (centre, as a fraction of its width) and how they lean. */
const SLOTS = [
  { x: 0.5, r: -4 },
  { x: 0.32, r: 7 },
  { x: 0.68, r: -8 },
];
const BOTTLE_W = 0.25; // of the box width

const POP = 420;
const FLIGHT = 540;
const DROP = 230;
const SETTLE = 380;
const HOLD = 340;
const EXIT = 600;
const EASE = 'cubic-bezier(.32,.72,0,1)';

interface Box {
  root: HTMLDivElement;
  box: HTMLDivElement;
  shadow: HTMLDivElement;
  x: number;
  y: number;
  w: number;
  h: number;
  used: number;
  pending: number;
  leaving: boolean;
  timer?: number;
}

let current: Box | null = null;

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const done = (a: Animation) => a.finished.then(() => true, () => false);
const shopify = (src: string, width: number) => `${src}${src.includes('?') ? '&' : '?'}width=${width}`;

/** Warm the box image so the first add shows it at once. */
export function preloadBox() {
  if (typeof window !== 'undefined') new Image().src = BOX_SRC;
}

function visibleCentre(el: Element | null) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const on = r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  return on ? { x: r.left + r.width / 2, y: r.top + r.height / 2, el } : null;
}

function bagTarget() {
  return (
    visibleCentre(document.querySelector('.st-bagbtn')) ??
    visibleCentre(document.querySelector('.bag-sum b')) ?? { x: window.innerWidth / 2, y: window.innerHeight - 42, el: null }
  );
}

function img(src: string, className: string) {
  const i = document.createElement('img');
  i.src = src;
  i.alt = '';
  i.decoding = 'async';
  i.draggable = false;
  i.className = className;
  return i;
}

/** A new box next to the button: above it if there is room, otherwise below. */
function openBox(a: DOMRect): Box {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.round(Math.min(168, Math.max(112, vw * 0.3)));
  const h = Math.round(w * BOX_RATIO);
  const m = 12;
  const x = Math.round(Math.min(vw - m - w, Math.max(m, a.left + a.width / 2 - w / 2)));
  let y = a.top - 16 - h;
  if (y < 72) y = a.bottom + 16;
  y = Math.round(Math.min(vh - m - h, Math.max(m, y)));

  const root = document.createElement('div');
  root.className = 'st-boxfx';
  root.setAttribute('aria-hidden', 'true');
  root.style.cssText = `transform:translate(${x}px,${y}px);width:${w}px;height:${h}px`;
  const shadow = document.createElement('div');
  shadow.className = 'st-boxfx-shadow';
  const box = document.createElement('div');
  box.className = 'st-boxfx-box';
  const front = img(BOX_SRC, 'st-boxfx-front');
  front.style.clipPath = FRONT;
  box.append(img(BOX_SRC, 'st-boxfx-back'), front);
  root.append(shadow, box);
  document.body.appendChild(root);

  box.animate(
    [
      { transform: 'translateY(28px) scale(0.5)', opacity: 0 },
      { transform: 'translateY(-6px) scale(1.04)', opacity: 1, offset: 0.62 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: POP, easing: 'cubic-bezier(.3,.7,.4,1)' }
  );
  shadow.animate([{ opacity: 0, transform: 'scale(0.4)' }, { opacity: 1, transform: 'none' }], { duration: POP, easing: EASE });

  return { root, box, shadow, x, y, w, h, used: 0, pending: 0, leaving: false };
}

async function dropBottle(b: Box, a: DOMRect, slot: (typeof SLOTS)[number], shade: Shade) {
  const photo = shade.bottle!;
  const bw = b.w * BOTTLE_W;
  const bh = bw / ((CROP.w * photo.w) / (CROP.h * photo.h));
  const left = CROP.x + (shade.family === 'base-top' ? BASE_TOP_SHIFT : 0);

  const el = document.createElement('span');
  el.className = 'st-boxfx-bottle';
  el.style.width = `${bw}px`;
  el.style.height = `${bh}px`;
  el.style.clipPath = OUTLINE;
  el.style.opacity = '0';
  const pic = img(shopify(photo.src, 360), '');
  pic.style.cssText = `width:${100 / CROP.w}%;height:${100 / CROP.h}%;left:${(-left / CROP.w) * 100}%;top:${(-CROP.y / CROP.h) * 100}%`;
  el.append(pic);
  b.box.append(el);

  // Let the box land first; give the photo a moment to arrive.
  await Promise.all([wait(POP * 0.45), Promise.race([pic.decode().catch(() => {}), wait(400)])]);

  const at = (cx: number, cy: number, s: number, r: number) => `translate(${cx - bw / 2}px, ${cy - bh / 2}px) rotate(${r}deg) scale(${s})`;
  const sx = a.left + a.width / 2 - b.x;
  const sy = a.top + a.height / 2 - b.y;
  const tx = slot.x * b.w;
  const rim = RIM * b.h;
  const hover = rim - 0.04 * b.h - bh / 2; // bottom just clear of the front wall
  const rest = rim + 0.02 * bh; // centre a touch below the rim: the cap and shoulders stay out
  const apex = Math.min(hover - 0.2 * b.h, sy - 40);
  const lean = Math.max(-12, Math.min(12, ((tx - sx) / b.w) * 10));

  const fly = el.animate(
    [
      { transform: at(sx, sy, 0.35, 0), opacity: 0 },
      { transform: at(sx, sy - 16, 0.8, lean * 0.4), opacity: 1, offset: 0.16 },
      { transform: at(sx + (tx - sx) * 0.6, apex, 1, lean), opacity: 1, offset: 0.64 },
      { transform: at(tx, hover, 1, slot.r * 0.5), opacity: 1 },
    ],
    { duration: FLIGHT, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'forwards' }
  );
  if (!(await done(fly))) return;

  // Clear of the rim: from here on the front wall covers it.
  el.style.zIndex = '2';
  const fall = el.animate(
    [
      { transform: at(tx, hover, 1, slot.r * 0.5), opacity: 1 },
      { transform: at(tx, rest, 1, slot.r), opacity: 1 },
    ],
    { duration: DROP, easing: 'cubic-bezier(.55,0,1,.45)', fill: 'forwards' }
  );
  if (!(await done(fall))) return;
  fly.cancel();

  el.animate(
    [
      { transform: at(tx, rest, 1, slot.r), opacity: 1 },
      { transform: at(tx, rest - 0.06 * bh, 1, slot.r * 0.6), opacity: 1, offset: 0.38 },
      { transform: at(tx, rest, 1, slot.r), opacity: 1 },
    ],
    { duration: SETTLE, easing: EASE, fill: 'forwards' }
  );
  fall.cancel();
  b.box.animate(
    [
      { transform: 'none' },
      { transform: 'scale(1.06, 0.92)', offset: 0.24 },
      { transform: 'scale(0.98, 1.03)', offset: 0.6 },
      { transform: 'none' },
    ],
    { duration: SETTLE, easing: 'ease-out' }
  );
  await wait(SETTLE);
}

function close(b: Box) {
  b.leaving = true;
  if (current === b) current = null;
  const t = bagTarget();
  const s = 0.12;
  // The box scales about its bottom centre; land its middle on the bag.
  const dx = t.x - (b.x + b.w / 2);
  const dy = t.y - (b.y + b.h) + (s * b.h) / 2;
  b.shadow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' });
  const exit = b.box.animate(
    [
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(-12px) scale(1.04)', opacity: 1, offset: 0.2 },
      { transform: `translate(${dx}px, ${dy}px) scale(${s * 1.3})`, opacity: 1, offset: 0.88 },
      { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0 },
    ],
    { duration: EXIT, easing: 'cubic-bezier(.5,0,.25,1)', fill: 'forwards' }
  );
  void done(exit).then((ok) => {
    b.root.remove();
    if (ok)
      t.el?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], {
        duration: 340,
        easing: EASE,
      });
  });
}

export function dropInBox(from: Element, shade: Shade) {
  if (typeof window === 'undefined' || !('animate' in Element.prototype) || !shade.bottle) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const a = from.getBoundingClientRect();
  if (!current || current.leaving || current.used >= SLOTS.length) current = openBox(a);
  const b = current;
  const slot = SLOTS[b.used++];
  b.pending++;
  window.clearTimeout(b.timer);
  void dropBottle(b, a, slot, shade)
    .catch(() => {})
    .finally(() => {
      if (--b.pending === 0 && !b.leaving) b.timer = window.setTimeout(() => close(b), HOLD);
    });
}
