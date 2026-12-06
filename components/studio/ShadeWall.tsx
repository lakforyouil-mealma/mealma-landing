'use client';

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useBag } from '@/lib/studio/bag';
import { paletteOf } from '@/lib/studio/color';
import { FAMILIES, GEL_GROUPS, SHADES, WALL_ORDER, familyLabel, shadeSub, shadeTitle } from '@/lib/studio/shades';
import type { StudioFamily } from '@/lib/studio/types';
import ShopImage from './ShopImage';
import { price } from './ui';

export type WallFamily = 'all' | StudioFamily;

interface Props {
  family: WallFamily;
  onFamily: (f: WallFamily) => void;
  onOpen: (id: string) => void;
}

const CARD_SIZES = '(min-width: 1100px) 22vw, (min-width: 700px) 30vw, 46vw';
const PAGE = 24; // divisible by the 2 / 3 / 4 grid columns

export default function ShadeWall({ family, onFamily, onOpen }: Props) {
  const { add, qtyOf } = useBag();
  const [group, setGroup] = useState<string | null>(null);
  const [handsOnly, setHandsOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);

  const list = useMemo(
    () =>
      WALL_ORDER.filter(
        (s) =>
          (family === 'all' || s.family === family) &&
          (!group || s.group === group) &&
          (!handsOnly || s.hand) &&
          (!newOnly || s.isNew)
      ),
    [family, group, handsOnly, newOnly]
  );

  // A colour group only narrows gel shades: drop it whenever the family changes away from gel
  // (tabs here, or the collection tiles above).
  useEffect(() => {
    if (family !== 'gel-color') setGroup(null);
  }, [family]);

  // Show the wall a page at a time so mobile isn't one 15,000px scroll; any filter change starts over.
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [family, group, handsOnly, newOnly]);

  const setFamily = (f: WallFamily) => onFamily(f);

  const showGroups = family === 'all' || family === 'gel-color';

  return (
    <section id="wall" className="wl" aria-labelledby="wl-title">
      <div className="wl-head">
        <p className="wl-eyebrow">קיר הגוונים</p>
        <h2 id="wl-title" className="wl-title">
          כל גוון, <em>בצבע שלו.</em>
        </h2>
        <p className="wl-sub">
          {SHADES.length} מוצרים ישירות מהקולקציה. גוון עם יד מצולמת מסומן ב-<span className="wl-hand-mark">על יד</span>.
        </p>
      </div>

      <div className="wl-filters" data-lenis-prevent-wheel>
        <div className="wl-tabs" role="group" aria-label="סינון לפי סוג מוצר">
          <button type="button" className="wl-tab" aria-pressed={family === 'all'} onClick={() => setFamily('all')}>
            הכל
          </button>
          {FAMILIES.map((f) => (
            <button key={f.slug} type="button" className="wl-tab" aria-pressed={family === f.slug} onClick={() => setFamily(f.slug)}>
              {f.label}
            </button>
          ))}
          <span className="wl-sep" aria-hidden="true" />
          <button type="button" className="wl-tab wl-tab--toggle" aria-pressed={handsOnly} onClick={() => setHandsOnly((v) => !v)}>
            רק על יד
          </button>
          <button type="button" className="wl-tab wl-tab--toggle" aria-pressed={newOnly} onClick={() => setNewOnly((v) => !v)}>
            חדש
          </button>
        </div>
        {showGroups && (
          <div className="wl-chips" role="group" aria-label="סינון לפי משפחת צבע">
            {GEL_GROUPS.map((g) => (
              <button
                key={g.slug}
                type="button"
                className="wl-chip"
                aria-pressed={group === g.slug}
                onClick={() => {
                  setGroup(group === g.slug ? null : g.slug);
                  if (family !== 'gel-color' && group !== g.slug) onFamily('gel-color');
                }}
                style={{ '--c': g.hex } as CSSProperties}
              >
                <i />
                {g.name}
                <small>{g.count}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="wl-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'מוצר' : 'מוצרים'}
      </p>

      {list.length === 0 ? (
        <p className="wl-empty">אין מוצרים שמתאימים לסינון הזה.</p>
      ) : (
        <ul className="wl-grid">
          {list.slice(0, limit).map((s) => {
            const p = paletteOf(s.hex);
            const main = s.hand ?? s.bottle;
            const qty = qtyOf(s.id);
            const label = `${familyLabel(s.family)} ${shadeTitle(s)}${s.name && s.family !== 'base-top' ? ` ${s.name}` : ''}`;
            return (
              <li key={s.id} className="wl-card" style={{ '--c': p.shade, '--t': p.tint } as CSSProperties}>
                <div className="wl-mediawrap">
                  <button type="button" className="wl-media" onClick={() => onOpen(s.id)} aria-label={`${label} — פרטים`}>
                    {main && (
                      <ShopImage
                        src={main.src}
                        alt={s.hand ? `${label} על הציפורניים` : `בקבוק ${label}`}
                        fill
                        sizes={CARD_SIZES}
                        className="wl-img"
                      />
                    )}
                    {s.hand && s.bottle && (
                      <ShopImage src={s.bottle.src} alt="" fill sizes={CARD_SIZES} className="wl-img wl-img--alt" />
                    )}
                    <span className="wl-badges">
                      {s.isNew && <span className="wl-badge">חדש</span>}
                      {s.hand && <span className="wl-badge wl-badge--hand">על יד</span>}
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`wl-add${qty ? ' has-qty' : ''}`}
                    onClick={(e) => add(s.id, e.currentTarget)}
                    aria-label={qty ? `${label} — בסל ${qty}, הוספת עוד אחד` : `הוספת ${label} לסל`}
                  >
                    {qty || '+'}
                  </button>
                </div>
                <div className="wl-meta">
                  <i className="wl-dot" />
                  <span className="wl-id">
                    <b className={s.family === 'base-top' ? 'is-text' : undefined}>{shadeTitle(s)}</b>
                    <small>{shadeSub(s)}</small>
                  </span>
                  <span className="wl-price">{price(s.price)} ₪</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {list.length > limit && (
        <button type="button" className="wl-more" onClick={() => setLimit((l) => l + PAGE)}>
          הציגו עוד <small>· נותרו {list.length - limit}</small>
        </button>
      )}
    </section>
  );
}
