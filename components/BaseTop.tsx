'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export default function BaseTop() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Three frames:
  //   0.00 → 0.33: BASE closed (single bottle, centered)
  //   0.33 → 0.66: TOP closed (single bottle, centered)
  //   0.66 → 1.00: OPEN reveal — base-open + top-open side-by-side, zoom into brushes

  // BASE closed
  const baseClosedOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.32, 0.34, 1] : [0, 0.28, 0.36, 1],
    [1, 1, 0, 0]
  );
  const baseZoom = useTransform(
    scrollYProgress,
    [0, 0.33],
    reduce ? [1, 1] : [1, 1.5]
  );

  // TOP closed
  const topClosedOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.32, 0.34, 0.65, 0.67, 1] : [0, 0.3, 0.38, 0.6, 0.68, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const topZoom = useTransform(
    scrollYProgress,
    [0.33, 0.66],
    reduce ? [1, 1] : [1, 1.5]
  );

  // OPEN single bottle (third frame) — fade in, then zoom into brush
  const openOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.65, 0.67, 1] : [0, 0.62, 0.7, 1],
    [0, 0, 1, 1]
  );
  const openZoom = useTransform(
    scrollYProgress,
    [0.66, 0.86, 1],
    reduce ? [1, 1, 1] : [1, 1.45, 1.55]
  );

  // Headlines
  const baseTextOp = useTransform(
    scrollYProgress,
    [0, 0.06, 0.28, 0.36],
    [0, 1, 1, 0]
  );
  const baseTextY = useTransform(
    scrollYProgress,
    [0, 0.06, 0.28, 0.36],
    [20, 0, 0, -20]
  );

  const topTextOp = useTransform(
    scrollYProgress,
    [0.34, 0.42, 0.6, 0.68],
    [0, 1, 1, 0]
  );
  const topTextY = useTransform(
    scrollYProgress,
    [0.34, 0.42, 0.6, 0.68],
    [20, 0, 0, -20]
  );

  const openTextOp = useTransform(
    scrollYProgress,
    [0.66, 0.74, 0.94, 1],
    [0, 1, 1, 0]
  );
  const openTextY = useTransform(
    scrollYProgress,
    [0.66, 0.74, 0.94, 1],
    [20, 0, 0, -20]
  );

  // Scroll hint — visible at start, fades after first frame
  const hintOp = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="base-top"
      className="basetop-section relative"
      aria-label="בייס וטופ קואט"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Top legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[160px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--cream) 20%, rgba(245,239,231,0))',
          }}
        />
        {/* Bottom legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[200px]"
          style={{
            background:
              'linear-gradient(to top, var(--cream) 30%, rgba(245,239,231,0))',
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

        {/* Single-bottle stage (base closed / top closed) */}
        <div className="basetop-stage pointer-events-none absolute z-[3]">
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: baseClosedOp,
              scale: baseZoom,
              transformOrigin: '50% 38%',
              filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.12))',
            }}
          >
            <Image
              src="/images/base-closed.png"
              alt="MeAlma Base Coat — בייס סגור"
              fill
              priority={false}
              sizes="(max-width: 768px) 75vw, 50vw"
              style={{ objectFit: 'contain' }}
            />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: topClosedOp,
              scale: topZoom,
              transformOrigin: '50% 38%',
              filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.12))',
            }}
          >
            <Image
              src="/images/top-closed.png"
              alt="MeAlma Top Coat — טופ סגור"
              fill
              priority={false}
              sizes="(max-width: 768px) 75vw, 50vw"
              style={{ objectFit: 'contain' }}
            />
          </motion.div>
        </div>

        {/* Open single bottle stage (final frame) */}
        <div className="basetop-open-stage pointer-events-none absolute z-[3]">
          <motion.div
            className="relative h-full w-full"
            style={{
              opacity: openOp,
              scale: openZoom,
              transformOrigin: '50% 38%',
              filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.12))',
            }}
          >
            <Image
              src="/images/top-open.png"
              alt="MeAlma Top Coat — מברשת מקצועית פתוחה"
              fill
              priority={false}
              sizes="(max-width: 768px) 75vw, 50vw"
              style={{ objectFit: 'contain' }}
            />
          </motion.div>
        </div>

        {/* Frame 1 — BASE intro */}
        <div className="basetop-intro-shell">
          <motion.div
            style={{ opacity: baseTextOp, y: baseTextY }}
            className="basetop-intro-card text-center"
          >
            <div className="eyebrow mb-4">השלב המקצועי · בייס</div>
            <h2 className="serif basetop-headline">
              האחיזה
              <br />
              שמחזיקה הכל.
            </h2>
            <p className="basetop-body">
              בייס שבונה אחיזה חזקה לכל מריחה — תשתית מקצועית שלא מתפשרת על
              עמידות.
            </p>
          </motion.div>
        </div>

        {/* Frame 2 — TOP intro */}
        <div className="basetop-intro-shell">
          <motion.div
            style={{ opacity: topTextOp, y: topTextY }}
            className="basetop-intro-card text-center"
          >
            <div className="eyebrow mb-4">הגימור · טופ קואט</div>
            <h2 className="serif basetop-headline">
              ברק עומק
              <br />
              שלא מתעמם.
            </h2>
            <p className="basetop-body">
              טופ קואט שנועל את התוצאה — ברק זכוכית, עמידות בפני שריטות ושמירה על
              גוון מושלם לאורך השבועות הבאים.
            </p>
          </motion.div>
        </div>

        {/* Frame 3 — OPEN brush headline */}
        <div className="basetop-intro-shell">
          <motion.div
            style={{ opacity: openTextOp, y: openTextY }}
            className="basetop-intro-card text-center"
          >
            <div className="eyebrow mb-4">המברשת · דיוק מקצועי</div>
            <h2 className="serif basetop-headline">
              שליטה מלאה
              <br />
              בקצה האצבע.
            </h2>
            <p className="basetop-body">
              מברשת מקצועית, מרקם נשלט וייבוש מהיר — אותה רמת דיוק בבייס, בטופ
              ובכל שכבה.
            </p>
          </motion.div>
        </div>

        {/* Scroll hint — fades after first frame */}
        <motion.div
          aria-hidden="true"
          className="scroll-hint"
          style={{ opacity: hintOp, color: 'var(--espresso-soft)' }}
        >
          <span>גללו למטה</span>
          <span className="scroll-hint-line" />
        </motion.div>
      </div>

      <style jsx>{`
        .basetop-section {
          height: 460vh;
          background: var(--cream);
        }

        :global(.basetop-stage) {
          left: 50%;
          top: 50%;
          width: 62vw;
          max-width: 780px;
          height: 100vh;
          max-height: 1100px;
          transform: translate(-50%, -50%);
        }

        :global(.basetop-open-stage) {
          left: 50%;
          top: 50%;
          width: 62vw;
          max-width: 780px;
          height: 100vh;
          max-height: 1100px;
          transform: translate(-50%, -50%);
        }

        /* Desktop: side panel (RTL start = right edge) so text never sits on bottle */
        .basetop-intro-shell {
          position: absolute;
          z-index: 20;
          top: 50%;
          inset-inline-start: 2.5vw;
          width: 18vw;
          max-width: 320px;
          transform: translateY(-50%);
          text-align: start;
          pointer-events: none;
        }
        :global(.basetop-intro-card) {
          padding: 22px 22px 24px;
          background: var(--cream);
          border: 1px solid var(--hairline);
          border-radius: 4px;
          box-shadow: 0 24px 60px -24px rgba(42, 31, 24, 0.18);
        }
        :global(.basetop-headline) {
          font-style: italic;
          font-weight: 500;
          font-size: clamp(24px, 2.4vw, 36px);
          line-height: 1.1;
          letter-spacing: -0.015em;
          color: var(--espresso);
          margin-bottom: 12px;
        }
        :global(.basetop-body) {
          font-size: clamp(13px, 1.05vw, 15px);
          font-weight: 500;
          line-height: 1.65;
          color: var(--espresso);
        }

        /* Mobile: stacked top-centered card (unchanged behavior) */
        @media (max-width: 768px) {
          .basetop-section {
            height: 420vh;
          }
          :global(.basetop-stage) {
            width: 96vw;
            max-width: 520px;
            height: 60vh;
            max-height: 560px;
            top: 60%;
          }
          :global(.basetop-open-stage) {
            width: 96vw;
            max-width: 520px;
            height: 60vh;
            max-height: 560px;
            top: 60%;
          }
          .basetop-intro-shell {
            top: 5vh;
            inset-inline-start: auto;
            left: 50%;
            width: 92%;
            max-width: 680px;
            transform: translateX(-50%);
            text-align: center;
          }
          :global(.basetop-intro-card) {
            padding: 16px 18px 18px;
          }
          :global(.basetop-headline) {
            font-size: clamp(26px, 7vw, 38px);
            margin-bottom: 10px;
            text-align: center;
          }
          :global(.basetop-body) {
            font-size: 13px;
            max-width: 480px;
            margin: 0 auto;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
