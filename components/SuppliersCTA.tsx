'use client';

import { WHATSAPP_URL } from '@/lib/constants';

export default function SuppliersCTA() {
  return (
    <section
      className="suppliers"
      aria-label="הזמנה לספקים וסיטונאים"
      style={{ background: 'var(--espresso)', color: 'var(--cream)' }}
    >
      <div className="suppliers-inner mx-auto max-w-[760px] px-6 text-center">
        <div className="eyebrow-light">לספקים וסיטונאים</div>
        <h2 className="serif suppliers-headline">
          מותג שנבנה
          <br />
          לטכנאיות, לא לפשרות.
        </h2>
        <a
          href={WHATSAPP_URL}
          className="suppliers-btn"
          aria-label="פנייה בוואטסאפ — קבלו הצעת שיתוף פעולה"
        >
          קבלו הצעת שיתוף פעולה
          <span aria-hidden="true">←</span>
        </a>
      </div>
      <style jsx>{`
        .suppliers {
          padding: 160px 24px;
          text-align: center;
        }
        .eyebrow-light {
          font-size: 10px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--brand);
          margin-bottom: 36px;
          font-weight: 400;
        }
        .suppliers-headline {
          font-style: italic;
          font-weight: 300;
          font-size: clamp(40px, 6vw, 76px);
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--cream);
          margin-bottom: 52px;
        }
        .suppliers-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 32px;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.04em;
          background: var(--cream);
          color: var(--espresso);
          border: 1px solid var(--cream);
          transition: background 0.4s var(--ease), border-color 0.4s var(--ease),
            transform 0.3s var(--ease);
          min-height: 48px;
        }
        .suppliers-btn:hover {
          background: var(--brand);
          border-color: var(--brand);
          color: var(--espresso);
          transform: translateY(-2px);
        }
        .suppliers-btn span {
          transition: transform 0.3s var(--ease);
          display: inline-block;
        }
        .suppliers-btn:hover span {
          transform: translateX(4px);
        }
        @media (max-width: 768px) {
          .suppliers {
            padding: 100px 22px;
          }
          .suppliers-headline {
            font-size: clamp(32px, 8vw, 44px);
            margin-bottom: 36px;
          }
          .suppliers-btn {
            padding: 14px 26px;
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}
