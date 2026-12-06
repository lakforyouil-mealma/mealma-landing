'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CldImage } from 'next-cloudinary';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { useBag } from '@/lib/studio/bag';
import { inkOn } from '@/lib/studio/color';
import {
  LAYOUT,
  SCENE,
  SCENE_START,
  TALL_QUERY,
  edgeKey,
  fallbackSrc,
  handPath,
  srcSet,
  videoSrc,
  type Orientation,
  type SceneShade,
  type SceneView,
} from '@/lib/studio/scene';
import { BagIcon, Chevron, price } from './ui';

/**
 * The /studio hero, after VERNIS by Ascenta Studio: one photo of a hand and six MeAlma bottles.
 * Tap a bottle and its colour spreads over the scene from that point — the nails and the backdrop take the shade.
 * Tap the hand and the camera moves in to a close-up with the bottle (a short clip), where the shade can still be
 * changed; back plays the move in reverse. Every shade's photos are pixel-aligned, so only colour changes.
 */

// The stage is a little wider than the screen (see `.sc-stage`); the browser picks the photo width from this.
const SIZES = '110vw';
const EASE = [0.32, 0.72, 0, 1] as const;
const SPILL_S = 1.1;
const AUTOPLAY_MS = 3600;
const START = Math.max(0, SCENE.findIndex((s) => s.code === SCENE_START));
const AR: Record<Orientation, number> = { wide: 16 / 9, tall: 9 / 16 };

type Mode = 'wide' | 'in' | 'close' | 'out';
type Pt = [number, number];

/** One photo in the stack; a newer one spreads (`at`) or fades in over the older ones, which are then dropped. */
interface Layer {
  key: number;
  code: string;
  view: SceneView;
  at?: Pt;
  r?: number;
  fade?: boolean;
}

/** circle() radius, in its own % units, that reaches the far corner of the stage from `at` (stage fractions). */
function reach([x, y]: Pt, o: Orientation) {
  const ar = AR[o];
  const far = Math.max(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy]) => Math.hypot((cx - x) * ar, cy - y)));
  return Math.ceil((far / (Math.hypot(ar, 1) / Math.SQRT2)) * 100) + 2;
}
const circle = (r: number, [x, y]: Pt) => `circle(${r}% at ${+(x * 100).toFixed(2)}% ${+(y * 100).toFixed(2)}%)`;

const decoded = new Map<string, { img: HTMLImageElement; done: Promise<void> }>();
/** Loads and decodes a photo the way the stage will ask for it; resolves when it is ready or after `wait` ms. */
function ready(view: SceneView, o: Orientation, code: string, wait = 450): Promise<void> {
  const k = `${view}-${o}-${code}`;
  let entry = decoded.get(k);
  if (!entry) {
    const img = new Image();
    img.sizes = SIZES;
    img.srcset = srcSet(view, o, code);
    entry = { img, done: img.decode().catch(() => undefined) };
    decoded.set(k, entry);
  }
  return Promise.race([entry.done, new Promise<void>((r) => window.setTimeout(r, wait))]);
}

const nameOf = (s: SceneShade) => s.shade.name ?? s.shade.groupName ?? '';
const labelOf = (s: SceneShade) => `לק ג׳ל MeAlma ${s.code}${s.shade.name ? ` ${s.shade.name}` : ''}`;

function Shot({ layer, alt, onDone }: { layer: Layer; alt: string; onDone: () => void }) {
  const { code, view, at, r, fade } = layer;
  const picture = (
    <picture>
      <source media={TALL_QUERY} sizes={SIZES} srcSet={srcSet(view, 'tall', code)} />
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture>; next/image can't switch sources by aspect ratio */}
      <img
        className="sc-img"
        sizes={SIZES}
        srcSet={srcSet(view, 'wide', code)}
        src={fallbackSrc(view, 'wide', code)}
        alt={alt}
        draggable={false}
        fetchPriority={layer.key === 0 ? 'high' : undefined}
      />
    </picture>
  );
  if (at && r)
    return (
      <motion.div
        className="sc-layer"
        initial={{ clipPath: circle(0, at) }}
        animate={{ clipPath: circle(r, at) }}
        transition={{ duration: SPILL_S, ease: EASE }}
        onAnimationComplete={onDone}
      >
        {picture}
      </motion.div>
    );
  if (fade)
    return (
      <motion.div className="sc-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} onAnimationComplete={onDone}>
        {picture}
      </motion.div>
    );
  return <div className="sc-layer">{picture}</div>;
}

