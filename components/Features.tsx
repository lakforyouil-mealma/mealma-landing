'use client';

const FEATURES = [
  {
    num: '01',
    title: 'כיסוי\nבשכבה אחת',
    desc: 'פיגמנט גבוה במיוחד שמכסה במריחה הראשונה.',
  },
  {
    num: '02',
    title: '14+ ימי\nעמידות',
    desc: 'פורמולה מתקדמת לעמידות מקצועית.',
  },
  {
    num: '03',
    title: 'ללא\nTPO',
    desc: 'תואם תקנות EU המחמירות לקוסמטיקה.',
  },
  {
    num: '04',
    title: 'שליטה\nמלאה',
    desc: 'מרקם נשלט. מברשת מאוזנת. תוצאה אחידה.',
  },
];

export default function Features() {
  return (
    <section
      className="features"
      aria-label="יתרונות המותג"
      style={{ background: 'var(--cream)' }}
    >
      <div className="features-grid mx-auto max-w-[1280px]">
        {FEATURES.map((f, i) => (
          <article key={f.num} className="feature">
            <div className="feature-num serif">{f.num}</div>
            <h3 className="serif feature-title">
              {f.title.split('\n').map((line, j) => (
                <span key={j} className="block">
                  {line}
                </span>
              ))}
            </h3>
            <p className="feature-desc">{f.desc}</p>
          </article>
        ))}
      </div>
      <style jsx>{`
        .features {
          position: relative;
          border-top: 1px solid var(--hairline);
          border-bottom: 1px solid var(--hairline);
        }
        .features::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: clamp(120px, 18vw, 240px);
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--brand) 50%, transparent);
          pointer-events: none;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .feature {
          padding: 56px 36px 44px;
          border-inline-end: 1px solid var(--hairline);
          text-align: end;
        }
        .feature:last-child {
          border-inline-end: none;
        }
        .feature-num {
          font-style: italic;
          font-size: 14px;
          background: linear-gradient(135deg, var(--brand-deep), var(--brand));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 64px;
          letter-spacing: 0.04em;
        }
        .feature-title {
          font-weight: 400;
          font-size: clamp(24px, 2vw, 30px);
          line-height: 1.15;
          margin-bottom: 14px;
          color: var(--espresso);
        }
        .feature-desc {
          font-size: 13px;
          line-height: 1.7;
          color: var(--espresso-soft);
          font-weight: 300;
        }
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr 1fr;
          }
          .feature {
            padding: 36px 22px;
            border-bottom: 1px solid var(--hairline);
          }
          .feature:nth-child(2n) {
            border-inline-end: none;
          }
          .feature:nth-child(n + 3) {
            border-bottom: none;
          }
          .feature-num {
            margin-bottom: 36px;
          }
        }
      `}</style>
    </section>
  );
}
