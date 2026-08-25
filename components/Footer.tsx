'use client';

import { CldImage } from 'next-cloudinary';
import {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  EMAIL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '@/lib/constants';

export default function Footer() {
  return (
    <footer
      className="site-footer"
      style={{ background: 'var(--cream)', borderTop: '1px solid var(--hairline)' }}
    >
      <div className="footer-inner mx-auto flex max-w-[1280px] flex-wrap items-start justify-between gap-10 px-6">
        <div className="footer-brand-block">
          <CldImage
            src="mealma/logo-black"
            alt="MeAlma · מי אלמה — לק ג׳ל מקצועי"
            width={400}
            height={170}
            className="footer-logo"
          />
        </div>
        <nav className="footer-meta" aria-label="פרטי קשר">
          <a href={WHATSAPP_URL} aria-label="WhatsApp">
            WhatsApp · {WHATSAPP_DISPLAY}
          </a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          <a href={INSTAGRAM_URL} aria-label="Instagram">
            {INSTAGRAM_HANDLE}
          </a>
        </nav>
      </div>
      <p className="footer-seo mx-auto max-w-[1280px] px-6 pt-10 text-[11px] tracking-[0.04em]">
        MeAlma · מי אלמה — לק ג׳ל מקצועי לטכנאיות ציפורניים. פיגמנט מלא בשכבה
        אחת, 14+ ימי עמידות, ללא TPO. קולקציית לק ג׳ל, <a href="/catalog">ראבר בייס בצבעים</a>,
        בייס וטופ ופוליג׳ל — <a href="/catalog">לקטלוג הצבעים המלא</a> ו<a href="/colors">מניפות צבעים על טיפ</a>.
      </p>
      <div
        className="footer-bottom mx-auto flex max-w-[1280px] justify-between px-6 pt-6 text-[11px] uppercase tracking-[0.1em]"
        style={{
          borderTop: '1px solid var(--hairline)',
          marginTop: 24,
          color: 'var(--espresso-soft)',
        }}
      >
        <span>mealma.co.il</span>
        <span>© 2026 MeAlma · מי אלמה</span>
      </div>
      <style jsx>{`
        .site-footer {
          padding: 80px 0 32px;
        }
        :global(.footer-logo) {
          height: auto;
          width: clamp(180px, 22vw, 280px);
          object-fit: contain;
        }
        .footer-meta {
          font-size: 13px;
          line-height: 2;
          color: var(--espresso-soft);
          text-align: start;
        }
        .footer-meta a {
          color: var(--espresso);
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color 0.3s var(--ease);
        }
        .footer-meta a:hover {
          border-bottom-color: var(--espresso);
        }
        .footer-seo {
          color: var(--espresso-soft);
          line-height: 1.9;
          font-weight: 300;
        }
        .footer-seo a {
          color: var(--espresso);
          border-bottom: 1px solid var(--hairline);
          transition: border-color 0.3s var(--ease);
        }
        .footer-seo a:hover {
          border-bottom-color: var(--espresso);
        }
        @media (max-width: 768px) {
          .site-footer {
            padding: 56px 0 calc(28px + env(safe-area-inset-bottom));
          }
          .footer-inner {
            flex-direction: column;
            gap: 32px;
          }
          .footer-meta {
            font-size: 14px;
          }
        }
      `}</style>
    </footer>
  );
}
