'use client';

import { useRef } from 'react';
import { CldImage } from 'next-cloudinary';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionTemplate,
} from 'framer-motion';
import { WHATSAPP_URL } from '@/lib/constants';
import { events } from '@/lib/analytics';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Bottle transforms — only opacity + zoom; never moves horizontally, never rotates
  const closedOpacity = useTransform(
    scrollYProgress,
    reduce ? [0, 0.49, 0.51, 1] : [0, 0.32, 0.46, 1],
    [1, 1, 0, 0]
  );
  const closedBlurPx = useTransform(
    scrollYProgress,
    [0, 0.32, 0.46, 1],
    reduce ? [0, 0, 0, 0] : [0, 0, 6, 6]
  );
  const closedFilter = useMotionTemplate`drop-shadow(0 30px 60px rgba(42, 31, 24, 0.12)) blur(${closedBlurPx}px)`;
  const openOpacity = useTransform(
    scrollYProgress,
    reduce ? [0, 0.49, 0.51, 1] : [0, 0.38, 0.55, 1],
    [0, 0, 1, 1]
  );
  const zoomScale = useTransform(
    scrollYProgress,
    [0, 0.46, 1],
    reduce ? [1, 1, 1] : [1, 1.3, 1.7]
  );

  // Chapter opacities & y-offsets
  const ch1Op = useTransform(scrollYProgress, [0, 0.18, 0.25], [1, 1, 0]);
  const ch1Y = useTransform(scrollYProgress, [0.18, 0.25], [0, -30]);

  const ch2Op = useTransform(scrollYProgress, [0.22, 0.32, 0.43, 0.5], [0, 1, 1, 0]);
  const ch2Y = useTransform(scrollYProgress, [0.22, 0.32, 0.43, 0.5], [30, 0, 0, -30]);

  const ch3Op = useTransform(scrollYProgress, [0.5, 0.6, 0.68, 0.75], [0, 1, 1, 0]);
  const ch3Y = useTransform(scrollYProgress, [0.5, 0.6, 0.68, 0.75], [30, 0, 0, -30]);

  const ch4Op = useTransform(scrollYProgress, [0.78, 0.92], [0, 1]);
  const ch4Y = useTransform(scrollYProgress, [0.78, 0.92], [30, 0]);

  const scrollHintOp = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="main"
      className="hero-section relative"
      aria-label="MeAlma 308"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Top legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[200px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--cream) 20%, rgba(245,239,231,0))',
          }}
        />
        {/* Bottom legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[260px]"
          style={{
            background:
              'linear-gradient(to top, var(--cream) 35%, rgba(245,239,231,0))',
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 top-20 z-[1] hidden h-px md:block"
          style={{ background: 'var(--hairline)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 right-10 bottom-20 z-[1] hidden h-px md:block"
          style={{ background: 'var(--hairline)' }}
        />

        {/* Shade marker (desktop) */}
        <div
          aria-hidden="true"
          className="absolute right-14 top-[100px] z-[15] hidden items-center gap-3 text-[11px] uppercase tracking-[0.2em] md:flex"
          style={{ color: 'var(--espresso-soft)' }}
          dir="ltr"
        >
          <span>SHADE 308</span>
          <span
            className="block h-[14px] w-[14px] rounded-full"
            style={{
              background: 'var(--accent-lilac)',
              boxShadow: '0 0 0 1px var(--hairline)',
            }}
          />
        </div>

        {/* Bottle stage — DEAD CENTER, only opacity + zoom transforms */}
        <div className="bottle-stage pointer-events-none absolute z-[3]">
          <motion.div
            className="relative h-full w-full"
            style={{ scale: zoomScale, transformOrigin: '50% 38%' }}
          >
            <motion.div
              className="absolute inset-0 z-[5]"
              style={{ opacity: closedOpacity, filter: closedFilter }}
            >
              <CldImage
                src="mealma/bottle-closed"
                alt="לק ג׳ל MeAlma · מי אלמה — גוון 308 בקבוק סגור"
                fill
                priority
                sizes="(max-width: 768px) 75vw, 50vw"
                style={{ objectFit: 'contain' }}
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 z-[4]"
              style={{
                opacity: openOpacity,
                filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.12))',
              }}
            >
              <CldImage
                src="mealma/bottle-open"
                alt="לק ג׳ל MeAlma · מי אלמה — גוון 308 בקבוק פתוח עם המברשת"
                fill
                priority
                sizes="(max-width: 768px) 75vw, 50vw"
                style={{ objectFit: 'contain' }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Chapter 1 — top centered. Static wrapper for centering, motion.div for animation. */}
        <div className="chapter-shell chapter-1-shell">
          <motion.div style={{ opacity: ch1Op, y: ch1Y }} className="text-center">
            <h2 className="serif chapter-1-headline">
              דיוק שמרגיש
              <br />
              כמו יוקרה
            </h2>
            <p className="chapter-1-body">
              MeAlma · מי אלמה — מותג לק ג׳ל מקצועי. נבנה לטכנאיות שלא מתפשרות.
            </p>
          </motion.div>
        </div>

        {/* Chapter 2 — desktop right gutter, mobile top */}
        <div className="chapter-shell chapter-2-shell pointer-events-none">
          <motion.div style={{ opacity: ch2Op, y: ch2Y }} className="chapter-inner-2">
            <div className="eyebrow mb-5">הפורמולה · 01</div>
            <h2 className="serif chapter-headline">
              פיגמנט מלא
              <br />
              בשכבה אחת
            </h2>
            <p className="chapter-body">
              כיסוי מלא במריחה אחת. מרקם נשלט שלא נוזל. ייבוש 30–60 שניות בכל
              מנורת UV/LED.
            </p>
          </motion.div>
        </div>

        {/* Chapter 3 — desktop left gutter, mobile top */}
        <div className="chapter-shell chapter-3-shell pointer-events-none">
          <motion.div style={{ opacity: ch3Op, y: ch3Y }} className="chapter-inner-3">
            <div className="eyebrow mb-5">העבודה · 02</div>
            <h2 className="serif chapter-headline">
              שליטה
              <br />
              בכל תנועה
            </h2>
            <FeatureList scrollYProgress={scrollYProgress} />
          </motion.div>
        </div>

        {/* Chapter 4 — bottom strip with CTAs */}
        <div className="chapter-shell chapter-4-shell">
          <motion.div
            style={{ opacity: ch4Op, y: ch4Y }}
            className="text-center"
          >
            <div className="eyebrow mb-5">קולקציית לק ג׳ל · 03</div>
            <h2 className="serif chapter-4-headline">
              70 גוונים. שתי קולקציות.
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                className="btn btn-primary"
                aria-label="פנייה בוואטסאפ — קבלו הצעת שיתוף פעולה"
                onClick={() => events.whatsappLead('hero')}
              >
                קבלו הצעת שיתוף פעולה
                <span className="btn-arrow" aria-hidden="true">←</span>
              </a>
              <a
                href="/catalog"
                className="btn btn-secondary"
                onClick={() => events.catalogOpen('hero')}
              >
                לקטלוג הצבעים
                <span className="btn-arrow" aria-hidden="true">←</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          aria-hidden="true"
          className="hero-scroll-hint absolute bottom-10 left-1/2 z-[15] flex -translate-x-1/2 flex-col items-center gap-4 uppercase"
          style={{ opacity: scrollHintOp }}
        >
          <span className="hero-scroll-hint-text">גללו למטה</span>
          <span className="scroll-line block h-10 w-px" />
        </motion.div>
      </div>

      <style jsx>{`
        .hero-section {
          height: 500vh;
        }

        :global(.bottle-stage) {
          left: 50%;
          top: 50%;
          width: 62vw;
          max-width: 780px;
          height: 100vh;
          max-height: 1100px;
          transform: translate(-50%, -50%);
        }

        .chapter-shell {
          position: absolute;
          z-index: 20;
        }

        /* Chapter 1: top centered (clears centered logo nav) */
        .chapter-1-shell {
          top: 18vh;
          left: 50%;
          width: 92%;
          max-width: 760px;
          padding: 0 20px;
          transform: translateX(-50%);
        }
        :global(.chapter-1-headline) {
          font-style: italic;
          font-weight: 400;
          font-size: clamp(40px, 5.5vw, 84px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--espresso);
          margin-bottom: 24px;
          text-shadow: 0 0 14px var(--cream), 0 0 28px var(--cream),
            0 0 48px var(--cream);
        }
        :global(.chapter-1-body) {
          font-size: clamp(15px, 1.4vw, 18px);
          font-weight: 500;
          line-height: 1.7;
          color: var(--espresso);
          max-width: 420px;
          margin: 0 auto;
          text-shadow: 0 0 10px var(--cream), 0 0 20px var(--cream);
        }

        /* Chapter 2: desktop right gutter (RTL start) */
        .chapter-2-shell {
          top: 50%;
          inset-inline-start: 2.5vw;
          width: 17vw;
          max-width: 300px;
          transform: translateY(-50%);
        }
        :global(.chapter-inner-2) {
          text-align: start;
        }

        /* Chapter 3: desktop left gutter (RTL end) */
        .chapter-3-shell {
          top: 50%;
          inset-inline-end: 2.5vw;
          width: 17vw;
          max-width: 300px;
          transform: translateY(-50%);
        }
        :global(.chapter-inner-3) {
          text-align: end;
        }

        :global(.chapter-headline) {
          font-style: italic;
          font-weight: 400;
          font-size: clamp(32px, 4.4vw, 64px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--espresso);
          margin-bottom: 22px;
          text-shadow: 0 0 12px var(--cream), 0 0 24px var(--cream),
            0 0 40px var(--cream);
        }
        :global(.chapter-body) {
          font-size: clamp(14px, 1.2vw, 16px);
          font-weight: 500;
          line-height: 1.7;
          color: var(--espresso);
          max-width: 360px;
          text-shadow: 0 0 10px var(--cream), 0 0 20px var(--cream);
        }

        /* Chapter 4: bottom centered */
        .chapter-4-shell {
          bottom: 4vh;
          left: 50%;
          width: 94%;
          max-width: 760px;
          padding: 0 20px;
          transform: translateX(-50%);
          pointer-events: auto;
        }
        :global(.chapter-4-headline) {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-weight: 600;
          font-size: clamp(34px, 4.6vw, 64px);
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: var(--espresso);
          margin-bottom: 22px;
          text-shadow:
            0 0 14px var(--cream),
            0 0 28px var(--cream),
            0 0 48px var(--cream),
            0 0 64px var(--cream),
            0 0 80px var(--cream);
        }
        :global(.chapter-4-body) {
          font-size: clamp(14px, 1.3vw, 17px);
          font-weight: 500;
          line-height: 1.7;
          color: var(--espresso);
          max-width: 460px;
          margin: 0 auto 22px;
          text-shadow: 0 0 10px var(--cream), 0 0 20px var(--cream);
        }

        :global(.btn) {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 26px;
          font-family: var(--font-heebo), sans-serif;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.04em;
          border: 1px solid;
          transition: background 0.4s var(--ease), color 0.4s var(--ease),
            border-color 0.4s var(--ease), transform 0.3s var(--ease);
          min-height: 44px;
          cursor: pointer;
        }
        :global(.btn-primary) {
          background: var(--espresso);
          color: var(--cream);
          border-color: var(--espresso);
        }
        :global(.btn-primary:hover) {
          background: var(--espresso-soft);
          transform: translateY(-2px);
        }
        :global(.btn-secondary) {
          color: var(--espresso);
          border-color: var(--espresso);
          background: transparent;
        }
        :global(.btn-secondary:hover) {
          background: var(--espresso);
          color: var(--cream);
          transform: translateY(-2px);
        }
        :global(.btn-arrow) {
          display: inline-block;
          transition: transform 0.3s var(--ease);
        }
        :global(.btn:hover .btn-arrow) {
          transform: translateX(4px);
        }

        .hero-scroll-hint {
          color: var(--espresso);
        }
        :global(.hero-scroll-hint-text) {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-shadow:
            0 0 10px var(--cream-soft),
            0 0 18px var(--cream-soft),
            0 0 28px var(--cream-soft);
        }
        .scroll-line {
          background: linear-gradient(
            to bottom,
            var(--brand-deep),
            transparent
          );
          animation: scrollPulse 2.4s var(--ease) infinite;
        }
        @keyframes scrollPulse {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .hero-section {
            height: 460vh;
          }
          :global(.bottle-stage) {
            width: 96vw;
            max-width: 520px;
            height: 60vh;
            max-height: 560px;
            top: 60%;
          }
          .chapter-1-shell {
            top: 14vh;
            padding: 0 18px;
          }
          .chapter-2-shell,
          .chapter-3-shell {
            top: 7vh;
            inset-inline-start: 0;
            inset-inline-end: 0;
            width: 100%;
            max-width: 100%;
            transform: none;
            padding: 0 22px;
          }
          :global(.chapter-inner-2),
          :global(.chapter-inner-3) {
            text-align: center;
          }
          :global(.chapter-headline) {
            font-size: clamp(28px, 8vw, 42px);
          }
          :global(.chapter-body) {
            font-size: 14px;
            margin: 0 auto;
            max-width: 320px;
          }
          .chapter-4-shell {
            bottom: 3vh;
            padding: 0 18px;
          }
          :global(.chapter-4-body) {
            font-size: 13px;
          }
          :global(.btn) {
            padding: 12px 22px;
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}

function FeatureList({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const items = [
    { num: '01', text: 'כיסוי בשכבה אחת', start: 0.55 },
    { num: '02', text: '14+ ימי עמידות', start: 0.575 },
    { num: '03', text: 'ללא TPO', start: 0.6 },
    { num: '04', text: 'שליטה מלאה במריחה', start: 0.625 },
  ];
  return (
    <ul className="features-list mt-8 flex flex-col gap-4">
      {items.map((item) => (
        <FeatureItem
          key={item.num}
          num={item.num}
          text={item.text}
          start={item.start}
          end={item.start + 0.07}
          scrollYProgress={scrollYProgress}
        />
      ))}
      <style jsx>{`
        ul {
          list-style: none;
        }
        @media (max-width: 768px) {
          ul {
            align-items: center;
          }
        }
      `}</style>
    </ul>
  );
}

function FeatureItem({
  num,
  text,
  start,
  end,
  scrollYProgress,
}: {
  num: string;
  text: string;
  start: number;
  end: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [10, 0]);
  return (
    <motion.li style={{ opacity, y }} className="flex items-center gap-4">
      <span
        className="serif w-6 text-[14px] italic"
        style={{
          color: 'var(--espresso)',
          fontWeight: 500,
          textShadow: '0 0 10px var(--cream), 0 0 20px var(--cream)',
        }}
      >
        {num}
      </span>
      <span
        className="block h-px w-6"
        style={{ background: 'var(--hairline)' }}
        aria-hidden="true"
      />
      <span
        style={{
          fontSize: 16,
          fontWeight: 500,
          color: 'var(--espresso)',
          textShadow:
            '0 0 10px var(--cream), 0 0 20px var(--cream), 0 0 30px var(--cream)',
        }}
      >
        {text}
      </span>
    </motion.li>
  );
}
