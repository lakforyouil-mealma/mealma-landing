'use client';

import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useBag } from '@/lib/studio/bag';
import { paletteOf, paletteVars } from '@/lib/studio/color';
import { byId, familyLabel, shadeTitle } from '@/lib/studio/shades';
import type { Shade, ShopImg } from '@/lib/studio/types';
import ShopImage from './ShopImage';
import { price } from './ui';

interface Props {
  id: string | null;
  onClose: () => void;
  onShowInRoom: (id: string) => void;
}

const FACTS: Record<Shade['family'], string[]> = {
  'gel-color': ['כיסוי בשכבה אחת', '14+ ימי עמידות', 'ללא TPO'],
  'color-rubber-base': ['צבע ואחיזה בשכבה אחת', 'גמישות מקצועית', 'אחיזה לאורך זמן'],
  'base-top': ['אחיזה חזקה לכל מריחה', 'ברק זכוכית', 'עמידות בפני שריטות'],
};

function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 860px)');
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desktop;
}

export default function ShadeSheet({ id, onClose, onShowInRoom }: Props) {
  const shade = byId(id);
  const desktop = useDesktop();
  const reduce = useReducedMotion();
  const drag = useDragControls();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!shade) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus({ preventScroll: true });
    };
  }, [shade, onClose]);

  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, damping: 34, stiffness: 340 };

  return (
    <AnimatePresence>
      {shade && (
        <motion.div
          key="sheet"
          className="sh-root"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
        >
          <div className="sh-backdrop" onClick={onClose} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sh-title"
            className={`sh-panel${paletteOf(shade.hex).dark ? ' is-dark' : ''}`}
            style={paletteVars(paletteOf(shade.hex)) as CSSProperties}
            initial={desktop ? { opacity: 0, y: 28, scale: 0.97 } : { y: '100%' }}
            animate={desktop ? { opacity: 1, y: 0, scale: 1 } : { y: 0 }}
            exit={desktop ? { opacity: 0, y: 20, scale: 0.98 } : { y: '100%' }}
            transition={spring}
            drag={desktop ? false : 'y'}
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.7 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 700) onClose();
            }}
          >
            <div className="sh-grab" onPointerDown={(e) => drag.start(e)} aria-hidden="true">
              <span />
            </div>
            <button ref={closeRef} type="button" className="sh-close" onClick={onClose} aria-label="סגירה">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            <div className="sh-body">
              <Gallery shade={shade} />
              <Info shade={shade} onShowInRoom={onShowInRoom} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Gallery({ shade }: { shade: Shade }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const name = `${familyLabel(shade.family)} MeAlma ${shadeTitle(shade)}`;
  const slides = (
    [
      [shade.hand, `${name} על הציפורניים`],
      [shade.bottle, `בקבוק ${name}`],
      [shade.interior, `המברשת בתוך הבקבוק — ${name}`],
    ] as [ShopImg | null, string][]
  ).filter((s): s is [ShopImg, string] => Boolean(s[0]));

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const sign = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollTo({ left: sign * i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="sh-gallery">
      <div
        ref={ref}
        className="sh-slides"
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
        }}
      >
        {slides.map(([im, alt], i) => (
          <div key={im.src} className="sh-slide">
            <ShopImage src={im.src} alt={alt} fill sizes="(min-width: 860px) 460px, 100vw" className="sh-img" priority={i === 0} />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="sh-dots" role="tablist" aria-label="תמונות">
          {slides.map(([im], i) => (
            <button
              key={im.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`תמונה ${i + 1} מתוך ${slides.length}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Info({ shade, onShowInRoom }: { shade: Shade; onShowInRoom: (id: string) => void }) {
  const { add, qtyOf, setQty } = useBag();
  const qty = qtyOf(shade.id);
  const isProduct = shade.family === 'base-top';

  return (
    <div className="sh-info">
      <p className="sh-fam">
        {familyLabel(shade.family)}
        {shade.isNew && <em>חדש</em>}
      </p>
      <h2 id="sh-title" className={`sh-code${isProduct ? ' is-text' : ''}`}>
        {shadeTitle(shade)}
      </h2>
      {!isProduct && (shade.name || shade.groupName) && <p className="sh-name">{shade.name ?? shade.groupName}</p>}

      <p className="sh-price">
        <b>
          <bdi>{price(shade.price)} ₪</bdi>
        </b>
        {shade.compareAt ? (
          <s>
            <bdi>{price(shade.compareAt)} ₪</bdi>
          </s>
        ) : null}
        <small>כולל מע״מ</small>
      </p>

      <ul className="sh-facts">
        {FACTS[shade.family].map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="sh-cta">
        {qty ? (
          <div className="sh-qty" role="group" aria-label="כמות בסל">
            <button type="button" onClick={() => setQty(shade.id, qty + 1)} aria-label="הוספת יחידה">
              +
            </button>
            <span aria-live="polite">{qty} בסל</span>
            <button type="button" onClick={() => setQty(shade.id, qty - 1)} aria-label="הסרת יחידה">
              −
            </button>
          </div>
        ) : (
          <button type="button" className="st-btn sh-add" onClick={(e) => add(shade.id, e.currentTarget)} disabled={!shade.available}>
            {shade.available ? 'הוסיפו לסל' : 'אזל מהמלאי'}
          </button>
        )}
        <button type="button" className="st-btn st-btn--ghost" onClick={() => onShowInRoom(shade.id)}>
          הצגה בחדר הצבע
        </button>
      </div>

      <a className="sh-link" href={shade.url} target="_blank" rel="noopener noreferrer">
        לעמוד המוצר ב-lakforyou.com ↗
      </a>
    </div>
  );
}
