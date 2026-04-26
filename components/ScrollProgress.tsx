'use client';

import { useEffect, useState } from 'react';

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    function update() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
        setProgress(pct);
        setVisible(scrollTop > 80);
        ticking = false;
      });
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const nearComplete = progress > 0.92;

  return (
    <button
      type="button"
      className="scroll-progress"
      aria-label={
        nearComplete
          ? 'חזרה למעלה'
          : `גלילה ${Math.round(progress * 100)} אחוז`
      }
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <svg
        viewBox="0 0 44 44"
        width="44"
        height="44"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="rgba(42, 31, 24, 0.12)"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="var(--brand-deep)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 22 22)"
          style={{ transition: 'stroke-dashoffset 0.18s linear' }}
        />
        <path
          d={nearComplete ? 'M16 24 L22 18 L28 24' : 'M16 20 L22 26 L28 20'}
          fill="none"
          stroke="var(--espresso)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'd 0.3s var(--ease)' }}
        />
      </svg>
      <style jsx>{`
        .scroll-progress {
          position: fixed;
          right: 20px;
          bottom: max(20px, env(safe-area-inset-bottom));
          z-index: 90;
          width: 44px;
          height: 44px;
          padding: 0;
          border: 1px solid var(--hairline);
          border-radius: 999px;
          background: rgba(245, 239, 231, 0.92);
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 24px -10px rgba(42, 31, 24, 0.22);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            opacity 0.4s var(--ease),
            transform 0.25s var(--ease),
            box-shadow 0.25s var(--ease),
            border-color 0.25s var(--ease);
        }
        .scroll-progress:hover {
          transform: translateY(-2px);
          border-color: var(--hairline-strong);
          box-shadow: 0 14px 30px -10px rgba(42, 31, 24, 0.28);
        }
        .scroll-progress:active {
          transform: translateY(0);
        }
        @media (max-width: 768px) {
          .scroll-progress {
            width: 40px;
            height: 40px;
            right: 16px;
            bottom: max(16px, env(safe-area-inset-bottom));
          }
        }
      `}</style>
    </button>
  );
}
