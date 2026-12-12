export default function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 sm:p-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-purple-400">
              Upcoming Capability
            </p>
            <h2
              id="research-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              AI-Powered Space Research Assistant
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              In upcoming phases, BeyondOrbit will introduce a Retrieval-Augmented
              Generation (RAG) research assistant. Users will be able to explore,
              query, and understand complex space research papers and mission
              reports with clear, source-backed explanations.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-[#050816]/80 p-6 lg:col-span-5 lg:mt-0">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Planned Research Workflow
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>Search curated astrophysics and mission documents</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                <span>Ask questions in plain language and receive cited answers</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>Save key findings to your personal research workspace</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
