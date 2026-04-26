'use client';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="brand-story"
      aria-label="אודות המותג"
      style={{ background: 'var(--cream-soft)' }}
    >
      <div className="story-inner mx-auto max-w-[640px] px-6 text-center">
        <div className="eyebrow mb-8">אודות המותג</div>
        <h2 className="serif story-headline">
          נולד מתוך הצורך
          <br />
          של אנשי המקצוע
        </h2>
        <p className="story-body">
          MeAlma הוא מותג מוצרי ציפורניים מקצועיים, שנבנה סביב שילוב של ביצועים
          גבוהים ואסתטיקה נקייה. המוצרים מפותחים לשימוש יומיומי של טכנאיות, עם
          דגש על פיגמנט, שליטה ונוחות עבודה. המותג שם דגש על חוויית שימוש,
          נראות פרימיום ותוצאה עקבית בכל מריחה.
        </p>
      </div>
      <style jsx>{`
        .brand-story {
          padding: 140px 24px;
        }
        .story-headline {
          font-style: italic;
          font-weight: 300;
          font-size: clamp(36px, 5vw, 60px);
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: var(--espresso);
          margin-bottom: 32px;
        }
        .story-body {
          font-size: clamp(15px, 1.2vw, 17px);
          line-height: 1.85;
          color: var(--espresso-soft);
          font-weight: 300;
        }
        @media (max-width: 768px) {
          .brand-story {
            padding: 90px 22px;
          }
          .story-headline {
            font-size: clamp(28px, 7.5vw, 38px);
          }
        }
      `}</style>
    </section>
  );
}