interface Props {
  /** The chosen shade — the rest of the page follows it. */
  onShade: (id: string) => void;
  /** Top colour of the scene while it fills the screen (browser theme colour), null once scrolled away. */
  onTone: (color: string | null) => void;
  onBag: () => void;
}

export default function Scene({ onShade, onTone, onBag }: Props) {
  const reduce = useReducedMotion();
  const { add, qtyOf, count } = useBag();
  const [i, setI] = useState(START);
  const [mode, setModeState] = useState<Mode>('wide');
  const [layers, setLayers] = useState<Layer[]>(() => [{ key: 0, code: SCENE[START]?.code ?? '', view: 'wide' }]);
  const [clip, setClip] = useState<'in' | 'out' | null>(null);
  const [o, setO] = useState<Orientation | null>(null);
  const [touched, setTouched] = useState(false);
  const [warm, setWarm] = useState(false);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inRef = useRef<HTMLVideoElement>(null);
  const outRef = useRef<HTMLVideoElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const tryRef = useRef<HTMLButtonElement>(null);
  const keyRef = useRef(0);
  const seq = useRef(0);
  const modeRef = useRef<Mode>('wide');
  const timer = useRef<number>();
  // Focus follows the move only when it was made from the keyboard.
  const byKeyboard = useRef(false);
  // The close-up has its own history entry, so the phone's back gesture returns to the bottles.
  const pushed = useRef(false);

  const current = SCENE[i];
  const code = current?.code ?? '';
  const view: SceneView = mode === 'close' || mode === 'in' ? 'close' : 'wide';

  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };
  const keyOf = () => ++keyRef.current;

  // ── Colour change: the new photo spreads from `at` over the current one.
  const pick = async (j: number, at: Pt, manual: boolean) => {
    if (manual) {
      setTouched(true);
      setWarm(true);
    }
    const m = modeRef.current;
    if (j === i || (m !== 'wide' && m !== 'close')) return;
    const orient = o ?? 'wide';
    const next = SCENE[j];
    const token = ++seq.current;
    await ready(m, orient, next.code);
    if (token !== seq.current || modeRef.current !== m) return;
    setI(j);
    const key = keyOf();
    setLayers((ls) => [
      ...ls,
      reduce ? { key, code: next.code, view: m, fade: true } : { key, code: next.code, view: m, at, r: reach(at, orient) },
    ]);
  };
  const settle = (key: number) =>
    setLayers((ls) => {
      const k = ls.findIndex((l) => l.key === key);
      return k > 0 ? ls.slice(k) : ls;
    });

  const stagePoint = (x: number, y: number): Pt | null => {
    const r = stageRef.current?.getBoundingClientRect();
    return r ? [(x - r.left) / r.width, (y - r.top) / r.height] : null;
  };
  const onBottle = (j: number) => (e: MouseEvent<HTMLButtonElement>) => {
    const L = LAYOUT[o ?? 'wide'];
    // From the tap; from the swatch disc when chosen with the keyboard.
    const at = (e.detail > 0 && stagePoint(e.clientX, e.clientY)) || ([L.bottles[j], L.disc] as Pt);
    void pick(j, at, true);
  };
  const onDot = (j: number) => (e: MouseEvent<HTMLButtonElement>) => {
    const d = e.currentTarget.getBoundingClientRect();
    void pick(j, stagePoint(d.left + d.width / 2, d.top + d.height / 2) ?? [0.5, 0.9], true);
  };

  // ── Camera move between the scene and the close-up: a clip whose first and last frames are the two photos.
  const snap = (to: SceneView) => {
    window.clearTimeout(timer.current);
    inRef.current?.pause();
    outRef.current?.pause();
    const key = keyOf();
    setLayers((ls) => [...ls, { key, code, view: to, fade: true }]);
    setClip(null);
    setMode(to);
  };
  const move = (to: SceneView, keyboard = false) => {
    const from = modeRef.current;
    if (from !== (to === 'close' ? 'wide' : 'close')) return;
    byKeyboard.current = keyboard;
    setTouched(true);
    seq.current++; // drop a colour change that is still loading
    if (to === 'close' && !pushed.current) {
      window.history.pushState({ ...window.history.state, mealmaScene: true }, '');
      pushed.current = true;
    }
    const v = to === 'close' ? inRef.current : outRef.current;
    if (reduce || !o || !v) return snap(to);
    const src = videoSrc(to === 'close' ? 'in' : 'out', o, code);
    if (v.getAttribute('src') !== src) v.setAttribute('src', src);
    v.muted = true;
    try {
      v.currentTime = 0;
    } catch {
      /* not loaded yet */
    }
    const travelling: Mode = to === 'close' ? 'in' : 'out';
    setMode(travelling);
    void ready(to, o, code, 0);
    window.clearTimeout(timer.current);
    // A slow network: don't keep anyone waiting on the clip — cross-fade instead.
    timer.current = window.setTimeout(() => snap(to), 3000);
    v.play().catch(() => modeRef.current === travelling && snap(to));
  };
  const onPlaying = (dir: 'in' | 'out') => () => {
    const v = (dir === 'in' ? inRef : outRef).current;
    if (modeRef.current !== dir) return v?.pause();
    if (clip === dir) return;
    window.clearTimeout(timer.current);
    // In case `ended` never comes (a stalled stream).
    timer.current = window.setTimeout(() => onEnded(dir)(), ((v?.duration || 2.5) + 2) * 1000);
    setClip(dir);
    // The clip now covers the stage: put the photo it ends on underneath.
    setLayers([{ key: keyOf(), code, view: dir === 'in' ? 'close' : 'wide' }]);
  };
  const onEnded = (dir: 'in' | 'out') => () => {
    if (modeRef.current !== dir) return;
    window.clearTimeout(timer.current);
    setClip(null);
    setMode(dir === 'in' ? 'close' : 'wide');
  };
  const onError = (dir: 'in' | 'out') => () => {
    if (modeRef.current === dir) snap(dir === 'in' ? 'close' : 'wide');
  };
  /** Back to the bottles — from the button, or the browser's back. */
  const leave = (keyboard = false) => {
    if (modeRef.current === 'in') return snap('wide');
    if (modeRef.current === 'close') move('wide', keyboard);
  };
  const onBack = (keyboard: boolean) => {
    if (modeRef.current !== 'close') return;
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
    leave(keyboard);
  };

  // ── Effects

  const latestLeave = useRef(leave);
  useEffect(() => {
    latestLeave.current = leave;
  });
  useEffect(() => {
    const onPop = () => {
      // Still on (or back on) the close-up's own entry, e.g. after an in-page link.
      if (!pushed.current || window.history.state?.mealmaScene) return;
      pushed.current = false;
      latestLeave.current();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(TALL_QUERY);
    const sync = () => setO(mq.matches ? 'tall' : 'wide');
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.55), { threshold: [0, 0.55, 1] });
    io.observe(el);
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.clearTimeout(timer.current);
      document.documentElement.classList.remove('scene-on');
    };
  }, []);

  // While the scene fills the screen its header bag is the bag; the bottom bag bar waits below (studio.css).
  useEffect(() => {
    document.documentElement.classList.toggle('scene-on', inView);
  }, [inView]);

  const shadeId = current?.shade.id;
  useEffect(() => {
    if (shadeId) onShade(shadeId);
  }, [shadeId, onShade]);

  const tone = current?.edges[edgeKey(view, o ?? 'tall')][0] ?? null;
  useEffect(() => onTone(inView ? tone : null), [inView, tone, onTone]);

  // Every shade's scene photo, once the page is idle, so a tap spreads the colour at once.
  useEffect(() => {
    if (!o) return;
    const run = () => SCENE.forEach((s) => void ready('wide', o, s.code, 0));
    const t = window.setTimeout(run, 1200);
    return () => window.clearTimeout(t);
  }, [o]);
  useEffect(() => {
    if (o && mode === 'close') SCENE.forEach((s) => void ready('close', o, s.code, 0));
  }, [o, mode]);

  // Keep the next clip loading: the move in once someone shows interest, the move back while in the close-up.
  useEffect(() => {
    if (!o || reduce) return;
    const want = (v: HTMLVideoElement | null, src: string) => {
      if (v && v.getAttribute('src') !== src) v.setAttribute('src', src);
    };
    if (mode === 'wide' && warm) want(inRef.current, videoSrc('in', o, code));
    if (mode === 'close') want(outRef.current, videoSrc('out', o, code));
  }, [o, code, mode, warm, reduce]);

  // Cycle through the shades until someone takes over.
  const latestPick = useRef(pick);
  useEffect(() => {
    latestPick.current = pick;
  });
  const autoplay = !touched && !reduce && inView && pageVisible && !hover && mode === 'wide' && o !== null;
  useEffect(() => {
    if (!autoplay || !o) return;
    const t = window.setTimeout(() => {
      const j = (i + 1) % SCENE.length;
      void latestPick.current(j, [LAYOUT[o].bottles[j], LAYOUT[o].disc], false);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, i, o]);

  // Keyboard focus follows the move: to "back" in the close-up, to "try it on" after returning.
  const lastMode = useRef<Mode>('wide');
  useEffect(() => {
    const was = lastMode.current;
    lastMode.current = mode;
    if (!byKeyboard.current) return;
    if (mode === 'close' && was === 'in') backRef.current?.focus({ preventScroll: true });
    if (mode === 'wide' && was === 'out') tryRef.current?.focus({ preventScroll: true });
  }, [mode]);

  if (!current) return null;

  const { shade, edges } = current;
  const qty = qtyOf(shade.id);
  const ink = inkOn(edges[edgeKey(view, 'wide')][0]);
  const wk = edgeKey(view, 'wide');
  const tk = edgeKey(view, 'tall');
  const vars = {
    '--et-w': edges[wk][0],
    '--eb-w': edges[wk][1],
    '--et-t': edges[tk][0],
    '--eb-t': edges[tk][1],
    '--ink': ink.ink,
    '--ink-soft': ink.inkSoft,
    '--line': ink.line,
    '--c': shade.hex ?? undefined,
  } as CSSProperties;
  const stageVars = Object.fromEntries(
    (['wide', 'tall'] as const).flatMap((k) => {
      const L = LAYOUT[k];
      const s = k === 'wide' ? 'w' : 't';
      return [
        [`--bt-${s}`, L.top],
        [`--bb-${s}`, L.bottom],
        [`--bh-${s}`, L.half],
        [`--bl-${s}`, L.label],
        [`--hx-${s}`, L.hint[0]],
        [`--hy-${s}`, L.hint[1]],
        [`--hand-${s}`, handPath(k)],
      ];
    })
  ) as CSSProperties;
  const top = layers.length - 1;
  const title = (
    <p className="sc-title" key={code}>
      <b>{code}</b>
      <span>{nameOf(current)}</span>
    </p>
  );
  const cost = (
    <span className="sc-price">
      <bdi>{price(shade.price)} ₪</bdi>
      {shade.compareAt ? (
        <s>
          <bdi>{price(shade.compareAt)} ₪</bdi>
        </s>
      ) : null}
    </span>
  );
  const addLabel = qty ? `בסל · ${qty}` : 'הוסיפו לסל';

  return (
    <section
      ref={rootRef}
      className={`sc${ink.dark ? ' is-dark' : ''}`}
      data-mode={mode}
      style={vars}
      aria-label="בחרו גוון ונסו אותו על היד"
      onPointerDown={() => setWarm(true)}
    >
      <div
        className="sc-stage"
        ref={stageRef}
        style={stageVars}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        {layers.map((l, n) => (
          <Shot
            key={l.key}
            layer={l}
            alt={n === top ? `${labelOf(current)} על הציפורניים${l.view === 'wide' ? ', ליד שישה בקבוקי MeAlma' : ''}` : ''}
            onDone={() => settle(l.key)}
          />
        ))}
        <video
          ref={inRef}
          className={`sc-video${clip === 'in' ? ' is-on' : ''}`}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={onPlaying('in')}
          onEnded={onEnded('in')}
          onError={onError('in')}
        />
        <video
          ref={outRef}
          className={`sc-video${clip === 'out' ? ' is-on' : ''}`}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={onPlaying('out')}
          onEnded={onEnded('out')}
          onError={onError('out')}
        />
        <div className="sc-hit sc-wideui">
          {/* Pointer shortcuts; the same actions are buttons in the card below. */}
          <div className="sc-hand" onClick={() => move('close')} onPointerEnter={() => setWarm(true)} aria-hidden="true" />
          <span className="sc-hint" onClick={() => move('close')} onPointerEnter={() => setWarm(true)} aria-hidden="true">
            <span>נסו על היד</span>
            <i />
          </span>
          {SCENE.map((s, j) => {
            const at = { '--bx-w': LAYOUT.wide.bottles[j], '--bx-t': LAYOUT.tall.bottles[j] } as CSSProperties;
            return (
              <span key={s.code} className="sc-slot" style={at}>
                <button
                  type="button"
                  className="sc-bottle"
                  aria-pressed={j === i}
                  aria-label={labelOf(s)}
                  onClick={onBottle(j)}
                />
                <span className={`sc-label${j === i ? ' is-on' : ''}`} aria-hidden="true">
                  <b>{s.code}</b>
                  <small>{nameOf(s)}</small>
                </span>
              </span>
            );
          })}
        </div>
      </div>
      {/* Sized from the stage geometry, so they live outside it (studio.css). */}
      <i className="sc-fade sc-fade--top" aria-hidden="true" />
      <i className="sc-fade sc-fade--bottom" aria-hidden="true" />
      <i className="sc-fade sc-fade--left" aria-hidden="true" />
      <i className="sc-fade sc-fade--right" aria-hidden="true" />

      <header className="sc-bar">
        <a href="/" className="st-logo-link" aria-label="MeAlma — לדף הבית">
          <CldImage src="mealma/logo-black" alt="MeAlma · מי אלמה — לק ג׳ל מקצועי" width={400} height={170} priority className="st-logo" />
        </a>
        <nav className="st-links" aria-label="ניווט בעמוד">
          <a href="#room">כל הגוונים על היד</a>
          <a href="#wall">קיר הגוונים</a>
          <a href="#steps">איך מורחים</a>
          <a href="/catalog">קטלוג</a>
        </nav>
        <button
          type="button"
          className="st-bagbtn"
          onClick={() => (count ? onBag() : document.getElementById('wall')?.scrollIntoView({ behavior: 'smooth' }))}
          aria-label={count ? `סל קניות, ${count === 1 ? 'פריט אחד' : `${count} פריטים`}` : 'סל קניות ריק — לכל הגוונים'}
        >
          <BagIcon />
          {count > 0 && <span className="st-bagcount">{count}</span>}
        </button>
      </header>

      <div className="sc-top">
        <div className="sc-copy sc-wideui">
          <p className="sc-eyebrow">MeAlma · מי אלמה — לק ג׳ל מקצועי</p>
          <h1 className="sc-h1">
            בחרו גוון.
            <br />
            <em>ראו אותו על היד.</em>
          </h1>
          <p className="sc-lede">לחצו על בקבוק — והציפורניים מתחלפות לגוון. לחצו על היד כדי לראות מקרוב.</p>
        </div>

        <div className="sc-ficha sc-wideui" aria-live={touched ? 'polite' : 'off'}>
          <div className="sc-head">
            {title}
            {cost}
          </div>
          <p className="sc-line">כיסוי בשכבה אחת · 14+ ימי עמידות · ללא TPO</p>
          <div className="sc-actions">
            <button
              type="button"
              ref={tryRef}
              className="st-btn"
              onClick={(e) => move('close', e.detail === 0)}
              onPointerEnter={() => setWarm(true)}
            >
              נסו על היד
            </button>
            <button type="button" className="st-btn st-btn--ghost" onClick={(e) => add(shade.id, e.currentTarget)}>
              {addLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="sc-dock sc-closeui">
        <div className="sc-head">
          {title}
          {cost}
        </div>
        <div className="sc-dots" role="group" aria-label="החליפו גוון">
          {SCENE.map((s, j) => (
            <button
              key={s.code}
              type="button"
              className="sc-dot"
              style={{ '--c': s.shade.hex ?? undefined } as CSSProperties}
              aria-pressed={j === i}
              aria-label={labelOf(s)}
              onClick={onDot(j)}
            />
          ))}
        </div>
        <div className="sc-dock-actions">
          <button type="button" ref={backRef} className="st-btn sc-back" onClick={(e) => onBack(e.detail === 0)}>
            <Chevron dir="right" />
            כל הבקבוקים
          </button>
          <button type="button" className="st-btn" onClick={(e) => add(shade.id, e.currentTarget)}>
            {qty ? `בסל · ${qty}` : `הוסיפו לסל · ${price(shade.price)} ₪`}
          </button>
        </div>
      </div>
    </section>
  );
}
