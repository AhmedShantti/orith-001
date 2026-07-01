import ScentHero from "@/components/ScentHero";
import AboutSection from "@/components/AboutSection";
import ProductCarousel from "@/components/ProductCarousel";
import SeasonalOffer from "@/components/SeasonalOffer";
import FollowBand from "@/components/FollowBand";
import PlusMarquee from "@/components/PlusMarquee";
import { products } from "@/data/products";

// Two curated rows for the homepage bands (full catalog lives on /products).
const MOST_LOVED = products.slice(0, 6);
const DAILY = products.slice(6, 12);

export default function HomePage() {
  return (
    <div className="page-transition bg-noir-flat">
      <ScentHero />

      {/* '+' marquee strip */}
      <PlusMarquee />

      <AboutSection />

      <ProductCarousel
        title="MOST LOVED SCENTS"
        titleAr="الأكثر حبًّا"
        items={MOST_LOVED}
        className="bg-noir-flat"
      />

      <ProductCarousel
        title="SCENT FOR DAILY LIFE"
        titleAr="عطر للحياة اليومية"
        items={DAILY}
        className="bg-noir-warm"
      />

      <SeasonalOffer />

      <FollowBand />
    </div>
  );
}
