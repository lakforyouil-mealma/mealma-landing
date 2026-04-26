'use client';

import { useState } from 'react';
import { CldImage } from 'next-cloudinary';
import { useCart, MAX_PER_ITEM } from '@/lib/catalog/cart';
import type { Family, Sku } from '@/lib/catalog/types';
import { events } from '@/lib/analytics';

interface Props {
  sku: Sku;
}

const FAMILY_ALT_PREFIX: Record<Family, string> = {
  'gel-color': "לק ג׳ל",
  'color-rubber-base': "ראבר בייס בצבע",
  'base-top': "",
  'polygel': "פוליג׳ל",
};

function altFor(sku: Sku, display: string): string {
  const prefix = FAMILY_ALT_PREFIX[sku.family];
  const isNumeric = /^\d+$/.test(sku.code);
  const suffix = isNumeric ? `גוון ${display}` : display;
  if (!prefix) return `MeAlma · מי אלמה — ${suffix}`;
  return `${prefix} MeAlma · מי אלמה — ${suffix}`;
}

export default function ColorCard({ sku }: Props) {
  const { qtyOf, add, remove } = useCart();
  const qty = qtyOf(sku.family, sku.code);
  const selected = qty > 0;
  const atMax = qty >= MAX_PER_ITEM;
  const [zoomed, setZoomed] = useState(false);

  const display = sku.label ?? sku.code;
  const isNumeric = /^\d+$/.test(sku.code);

  return (
    <article className={`card${selected ? ' is-selected' : ''}`}>
      <button
        type="button"
        className={`card-image-wrap${zoomed ? ' is-zoomed' : ''}`}
        onClick={() => {
          setZoomed((z) => {
            if (!z) events.imageZoom(sku.code, sku.family);
            return !z;
          });
        }}
        aria-label={`${zoomed ? 'הקטן' : 'הגדל'} ${display}`}
        aria-pressed={zoomed}
      >
        <CldImage
          src={sku.src}
          alt={altFor(sku, display)}
          width={900}
          height={900}
          sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 18vw"
          className="card-image"
        />
        {isNumeric ? (
          <span className="card-code">#{display}</span>
        ) : null}
      </button>

      <div className="card-meta">
        {!isNumeric ? (
          <span className="card-name">{display}</span>
        ) : null}
        <span className="card-price">{sku.price} ₪</span>
      </div>

      <div className="qty" role="group" aria-label={`כמות ${display}`}>
        <button
          type="button"
          className="qty-btn"
          aria-label={`הסר ${display}`}
          onClick={() => {
            if (qty > 0) events.cartRemove(sku.code, sku.family, sku.price);
            remove(sku.family, sku.code);
          }}
          disabled={qty === 0}
        >
          −
        </button>
        <span className="qty-num" aria-live="polite">{qty}</span>
        <button
          type="button"
          className="qty-btn"
          aria-label={`הוסף ${display}`}
          onClick={() => {
            if (!atMax) events.cartAdd(sku.code, sku.family, sku.price);
            add(sku.family, sku.code);
          }}
          disabled={atMax}
        >
          +
        </button>
      </div>

      <style jsx>{`
        .card {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 10px 10px 12px;
          border-radius: 14px;
          background: var(--cream-soft);
          border: 1px solid var(--hairline);
          transition:
            border-color 0.25s var(--ease),
            box-shadow 0.25s var(--ease),
            transform 0.25s var(--ease);
        }
        .card.is-selected {
          border-color: var(--brand-deep);
          box-shadow: 0 14px 30px -16px rgba(184, 154, 139, 0.55);
        }
        .card-image-wrap {
          position: relative;
          aspect-ratio: 1 / 1;
          border-radius: 10px;
          overflow: hidden;
          background: #ffffff;
          padding: 0;
          border: 0;
          width: 100%;
          cursor: zoom-in;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        .card-image-wrap.is-zoomed {
          cursor: zoom-out;
        }
        :global(.card-image) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transform-origin: 50% 18%;
          transition: transform 0.45s var(--ease), filter 0.45s var(--ease);
          backface-visibility: hidden;
        }
        @media (hover: hover) {
          .card-image-wrap:hover :global(.card-image) {
            transform: scale(1.75);
            filter: brightness(1.12) contrast(1.05);
            will-change: transform, filter;
          }
        }
        .card-image-wrap.is-zoomed :global(.card-image) {
          transform: scale(1.75);
          filter: brightness(1.12) contrast(1.05);
          will-change: transform, filter;
        }
        .card-code {
          position: absolute;
          bottom: 8px;
          inset-inline-start: 8px;
          padding: 4px 8px;
          font-size: 11px;
          letter-spacing: 0.05em;
          font-weight: 600;
          color: var(--espresso);
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
          border-radius: 999px;
        }
        .card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 0 4px;
          font-size: 12px;
          color: var(--espresso);
        }
        .card-name {
          font-weight: 600;
          line-height: 1.3;
          flex: 1;
        }
        .card-price {
          font-weight: 500;
          color: var(--espresso-soft);
        }
        .qty {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 0 4px;
        }
        .qty-btn {
          width: 30px;
          height: 30px;
          border-radius: 999px;
          font-size: 16px;
          font-weight: 500;
          line-height: 1;
          background: var(--cream);
          border: 1px solid var(--hairline);
          color: var(--espresso);
          transition: background 0.2s var(--ease), color 0.2s var(--ease),
            border-color 0.2s var(--ease);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .qty-btn:hover:not(:disabled) {
          background: var(--brand);
          border-color: var(--brand);
          color: var(--espresso);
        }
        .qty-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .qty-num {
          font-size: 14px;
          font-weight: 600;
          color: var(--espresso);
          min-width: 20px;
          text-align: center;
          font-variant-numeric: tabular-nums;
        }

        @media (max-width: 480px) {
          .card {
            padding: 8px 8px 10px;
          }
          .card-meta {
            font-size: 11px;
          }
          .qty-btn {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>
    </article>
  );
}
