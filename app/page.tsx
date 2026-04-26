import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import BaseTop from '@/components/BaseTop';
import PolyGel from '@/components/PolyGel';
import Collection from '@/components/Collection';
import ColorRubberBase from '@/components/ColorRubberBase';
import BrandStory from '@/components/BrandStory';
import Features from '@/components/Features';
import SuppliersCTA from '@/components/SuppliersCTA';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import PhoneFab from '@/components/PhoneFab';
import JsonLd from '@/components/JsonLd';
import {
  organizationSchema,
  brandSchema,
  websiteSchema,
  homeBreadcrumbSchema,
  faqSchema,
} from '@/lib/seo';

export default function HomePage() {
  return (
    <>
      <JsonLd
        id="ld-organization"
        data={[
          organizationSchema,
          brandSchema,
          websiteSchema,
          homeBreadcrumbSchema,
          faqSchema,
        ]}
      />
      <h1 className="sr-only">
        לק ג׳ל מקצועי — MeAlma מי אלמה
      </h1>
      <Nav />
      <Hero />
      <ColorRubberBase />
      <BaseTop />
      <PolyGel />
      <Collection />
      <BrandStory />
      <Features />
      <SuppliersCTA />
      <Footer />
      <PhoneFab />
      <WhatsAppFab />
    </>
  );
}
