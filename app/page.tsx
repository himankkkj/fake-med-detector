import dynamic from "next/dynamic";
import Navbar from "@/components/marketing/Navbar";
import HeroSection from "@/components/marketing/HeroSection";
import Footer from "@/components/marketing/Footer";
import AmbientBackground from "@/components/marketing/AmbientBackground";
import Loader from "@/components/marketing/Loader";

// Dynamically import heavy sections
const ProductDemo = dynamic(() => import("@/components/marketing/ProductDemo"), { ssr: false });
const TechnologySection = dynamic(() => import("@/components/marketing/TechnologySection"), { ssr: false });
const LiveScanSection = dynamic(() => import("@/components/marketing/LiveScanSection"), { ssr: false });
const ProductIntelligence = dynamic(() => import("@/components/marketing/ProductIntelligence"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Loader />
      <AmbientBackground />
      <Navbar />
      <HeroSection />

      <div className="relative">
        <ProductDemo />
        <TechnologySection />
        <LiveScanSection />
        <ProductIntelligence />
      </div>

      <Footer />
    </main>
  );
}
