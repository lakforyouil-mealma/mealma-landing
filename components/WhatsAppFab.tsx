'use client';

import { WHATSAPP_URL } from '@/lib/constants';
import { events } from '@/lib/analytics';

export default function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      aria-label="פתח שיחת וואטסאפ"
      className="wa-fab"
      onClick={() => events.whatsappLead('fab')}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.041zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z" />
      </svg>
      <span className="wa-fab-label">וואטסאפ</span>
      <style jsx>{`
        .wa-fab {
          position: fixed;
          bottom: max(20px, env(safe-area-inset-bottom));
          left: 20px;
          z-index: 90;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px 12px 14px;
          border-radius: 999px;
          background: #25d366;
          color: #ffffff;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          box-shadow:
            0 12px 30px -10px rgba(37, 211, 102, 0.55),
            0 0 0 1px rgba(255, 255, 255, 0.18) inset;
          transition: transform 0.3s var(--ease), box-shadow 0.3s var(--ease),
            background 0.3s var(--ease);
        }
        .wa-fab:hover {
          background: #1ebe5b;
          transform: translateY(-2px);
          box-shadow:
            0 18px 38px -10px rgba(37, 211, 102, 0.7),
            0 0 0 1px rgba(255, 255, 255, 0.18) inset;
        }
        .wa-fab:active {
          transform: translateY(0);
        }
        .wa-fab-label {
          line-height: 1;
        }
        @media (max-width: 768px) {
          .wa-fab {
            padding: 12px;
            gap: 0;
            bottom: max(16px, env(safe-area-inset-bottom));
            left: 16px;
          }
          .wa-fab-label {
            display: none;
          }
        }
      `}</style>
    </a>
  );
}
