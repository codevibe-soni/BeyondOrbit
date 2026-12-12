import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ApodSection from "@/components/ApodSection";
import ContinueExploring from "@/components/ContinueExploring";

export default function DiscoveriesPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Live NASA Integration"
          breadcrumbLabel="Discoveries"
          title="Daily Space Discoveries"
          description="Explore NASA's Astronomy Picture of the Day with inline video playback, date navigation, and on-demand Hindi translation."
        />
        <ApodSection />
        <ContinueExploring
          items={[
            {
              title: "Research Center",
              description: "Dive deeper into astrophysics papers and structured mission notes.",
              href: "/research",
            },
            {
              title: "Interactive Solar System",
              description: "Explore all eight planets orbiting the Sun in real time.",
              href: "/solar-system",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
