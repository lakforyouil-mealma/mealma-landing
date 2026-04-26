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

export default function HomePage() {
  return (
    <>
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
      <WhatsAppFab />
    </>
  );
}
