'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useBag } from '@/lib/studio/bag';
import type { Palette } from '@/lib/studio/color';
import { AUTOPLAY_SHADES, HAND_SHADES, SHADES, familyLabel, shadeTitle } from '@/lib/studio/shades';
import type { Shade } from '@/lib/studio/types';
import ShopImage from './ShopImage';
import { Chevron, price } from './ui';

const FIGURE_SIZES = '(min-width: 1024px) 38vw, 88vw';
const EASE = [0.32, 0.72, 0, 1] as const;
const SPILL_S = 1.05;

/** A circle of colour spreading from (x, y) until it covers the box; coordinates are box-relative px. */
interface Spill {
  key: number;
  color: string;
  x: number;
  y: number;
  r: number;
}
interface Paint {
  id: string;
  /** Room colour layers: [0] is the settled colour, later ones are still spreading over it. */
  layers: Spill[];
  /** Where the new photo reveals from, relative to the figure. */
  shot: Spill;
}

const farthest = (x: number, y: number, w: number, h: number) =>
  Math.ceil(Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)));
const circle = (r: number, s: Spill) => `circle(${r}px at ${s.x}px ${s.y}px)`;

interface Props {
  shade: Shade;
  palette: Palette;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}

export default function ColorRoom({ shade, palette, onSelect, onOpen }: Props) {
  const reduce = useReducedMotion();
  const { add, qtyOf } = useBag();
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const roomRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const firstId = useRef(shade.id);

  // ── Colour spill: like lacquer poured from the bottle, the new shade spreads from its tile in the rail
  // across the room, and the new photo reveals from the same point. Derived during render (the
  // "previous props" pattern) so the incoming photo mounts with the right origin.
  const [paint, setPaint] = useState<Paint>(() => ({
    id: shade.id,
    layers: [{ key: 0, color: palette.room, x: 0, y: 0, r: 0 }],
    shot: { key: 0, color: palette.room, x: 0, y: 0, r: 0 },
  }));
  if (paint.id !== shade.id) {
    const key = paint.shot.key + 1;
    const room = roomRef.current?.getBoundingClientRect();
    const fig = figureRef.current?.getBoundingClientRect();
    const tile = railRef.current?.querySelector(`[data-id="${shade.id}"]`)?.getBoundingClientRect();
    if (reduce || !room || !fig) {
      setPaint({
        id: shade.id,
        layers: [{ key, color: palette.room, x: 0, y: 0, r: 0 }],
        shot: { key, color: palette.room, x: 0, y: 0, r: 0 },
      });
    } else {
      // From the bottle in the rail; a shade with no tile (opened from the wall) spreads from the photo's centre.
      const vx = tile ? tile.left + tile.width / 2 : fig.left + fig.width / 2;
      const vy = tile ? tile.top + tile.height * 0.4 : fig.top + fig.height / 2;
      const rx = vx - room.left;
      const ry = vy - room.top;
      const sx = vx - fig.left;
      const sy = vy - fig.top;
      setPaint({
        id: shade.id,
        layers: [...paint.layers, { key, color: palette.room, x: rx, y: ry, r: farthest(rx, ry, room.width, room.height) }],
        // +140px so the frame's drop shadow is inside the circle once it has spread.
        shot: { key, color: palette.room, x: sx, y: sy, r: farthest(sx, sy, fig.width, fig.height) + 140 },
      });
    }
  }
  const settle = (key: number) =>
    setPaint((p) => {
      const i = p.layers.findIndex((l) => l.key === key);
      return i > 0 ? { ...p, layers: p.layers.slice(i) } : p;
    });

  const autoIndex = AUTOPLAY_SHADES.findIndex((s) => s.id === shade.id);
  const upNext = AUTOPLAY_SHADES[(autoIndex + 1) % AUTOPLAY_SHADES.length];
  const autoplay = !touched && !reduce && inView && visible && AUTOPLAY_SHADES.length > 1;

  useEffect(() => {
    const el = roomRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.45), {
      threshold: [0, 0.45, 1],
    });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => onSelect(upNext.id), 3600);
    return () => window.clearTimeout(t);
  }, [autoplay, upNext, onSelect]);

  // Keep the selected bottle centred in the row without moving the page.
  // The first centring jumps instantly: a smooth scroll on load can be cut off by scroll restoration.
  const railReady = useRef(false);
  useEffect(() => {
    const rail = railRef.current;
    const tile = rail?.querySelector<HTMLElement>(`[data-id="${shade.id}"]`);
    if (!rail || !tile) return;
    const r = rail.getBoundingClientRect();
    const t = tile.getBoundingClientRect();
    const smooth = railReady.current && !reduce;
    railReady.current = true;
    rail.scrollBy({ left: t.left + t.width / 2 - (r.left + r.width / 2), behavior: smooth ? 'smooth' : 'auto' });
  }, [shade.id, reduce]);

  const pick = (id: string) => {
    setTouched(true);
    onSelect(id);
  };

  const scrollRail = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: -dir * rail.clientWidth * 0.7, behavior: 'smooth' });
  };

  const photo = shade.hand ?? shade.bottle;
  const qty = qtyOf(shade.id);
  const label = `${familyLabel(shade.family)} MeAlma ${shadeTitle(shade)}${shade.name && shade.family !== 'base-top' ? ` ${shade.name}` : ''}`;

  return (
    <section id="room" ref={roomRef} className={`st-room${palette.dark ? ' is-dark' : ''}`} aria-label="חדר הצבע">
      <div className="st-paint" aria-hidden="true">
        {paint.layers.map((l, i) =>
          i === 0 ? (
            <div key={l.key} className="st-paint-layer" style={{ backgroundColor: l.color }} />
          ) : (
            <motion.div
              key={l.key}
              className="st-paint-layer"
              style={{ backgroundColor: l.color }}
              initial={{ clipPath: circle(0, l) }}
              animate={{ clipPath: circle(l.r, l) }}
              transition={{ duration: SPILL_S, ease: EASE }}
              onAnimationComplete={() => settle(l.key)}
            />
          )
        )}
      </div>

      <div className="st-main">
        <div className="st-copy">
          <p className="st-eyebrow">סטודיו הגוונים</p>
          <h2 className="st-h1">
            {HAND_SHADES.length} גוונים.
            <br />
            <em>על ציפורניים אמיתיות.</em>
          </h2>
          <p className="st-lede">כל גוון מצולם על יד אמיתית. בחרו בקבוק — והחדר כולו מתחלף לגוון.</p>
        </div>

        <div className="st-figure" ref={figureRef}>
          <AnimatePresence initial={false}>
            <motion.div
              key={shade.id}
              className="st-shot"
              style={{ zIndex: paint.shot.key + 1 }}
              // r === 0: first photo or reduced motion — no spill, nothing clipped.
              initial={paint.shot.r ? { clipPath: circle(0, paint.shot), scale: 1.03 } : false}
              animate={paint.shot.r ? { clipPath: circle(paint.shot.r, paint.shot), scale: 1 } : { clipPath: 'none', scale: 1 }}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.3, delay: reduce ? 0 : SPILL_S * 0.7 } }}
              transition={{ duration: reduce ? 0 : SPILL_S, delay: reduce ? 0 : 0.05, ease: EASE }}
            >
              <button
                type="button"
                className="st-frame"
                style={{ '--ar': photo ? photo.w / photo.h : 0.75 } as CSSProperties}
                onClick={() => onOpen(shade.id)}
                aria-label={`${label} — פרטים`}
              >
                {photo && (
                  <ShopImage
                    src={photo.src}
                    alt={shade.hand ? `${label} על הציפורניים` : `בקבוק ${label}`}
                    fill
                    sizes={FIGURE_SIZES}
                    priority={shade.id === firstId.current}
                    className="st-photo"
                  />
                )}
                <span className="st-chip">
                  <i />
                  {shadeTitle(shade)}
                </span>
              </button>
            </motion.div>
          </AnimatePresence>
          {autoplay && upNext.hand && (
            <span className="st-prefetch" aria-hidden="true">
              <ShopImage src={upNext.hand.src} alt="" fill sizes={FIGURE_SIZES} loading="eager" />
            </span>
          )}
        </div>

        <div className="st-info">
          <div className="st-id">
            <span className="st-fam">
              {familyLabel(shade.family)}
              {shade.isNew && <em>חדש</em>}
            </span>
            <strong className="st-code">{shadeTitle(shade)}</strong>
            <span className="st-name">{shade.family === 'base-top' ? '' : shade.name ?? shade.groupName}</span>
          </div>
          <div className="st-buy">
            <span className="st-price">
              <bdi>{price(shade.price)} ₪</bdi>
              {shade.compareAt ? (
                <s>
                  <bdi>{price(shade.compareAt)} ₪</bdi>
                </s>
              ) : null}
            </span>
            <div className="st-actions">
              <button type="button" className="st-btn" onClick={(e) => add(shade.id, e.currentTarget)}>
                {qty ? `בסל · ${qty}` : 'הוסיפו לסל'}
              </button>
              <button type="button" className="st-btn st-btn--ghost" onClick={() => onOpen(shade.id)}>
                פרטים
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="st-rail-wrap">
        <button type="button" className="st-arrow st-arrow--prev" onClick={() => scrollRail(-1)} aria-label="גוונים קודמים">
          <Chevron dir="right" />
        </button>
        <div className="st-rail" ref={railRef} role="group" aria-label="בחירת גוון">
          {HAND_SHADES.map((s) => (
            <button
              key={s.id}
              type="button"
              data-id={s.id}
              className="st-tile"
              aria-pressed={s.id === shade.id}
              onClick={() => pick(s.id)}
              aria-label={`${familyLabel(s.family)} ${s.code}${s.name ? ` ${s.name}` : ''}`}
            >
              <span className="st-tile-img">
                {s.bottle && <ShopImage src={s.bottle.src} alt="" fill sizes="(min-width: 1024px) 88px, 64px" />}
              </span>
              <span className="st-tile-code">{s.code}</span>
            </button>
          ))}
          <a href="#wall" className="st-tile st-tile--all">
            <span className="st-tile-img">
              <b>{SHADES.length}</b>
              <small>כל הגוונים</small>
            </span>
            <span className="st-tile-code">לקיר ←</span>
          </a>
        </div>
        <button type="button" className="st-arrow st-arrow--next" onClick={() => scrollRail(1)} aria-label="גוונים הבאים">
          <Chevron dir="left" />
        </button>
      </div>
    </section>
  );
}
