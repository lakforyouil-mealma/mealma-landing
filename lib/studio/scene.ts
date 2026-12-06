/**
 * The AI colour scene in the /studio hero: one photo of a hand and six MeAlma bottles, made once per shade and
 * pixel-aligned (docs/studio-scene-prompts.md), plus a camera move into a close-up of the hand.
 * Assets: `npm run build:scene` → public/studio/scene + scene.json (edge colours).
 *
 * Positions are fractions of the photo (x from the left, y from the top), measured on the 325 masters;
 * every shade's photo shares them.
 */
import data from './scene.json';
import { byId } from './shades';
import type { Shade } from './types';

export type SceneView = 'wide' | 'close';
export type Orientation = 'wide' | 'tall';

/**
 * Phones, portrait tablets and squarish windows get the 9:16 photos; the CSS switches layout on the same query
 * (studio.css → `.sc`).
 */
export const TALL_QUERY = '(max-aspect-ratio: 5/4)';

/** The shade the scene opens on. */
export const SCENE_START = '325';

const DIR = '/studio/scene';
const WIDTHS: Record<Orientation, [number, number]> = { wide: [1600, 2560], tall: [1080, 1440] };

/** Public file prefix for a view in an orientation. */
const prefix = (view: SceneView, o: Orientation) => (view === 'wide' ? (o === 'wide' ? 'wide' : 'tall') : o === 'wide' ? 'close' : 'close-tall');

export function srcSet(view: SceneView, o: Orientation, code: string) {
  return WIDTHS[o].map((w) => `${DIR}/${prefix(view, o)}-${code}-${w}.webp ${w}w`).join(', ');
}
export const fallbackSrc = (view: SceneView, o: Orientation, code: string) => `${DIR}/${prefix(view, o)}-${code}-${WIDTHS[o][0]}.webp`;
export const videoSrc = (dir: 'in' | 'out', o: Orientation, code: string) => `${DIR}/${dir}${o === 'tall' ? '-tall' : ''}-${code}.mp4`;

export interface SceneShade {
  code: string;
  shade: Shade;
  /** Colour at the top and bottom edge of each photo — fills any space around the photo seamlessly. */
  edges: Record<'wide' | 'tall' | 'close' | 'close-tall', [string, string]>;
}

type Edges = SceneShade['edges'];
const EDGES = data.edges as unknown as Record<string, Edges>;

/** The six shades, in bottle order from right to left (light to dark). */
export const SCENE: SceneShade[] = data.codes.flatMap((code) => {
  const shade = byId(`gel-color-${code}`);
  return shade ? [{ code, shade, edges: EDGES[code] }] : [];
});

export const edgeKey = (view: SceneView, o: Orientation) => prefix(view, o) as keyof Edges;

type Pt = [number, number];
interface Layout {
  /** Bottle centres, same order as SCENE. */
  bottles: number[];
  /** Bottle hit box: half width, top of the cap, bottom of the swatch disc. */
  half: number;
  top: number;
  bottom: number;
  /** Centre line of the swatch discs (where an automatic colour change spreads from) and of the labels below. */
  disc: number;
  label: number;
  /** Outline of the hand — tapping inside it moves the camera in. */
  hand: Pt[];
  /** The "try it on" hotspot, on the back of the hand. */
  hint: Pt;
}

export const LAYOUT: Record<Orientation, Layout> = {
  wide: {
    bottles: [0.852, 0.711, 0.57, 0.43, 0.289, 0.148],
    half: 0.056,
    top: 0.39,
    bottom: 0.905,
    disc: 0.86,
    label: 0.918,
    hand: [[0, 0], [0.25, 0], [0.33, 0.06], [0.4, 0.13], [0.43, 0.27], [0.4, 0.31], [0.33, 0.37], [0.27, 0.37], [0.1, 0.25], [0, 0.22]],
    hint: [0.2, 0.13],
  },
  tall: {
    bottles: [0.892, 0.736, 0.58, 0.424, 0.268, 0.112],
    half: 0.07,
    top: 0.525,
    bottom: 0.712,
    disc: 0.695,
    label: 0.718,
    hand: [[0, 0.255], [0.37, 0.245], [0.6, 0.29], [0.76, 0.34], [0.79, 0.4], [0.62, 0.465], [0.5, 0.455], [0.33, 0.4], [0, 0.4]],
    hint: [0.3, 0.335],
  },
};

const pct = (v: number) => `${+(v * 100).toFixed(2)}%`;
/** The hand outline as a CSS clip-path. */
export const handPath = (o: Orientation) => `polygon(${LAYOUT[o].hand.map(([x, y]) => `${pct(x)} ${pct(y)}`).join(', ')})`;
