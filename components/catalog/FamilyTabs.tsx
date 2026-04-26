'use client';

import { useEffect, useRef, useState } from 'react';
import { FAMILIES } from '@/lib/catalog/data';
import type { Family } from '@/lib/catalog/types';

export default function FamilyTabs() {
  const [active, setActive] = useState<Family>(FAMILIES[0].slug);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = FAMILIES.map((f) =>
      document.getElementById(`section-${f.slug}`)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id.replace('section-', '') as Family;
          setActive(id);
        }
      },
      {
        rootMargin: '-100px 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const btn = nav.querySelector<HTMLButtonElement>(
      `[data-tab="${active}"]`
    );
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [active]);

  const handleClick = (slug: Family) => {
    const el = document.getElementById(`section-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="tabs-wrap" role="tablist" aria-label="קטגוריות מוצרים">
      <div className="tabs-inner" ref={navRef}>
        {FAMILIES.map((f) => (
          <button
            key={f.slug}
            type="button"
            role="tab"
            data-tab={f.slug}
            aria-selected={active === f.slug}
            className={`tab${active === f.slug ? ' is-active' : ''}`}
            onClick={() => handleClick(f.slug)}
          >
            {f.name}
          </button>
        ))}
      </div>

      <style jsx>{`
        .tabs-wrap {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(245, 239, 231, 0.92);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--hairline);
          padding: 10px 0;
          margin: 0 -16px 8px;
        }
        .tabs-inner {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding: 0 16px;
          scrollbar-width: none;
        }
        .tabs-inner::-webkit-scrollbar {
          display: none;
        }
        .tab {
          flex: 0 0 auto;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 500;
          color: var(--espresso-soft);
          background: transparent;
          border: 1px solid var(--hairline);
          border-radius: 999px;
          white-space: nowrap;
          transition:
            background 0.2s var(--ease),
            color 0.2s var(--ease),
            border-color 0.2s var(--ease);
          cursor: pointer;
        }
        .tab:hover {
          color: var(--espresso);
          border-color: var(--hairline-strong);
        }
        .tab.is-active {
          background: var(--espresso);
          color: var(--cream);
          border-color: var(--espresso);
        }
      `}</style>
    </div>
  );
}
