import type { Metadata } from 'next';
import { CartProvider } from '@/lib/catalog/cart';
import { FAMILIES } from '@/lib/catalog/data';
import FamilyTabs from '@/components/catalog/FamilyTabs';
import Section from '@/components/catalog/Section';
import CartBar from '@/components/catalog/CartBar';

export const metadata: Metadata = {
  title: 'קטלוג צבעים — MeAlma',
  description:
    'קטלוג מלא של גווני MeAlma — ג׳ל קולור, ראבר בייס בצבעים, בייס וטופ ופולי ג׳ל. הזמינו ישירות בוואטסאפ.',
};

export default function CatalogPage() {
  return (
    <CartProvider>
      <main className="cat-main" id="main">
        <header className="cat-hero">
          <a href="/" className="cat-back" aria-label="חזרה לעמוד הראשי">
            ← חזרה
          </a>
          <div className="eyebrow">קטלוג · MeAlma</div>
          <h1 className="serif cat-title">בחרו את הגוונים שלכן</h1>
          <p className="cat-sub">
            הוסיפו פריטים לסל ושלחו הזמנה ישירות בוואטסאפ. 59 ₪ לכל מוצר · פולי
            ג׳ל 118 ₪.
          </p>
        </header>

        <FamilyTabs />

        <div className="cat-sections">
          {FAMILIES.map((f) => (
            <Section key={f.slug} family={f.slug} />
          ))}
        </div>

        <div className="cat-spacer" aria-hidden="true" />
        <CartBar />
      </main>
    </CartProvider>
  );
}
