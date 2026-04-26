'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export default function ColorRubberBase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Closed → open cross-fade, with a constant zoom for presence.
  const closedOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.49, 0.51, 1] : [0, 0.36, 0.5, 1],
    [1, 1, 0, 0]
  );
  const openOp = useTransform(
    scrollYProgress,
    reduce ? [0, 0.49, 0.51, 1] : [0, 0.4, 0.55, 1],
    [0, 0, 1, 1]
  );
  const zoomScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [1, 1, 1] : [1, 1.25, 1.6]
  );

  // Intro headline — pinned, fades out as we hand off to the open frame.
  const introOp = useTransform(scrollYProgress, [0, 0.06, 0.32, 0.42], [0, 1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.06, 0.32, 0.42], [10, 0, 0, -20]);

  // Final caption with the 12 colors line.
  const finalOp = useTransform(scrollYProgress, [0.55, 0.7, 0.94, 1], [0, 1, 1, 0]);
  const finalY = useTransform(scrollYProgress, [0.55, 0.7, 0.94, 1], [20, 0, 0, -20]);

  // Scroll hint — visible at start, fades quickly
  const hintOp = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="color-rubber-base"
      className="crb-section relative"
      aria-label="ראבר בייס בצבעים"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Top legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[160px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--cream-soft) 25%, rgba(250,246,240,0))',
          }}
        />
        {/* Bottom legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[200px]"
          style={{
            background:
              'linear-gradient(to top, var(--cream-soft) 30%, rgba(250,246,240,0))',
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

        {/* Bottle stage — closed/open cross-fade with zoom */}
        <div className="crb-stage pointer-events-none absolute z-[3]">
          <motion.div
            className="relative h-full w-full"
            style={{
              scale: zoomScale,
              transformOrigin: '50% 38%',
              filter: 'drop-shadow(0 30px 60px rgba(42, 31, 24, 0.14))',
            }}
          >
            <motion.div className="absolute inset-0 z-[5]" style={{ opacity: closedOp }}>
              <Image
                src="/images/color-rubber-base-closed.png"
                alt="MeAlma ראבר בייס בצבע — בקבוק סגור"
                fill
                priority={false}
                sizes="(max-width: 768px) 80vw, 55vw"
                style={{ objectFit: 'contain' }}
              />
            </motion.div>
            <motion.div className="absolute inset-0 z-[4]" style={{ opacity: openOp }}>
              <Image
                src="/images/color-rubber-base-open.png"
                alt="MeAlma ראבר בייס בצבע — מברשת פתוחה"
                fill
                priority={false}
                sizes="(max-width: 768px) 80vw, 55vw"
                style={{ objectFit: 'contain' }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Intro headline */}
        <div className="crb-intro-shell">
          <motion.div style={{ opacity: introOp, y: introY }} className="text-center">
            <div className="eyebrow mb-4">ראבר בייס · בצבעים</div>
            <h2 className="serif crb-headline">
              צבע ואחיזה,
              <br />
              בשכבה אחת.
            </h2>
          </motion.div>
        </div>

        {/* Final caption */}
        <div className="crb-final-shell">
          <motion.div style={{ opacity: finalOp, y: finalY }} className="text-center">
            <p className="crb-body">12 גוונים · גמישות מקצועית · אחיזה לאורך זמן.</p>
          </motion.div>
        </div>

        {/* Scroll hint — fades after intro */}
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
        .crb-section {
          height: 320vh;
          background: var(--cream-soft);
        }

        :global(.crb-stage) {
          left: 50%;
          top: 50%;
          width: 64vw;
          max-width: 760px;
          height: 100vh;
          max-height: 1100px;
          transform: translate(-50%, -50%);
        }

        /* Desktop: intro on right side (RTL start), final caption stays centered at bottom */
        .crb-intro-shell {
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
        :global(.crb-headline) {
          font-style: italic;
          font-weight: 500;
          font-size: clamp(26px, 2.8vw, 42px);
          line-height: 1.1;
          letter-spacing: -0.015em;
          color: var(--espresso);
          text-shadow:
            0 0 14px var(--cream-soft),
            0 0 28px var(--cream-soft),
            0 0 48px var(--cream-soft);
        }
        .crb-eyebrow {
          margin-bottom: 14px;
        }

        .crb-final-shell {
          position: absolute;
          z-index: 20;
          bottom: 6vh;
          left: 50%;
          width: 92%;
          max-width: 620px;
          padding: 0 20px;
          transform: translateX(-50%);
          text-align: center;
        }
        :global(.crb-body) {
          font-size: clamp(15px, 1.4vw, 18px);
          font-weight: 600;
          line-height: 1.7;
          color: var(--espresso);
          text-shadow:
            0 0 12px var(--cream-soft),
            0 0 24px var(--cream-soft),
            0 0 40px var(--cream-soft);
        }

        /* Mobile: stacked centered (unchanged behavior) */
        @media (max-width: 768px) {
          .crb-section {
            height: 280vh;
          }
          :global(.crb-stage) {
            width: 92vw;
            max-width: 520px;
            height: 60vh;
            max-height: 560px;
            top: 58%;
          }
          .crb-intro-shell {
            top: 9vh;
            inset-inline-start: auto;
            left: 50%;
            width: 92%;
            max-width: 720px;
            padding: 0 18px;
            transform: translateX(-50%);
            text-align: center;
          }
          :global(.crb-headline) {
            font-size: clamp(28px, 8vw, 42px);
          }
          .crb-final-shell {
            bottom: 6vh;
            padding: 0 18px;
          }
          :global(.crb-body) {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}
