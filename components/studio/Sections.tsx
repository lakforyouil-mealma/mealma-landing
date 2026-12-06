'use client';

import type { CSSProperties } from 'react';
import { WHATSAPP_UPDATES, useBag } from '@/lib/studio/bag';
import { paletteOf } from '@/lib/studio/color';
import { events } from '@/lib/analytics';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/constants';
import { FAMILIES, SHADES, byId, shadeTitle } from '@/lib/studio/shades';
import type { Shade, StudioFamily } from '@/lib/studio/types';
import ShopImage from './ShopImage';

const COVER: Record<StudioFamily, string> = {
  'gel-color': 'gel-color-327',
  'color-rubber-base': 'color-rubber-base-RB503',
  'base-top': 'base-top-top',
};

export function Collections({ shade, onBrowse }: { shade: Shade; onBrowse: (f: StudioFamily) => void }) {
  return (
    <section className="co" aria-label="הקולקציות">
      <ul className="co-row">
        {FAMILIES.map((f) => {
          // The tile of the room's collection shows the room's shade on the hand.
          const follows = shade.family === f.slug && shade.hand;
          const cover = follows ? shade : byId(COVER[f.slug]) ?? SHADES.find((s) => s.family === f.slug)!;
          const img = cover.hand ?? cover.bottle;
          const n = SHADES.filter((s) => s.family === f.slug).length;
          return (
            <li key={f.slug}>
              <button
                type="button"
                className="co-tile"
                onClick={() => onBrowse(f.slug)}
                style={{ '--t': paletteOf(cover.hex).tint, '--c': cover.hex } as CSSProperties}
              >
                <span className="co-img">
                  {img && <ShopImage src={img.src} alt="" fill sizes="(min-width: 900px) 30vw, 96px" />}
                </span>
                <span className="co-txt">
                  <b>{f.label}</b>
                  <small>
                    {n} {f.slug === 'base-top' ? 'מוצרים' : 'גוונים'}
                  </small>
                </span>
                <span className="co-go" aria-hidden="true">
                  ←
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Steps({ shade, onOpen }: { shade: Shade; onOpen: (id: string) => void }) {
  const { add, qtyOf } = useBag();
  const base = byId('base-top-base');
  const top = byId('base-top-top');
  const colour = shade.family === 'base-top' ? byId('gel-color-327') ?? shade : shade;
  const colourName = `${shadeTitle(colour)}${colour.name ? ` ${colour.name}` : ''}`;

  const steps = [
    {
      n: '01',
      title: 'בסיס',
      text: 'שכבה דקה של ראבר בייס קואט — אחיזה חזקה לכל מריחה. ייבוש של 30–60 שניות במנורת UV/LED.',
      shade: base,
    },
    {
      n: '02',
      title: 'צבע',
      text: `שתי שכבות דקות של ${colourName}. פיגמנט גבוה שמכסה כבר במריחה הראשונה.`,
      shade: colour,
    },
    {
      n: '03',
      title: 'גימור',
      text: 'טופ ללא נטרול שנועל את התוצאה — ברק זכוכית ועמידות של 14+ ימים.',
      shade: top,
    },
  ];

  return (
    <section id="steps" className="sp" aria-labelledby="sp-title">
      <div className="sp-head">
        <p className="wl-eyebrow">איך מורחים</p>
        <h2 id="sp-title" className="wl-title">
          שלושה צעדים <em>לגימור מושלם.</em>
        </h2>
      </div>
      <ol className="sp-list">
        {steps.map(({ n, title, text, shade: s }) => {
          if (!s) return null;
          const img = s.family === 'base-top' ? s.bottle : s.hand ?? s.bottle;
          const qty = qtyOf(s.id);
          return (
            <li key={n} className="sp-step" style={{ '--t': paletteOf(s.hex).tint } as CSSProperties}>
              <button type="button" className="sp-img" onClick={() => onOpen(s.id)} aria-label={`${title} — ${shadeTitle(s)}, פרטים`}>
                {img && <ShopImage src={img.src} alt="" fill sizes="(min-width: 900px) 30vw, 40vw" />}
              </button>
              <div className="sp-txt">
                <span className="sp-n">{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <button type="button" className="sp-add" onClick={(e) => add(s.id, e.currentTarget)}>
                  {qty ? `בסל · ${qty}` : `+ ${shadeTitle(s)} לסל`}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Updates({ shade }: { shade: Shade }) {
  const img = (shade.hand ? shade : byId('gel-color-331'))?.hand;
  return (
    <section className="up" aria-labelledby="up-title">
      <div className="up-card">
        <div className="up-img">{img && <ShopImage src={img.src} alt="" fill sizes="(min-width: 900px) 34vw, 92vw" />}</div>
        <div className="up-txt">
          <p className="st-eyebrow">ראשונות לדעת</p>
          <h2 id="up-title" className="up-title">
            גוונים חדשים,
            <br />
            קודם אצלכן.
          </h2>
          <p className="up-body">הצטרפו לעדכונים בוואטסאפ ותקבלו הודעה ברגע שגוון חדש נוחת בקולקציה.</p>
          <div className="up-actions">
            <a className="st-btn" href={WHATSAPP_UPDATES} target="_blank" rel="noopener noreferrer" onClick={() => events.whatsappLead('studio_updates')}>
              הצטרפות לעדכונים
            </a>
            <a className="up-ig" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
