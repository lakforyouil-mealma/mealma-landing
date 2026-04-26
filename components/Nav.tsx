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
      className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center px-6 py-4 md:px-10 md:py-5"
      style={{
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? 'none' : 'auto',
        transition: 'opacity 0.5s var(--ease)',
        paddingTop: 'calc(env(safe-area-inset-top) + 20px)',
      }}
    >
      <a href="#main" aria-label="MeAlma — בית" className="pointer-events-auto block">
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
    </nav>
  );
}
