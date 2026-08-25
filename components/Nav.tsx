'use client';

import { useEffect, useState } from 'react';
import { CldImage } from 'next-cloudinary';

export default function Nav() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        // Fade out once scrolled past initial hero opening (~30vh)
        const threshold = window.innerHeight * 0.3;
        setHidden(y > threshold);
        ticking = false;
      });
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="ניווט ראשי"
      className="nav-root fixed inset-x-0 top-0 z-[100] px-6 py-4 md:px-10 md:py-5"
      style={{
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? 'none' : 'auto',
        transition: 'opacity 0.5s var(--ease)',
        paddingTop: 'calc(env(safe-area-inset-top) + 20px)',
      }}
    >
      <a
        href="/colors"
        className="nav-link pointer-events-auto"
        aria-label="מניפות צבעים · כל הגוונים על טיפ"
      >
        מניפות צבעים
      </a>
      <a href="#main" aria-label="MeAlma — בית" className="nav-logo-link pointer-events-auto block">
        <CldImage
          src="mealma/logo-black"
          alt="MeAlma · מי אלמה — לק ג׳ל מקצועי"
          width={400}
          height={170}
          priority
          className="nav-logo"
          style={{ height: 'auto', width: 'clamp(180px, 22vw, 320px)' }}
        />
      </a>
      <span aria-hidden="true" />
      <style jsx>{`
        .nav-root {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          column-gap: 12px;
        }
        .nav-logo-link {
          justify-self: center;
        }
        .nav-link {
          justify-self: start;
          font-family: var(--font-heebo), system-ui, sans-serif;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.04em;
          color: var(--espresso);
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color 0.3s var(--ease);
          white-space: nowrap;
        }
        .nav-link:hover {
          border-bottom-color: var(--espresso);
        }
        @media (max-width: 640px) {
          .nav-link {
            font-size: 12px;
          }
        }
      `}</style>
    </nav>
  );
}
