import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlanetExperience from "@/components/PlanetExperience";
import ContinueExploring from "@/components/ContinueExploring";
import { PLANETS } from "@/lib/spaceData";

export function generateStaticParams() {
  return PLANETS.map((planet) => ({ slug: planet.slug }));
}

function PlanetLoadingFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-6 w-32 animate-pulse rounded bg-slate-800" />
      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="h-12 w-2/3 animate-pulse rounded bg-slate-800" />
          <div className="h-24 w-full animate-pulse rounded bg-slate-800/70" />
        </div>
        <div className="aspect-[4/3] animate-pulse rounded-3xl bg-slate-800/80 lg:col-span-6" />
      </div>
    </div>
  );
}

async function PlanetContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PLANETS.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const planet = PLANETS[index];
  const prevPlanet = index > 0 ? PLANETS[index - 1] : null;
  const nextPlanet = index < PLANETS.length - 1 ? PLANETS[index + 1] : null;

  return (
    <>
      <PlanetExperience planet={planet} />

      {/* Previous / Next Planet Navigation */}
      <section className="border-t border-slate-800/60 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          {prevPlanet ? (
            <Link
              href={`/planet/${prevPlanet.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-500/50 hover:text-white"
            >
              ← Previous: {prevPlanet.name}
            </Link>
          ) : (
            <Link
              href="/solar-system"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-800 bg-slate-900/40 px-5 py-2.5 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              ← All Planets
            </Link>
          )}

          {nextPlanet ? (
            <Link
              href={`/planet/${nextPlanet.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-sky-500/50 hover:text-white"
            >
              Next: {nextPlanet.name} →
            </Link>
          ) : (
            <Link
              href="/solar-system"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-800 bg-slate-900/40 px-5 py-2.5 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              Back to Solar System →
            </Link>
          )}
        </div>
      </section>

      <ContinueExploring
        items={[
          {
            title: "Daily Space Discoveries",
            description: "See today's live Astronomy Picture of the Day.",
            href: "/discoveries",
          },
          {
            title: "Near-Earth Asteroid Tracker",
            description: "Track live Near-Earth Objects.",
            href: "/asteroids",
          },
        ]}
      />
    </>
  );
}

export default function PlanetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PlanetLoadingFallback />}>
          <PlanetContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
