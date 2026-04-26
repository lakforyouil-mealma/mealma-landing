'use client';

import type { Family } from '@/lib/catalog/types';
import { GROUPS, familyName, groupName, skusByFamily } from '@/lib/catalog/data';
import ColorCard from './ColorCard';

interface Props {
  family: Family;
}

export default function Section({ family }: Props) {
  const skus = skusByFamily(family);
  const hasGroups = skus.some((s) => s.group);

  return (
    <section
      id={`section-${family}`}
      className="cat-section"
      aria-label={familyName(family)}
    >
      <header className="cat-section-head">
        <h2 className="serif cat-section-title">{familyName(family)}</h2>
        <span className="cat-section-count">{skus.length} פריטים</span>
      </header>

      {hasGroups ? (
        <div className="cat-groups">
          {GROUPS.map((g) => {
            const items = skus.filter((s) => s.group === g.slug);
            if (items.length === 0) return null;
            return (
              <div key={g.slug} className="cat-group">
                <h3 className="cat-group-title">{groupName(g.slug)}</h3>
                <div className="cat-grid">
                  {items.map((sku) => (
                    <ColorCard key={`${sku.family}:${sku.code}`} sku={sku} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="cat-grid">
          {skus.map((sku) => (
            <ColorCard key={`${sku.family}:${sku.code}`} sku={sku} />
          ))}
        </div>
      )}

      <style jsx>{`
        .cat-section {
          scroll-margin-top: 80px;
          padding: 32px 0 8px;
        }
        .cat-section-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          padding: 0 4px 18px;
          border-bottom: 1px solid var(--hairline);
          margin-bottom: 24px;
        }
        .cat-section-title {
          font-style: italic;
          font-weight: 500;
          font-size: clamp(24px, 3.4vw, 38px);
          color: var(--espresso);
          letter-spacing: -0.01em;
        }
        .cat-section-count {
          font-size: 12px;
          letter-spacing: 0.08em;
          color: var(--espresso-soft);
          text-transform: uppercase;
        }
        .cat-groups {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .cat-group-title {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--espresso-soft);
          margin: 0 4px 12px;
        }
        .cat-grid {
          display: grid;
          gap: 12px;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        }
        @media (min-width: 720px) {
          .cat-grid {
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 14px;
          }
        }
        @media (min-width: 1100px) {
          .cat-grid {
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          }
        }
      `}</style>
    </section>
  );
}
