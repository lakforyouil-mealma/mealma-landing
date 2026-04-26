'use client';

import { useEffect, useState } from 'react';

const RADIUS = 22;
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
        viewBox="0 0 52 52"
        width="52"
        height="52"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="rgba(42, 31, 24, 0.18)"
          strokeWidth="3"
        />
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          fill="none"
          stroke="var(--espresso)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 26 26)"
          style={{ transition: 'stroke-dashoffset 0.18s linear' }}
        />
        <path
          d={
            nearComplete
              ? 'M19 29 L26 22 L33 29'
              : 'M19 23 L26 30 L33 23'
          }
          fill="none"
          stroke="var(--espresso)"
          strokeWidth="2.2"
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
          width: 52px;
          height: 52px;
          padding: 0;
          border: 1.5px solid var(--hairline-strong, rgba(42, 31, 24, 0.18));
          border-radius: 999px;
          background: rgba(245, 239, 231, 0.98);
          backdrop-filter: blur(12px);
          box-shadow:
            0 14px 30px -10px rgba(42, 31, 24, 0.32),
            0 0 0 1px rgba(255, 255, 255, 0.6) inset;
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
          box-shadow:
            0 18px 36px -10px rgba(42, 31, 24, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.6) inset;
        }
        .scroll-progress:active {
          transform: translateY(0);
        }
        @media (max-width: 768px) {
          .scroll-progress {
            width: 48px;
            height: 48px;
            right: 16px;
            bottom: max(16px, env(safe-area-inset-bottom));
          }
        }
      `}</style>
    </button>
  );
}
