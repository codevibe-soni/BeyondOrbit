import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContinueExploring from "@/components/ContinueExploring";

const cosmicRegions = [
  {
    title: "Local Stellar Neighborhood",
    scale: "~100 Light-Years",
    description:
      "Home to the Sun, Proxima Centauri, and thousands of nearby main-sequence stars.",
  },
  {
    title: "Milky Way Galaxy",
    scale: "~105,700 Light-Years",
    description:
      "A barred spiral galaxy containing over 100 billion stars, nebulae, and a supermassive black hole at Sagittarius A*.",
  },
  {
    title: "Observable Universe",
    scale: "~93 Billion Light-Years",
    description:
      "The vast cosmic web of galaxy clusters, filaments, and voids expanding since the Big Bang.",
  },
];

export default function UniversePage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Cosmic Scale"
          breadcrumbLabel="Universe"
          title="Universe Explorer"
          description="Explore the structure of the cosmos from nearby star systems to the largest galaxy filaments."
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
            {cosmicRegions.map((region) => (
              <article
                key={region.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-purple-400">
                  {region.scale}
                </span>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  {region.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {region.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <ContinueExploring
          items={[
            {
              title: "Interactive Solar System",
              description: "Zoom back in to our eight planets orbiting the Sun.",
              href: "/solar-system",
            },
            {
              title: "Space Missions Explorer",
              description: "See the spacecraft and telescopes mapping the universe.",
              href: "/missions",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
