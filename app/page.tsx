import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandStatement from "@/components/BrandStatement";
import MenuSection from "@/components/MenuSection";
import SignatureScroll from "@/components/SignatureScroll";
import WhyNosh from "@/components/WhyNosh";
import MidnightSpecial from "@/components/MidnightSpecial";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-nosh-black">
      <Navbar />
      <HeroSection />
      <BrandStatement />
      <MenuSection />
      <SignatureScroll />
      <WhyNosh />
      <MidnightSpecial />
      <GallerySection />
      <ReviewsSection />
      <OrderCTA />
      <Footer />
    </main>
  );
}
