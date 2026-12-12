import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SolarSystemOrbits from "@/components/SolarSystemOrbits";
import ContinueExploring from "@/components/ContinueExploring";
import { PLANETS } from "@/lib/spaceData";

export default function SolarSystemPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Planetary Science"
          breadcrumbLabel="Solar System"
          title="Interactive Solar System"
          description="Click any orbiting planet to inspect its orbital period, moons, diameter, and scientific profile."
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SolarSystemOrbits />

            <div className="mt-14 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/50">
              <table className="w-full min-w-[600px] text-left text-sm text-slate-300">
                <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-5 py-3.5">Planet</th>
                    <th className="px-5 py-3.5">Distance from Sun</th>
                    <th className="px-5 py-3.5">Orbital Period</th>
                    <th className="px-5 py-3.5">Moons</th>
                    <th className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PLANETS.map((planet) => (
                    <tr key={planet.slug} className="hover:bg-slate-800/30">
                      <td className="px-5 py-3.5 font-semibold text-white">
                        {planet.name}
                      </td>
                      <td className="px-5 py-3.5">{planet.distanceFromSun}</td>
                      <td className="px-5 py-3.5">{planet.orbitalPeriod}</td>
                      <td className="px-5 py-3.5">{planet.moons}</td>
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/planet/${planet.slug}`}
                          className="font-medium text-sky-400 hover:text-sky-300"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <ContinueExploring
          items={[
            {
              title: "Universe Explorer",
              description: "Step beyond our solar system into galaxies and nebulae.",
              href: "/universe",
            },
            {
              title: "Near-Earth Asteroid Tracker",
              description: "Learn how BeyondOrbit will track close-approach asteroids.",
              href: "/asteroids",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
