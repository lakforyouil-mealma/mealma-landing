'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from 'framer-motion';

const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Collection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [pan, setPan] = useState(0);
  const [counter, setCounter] = useState(301);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Track height + scale are picked so ~3–4 bottles are visible at the start,
  // then we pan left → right revealing the rest.
  const [scaleVal, setScaleVal] = useState(2);

  function recalc() {
    const wrap = trackWrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const wrapW = wrap.offsetWidth;
    const imgW = img.offsetWidth;
    const next = wrapW < 768 ? 1 : 2;
    setScaleVal(next);
    const scaledW = imgW * next;
    if (scaledW > wrapW) setPan(scaledW - wrapW);
    else setPan(0);
  }

  useIso(() => {
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

  // Stay zoomed in (3-4 bottles big) while panning left → right
  // to reveal the rest of the collection.
  const x = useTransform(
    scrollYProgress,
    [0.04, 0.92],
    reduce ? [0, 0] : [0, -pan]
  );

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const shade = Math.max(301, Math.min(312, Math.round(301 + v * 11)));
    setCounter(shade);
  });

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="collection-section relative"
      style={{ background: 'var(--cream-soft)' }}
      aria-label="קולקציית People's Choice"
    >
      <div className="collection-sticky sticky top-0 flex h-screen w-full flex-col overflow-hidden">
        <div className="collection-header z-[2] text-center">
          <div className="eyebrow mb-3">קולקציה · People&rsquo;s Choice</div>
          <h2 className="serif collection-headline">
            12 גוונים שנבחרו על ידכן
          </h2>
        </div>

        <div
          ref={trackWrapRef}
          dir="ltr"
          className="collection-track-wrap relative flex flex-1 items-center overflow-hidden"
        >
          <motion.div
            className="collection-track flex h-full items-center"
            style={{
              x,
              scale: reduce ? 1 : scaleVal,
              transformOrigin: '0% 50%',
              willChange: 'transform',
            }}
          >
            <Image
              ref={imgRef}
              src="/images/collection-peoples-choice.jpg"
              alt="קולקציית People's Choice — גוונים 301 עד 312"
              width={3000}
              height={838}
              priority={false}
              onLoadingComplete={recalc}
              onLoad={recalc}
              sizes="(max-width: 768px) 320vw, 220vw"
              style={
                {
                  height: '100%',
                  width: 'auto',
                  maxWidth: 'none',
                  objectFit: 'contain',
                  userSelect: 'none',
                  WebkitUserDrag: 'none',
                  display: 'block',
                } as React.CSSProperties
              }
            />
          </motion.div>
        </div>

        <div className="collection-footer flex items-center justify-between text-[11px] uppercase tracking-[0.2em]">
          <span
            className="serif italic"
            dir="ltr"
            style={{
              fontSize: 14,
              letterSpacing: '0.05em',
              textTransform: 'none',
              color: 'var(--espresso)',
              unicodeBidi: 'isolate',
            }}
          >
            <span>{counter}</span>
            <span style={{ color: 'var(--espresso-soft)', marginInlineStart: 4 }}>
              {' '}
              / 312
            </span>
          </span>
          <span style={{ color: 'var(--espresso-soft)' }}>
            גללו לחקירת הקולקציה
          </span>
        </div>
      </div>

      <style jsx>{`
        .collection-section {
          height: 320vh;
        }
        .collection-header {
          padding: 14px 40px 8px;
        }
        :global(.collection-headline) {
          font-family: var(--font-cormorant), serif;
          font-style: italic;
          font-weight: 300;
          font-size: clamp(26px, 3.2vw, 44px);
          line-height: 1.1;
          color: var(--espresso);
        }
        .collection-track-wrap {
          min-height: 0;
        }
        :global(.collection-track) {
          height: 70vh;
          max-height: 720px;
        }
        .collection-track-wrap::before,
        .collection-track-wrap::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 80px;
          z-index: 3;
          pointer-events: none;
        }
        .collection-track-wrap::before {
          inset-inline-end: 0;
          background: linear-gradient(
            to left,
            var(--cream-soft),
            transparent
          );
        }
        .collection-track-wrap::after {
          inset-inline-start: 0;
          background: linear-gradient(
            to right,
            var(--cream-soft),
            transparent
          );
        }
        .collection-footer {
          padding: 8px 40px 12px;
          margin: 0 40px;
          border-top: 1px solid var(--hairline);
          color: var(--espresso-soft);
        }

        @media (max-width: 768px) {
          .collection-section {
            height: 260vh;
          }
          .collection-header {
            padding: 10px 18px 6px;
          }
          .collection-footer {
            margin: 0 18px;
            padding: 6px 0 10px;
            font-size: 9px;
          }
          :global(.collection-track) {
            height: 50vh;
            max-height: 480px;
          }
          .collection-track-wrap::before,
          .collection-track-wrap::after {
            width: 40px;
          }
        }
      `}</style>
    </section>
  );
}
