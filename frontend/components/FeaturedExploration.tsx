const explorationModules = [
  {
    title: "Solar System",
    tag: "Planned Module",
    description:
      "Explore planetary orbits, atmospheric profiles, and mission timelines across our solar neighborhood.",
    accent: "from-sky-500/20 to-blue-600/5 border-sky-500/30",
    iconColor: "text-sky-400",
  },
  {
    title: "Asteroid Tracker",
    tag: "Planned Module",
    description:
      "Monitor near-Earth objects, approach trajectories, and orbital classifications powered by future NASA API integration.",
    accent: "from-purple-500/20 to-indigo-600/5 border-purple-500/30",
    iconColor: "text-purple-400",
  },
  {
    title: "Mars Exploration",
    tag: "Planned Module",
    description:
      "Follow rover expeditions, surface imagery, and geological discoveries from the Red Planet.",
    accent: "from-cyan-500/20 to-sky-600/5 border-cyan-500/30",
    iconColor: "text-cyan-400",
  },
];

export default function FeaturedExploration() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="explore-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Featured Exploration
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Core scientific modules being built for BeyondOrbit&apos;s upcoming
            data and visualization phases.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {explorationModules.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col justify-between rounded-2xl border bg-gradient-to-b p-6 transition hover:-translate-y-0.5 hover:border-slate-500/60 ${item.accent}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium uppercase tracking-wider ${item.iconColor}`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
