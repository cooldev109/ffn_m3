import FloatingParticles from '@/components/feature/FloatingParticles';
import SectionDivider from '@/components/feature/SectionDivider';
import MarqueeBanner from '@/components/feature/MarqueeBanner';
import HeroSection from './components/HeroSection';
import LinesSection from './components/LinesSection';
import GoalsSection from './components/GoalsSection';
import WhyFFNSection from './components/WhyFFNSection';
import TrustSection from './components/TrustSection';
import ProductFinderSection from './components/ProductFinderSection';
import SportlineProductsSection from './components/SportlineProductsSection';
import CategoriesSection from './components/CategoriesSection';
import NewsletterSection from './components/NewsletterSection';

export default function Home() {
  return (
    <div className="relative">
      {/* Floating particles canvas — renders behind all sections */}
      <FloatingParticles />

      {/* Hero — full bleed, no divider above */}
      <HeroSection />

      {/* Diagonal transition to Lines */}
      <SectionDivider variant="diagonal" fromColor="bg-transparent" toColor="bg-background-50" />

      {/* Lines — staggered overlapping layout */}
      <LinesSection />

      {/* Marquee break — brand energy injection */}
      <MarqueeBanner text="Full Force Nutrition • Premium Supplements • European Quality •" speed="slow" />

      {/* Goals — alternating timeline with images */}
      <GoalsSection />

      {/* Diagonal transition */}
      <SectionDivider variant="diagonal-reverse" fromColor="bg-background-50" toColor="bg-background-50" />

      {/* Why FFN — split layout */}
      <WhyFFNSection />

      {/* Diagonal transition */}
      <SectionDivider variant="diagonal" fromColor="bg-background-50" toColor="bg-background-100" />

      {/* Trust — horizontal scroll strip */}
      <TrustSection />

      {/* Curve transition */}
      <SectionDivider variant="curve" fromColor="bg-background-100" toColor="bg-background-50" />

      {/* Product Finder */}
      <ProductFinderSection />

      {/* Marquee break */}
      <MarqueeBanner text="Sportline • Now Available • Shop The Line •" speed="fast" />

      {/* Sportline Products */}
      <SportlineProductsSection />

      {/* Tilt transition */}
      <SectionDivider variant="tilt" fromColor="bg-background-100" toColor="bg-background-50" />

      {/* Categories — bento grid */}
      <CategoriesSection />

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  );
}