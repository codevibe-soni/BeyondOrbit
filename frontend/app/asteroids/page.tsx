import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import AsteroidTracker from "@/components/AsteroidTracker";
import ContinueExploring from "@/components/ContinueExploring";

export default function AsteroidsPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Live NASA NeoWs"
          breadcrumbLabel="Asteroids"
          title="Near-Earth Asteroid Tracker"
          description="Monitor live Near-Earth Objects (NEOs), estimated diameters, relative velocities, and close-approach distances from NASA's NeoWs API."
        />
        <AsteroidTracker />
        <ContinueExploring
          items={[
            {
              title: "Interactive Solar System",
              description: "Explore planetary orbits and relative distances.",
              href: "/solar-system",
            },
            {
              title: "Daily Space Discoveries",
              description: "View today's live NASA Astronomy Picture of the Day.",
              href: "/discoveries",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
