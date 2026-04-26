'use client';

import { events } from '@/lib/analytics';

const PHONE_TEL = '+972547778055';

export default function PhoneFab() {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      aria-label="התקשרו עכשיו"
      className="phone-fab"
      onClick={() => events.phoneCall('fab')}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.25 1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.26.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
      <span className="phone-fab-label">חייגו</span>
      <style jsx>{`
        .phone-fab {
          position: fixed;
          bottom: calc(max(20px, env(safe-area-inset-bottom)) + 60px);
          left: 20px;
          z-index: 90;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px 12px 14px;
          border-radius: 999px;
          background: var(--espresso);
          color: var(--cream);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          box-shadow:
            0 12px 30px -10px rgba(42, 31, 24, 0.55),
            0 0 0 1px rgba(255, 255, 255, 0.12) inset;
          transition: transform 0.3s var(--ease), box-shadow 0.3s var(--ease),
            background 0.3s var(--ease);
        }
        .phone-fab:hover {
          background: #1a1411;
          transform: translateY(-2px);
          box-shadow:
            0 18px 38px -10px rgba(42, 31, 24, 0.7),
            0 0 0 1px rgba(255, 255, 255, 0.12) inset;
        }
        .phone-fab:active {
          transform: translateY(0);
        }
        .phone-fab-label {
          line-height: 1;
        }
        @media (max-width: 768px) {
          .phone-fab {
            padding: 12px;
            gap: 0;
            bottom: calc(max(16px, env(safe-area-inset-bottom)) + 56px);
            left: 16px;
          }
          .phone-fab-label {
            display: none;
          }
        }
      `}</style>
    </a>
  );
}
