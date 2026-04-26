'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/lib/catalog/cart';
import { buildWhatsAppHref } from '@/lib/catalog/whatsapp';
import { events } from '@/lib/analytics';

export default function CartBar() {
  const { totalItems, totalPrice, lines, clear } = useCart();
  const href = totalItems > 0 ? buildWhatsAppHref(lines) : '#';

  return (
    <AnimatePresence>
      {totalItems > 0 ? (
        <motion.div
          key="cartbar"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 22, stiffness: 220 }}
          className="cart-bar"
          role="region"
          aria-label="סל הזמנה"
        >
          <div className="cart-inner">
            <div className="cart-summary">
              <span className="cart-count">
                {totalItems} {totalItems === 1 ? 'פריט' : 'פריטים'}
              </span>
              <span className="cart-dot" aria-hidden="true">·</span>
              <span className="cart-price">{totalPrice} ₪</span>
              <button
                type="button"
                className="cart-clear"
                onClick={() => {
                  events.cartClear();
                  clear();
                }}
                aria-label="נקה סל"
              >
                נקה
              </button>
            </div>
            <a
              href={href}
              className="cart-checkout"
              aria-label="שלח הזמנה בוואטסאפ"
              onClick={() => events.cartCheckout(totalItems, totalPrice)}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.041zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z" />
              </svg>
              <span>שלח הזמנה בוואטסאפ</span>
              <span className="cart-arrow" aria-hidden="true">←</span>
            </a>
          </div>

          <style jsx>{`
            :global(.cart-bar) {
              position: fixed;
              left: 0;
              right: 0;
              margin: 0 auto;
              bottom: max(16px, env(safe-area-inset-bottom));
              z-index: 95;
              width: min(720px, calc(100% - 24px));
              padding: 12px;
              border-radius: 18px;
              background: rgba(245, 239, 231, 0.92);
              backdrop-filter: blur(14px);
              box-shadow:
                0 24px 48px -16px rgba(42, 31, 24, 0.25),
                0 0 0 1px var(--hairline) inset;
            }
            .cart-inner {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 14px;
            }
            .cart-summary {
              display: flex;
              align-items: center;
              gap: 8px;
              font-size: 13px;
              color: var(--espresso);
            }
            .cart-count {
              font-weight: 600;
            }
            .cart-dot {
              color: var(--espresso-soft);
            }
            .cart-price {
              color: var(--espresso-soft);
            }
            .cart-clear {
              margin-inline-start: 6px;
              padding: 4px 8px;
              font-size: 11px;
              font-weight: 500;
              letter-spacing: 0.05em;
              color: var(--espresso-soft);
              border-radius: 999px;
              border: 1px solid var(--hairline);
              background: transparent;
              transition: color 0.2s var(--ease), border-color 0.2s var(--ease);
            }
            .cart-clear:hover {
              color: var(--espresso);
              border-color: var(--hairline-strong);
            }
            .cart-checkout {
              display: inline-flex;
              align-items: center;
              gap: 10px;
              padding: 12px 18px;
              border-radius: 999px;
              background: #25d366;
              color: #ffffff;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 0.02em;
              box-shadow:
                0 12px 28px -10px rgba(37, 211, 102, 0.55),
                0 0 0 1px rgba(255, 255, 255, 0.18) inset;
              animation: cartPulse 2.4s var(--ease) infinite;
              transition: transform 0.25s var(--ease), filter 0.25s var(--ease);
            }
            .cart-checkout:hover {
              transform: translateY(-2px);
              filter: brightness(1.05);
            }
            .cart-arrow {
              transition: transform 0.25s var(--ease);
            }
            .cart-checkout:hover .cart-arrow {
              transform: translateX(-3px);
            }
            @keyframes cartPulse {
              0%, 100% {
                box-shadow:
                  0 12px 28px -10px rgba(37, 211, 102, 0.55),
                  0 0 0 1px rgba(255, 255, 255, 0.18) inset;
              }
              50% {
                box-shadow:
                  0 16px 38px -8px rgba(37, 211, 102, 0.75),
                  0 0 0 1px rgba(255, 255, 255, 0.18) inset;
              }
            }

            @media (max-width: 520px) {
              :global(.cart-bar) {
                bottom: max(12px, env(safe-area-inset-bottom));
                padding: 10px;
                border-radius: 14px;
              }
              .cart-inner {
                gap: 8px;
              }
              .cart-summary {
                font-size: 12px;
                gap: 6px;
              }
              .cart-clear {
                display: none;
              }
              .cart-checkout {
                padding: 9px 12px;
                font-size: 11px;
                gap: 6px;
                letter-spacing: 0;
              }
              .cart-arrow {
                display: none;
              }
            }
          `}</style>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
