import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/60 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: Copy & CTAs */}
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-sky-300 uppercase">
            AI-Powered Space Exploration &amp; Research
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Explore Beyond.{" "}
            <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
              Discover More.
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            BeyondOrbit is an AI-powered space exploration and research platform
            designed to bring planetary science, near-Earth object tracking, and
            source-backed astronomical research together in one unified workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#explore"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-sky-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]"
            >
              Start Exploring
            </Link>
            <Link
              href="#research"
              className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]"
            >
              Discover the Universe
            </Link>
          </div>
        </div>

        {/* Right: CSS/SVG Planetary Horizon Visual */}
        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
        >
          {/* Outer atmospheric glow */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-sky-500/20 via-purple-500/15 to-transparent blur-2xl" />

          <svg
            viewBox="0 0 400 400"
            fill="none"
            className="relative h-full w-full drop-shadow-2xl"
          >
            {/* Orbital rings */}
            <ellipse
              cx="200"
              cy="200"
              rx="170"
              ry="62"
              transform="rotate(-22 200 200)"
              stroke="url(#ringGrad)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="135"
              ry="46"
              transform="rotate(-22 200 200)"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="1"
            />

            {/* Planet body */}
            <circle cx="200" cy="200" r="88" fill="url(#planetBody)" />
            {/* Planetary horizon highlight */}
            <path
              d="M120 165 A88 88 0 0 1 280 165"
              stroke="rgba(125, 211, 252, 0.65)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Orbiting satellite / moon */}
            <circle cx="332" cy="145" r="7" fill="#38bdf8" />
            <circle cx="332" cy="145" r="13" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />

            {/* Background stars */}
            <circle cx="65" cy="80" r="1.5" fill="#e2e8f0" opacity="0.7" />
            <circle cx="340" cy="70" r="2" fill="#c084fc" opacity="0.8" />
            <circle cx="85" cy="310" r="1.5" fill="#7dd3fc" opacity="0.6" />
            <circle cx="315" cy="315" r="1.5" fill="#e2e8f0" opacity="0.5" />

            <defs>
              <radialGradient id="planetBody" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#090d1f" />
              </radialGradient>
              <linearGradient id="ringGrad" x1="30" y1="200" x2="370" y2="200">
                <stop stopColor="#38bdf8" stopOpacity="0.7" />
                <stop offset="0.5" stopColor="#a855f7" stopOpacity="0.5" />
                <stop offset="1" stopColor="#38bdf8" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
}
