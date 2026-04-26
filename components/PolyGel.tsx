'use client';

import { useRef } from 'react';
import { CldImage } from 'next-cloudinary';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export default function PolyGel() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Single-bottle entrance + zoom into product
  const bottleOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.05] : [0, 0.18, 0.32],
    reduce ? [1, 1] : [0, 1, 1]
  );
  const zoomScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.7, 1],
    reduce ? [1, 1, 1, 1] : [0.95, 1, 1, 1.85]
  );

  // Intro — stays pinned the whole section (no fade-out)
  const introOp = useTransform(scrollYProgress, [0, 0.06], [0, 1]);
  const introY = useTransform(scrollYProgress, [0, 0.06], [10, 0]);

  // Detail
  const detailOp = useTransform(
    scrollYProgress,
    [0.34, 0.48, 0.7, 0.85],
    [0, 1, 1, 0]
  );
  const detailY = useTransform(
    scrollYProgress,
    [0.34, 0.48, 0.7, 0.85],
    [30, 0, 0, -30]
  );

  // Scroll hint — visible at start, fades quickly
  const hintOp = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="polygel"
      className="polygel-section relative"
      aria-label="פולי ג׳ל"
    >
      <div className="polygel-sticky sticky top-0 flex h-screen w-full flex-col overflow-hidden">
        {/* Top legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[120px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--cream-soft) 30%, rgba(245,239,231,0))',
          }}
        />
        {/* Bottom legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[160px]"
          style={{
            background:
              'linear-gradient(to top, var(--cream-soft) 30%, rgba(245,239,231,0))',
          }}
        />

        {/* Decorative hairlines (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-10 z-[1] hidden w-px md:block"
          style={{ background: 'var(--hairline)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-10 z-[1] hidden w-px md:block"
          style={{ background: 'var(--hairline)' }}
        />

        {/* Intro */}
        <div className="polygel-intro z-[20]">
          <motion.div style={{ opacity: introOp, y: introY }} className="text-center">
            <div className="eyebrow mb-3">בנייה · פולי ג׳ל</div>
            <h2 className="serif polygel-headline">
              מבנה. גמישות.
              <br />
              שליטה.
            </h2>
          </motion.div>
        </div>

        {/* Bottle stage — flex-1 fills the remaining vertical space */}
        <div className="polygel-stage-flex relative z-[3] flex-1">
          <motion.div
            className="absolute inset-0"
            style={{
              scale: zoomScale,
              opacity: bottleOp,
              transformOrigin: '50% 50%',
            }}
          >
            <CldImage
              src="mealma/polygel"
              alt="פוליג׳ל MeAlma · מי אלמה — מבנה גמיש לבנייה מקצועית"
              fill
              sizes="(max-width: 768px) 92vw, 70vw"
              style={{
                objectFit: 'contain',
                filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.14))',
              }}
            />
          </motion.div>
        </div>

        {/* Detail */}
        <div className="polygel-detail z-[20]">
          <motion.div style={{ opacity: detailOp, y: detailY }} className="text-center">
            <p className="polygel-body">
              פולי ג׳ל לבנייה — מרקם נשלט שלא נוזל, גמישות חזקה לאורך זמן ושליטה
              מלאה בכל עיצוב. הכלי שמרים את העבודה שלכן לרמת הסטודיו.
            </p>
          </motion.div>
        </div>

        {/* Scroll hint — fades after intro */}
        <motion.div
          aria-hidden="true"
          className="scroll-hint"
          style={{ opacity: hintOp }}
        >
          <span>גללו למטה</span>
          <span className="scroll-hint-line" />
        </motion.div>
      </div>

      <style jsx>{`
        .polygel-section {
          height: 240vh;
          background: var(--cream-soft);
        }

        .polygel-intro {
          padding: 6vh 24px 0;
        }
        :global(.polygel-headline) {
          font-style: italic;
          font-weight: 400;
          font-size: clamp(36px, 5vw, 76px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--espresso);
          text-align: center;
          text-shadow: 0 0 14px var(--cream-soft), 0 0 28px var(--cream-soft),
            0 0 48px var(--cream-soft);
        }

        .polygel-stage-flex {
          width: 100%;
          min-height: 0;
        }

        .polygel-detail {
          padding: 0 24px 5vh;
          margin: 0 auto;
          max-width: 620px;
        }
        :global(.polygel-body) {
          font-size: clamp(15px, 1.4vw, 18px);
          font-weight: 500;
          line-height: 1.7;
          color: var(--espresso);
          text-shadow: 0 0 12px var(--cream-soft), 0 0 24px var(--cream-soft);
        }

        @media (max-width: 768px) {
          .polygel-section {
            height: 200vh;
          }
          .polygel-intro {
            padding: 4vh 18px 0;
          }
          .polygel-detail {
            padding: 0 18px 4vh;
          }
          :global(.polygel-body) {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}
