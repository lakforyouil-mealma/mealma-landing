'use client';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="brand-story relative"
      aria-label="אודות המותג"
      style={{ background: 'var(--cream-soft)' }}
    >
      <div aria-hidden="true" className="story-glow" />
      <div className="story-inner relative z-10 mx-auto max-w-[640px] px-6 text-center">
        <div className="eyebrow mb-8">אודות המותג</div>
        <h2 className="serif story-headline">
          נולד מתוך הצורך
          <br />
          של אנשי המקצוע
        </h2>
        <p className="story-body">
          MeAlma · מי אלמה הוא מותג לק ג׳ל מקצועי לטכנאיות ציפורניים, שנבנה
          סביב שילוב של ביצועים גבוהים ואסתטיקה נקייה. הקולקציה כוללת לק ג׳ל,
          ראבר בייס בצבעים, בייס וטופ ופוליג׳ל — כולם מפותחים לשימוש יומיומי, עם
          דגש על פיגמנט, שליטה ונוחות עבודה. המותג שם דגש על חוויית שימוש,
          נראות פרימיום ותוצאה עקבית בכל מריחה.
        </p>
      </div>
      <style jsx>{`
        .brand-story {
          padding: 140px 24px;
          overflow: hidden;
        }
        .story-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(60% 50% at 50% 0%, rgba(204, 180, 167, 0.32) 0%, rgba(204, 180, 167, 0) 70%),
            radial-gradient(40% 40% at 50% 100%, rgba(204, 180, 167, 0.18) 0%, rgba(204, 180, 167, 0) 75%);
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
