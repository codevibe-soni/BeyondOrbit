import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedExploration from "@/components/FeaturedExploration";
import ResearchSection from "@/components/ResearchSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedExploration />
        <ResearchSection />
      </main>
      <Footer />
    </div>
  );
}
