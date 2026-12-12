import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SolarSystemOrbits from "@/components/SolarSystemOrbits";
import { EXPLORATION_PREVIEWS } from "@/lib/spaceData";

export default function Home() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Cinematic Hero + Interactive Solar System */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-slate-800/60 py-8 sm:py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-sky-300">
                BeyondOrbit Space Platform
              </p>

              <h1
                id="hero-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Explore Beyond.{" "}
                <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                  Discover More.
                </span>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Your gateway to the universe, astronomy and scientific discovery.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/universe"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Explore the Universe
                </Link>
                <Link
                  href="/discoveries"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Live NASA Discoveries
                </Link>
              </div>
            </div>

            <div className="mt-6 sm:mt-8">
              <SolarSystemOrbits />
            </div>
          </div>
        </section>

        {/* Compact Exploration Previews */}
        <section
          aria-labelledby="previews-heading"
          className="py-10 sm:py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2
                id="previews-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Explore BeyondOrbit
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Jump directly into any module of the platform.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EXPLORATION_PREVIEWS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-b p-6 transition hover:-translate-y-0.5 hover:border-slate-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${item.accent}`}
                >
                  <div>
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-sky-300">
                      {item.badge}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-white group-hover:text-sky-300">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center text-sm font-semibold text-sky-400">
                    Explore More →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
