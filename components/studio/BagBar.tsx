'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { events } from '@/lib/analytics';
import { orderHref, useBag } from '@/lib/studio/bag';
import { familyLabel, shadeTitle } from '@/lib/studio/shades';
import ShopImage from './ShopImage';
import { Chevron, price } from './ui';

export default function BagBar({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { count, total, lines, setQty } = useBag();
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle('has-bag', count > 0);
    if (!count) onOpenChange(false);
    return () => document.documentElement.classList.remove('has-bag');
  }, [count, onOpenChange]);

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.aside
          className={`bag${open ? ' is-open' : ''}`}
          aria-label="סל קניות"
          data-lenis-prevent
          initial={{ y: '120%' }}
          animate={{ y: 0 }}
          exit={{ y: '120%' }}
          transition={reduce ? { duration: 0 } : { type: 'spring', damping: 30, stiffness: 300 }}
        >
          {open && (
            <ul className="bag-list" id="bag-list">
              {lines.map(({ shade, qty }) => (
                <li key={shade.id}>
                  <span className="bag-thumb">
                    {shade.bottle && <ShopImage src={shade.bottle.src} alt="" fill sizes="48px" />}
                  </span>
                  <span className="bag-name">
                    <b>{shadeTitle(shade)}</b>
                    <small>
                      {familyLabel(shade.family)}
                      {shade.name && shade.family !== 'base-top' ? ` · ${shade.name}` : ''}
                    </small>
                  </span>
                  <span className="bag-qty" role="group" aria-label={`כמות ${shadeTitle(shade)}`}>
                    <button type="button" onClick={() => setQty(shade.id, qty + 1)} aria-label="הוספת יחידה">
                      +
                    </button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty(shade.id, qty - 1)} aria-label="הסרת יחידה">
                      −
                    </button>
                  </span>
                  <span className="bag-line">{price(shade.price * qty)} ₪</span>
                </li>
              ))}
            </ul>
          )}
          <div className="bag-row">
            <button type="button" className="bag-sum" onClick={() => onOpenChange(!open)} aria-expanded={open} aria-controls="bag-list">
              <b>{count}</b> {count === 1 ? 'פריט' : 'פריטים'} · {price(total)} ₪
              <Chevron dir={open ? 'down' : 'up'} />
            </button>
            <a
              className="bag-send"
              href={orderHref(lines)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => events.whatsappLead('studio_bag')}
            >
              הזמנה בוואטסאפ
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
