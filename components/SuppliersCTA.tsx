'use client';

import { WHATSAPP_URL } from '@/lib/constants';
import { events } from '@/lib/analytics';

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
          onClick={() => events.whatsappLead('suppliers_cta')}
        >
          קבלו הצעת שיתוף פעולה
          <span aria-hidden="true">←</span>
        </a>
        <a
          href="/catalog"
          className="suppliers-link"
          onClick={() => events.catalogOpen('suppliers_cta')}
        >
          לקטלוג הצבעים המלא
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
          font-weight: 500;
          letter-spacing: 0.04em;
          background: var(--brand-gradient);
          color: var(--espresso);
          border: 1px solid rgba(255, 255, 255, 0.4);
          box-shadow: 0 14px 30px -12px rgba(204, 180, 167, 0.55);
          transition: box-shadow 0.4s var(--ease), transform 0.3s var(--ease),
            filter 0.4s var(--ease);
          min-height: 48px;
        }
        .suppliers-btn:hover {
          filter: brightness(1.04);
          box-shadow: 0 18px 36px -12px rgba(204, 180, 167, 0.7);
          transform: translateY(-2px);
        }
        .suppliers-btn span {
          transition: transform 0.3s var(--ease);
          display: inline-block;
        }
        .suppliers-btn:hover span {
          transform: translateX(4px);
        }
        .suppliers-link {
          display: inline-block;
          margin-top: 22px;
          font-size: 12px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--brand);
          border-bottom: 1px solid rgba(204, 180, 167, 0.4);
          padding-bottom: 2px;
          transition: color 0.25s var(--ease), border-color 0.25s var(--ease);
        }
        .suppliers-link:hover {
          color: var(--cream);
          border-color: var(--cream);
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
