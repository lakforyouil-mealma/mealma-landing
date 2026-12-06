import data from './shades.json';
import { luminance } from './color';
import type { Shade, StudioFamily } from './types';

/** Hand photos smaller than this look soft on a phone screen: those shades show their bottle instead. */
const MIN_HAND_PX = 1000;

export const SHADES = (data.shades as unknown as Shade[]).map((s) =>
  s.hand && Math.min(s.hand.w, s.hand.h) < MIN_HAND_PX ? { ...s, hand: null, handStudio: false } : s
);

export const FAMILIES: { slug: StudioFamily; label: string }[] = [
  { slug: 'gel-color', label: 'לק ג׳ל' },
  { slug: 'color-rubber-base', label: 'ראבר בייס בצבע' },
  { slug: 'base-top', label: 'בייס וטופ' },
];

export const familyLabel = (f: StudioFamily) => FAMILIES.find((x) => x.slug === f)?.label ?? f;

const GROUP_ORDER = [
  'whites', 'creams', 'nudes', 'pinks', 'reds', 'burgundies', 'oranges',
  'browns', 'purples', 'blues', 'greens', 'greys', 'blacks', 'people-s-choice-collection',
];

export const GEL_GROUPS = GROUP_ORDER.flatMap((slug) => {
  const members = SHADES.filter((s) => s.family === 'gel-color' && s.group === slug);
  if (!members.length) return [];
  const mid = [...members].sort((a, b) => luminance(b.hex!) - luminance(a.hex!))[Math.floor(members.length / 2)];
  return [{ slug, name: members[0].groupName ?? slug, count: members.length, hex: mid.hex! }];
});

const rank = (s: Shade) =>
  FAMILIES.findIndex((f) => f.slug === s.family) * 100 + Math.max(0, GROUP_ORDER.indexOf(s.group ?? ''));

/** Wall order: family, then colour group, then code. */
export const WALL_ORDER = [...SHADES].sort(
  (a, b) => rank(a) - rank(b) || a.code.localeCompare(b.code, undefined, { numeric: true })
);

/**
 * The hero's bottle row, light to dark: only MeAlma's own high-quality studio series (1086×1448).
 * 26 of them share one scene — same hand, tray and box — so the colour spill reads as the nails being painted.
 */
export const HAND_SHADES = SHADES.filter((s) => s.handStudio).sort((a, b) => luminance(b.hex!) - luminance(a.hex!));

// Same-scene studio shots, alternating light and dark so every change is visible.
const AUTOPLAY = ['325', '132', '330', '223', '176', '327', '166', '324', '224', '117', '329', '133'];

/** The studio hand shots the hero cycles through until someone picks a shade. */
export const AUTOPLAY_SHADES = AUTOPLAY.map((c) => SHADES.find((s) => s.family === 'gel-color' && s.code === c)).filter(
  (s): s is Shade => Boolean(s?.hand)
);

export const byId = (id: string | null | undefined) => SHADES.find((s) => s.id === id);

export const shadeTitle = (s: Shade) => (s.family === 'base-top' ? s.name ?? s.title : s.code);

export const shadeSub = (s: Shade) =>
  s.family === 'base-top' ? familyLabel(s.family) : s.name ?? s.groupName ?? familyLabel(s.family);
