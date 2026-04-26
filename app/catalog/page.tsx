import type { Metadata } from 'next';
import { CartProvider } from '@/lib/catalog/cart';
import { CATALOG, FAMILIES, familyName } from '@/lib/catalog/data';
import FamilyTabs from '@/components/catalog/FamilyTabs';
import Section from '@/components/catalog/Section';
import CartBar from '@/components/catalog/CartBar';
import JsonLd from '@/components/JsonLd';
import {
  SITE_URL,
  catalogBreadcrumbSchema,
  organizationSchema,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: "קטלוג לק ג׳ל — MeAlma מי אלמה | 70+ גוונים מקצועיים",
  description:
    "קטלוג לק ג׳ל מקצועי של MeAlma · מי אלמה — לק ג׳ל, ראבר בייס בצבעים, בייס וטופ ופוליג׳ל. 70+ גוונים, 59 ₪ לפריט. הזמינו ישירות בוואטסאפ.",
  alternates: {
    canonical: 'https://mealma.co.il/catalog',
  },
  openGraph: {
    title: "קטלוג לק ג׳ל מקצועי — MeAlma מי אלמה",
    description:
      "70+ גווני לק ג׳ל מקצועי, ראבר בייס, בייס וטופ ופוליג׳ל. 59 ₪ לפריט.",
    url: 'https://mealma.co.il/catalog',
    type: 'website',
  },
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: "קטלוג לק ג׳ל — MeAlma מי אלמה",
  description:
    "קטלוג לק ג׳ל מקצועי, ראבר בייס בצבעים, בייס וטופ ופוליג׳ל של MeAlma · מי אלמה.",
  numberOfItems: CATALOG.length,
  itemListElement: CATALOG.slice(0, 30).map((sku, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `MeAlma ${familyName(sku.family)} ${sku.label ?? sku.code}`,
      brand: { '@type': 'Brand', name: 'MeAlma' },
      category: familyName(sku.family),
      sku: `${sku.family}-${sku.code}`,
      image: `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${sku.src}`,
      offers: {
        '@type': 'Offer',
        price: sku.price,
        priceCurrency: 'ILS',
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/catalog`,
      },
    },
  })),
};

const collectionPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}/catalog#collectionpage`,
  url: `${SITE_URL}/catalog`,
  name: "קטלוג לק ג׳ל — MeAlma מי אלמה",
  description:
    "70+ גווני לק ג׳ל מקצועי, ראבר בייס בצבעים, בייס וטופ ופוליג׳ל.",
  inLanguage: 'he-IL',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#brand` },
  mainEntity: { '@type': 'ItemList', name: "לק ג׳ל" },
};

export default function CatalogPage() {
  return (
    <CartProvider>
      <JsonLd
        id="ld-catalog"
        data={[
          organizationSchema,
          collectionPageSchema,
          catalogBreadcrumbSchema,
          itemListSchema,
        ]}
      />
      <main className="cat-main" id="main">
        <header className="cat-hero">
          <a href="/" className="cat-back" aria-label="חזרה לעמוד הראשי">
            ← חזרה
          </a>
          <div className="eyebrow">קטלוג לק ג׳ל · MeAlma</div>
          <h1 className="serif cat-title">
            לק ג׳ל מקצועי — MeAlma מי אלמה
          </h1>
          <p className="cat-sub">
            70+ גווני לק ג׳ל, ראבר בייס בצבעים, בייס וטופ ופוליג׳ל. הוסיפו
            פריטים לסל ושלחו הזמנה ישירות בוואטסאפ. 59 ₪ לכל מוצר · פוליג׳ל 118
            ₪.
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
