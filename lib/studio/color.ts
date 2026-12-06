type Rgb = [number, number, number];

const FALLBACK = '#e8dcd3';
const CREAM = '#f5efe7';
const ESPRESSO = '#2a1f18';
const IVORY = '#fff8f3';

export function hexToRgb(hex: string): Rgb {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
}

/** Blend `a` toward `b`; t=0 → a, t=1 → b. */
export function mix(a: string, b: string, t: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as Rgb);
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Text colours for a ground: ivory on dark grounds, espresso on light ones. */
export function inkOn(bg: string) {
  const dark = contrast(bg, IVORY) > contrast(bg, ESPRESSO);
  const ink = dark ? IVORY : ESPRESSO;
  return { dark, ink, inkSoft: rgba(ink, dark ? 0.8 : 0.72), line: rgba(ink, 0.24) };
}

export interface Palette {
  shade: string;
  room: string;
  ink: string;
  inkSoft: string;
  line: string;
  surface: string;
  glow: string;
  tint: string;
  wall: string;
  dark: boolean;
}

/** The colours a page area takes on when a shade is selected. */
export function paletteOf(hex: string | null | undefined): Palette {
  const shade = hex || FALLBACK;
  const L = luminance(shade);
  const room =
    L > 0.8 ? mix(shade, '#d6c4b8', 0.45) : L > 0.45 ? mix(shade, CREAM, 0.1) : mix(shade, '#140d0b', 0.1);
  const dark = contrast(room, IVORY) > contrast(room, ESPRESSO);
  const ink = dark ? IVORY : ESPRESSO;
  return {
    shade,
    room,
    ink,
    inkSoft: rgba(ink, dark ? 0.74 : 0.68),
    line: rgba(ink, 0.18),
    surface: dark ? mix(room, '#ffffff', 0.1) : mix(room, '#ffffff', 0.5),
    glow: rgba(dark ? mix(shade, '#ffffff', 0.25) : shade, dark ? 0.45 : 0.7),
    tint: mix(shade, '#ffffff', L > 0.8 ? 0.35 : 0.72),
    wall: mix(room, CREAM, 0.88),
    dark,
  };
}

export function paletteVars(p: Palette): Record<string, string> {
  return {
    '--shade': p.shade,
    '--room': p.room,
    '--ink': p.ink,
    '--ink-soft': p.inkSoft,
    '--line': p.line,
    '--surface': p.surface,
    '--glow': p.glow,
    '--tint': p.tint,
    '--wall': p.wall,
  };
}
